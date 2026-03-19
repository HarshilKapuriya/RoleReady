import { NextRequest, NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { supabase } from "@/lib/supabase";

export async function GET(req: NextRequest) {
    try {
        const { userId } = await auth();
        if (!userId) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const searchParams = req.nextUrl.searchParams;
        const requestedUserId = searchParams.get("userId");

        if (requestedUserId !== userId) {
            return NextResponse.json({ error: "Forbidden" }, { status: 403 });
        }

        const currentMonth = new Date().toISOString().slice(0, 7);

        // Get usage
        const { data: usageData } = await supabase
            .from("usage")
            .select("generation_count")
            .eq("user_id", userId)
            .eq("month", currentMonth)
            .single();

        // Get plan
        const { data: userData } = await supabase
            .from("users")
            .select("plan")
            .eq("clerk_user_id", userId)
            .single();

        return NextResponse.json({
            count: usageData?.generation_count || 0,
            plan: userData?.plan || "free",
        });
    } catch (error) {
        console.error("Get usage error:", error);
        return NextResponse.json(
            { error: "Internal server error" },
            { status: 500 }
        );
    }
}
