import { NextRequest, NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { supabase } from "@/lib/supabase";
import type { GenerateJDRequest } from "@/lib/types";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

export async function POST(req: NextRequest) {
    try {
        const { userId } = await auth();
        if (!userId) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        // Check user plan and usage (gracefully handle missing tables)
        const currentMonth = new Date().toISOString().slice(0, 7); // YYYY-MM
        let plan = "free";

        try {
            const { data: userData } = await supabase
                .from("users")
                .select("plan")
                .eq("clerk_user_id", userId)
                .single();

            plan = userData?.plan || "free";

            if (plan === "free") {
                const { data: usageData } = await supabase
                    .from("usage")
                    .select("generation_count")
                    .eq("user_id", userId)
                    .eq("month", currentMonth)
                    .single();

                const currentCount = usageData?.generation_count || 0;

                if (currentCount >= 5) {
                    return NextResponse.json(
                        { error: "Upgrade to Pro to generate more JDs" },
                        { status: 403 }
                    );
                }
            }
        } catch (dbError) {
            // Supabase tables may not exist yet — skip usage check
            console.warn("Supabase usage check skipped:", dbError);
        }

        const body: GenerateJDRequest = await req.json();
        const { jobTitle, seniority, culture, mustHave, niceToHave, employmentType, wordCount } = body;

        const prompt = `You are an expert HR consultant and technical writer. Write a professional, bias-free, ATS-optimized job description for the following role. Avoid gendered language. Use inclusive language throughout.

Role: ${jobTitle}
Seniority: ${seniority}
Employment Type: ${employmentType}
Company Culture: ${culture.join(", ")}
Must-Have Skills: ${mustHave.join(", ")}
Nice-to-Have Skills: ${niceToHave.length > 0 ? niceToHave.join(", ") : "None specified"}
Target Length: ${wordCount} words

Structure the output exactly as:
**Role Overview** (2-3 sentences)
**Key Responsibilities** (6-8 bullet points)
**Requirements** (must-have skills as bullets)
**Nice to Have** (optional skills as bullets)
**What We Offer** (4-5 generic but appealing benefits)
**Equal Opportunity Statement** (1 short paragraph)

Do not add any commentary. Output only the job description.`;

        const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });
        const result = await model.generateContent(prompt);
        const response = result.response;
        const content = response.text();

        // Update usage count (gracefully handle missing tables)
        try {
            const { data: existingUsage } = await supabase
                .from("usage")
                .select("id, generation_count")
                .eq("user_id", userId)
                .eq("month", currentMonth)
                .single();

            if (existingUsage) {
                await supabase
                    .from("usage")
                    .update({ generation_count: existingUsage.generation_count + 1 })
                    .eq("id", existingUsage.id);
            } else {
                await supabase
                    .from("usage")
                    .insert({ user_id: userId, month: currentMonth, generation_count: 1 });
            }
        } catch (dbError) {
            console.warn("Supabase usage update skipped:", dbError);
        }

        return NextResponse.json({ content });
    } catch (error) {
        console.error("Generate JD error:", error);

        // Surface specific error messages
        const errMsg = error instanceof Error ? error.message : String(error);

        if (errMsg.includes("429") || errMsg.includes("quota") || errMsg.includes("RESOURCE_EXHAUSTED")) {
            return NextResponse.json(
                { error: "AI rate limit exceeded — please wait a minute and try again" },
                { status: 429 }
            );
        }

        if (errMsg.includes("not found for API") || errMsg.includes("not supported")) {
            return NextResponse.json(
                { error: "The gemini-1.5-flash model is not supported or was deprecated for this API key. Try switching back to gemini-2.0-flash." },
                { status: 400 }
            );
        }

        if (errMsg.includes("API_KEY_INVALID") || errMsg.includes("API key not valid")) {
            return NextResponse.json(
                { error: "Invalid Gemini API key. Check your GEMINI_API_KEY in .env.local" },
                { status: 500 }
            );
        }

        return NextResponse.json(
            { error: "Failed to generate job description. Please try again." },
            { status: 500 }
        );
    }
}
