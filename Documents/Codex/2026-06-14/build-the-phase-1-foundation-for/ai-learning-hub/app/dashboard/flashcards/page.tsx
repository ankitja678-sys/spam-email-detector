"use client";

import { useState } from "react";

interface Flashcard {
  id: number;
  front: string;
  back: string;
}

export default function FlashcardsView() {
  const [topic, setTopic] = useState("");
  const [cards, setCards] = useState<Flashcard[]>([]);
  const [flippedCardId, setFlippedCardId] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleGenerateCards = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic.trim()) return;

    setLoading(true);
    setError("");
    setCards([]);
    setFlippedCardId(null);

    try {
      const res = await fetch("/api/flashcards", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to generate cards.");
      
      setCards(data.flashcards);
    } catch (err: any) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  const toggleFlip = (id: number) => {
    setFlippedCardId(flippedCardId === id ? null : id);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 text-white p-4">
      <div>
        <h2 className="text-2xl font-bold mb-1 flex items-center gap-2">🃏 Smart AI Flashcards</h2>
        <p className="text-xs text-gray-400">Enter a concept to get custom study card Decks. Click on a card to flip and reveal the core intuition.</p>
      </div>

      {/* Input controls */}
      <form onSubmit={handleGenerateCards} className="bg-[#161b22] border border-gray-800 p-5 rounded-xl flex gap-4 items-end shadow-md">
        <div className="flex-1 space-y-1.5">
          <label className="text-xs font-semibold text-gray-400">Topic for Quick Revision</label>
          <input
            type="text"
            placeholder="e.g., Backpropagation, Overfitting, Transformers, SQL Joins..."
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            className="w-full bg-[#0d1117] border border-gray-700 p-2.5 rounded-lg text-sm focus:outline-none focus:border-[#00f0ff] transition text-white"
            required
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="bg-[#00f0ff] text-black font-bold text-sm px-6 h-[42px] rounded-lg hover:bg-cyan-400 transition disabled:opacity-50 shadow-md whitespace-nowrap"
        >
          {loading ? "Generating Decks..." : "Create Cards"}
        </button>
      </form>

      {error && <div className="bg-red-950 border border-red-800 text-red-300 text-xs p-3 rounded-lg">{error}</div>}
      {loading && <div className="text-center text-gray-400 text-sm py-10 animate-pulse">🃏 Creating custom card sets from your curriculum...</div>}

      {/* 🔮 Interactive Cards Grid View */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
        {cards.map((card) => {
          const isFlipped = flippedCardId === card.id;
          return (
            <div
              key={card.id}
              onClick={() => toggleFlip(card.id)}
              className="w-full h-48 cursor-pointer group relative perspective"
            >
              {/* Card Container Inner Wrapper */}
              <div
                className={`w-full h-full rounded-xl border p-6 flex items-center justify-center text-center shadow-lg transition-all duration-300 select-none ${
                  isFlipped
                    ? "bg-cyan-950/40 border-[#00f0ff] text-gray-100"
                    : "bg-[#161b22] border-gray-800 text-gray-200 hover:border-gray-700"
                }`}
              >
                {!isFlipped ? (
                  <div className="space-y-2">
                    <p className="font-bold text-base px-2">{card.front}</p>
                    <span className="text-[10px] text-gray-500 uppercase tracking-widest block group-hover:text-[#00f0ff] transition">💡 Click to reveal</span>
                  </div>
                ) : (
                  <div className="space-y-2 animate-fadeIn">
                    <p className="text-sm font-medium leading-relaxed px-2 text-cyan-300">{card.back}</p>
                    <span className="text-[10px] text-gray-500 uppercase tracking-widest block">🔄 Click to flip back</span>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
