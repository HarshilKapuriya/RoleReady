import { NextRequest, NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

const PRICE_IDS: Record<string, string> = {
    pro: process.env.STRIPE_PRO_PRICE_ID || "",
    team: process.env.STRIPE_TEAM_PRICE_ID || "",
};

export async function POST(req: NextRequest) {
    try {
        const { userId } = await auth();
        if (!userId) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const { plan } = await req.json();

        if (!PRICE_IDS[plan]) {
            return NextResponse.json({ error: "Invalid plan" }, { status: 400 });
        }

        const session = await stripe.checkout.sessions.create({
            mode: "subscription",
            payment_method_types: ["card"],
            line_items: [
                {
                    price: PRICE_IDS[plan],
                    quantity: 1,
                },
            ],
            success_url: `${req.nextUrl.origin}/dashboard?upgraded=true`,
            cancel_url: `${req.nextUrl.origin}/pricing`,
            metadata: {
                userId,
                plan,
            },
        });

        return NextResponse.json({ url: session.url });
    } catch (error) {
        console.error("Create checkout session error:", error);
        return NextResponse.json(
            { error: error instanceof Error ? error.message : "Failed to create checkout session" },
            { status: 500 }
        );
    }
}
