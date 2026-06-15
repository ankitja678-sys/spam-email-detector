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

    // Strict instructions for high-fidelity step-by-step learning milestones
    const systemInstruction = `
      You are an expert AI/ML Curriculum Architect.
      Your task is to generate a highly structured, actionable, step-by-step learning roadmap for the requested topic.
      Language Rule: If the user inputs the topic in Hindi/Hinglish, write instructions in natural Hinglish. If in English, write in standard English.
      
      Formatting Rules:
      1. Divide the roadmap into logical chronological milestones (e.g., Phase 1, Phase 2, or Week 1, Week 2).
      2. For each milestone, provide:
         - 🎯 Objective: What the user will master.
         - 📖 Core Concepts: Bulleted points of specific topics to study.
         - 🛠️ Hands-on Project/Task: 1 practical assignment to practice.
      3. Keep the output beautifully formatted with clear Markdown dividers (---) and bold bullet points so it renders perfectly on the dashboard.
    `;

    let response;
    
    try {
      response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: `Generate a personalized learning path for: ${topic}\nTarget Student Level: ${level || 'Intermediate'}`,
        config: { systemInstruction }
      });
    } catch (err) {
      console.warn("Primary roadmap model load high, initiating 1.5 cluster fallback...");
      response = await ai.models.generateContent({
        model: "gemini-1.5-flash",
        contents: `Generate a personalized learning path for: ${topic}\nTarget Student Level: ${level || 'Intermediate'}`,
        config: { systemInstruction }
      });
    }

    const roadmap = response.text?.trim();
    if (!roadmap) {
      return NextResponse.json({ error: "Empty template payload generated." }, { status: 502 });
    }

    return NextResponse.json({ roadmap }, { status: 200 });

  } catch (error: any) {
    console.error("Roadmap generation cluster failed:", error);
    return NextResponse.json(
      { error: "AI pipeline is currently busy. Please try hitting generate again!" },
      { status: 503 }
    );
  }
}
