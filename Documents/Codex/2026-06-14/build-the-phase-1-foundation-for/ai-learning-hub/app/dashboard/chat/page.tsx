"use client";

import { FormEvent, useMemo, useState } from "react";
import { Bot, Loader2, Send, Sparkles, UserRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

type StudentLevel = "Beginner" | "Intermediate" | "Expert";

type ChatMessage = {
  id: string;
  role: "user" | "assistant";
  content: string;
};

const levels: StudentLevel[] = ["Beginner", "Intermediate", "Expert"];

const starterPrompts = [
  "What is machine learning?",
  "Explain overfitting with an analogy.",
  "How does a neural network learn?"
];

export default function ChatPage() {
  const [level, setLevel] = useState<StudentLevel>("Beginner");
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "assistant",
      content:
        "Namaste. Main aapka AI/ML professor hoon. Topic bhejo, level choose karo, aur main Hinglish mein concept clear karwa dunga."
    }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const canSend = useMemo(() => input.trim().length > 0 && !isLoading, [input, isLoading]);

  async function sendMessage(nextMessage?: string) {
    const message = (nextMessage ?? input).trim();

    if (!message || isLoading) {
      return;
    }

    const userMessage: ChatMessage = {
      id: crypto.randomUUID(),
      role: "user",
      content: message
    };

    setMessages((current) => [...current, userMessage]);
    setInput("");
    setError("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          message,
          level
        })
      });

      const data = (await response.json()) as { reply?: string; error?: string };

      if (!response.ok) {
        throw new Error(data.error ?? "Chat request failed.");
      }

      setMessages((current) => [
        ...current,
        {
          id: crypto.randomUUID(),
          role: "assistant",
          content: data.reply ?? "I could not generate a response."
        }
      ]);
    } catch (requestError) {
      const message =
        requestError instanceof Error ? requestError.message : "Something went wrong.";

      setError(message);
      setMessages((current) => [
        ...current,
        {
          id: crypto.randomUUID(),
          role: "assistant",
          content: "Sorry, response generate nahi ho paya. Please thodi der baad try karein."
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void sendMessage();
  }

  return (
    <section className="mx-auto grid min-h-[calc(100vh-9rem)] max-w-7xl gap-6 px-4 py-8 sm:px-6 lg:grid-cols-[18rem_1fr] lg:px-8">
      <aside className="space-y-5">
        <Card>
          <div className="mb-4 flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-primary" />
            <h1 className="text-lg font-semibold">AI Professor</h1>
          </div>
          <p className="text-sm leading-6 text-muted-foreground">
            Choose your current level and ask an AI/ML concept. Responses use Hinglish and end with
            one micro-quiz.
          </p>
        </Card>

        <Card>
          <p className="mb-3 text-sm font-medium">Student level</p>
          <div className="grid gap-2">
            {levels.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setLevel(item)}
                className={cn(
                  "h-10 rounded-md border px-3 text-left text-sm font-medium transition hover:bg-muted",
                  level === item && "border-primary bg-primary/10 text-primary"
                )}
              >
                {item}
              </button>
            ))}
          </div>
        </Card>

        <Card>
          <p className="mb-3 text-sm font-medium">Try a prompt</p>
          <div className="space-y-2">
            {starterPrompts.map((prompt) => (
              <button
                key={prompt}
                type="button"
                onClick={() => void sendMessage(prompt)}
                disabled={isLoading}
                className="w-full rounded-md border bg-background px-3 py-2 text-left text-sm text-muted-foreground transition hover:bg-muted disabled:cursor-not-allowed disabled:opacity-60"
              >
                {prompt}
              </button>
            ))}
          </div>
        </Card>
      </aside>

      <Card className="flex min-h-[36rem] flex-col p-0">
        <div className="border-b px-5 py-4">
          <h2 className="text-xl font-semibold">Dashboard Chat</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Connected to the secure `/api/chat` Gemini route.
          </p>
        </div>

        <div className="flex-1 space-y-4 overflow-y-auto px-5 py-5">
          {messages.map((message) => (
            <div
              key={message.id}
              className={cn(
                "flex gap-3",
                message.role === "user" ? "justify-end" : "justify-start"
              )}
            >
              {message.role === "assistant" ? (
                <div className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-primary/12 text-primary">
                  <Bot className="h-5 w-5" />
                </div>
              ) : null}
              <div
                className={cn(
                  "max-w-[48rem] whitespace-pre-wrap rounded-lg border px-4 py-3 text-sm leading-6",
                  message.role === "user"
                    ? "bg-primary text-primary-foreground"
                    : "bg-background"
                )}
              >
                {message.content}
              </div>
              {message.role === "user" ? (
                <div className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-muted">
                  <UserRound className="h-5 w-5" />
                </div>
              ) : null}
            </div>
          ))}

          {isLoading ? (
            <div className="flex items-center gap-3 text-sm text-muted-foreground">
              <Loader2 className="h-4 w-4 animate-spin" />
              Professor response bana rahe hain...
            </div>
          ) : null}
        </div>

        <form onSubmit={handleSubmit} className="border-t p-4">
          {error ? (
            <p className="mb-3 rounded-md border border-red-500/30 bg-red-500/10 px-3 py-2 text-sm text-red-600 dark:text-red-300">
              {error}
            </p>
          ) : null}
          <div className="flex gap-3">
            <input
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Ask about AI, ML, neural networks, prompts..."
              className="h-12 min-w-0 flex-1 rounded-md border bg-background px-4 text-sm outline-none transition focus:ring-4 focus:ring-primary/20"
            />
            <Button type="submit" disabled={!canSend} className="h-12 px-4">
              {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
              Send
            </Button>
          </div>
        </form>
      </Card>
    </section>
  );
}
