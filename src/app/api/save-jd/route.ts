import { NextRequest, NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { supabase } from "@/lib/supabase";

export async function POST(req: NextRequest) {
    try {
        const { userId } = await auth();
        if (!userId) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const { userId: bodyUserId, jobTitle, content } = await req.json();

        // Verify the user is saving their own data
        if (bodyUserId !== userId) {
            return NextResponse.json({ error: "Forbidden" }, { status: 403 });
        }

        const { data, error } = await supabase
            .from("job_descriptions")
            .insert({
                user_id: userId,
                job_title: jobTitle,
                content,
            })
            .select()
            .single();

        if (error) {
            console.error("Save JD error:", error);
            return NextResponse.json(
                { error: "Failed to save job description" },
                { status: 500 }
            );
        }

        return NextResponse.json({ jd: data });
    } catch (error) {
        console.error("Save JD error:", error);
        return NextResponse.json(
            { error: "Internal server error" },
            { status: 500 }
        );
    }
}
