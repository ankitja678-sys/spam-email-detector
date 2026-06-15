"use client";

import { useState } from "react";

export default function QuizPage() {
  const [topic, setTopic] = useState("");
  const [quiz, setQuiz] = useState("");
  const [loading, setLoading] = useState(false);

  async function generateQuiz() {
    setLoading(true);

    const res = await fetch("/api/quiz", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ topic }),
    });

    const data = await res.json();

    setQuiz(data.quiz || "Failed to generate quiz.");
    setLoading(false);
  }

  return (
    <main className="p-6">
      <h1 className="text-3xl font-bold mb-6">
        AI Quiz Generator
      </h1>

      <input
        value={topic}
        onChange={(e) => setTopic(e.target.value)}
        placeholder="Enter topic..."
        className="border p-2 rounded w-full"
      />

      <button
        onClick={generateQuiz}
        className="mt-4 px-4 py-2 bg-black text-white rounded"
      >
        {loading ? "Generating..." : "Generate Quiz"}
      </button>

      {quiz && (
        <pre className="mt-6 whitespace-pre-wrap border p-4 rounded">
          {quiz}
        </pre>
      )}
    </main>
  );
}