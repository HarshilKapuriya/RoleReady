import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";
import { supabase } from "@/lib/supabase";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET!;

export async function POST(req: NextRequest) {
    const body = await req.text();
    const signature = req.headers.get("stripe-signature");

    if (!signature) {
        return NextResponse.json(
            { error: "Missing signature" },
            { status: 400 }
        );
    }

    let event: Stripe.Event;

    try {
        event = stripe.webhooks.constructEvent(body, signature, webhookSecret);
    } catch {
        return NextResponse.json(
            { error: "Invalid signature" },
            { status: 400 }
        );
    }

    switch (event.type) {
        case "customer.subscription.created":
        case "customer.subscription.updated": {
            const subscription = event.data.object as Stripe.Subscription;

            // Try to get userId from subscription metadata first
            let userId: string | null | undefined = subscription.metadata?.userId;
            let plan: string | null | undefined = subscription.metadata?.plan;

            // If not in subscription metadata, check checkout session
            if (!userId) {
                const sessions = await stripe.checkout.sessions.list({
                    subscription: subscription.id,
                    limit: 1,
                });
                if (sessions.data.length > 0) {
                    userId = sessions.data[0].metadata?.userId;
                    plan = sessions.data[0].metadata?.plan;
                }
            }

            if (userId && plan) {
                await supabase
                    .from("users")
                    .update({ plan })
                    .eq("clerk_user_id", userId);
            }
            break;
        }

        case "customer.subscription.deleted": {
            const subscription = event.data.object as Stripe.Subscription;
            let userId: string | null | undefined = subscription.metadata?.userId;

            if (!userId) {
                const sessions = await stripe.checkout.sessions.list({
                    subscription: subscription.id,
                    limit: 1,
                });
                if (sessions.data.length > 0) {
                    userId = sessions.data[0].metadata?.userId;
                }
            }

            if (userId) {
                await supabase
                    .from("users")
                    .update({ plan: "free" })
                    .eq("clerk_user_id", userId);
            }
            break;
        }
    }

    return NextResponse.json({ received: true });
}
