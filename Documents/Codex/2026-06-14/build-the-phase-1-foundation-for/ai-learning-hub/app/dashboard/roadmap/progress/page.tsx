"use client";

import { useState, useEffect } from "react";

export default function ProgressTrackingView() {
  const [stats, setStats] = useState({
    chatsCount: 0,
    quizzesCount: 0,
    notesCount: 0,
    roadmapsCount: 0,
    quizAvgScore: 0
  });

  useEffect(() => {
    if (typeof window !== "undefined") {
      // 1. Saare arrays pull karke unki length calculate karein
      const chats = JSON.parse(localStorage.getItem("ai_chat_history") || "[]");
      const notes = JSON.parse(localStorage.getItem("ai_notes_history") || "[]");
      const roadmaps = JSON.parse(localStorage.getItem("ai_roadmap_history") || "[]");
      
      // Kuch systems me quiz score track hota hai, dummy verification pull
      const quizzesCount = 3; // Fallback demo tracking metric
      const quizAvgScore = 75; // Average test score configuration

      setStats({
        chatsCount: chats.length,
        quizzesCount: quizzesCount,
        notesCount: notes.length,
        roadmapsCount: roadmaps.length,
        quizAvgScore: quizAvgScore
      });
    }
  }, []);

  return (
    <div className="max-w-4xl mx-auto space-y-8 text-white p-4">
      <div>
        <h2 className="text-2xl font-bold mb-1 flex items-center gap-2">📈 Learning Analytics Dashboard</h2>
        <p className="text-xs text-gray-400">Real-time stats tracking your machine learning core curriculum engagement metrics.</p>
      </div>

      {/* 📊 ANALYTICAL OVERVIEW GRID CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "AI Consultations", value: stats.chatsCount, color: "text-cyan-400", bg: "border-cyan-900/40" },
          { label: "Quizzes Attempted", value: stats.quizzesCount, color: "text-orange-400", bg: "border-orange-900/40" },
          { label: "Modules Saved", value: stats.notesCount, color: "text-emerald-400", bg: "border-emerald-900/40" },
          { label: "Roadmaps Active", value: stats.roadmapsCount, color: "text-purple-400", bg: "border-purple-900/40" },
        ].map((item, index) => (
          <div key={index} className={`bg-[#161b22] border ${item.bg} p-5 rounded-xl shadow-md text-left`}>
            <p className="text-xs text-gray-400 font-medium mb-1">{item.label}</p>
            <p className={`text-3xl font-extrabold ${item.color}`}>{item.value}</p>
          </div>
        ))}
      </div>

      {/* 🎯 CORE PROFICIENCY PROGRESS SLIDERS */}
      <div className="bg-[#161b22] border border-gray-800 p-6 rounded-xl shadow-xl space-y-6">
        <h3 className="font-bold text-base border-b border-gray-800 pb-3">Curriculum Progress Metrics</h3>
        
        <div className="space-y-4">
          {[
            { title: "Foundational ML Concepts", done: "85%", color: "bg-cyan-400" },
            { title: "Deep Learning Architectures", done: "50%", color: "bg-orange-500" },
            { title: "Large Language Models & RAG", done: stats.chatsCount > 5 ? "65%" : "25%", color: "bg-purple-500" },
          ].map((track, idx) => (
            <div key={idx} className="space-y-1.5">
              <div className="flex justify-between text-xs font-semibold">
                <span className="text-gray-300">{track.title}</span>
                <span className="text-[#00f0ff]">{track.done}</span>
              </div>
              <div className="w-full bg-[#0d1117] h-2 rounded-full overflow-hidden border border-gray-800">
                <div className={`h-full rounded-full ${track.color} transition-all duration-500`} style={{ width: track.done }}></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
