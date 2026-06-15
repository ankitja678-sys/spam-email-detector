import { GoogleGenAI } from "@google/genai";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { topic } = await req.json();
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return NextResponse.json({ error: "Gemini API key is not configured." }, { status: 500 });
    }

    const ai = new GoogleGenAI({ apiKey });

    // Instructing Gemini to output pure JSON array structure
    const systemInstruction = `
      You are an expert educational flashcard creator. 
      Generate a valid JSON array containing exactly 4 flashcards for the requested topic.
      Language Rule: Write the explanations/answers in natural Hinglish (Hindi + English mixed) so it is extremely easy to understand.
      
      Strict JSON Format:
      Return ONLY a raw JSON array. No markdown, no triple backticks (\`\`\`), no "json" text.
      Each object in the array must have exactly these keys:
      {
        "id": number,
        "front": "A key concept, question, or term from the topic",
        "back": "A concise, clear definition or answer in Hinglish using an analogy if possible"
      }
    `;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Generate 4 flashcards for the topic: ${topic}`,
      config: {
        systemInstruction,
        // Enforce JSON format output from Gemini
        responseMimeType: "application/json"
      }
    });

    const rawText = response.text?.trim() || "[]";
    
    // Clean up any rogue backticks just in case
    const cleanJsonString = rawText.replace(/^```json\s*|```$/g, "").trim();
    const flashcardsData = JSON.parse(cleanJsonString);

    return NextResponse.json({ flashcards: flashcardsData }, { status: 200 });

  } catch (error: any) {
    console.error("Flashcards backend cluster failed:", error);
    return NextResponse.json(
      { error: "AI pipeline is currently busy. Please try hitting generate again!" },
      { status: 503 }
    );
  }
}
