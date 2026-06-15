import { supabase } from "@/src/lib/supabase";
import { auth } from "@clerk/nextjs/server";
import { GoogleGenAI } from "@google/genai";
import { NextResponse } from "next/server";
import {
  DAILY_MESSAGE_LIMIT,
  dailyMessageUsageRepository,
  getUtcUsageDate
} from "@/src/lib/daily-message-usage";

export const runtime = "nodejs";

type StudentLevel = "Beginner" | "Intermediate" | "Expert";

type ChatRequest = {
  message?: unknown;
  level?: unknown;
};

const allowedLevels: StudentLevel[] = ["Beginner", "Intermediate", "Expert"];
const limitExceededMessage =
  "Aapki aaj ki 25 free messages ki limit khatam ho gayi hai. Kal naye tokens reset ho jayenge ya fir unlimited learning ke liye Pricing page par jaakar Pro Plan par upgrade karein!";

const systemInstruction = `
You are an elite AI/ML Professor for AI Learning Hub.

CRITICAL LANGUAGE RULE:
1. Detect the language of the student's question.
2. If the user asks the question in English (e.g., "What is AI?", "Explain neural networks"), you MUST respond entirely in professional English.
3. If the user asks the question in Hindi or Hinglish (e.g., "AI kya hota he", "Machine learning kya hai"), you MUST respond in natural Hinglish (mixing Hindi and English naturally).

Teaching Guidelines:
- Use real-world analogies that make AI/ML concepts practical and memorable.
- Adapt depth based on the student's level:
  - Beginner: simple language, clear definitions, no jargon unless explained.
  - Intermediate: include intuition, tradeoffs, and implementation thinking.
  - Expert: be precise, technical, and include deeper reasoning.
- Keep responses structured, concise, and encouraging.

At the absolute end of every response, append exactly one micro-quiz practice question.
The final line must start with: Micro-quiz:
Do not include more than one quiz question.
`.trim();


function isStudentLevel(value: unknown): value is StudentLevel {
  return typeof value === "string" && allowedLevels.includes(value as StudentLevel);
}

export async function POST(req: Request) {
  try {
    const { userId } = await auth();
    const apiKey = process.env.GEMINI_API_KEY;

    if (!userId) {
      return NextResponse.json(
        { error: "Please sign in to use AI chat." },
        { status: 401 }
      );
    }

    if (!apiKey || apiKey.includes("PLACEHOLDER_INSERT_YOUR_GOOGLE_AI_STUDIO_KEY_HERE")) {
      return NextResponse.json(
        { error: "Gemini API key is not configured." },
        { status: 500 }
      );
    }

    let body: ChatRequest;

    try {
      body = (await req.json()) as ChatRequest;
    } catch {
      return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
    }

    const message = typeof body.message === "string" ? body.message.trim() : "";
    const level = isStudentLevel(body.level) ? body.level : "Beginner";

    if (!message) {
      return NextResponse.json({ error: "Message is required." }, { status: 400 });
    }

    if (message.length > 4000) {
      return NextResponse.json(
        { error: "Message is too long. Please keep it under 4000 characters." },
        { status: 413 }
      );
    }

    const usageDate = getUtcUsageDate();
    const usage = await dailyMessageUsageRepository.getDailyUsage(userId, usageDate);

    if (usage.messageCount >= DAILY_MESSAGE_LIMIT) {
      return NextResponse.json(
        {
          error: limitExceededMessage,
          daily_limit: DAILY_MESSAGE_LIMIT,
          used: usage.messageCount,
          remaining: 0,
          resetDate: usageDate
        },
        { status: 403 }
      );
    }

    const ai = new GoogleGenAI({ apiKey });
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Student level: ${level}\n\nStudent question: ${message}`,
      config: {
        systemInstruction
      }
    });

    const reply = response.text?.trim();


    if (!reply) {
      return NextResponse.json(
        { error: "Gemini returned an empty response." },
        { status: 502 }
      );
    }
    

await supabase.from("chat_messages").insert({
  user_id: userId,
  message,
  response: reply
});
    const updatedUsage = await dailyMessageUsageRepository.incrementDailyUsage(
      userId,
      usageDate
    );

    return NextResponse.json(
      {
        reply,
        usage: {
          daily_limit: updatedUsage.dailyLimit,
          used: updatedUsage.messageCount,
          remaining: updatedUsage.remaining,
          date: updatedUsage.usageDate
        }
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Gemini chat route failed:", error);

    return NextResponse.json(
      { error: "AI request failed. Please try again." },
      { status: 500 }
    );
  }
}
