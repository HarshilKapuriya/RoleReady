import { NextRequest, NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { supabase } from "@/lib/supabase";

export async function DELETE(req: NextRequest) {
    try {
        const { userId } = await auth();
        if (!userId) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const { id } = await req.json();

        // Verify ownership
        const { data: jd } = await supabase
            .from("job_descriptions")
            .select("user_id")
            .eq("id", id)
            .single();

        if (!jd || jd.user_id !== userId) {
            return NextResponse.json({ error: "Not found or forbidden" }, { status: 404 });
        }

        const { error } = await supabase
            .from("job_descriptions")
            .delete()
            .eq("id", id);

        if (error) {
            console.error("Delete JD error:", error);
            return NextResponse.json(
                { error: "Failed to delete" },
                { status: 500 }
            );
        }

        return NextResponse.json({ success: true });
    } catch (error) {
        console.error("Delete JD error:", error);
        return NextResponse.json(
            { error: "Internal server error" },
            { status: 500 }
        );
    }
}
