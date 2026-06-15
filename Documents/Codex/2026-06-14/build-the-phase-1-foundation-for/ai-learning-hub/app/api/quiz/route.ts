import { GoogleGenAI } from "@google/genai";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { topic } = await req.json();

    const ai = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY!,
    });

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `
Generate 10 MCQ questions on:

${topic}

Format:

Question
A)
B)
C)
D)

Correct Answer:
      `,
    });

    return NextResponse.json({
      quiz: response.text,
    });
  } catch {
    return NextResponse.json(
      { error: "Quiz generation failed" },
      { status: 500 }
    );
  }
}