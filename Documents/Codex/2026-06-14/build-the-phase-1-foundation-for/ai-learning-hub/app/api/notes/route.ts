import { GoogleGenAI } from "@google/genai";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { topic, level } = await req.json();
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return NextResponse.json({ error: "Gemini API key is not configured." }, { status: 500 });
    }

    const ai = new GoogleGenAI({ apiKey });

    const systemInstruction = `
      You are an expert technical documentation specialist and AI/ML Professor.
      Create comprehensive, highly structured study notes based on the requested topic.
      Language Rule: If the user inputs the topic in Hindi/Hinglish, write in natural Hinglish. If in English, write in standard markdown English.
      Structure the notes with clear Markdown headers (##, ###), bullet points, bold definitions, and concrete code/analogy blocks.
    `;

    let response;
    
    // 🔄 TRY BLOCK 1: Primary Model (gemini-2.5-flash)
    try {
      response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: `Create detailed study notes on: ${topic}\nTarget Student Level: ${level || 'Intermediate'}`,
        config: { systemInstruction }
      });
    } catch (primaryError: any) {
      // 🚨 Fallback mechanism triggered if server responds with 503/429
      console.warn("Primary model busy, switching to fallback engine...", primaryError.message);
      
      // 🔄 TRY BLOCK 2: Fallback to alternate robust cluster model (gemini-1.5-flash)
      response = await ai.models.generateContent({
        model: "gemini-1.5-flash", // Alternate fallback channel
        contents: `Create detailed study notes on: ${topic}\nTarget Student Level: ${level || 'Intermediate'}`,
        config: { systemInstruction }
      });
    }

    const notes = response.text?.trim();
    if (!notes) {
      return NextResponse.json({ error: "Empty payload returned from AI provider." }, { status: 502 });
    }

    return NextResponse.json({ notes }, { status: 200 });

  } catch (error: any) {
    console.error("Notes execution pipeline failed:", error);
    return NextResponse.json(
      { error: "Google AI servers are experiencing high load. Please wait a moment and click generate again!" },
      { status: 503 }
    );
  }
}
