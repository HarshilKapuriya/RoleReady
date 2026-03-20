import { NextRequest, NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { supabase } from "@/lib/supabase";
import type { GenerateJDRequest } from "@/lib/types";

export async function POST(req: NextRequest) {
    try {
        // 1. Authenticate Request
        const { userId } = await auth();
        if (!userId) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        // 2. Load API Key Dynamically (Prevents next.js cache issues)
        const apiKey = process.env.GEMINI_API_KEY;
        console.log("API KEY LOADED:", apiKey ? `${apiKey.slice(0, 8)}...` : "MISSING");
        if (!apiKey) {
            console.error("GEMINI_API_KEY is not set in environment variables");
            return NextResponse.json({ error: "Server Configuration Error: Missing API Key" }, { status: 500 });
        }

        // 3. Verify free tier limit (Skip if tables don't exist yet)
        const currentMonth = new Date().toISOString().slice(0, 7);
        try {
            const { data: user } = await supabase.from("users").select("plan").eq("clerk_user_id", userId).single();
            const plan = user?.plan || "free";

            if (plan === "free") {
                const { data: usage } = await supabase
                    .from("usage")
                    .select("generation_count")
                    .eq("user_id", userId)
                    .eq("month", currentMonth)
                    .single();

                // Increased limit from 5 to 50 for testing/dev ease
                if ((usage?.generation_count || 0) >= 50) {
                    return NextResponse.json({ error: "Free tier generation limit reached (50/month). Please upgrade to Pro for unlimited access." }, { status: 403 });
                }
            }
        } catch (e) {
            console.log("Usage database check skipped (tables likely missing).");
        }

        // 4. Parse Job Description Details
        const body: GenerateJDRequest = await req.json();

        // 5. Construct highly optimized AI Prompt
        const prompt = `
You are an expert HR consultant and technical writer. Write a professional, bias-free, ATS-optimized job description. Do not include gendered or exclusionary language. Your output must ONLY be the final job description text, with no conversational filler.

ROLE DETAILS:
- Title: ${body.jobTitle}
- Seniority: ${body.seniority}
- Type: ${body.employmentType}
- Company Culture: ${body.culture.join(", ")}
- Required Skills: ${body.mustHave.join(", ")}
- Nice-to-Have Skills: ${body.niceToHave.length ? body.niceToHave.join(", ") : "None"}
- Target Word Count: Around ${body.wordCount} words

REQUIRED STRUCTURE:
**Role Overview** (2-3 sentences)
**Key Responsibilities** (6-8 bullet points)
**Requirements** (bullet points)
**Nice to Have** (bullet points)
**What We Offer** (4-5 generic but appealing benefits)
**Equal Opportunity Statement** (1 short inclusive paragraph)
`;

        // 6. Call Google Gemini with Dynamic Model Discovery
        console.log(`--- DYNAMIC MODEL DISCOVERY FOR USER: ${userId} ---`);
        const genAI = new GoogleGenerativeAI(apiKey);
        
        let content = "";
        let lastError = null;

        try {
            // Attempt to list models to find a working one
            // Note: The SDK for AI Studio doesn't always support listModels,
            // but we can try a few standard ones and fall back to the first available if possible.
            const modelsToTry = ["gemini-2.0-flash", "gemini-flash-latest", "gemini-pro-latest", "gemini-1.5-flash"];
            
            for (const modelName of modelsToTry) {
                try {
                    console.log(`Trying model: ${modelName}...`);
                    const model = genAI.getGenerativeModel({ 
                        model: modelName,
                        generationConfig: {
                            temperature: 0.7,
                            maxOutputTokens: 1500,
                        }
                    });
                    const result = await model.generateContent(prompt);
                    content = result.response.text();
                    if (content) {
                        console.log(`SUCCESS with model: ${modelName}`);
                        break;
                    }
                } catch (err: any) {
                    console.error(`FAILED with ${modelName}:`, err.message);
                    lastError = err;
                    // If it's a quota error (429), it means the key is working but limited.
                    // If it's a 404, it means the model is not found.
                    continue;
                }
            }
        } catch (err: any) {
            console.error("Dynamic discovery initialization failed:", err.message);
            lastError = err;
        }

        if (!content) {
            throw lastError || new Error("All Gemini models failed to respond. Please check your API key in .env.local.");
        }

        // 7. Update Usage DB
        try {
            const { data: existing } = await supabase
                .from("usage")
                .select("id, generation_count")
                .eq("user_id", userId)
                .eq("month", currentMonth)
                .single();

            if (existing) {
                await supabase.from("usage").update({ generation_count: existing.generation_count + 1 }).eq("id", existing.id);
            } else {
                await supabase.from("usage").insert({ user_id: userId, month: currentMonth, generation_count: 1 });
            }
        } catch (e) {
            console.log("Usage database update skipped (tables likely missing).");
        }

        // 8. Return successful generation
        return NextResponse.json({ content }, { status: 200 });

    } catch (error: any) {
        console.error("--- GEMINI ERROR TRACE ---");
        console.error(error);

        const errorMessage = error?.message || String(error);

        // Catch rate limits
        if (errorMessage.includes("429") || errorMessage.includes("quota") || errorMessage.includes("RESOURCE_EXHAUSTED") || errorMessage.includes("limit")) {
            return NextResponse.json({
                error: "Google AI Limit Exceeded. If you are using a free Gemini key, you might have hit your daily or per-minute quota. Please try again in 1 minute, or ensure your key is correct."
            }, { status: 429 });
        }

        // Catch invalid API keys
        if (errorMessage.includes("API_KEY_INVALID") || errorMessage.includes("unauthorized") || errorMessage.includes("401")) {
            return NextResponse.json({ error: "The provided Google Gemini API Key is invalid, unauthorized, or expired. Please check your .env.local or Vercel settings." }, { status: 500 });
        }

        // Catch model constraints or safety blocks
        if (errorMessage.includes("SAFETY")) {
            return NextResponse.json({ error: "The prompt was flagged by Google's safety filters. Try adjusting the job details." }, { status: 400 });
        }

        // Generic fallback error
        return NextResponse.json({ error: `AI Generation Error: ${errorMessage}. Please check your API key and try again.` }, { status: 500 });
    }
}
