"use client";

import { useState } from "react";

export default function ChatPage() {
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState<
    { role: "user" | "ai"; text: string }[]
  >([]);
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!message) return;

    const userMessage = message;
    setMessage("");

    setChat((prev) => [...prev, { role: "user", text: userMessage }]);
    setLoading(true);

    const res = await fetch("/api/chat", {
      method: "POST",
      body: JSON.stringify({ message: userMessage })
    });

    const data = await res.json();

    setChat((prev) => [...prev, { role: "ai", text: data.reply }]);

    setLoading(false);
  };

  return (
    <div className="max-w-2xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">AI Tutor 🤖</h1>

      <div className="space-y-3 border p-4 h-[400px] overflow-y-auto">
        {chat.map((c, i) => (
          <div key={i} className={c.role === "user" ? "text-right text-blue-600" : "text-left text-green-600"}>
            {c.text}
          </div>
        ))}

        {loading && <p>AI is typing...</p>}
      </div>

      <div className="flex gap-2 mt-4">
        <input
          className="border p-2 flex-1"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Ask anything..."
        />

        <button className="bg-black text-white px-4 py-2" onClick={sendMessage}>
          Send
        </button>
      </div>
    </div>
  );
}