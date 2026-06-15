"use client";

import { useState } from "react";

export default function RoadmapGeneratorView() {
  const [topic, setTopic] = useState("");
  const [level, setLevel] = useState("Intermediate");
  const [roadmapData, setRoadmapData] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleGenerateRoadmap = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic.trim()) return;

    setLoading(true);
    setError("");
    setRoadmapData("");

    try {
      const res = await fetch("/api/roadmap", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic, level }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Generation process failed.");
      
      setRoadmapData(data.roadmap);
    } catch (err: any) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 text-white p-4">
      <div>
        <h2 className="text-2xl font-bold mb-1 flex items-center gap-2">🗺️ AI Roadmap Architect</h2>
        <p className="text-xs text-gray-400">Enter any specialized skill or technical path to generate your structured learning milestones.</p>
      </div>

      {/* Input Selection Controls */}
      <form onSubmit={handleGenerateRoadmap} className="bg-[#161b22] border border-gray-800 p-5 rounded-xl flex flex-col md:flex-row gap-4 items-end shadow-md">
        <div className="flex-1 space-y-1.5 w-full">
          <label className="text-xs font-semibold text-gray-400">What do you want to learn?</label>
          <input
            type="text"
            placeholder="e.g., Deep Learning with PyTorch, Vector Databases, SQL Mastery..."
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            className="w-full bg-[#0d1117] border border-gray-700 p-2.5 rounded-lg text-sm focus:outline-none focus:border-[#00f0ff] transition text-white"
            required
          />
        </div>

        <div className="space-y-1.5 w-full md:w-44">
          <label className="text-xs font-semibold text-gray-400">Target Capability</label>
          <select
            value={level}
            onChange={(e) => setLevel(e.target.value)}
            className="w-full bg-[#0d1117] border border-gray-700 p-2.5 rounded-lg text-sm focus:outline-none focus:border-[#00f0ff] text-white"
          >
            <option value="Beginner">Beginner</option>
            <option value="Intermediate">Intermediate</option>
            <option value="Expert">Expert</option>
          </select>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="bg-[#00f0ff] text-black font-bold text-sm px-6 py-2.5 rounded-lg hover:bg-cyan-400 transition disabled:opacity-50 h-10 w-full md:w-auto shadow-md"
        >
          {loading ? "Planning..." : "Build Path"}
        </button>
      </form>

      {/* Processing State Signals */}
      {error && <div className="bg-red-950 border border-red-800 text-red-300 text-xs p-3 rounded-lg">{error}</div>}
      {loading && <div className="text-center text-gray-400 text-sm py-10 animate-pulse">🛠️ Custom Curriculum maps are rendering on cluster engines... Please hold tight.</div>}

      {/* Output Render Workspace */}
      {roadmapData && (
        <div className="bg-[#161b22] border border-gray-800 p-6 rounded-xl shadow-xl overflow-hidden leading-relaxed whitespace-pre-wrap text-sm text-gray-200 font-sans border-l-4 border-l-[#00f0ff]">
          {roadmapData}
        </div>
      )}
    </div>
  );
}
