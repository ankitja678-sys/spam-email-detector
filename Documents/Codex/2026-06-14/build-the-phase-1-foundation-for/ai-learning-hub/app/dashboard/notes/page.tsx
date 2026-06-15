"use client";

import { useState } from "react";

export default function NotesPage() {
  const [topic, setTopic] = useState("");
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(false);

  async function generateNotes() {
    setLoading(true);

    const res = await fetch("/api/notes", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ topic }),
    });

    const data = await res.json();

    setNotes(data.notes || "Failed to generate notes.");
    setLoading(false);
  }

  return (
    <main className="p-6">
      <h1 className="text-3xl font-bold mb-6">
        AI Notes Generator
      </h1>

      /*  SAHI (Tailwind class 'text-black' ko add karein) */
<input
  type="text"
  placeholder="Enter topic..."
  value={topic} // Jo bhi aapki state variables linked hai
  onChange={(e) => setTopic(e.target.value)}
  className="w-full bg-white text-black p-2.5 rounded-lg border border-gray-300 focus:outline-none focus:border-[#00f0ff] transition" 
  required
/>

      <button
        onClick={generateNotes}
        className="mt-4 px-4 py-2 bg-black text-white rounded"
      >
        {loading ? "Generating..." : "Generate Notes"}
      </button>

      {notes && (
        <pre className="mt-6 whitespace-pre-wrap border p-4 rounded">
          {notes}
        </pre>
      )}
    </main>
  );
}