"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HoloCard } from "./ui/HoloCard";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "@/lib/firebase";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Simple sentiment scoring (no AI needed)
function analyzeSentiment(text: string): number {
  const lower = text.toLowerCase();
  const positiveWords = [
    "happy",
    "great",
    "good",
    "love",
    "amazing",
    "wonderful",
    "excited",
    "awesome",
    "fantastic",
    "blessed",
  ];
  const negativeWords = [
    "sad",
    "bad",
    "hate",
    "terrible",
    "awful",
    "depressed",
    "anxious",
    "worried",
    "stressed",
    "angry",
  ];

  const posCount = positiveWords.filter((word) => lower.includes(word)).length;
  const negCount = negativeWords.filter((word) => lower.includes(word)).length;

  if (posCount > negCount) return 0.7;
  if (negCount > posCount) return -0.7;
  return 0; // neutral
}

export function Chatbot() {
  const [messages, setMessages] = useState<
    { role: "user" | "assistant"; content: string }[]
  >([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage = { role: "user" as const, content: input };

    // Optimistic UI update
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    try {
      const res = await fetch("/api/lyra", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          history: [...messages, userMessage],
          message: userMessage.content,
        }),
      });

      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }

      const data = await res.json();
      const reply = data.reply as string;

      const moodScore = analyzeSentiment(userMessage.content);

      await addDoc(collection(db, "mood_entries"), {
        timestamp: serverTimestamp(),
        text: userMessage.content,
        sentiment: moodScore,
        sessionLength: messages.length + 1,
      });

      setMessages((prev) => [
        ...prev,
        { role: "assistant" as const, content: reply },
      ]);
    } catch (error) {
      console.error("Chat failed:", error);
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant" as const,
          content: "I ran into a technical issue. Could you try again?",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-32 left-1/2 -translate-x-1/2 w-full max-w-xl z-40">
      {/* Static card (no hover border stretching) */}
      <HoloCard className="overflow-hidden flex flex-col rounded-2xl">
        {/* Chatbox navbar – inset, curved bar */}
        <div className="px-3 pt-3">
          <div className="flex items-center justify-between rounded-2xl border border-gray-800/70 bg-black/40 px-4 py-3">
            <div className="flex items-center gap-2">
              <span className="inline-flex h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              <div className="text-xs">
                <p className="font-mono uppercase tracking-[0.25em] text-gray-400">
                  Lyra • Active
                </p>
                <p className="text-[11px] text-gray-500">
                  Deep reflection channel
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 text-[11px] text-gray-400">
              <span className="px-2 py-1 rounded-full bg-gray-900/70 border border-gray-700/70">
                Mood tracking on
              </span>
            </div>
          </div>
        </div>

        {/* Messages with scroll */}
        <div className="flex-1 max-h-[360px] overflow-y-auto p-4 space-y-4 scrollbar-thin scrollbar-thumb-gold-500 scrollbar-track-gray-900/50">
          <AnimatePresence>
            {messages.map((message, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className={cn(
                  "flex gap-3",
                  message.role === "user" ? "justify-end" : "justify-start"
                )}
              >
                <div
                  className={cn(
                    "max-w-[70%] p-3 rounded-2xl text-sm",
                    message.role === "user"
                      ? "bg-gradient-to-r from-gold-500 to-gold-600 text-black font-medium"
                      : "bg-gray-800/70 border border-gray-700/70 backdrop-blur-sm text-white"
                  )}
                >
                  {message.content}
                </div>
              </motion.div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="flex space-x-1">
                  {Array(3)
                    .fill(0)
                    .map((_, i) => (
                      <motion.div
                        key={i}
                        className="w-2 h-2 bg-gold-400 rounded-full"
                        animate={{ scale: [1, 1.5, 1] }}
                        transition={{
                          duration: 0.6,
                          repeat: Infinity,
                          delay: i * 0.2,
                        }}
                      />
                    ))}
                </div>
              </div>
            )}
          </AnimatePresence>
          <div ref={messagesEndRef} />
        </div>

        {/* Input – curved bottom edge */}
        <form
          onSubmit={handleSubmit}
          className="p-4 bg-black/60 border-t border-gray-800/80 rounded-b-2xl"
        >
          <div className="flex gap-2">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Share how you're feeling..."
              className="flex-1 bg-gray-900/70 border border-gray-700/70 rounded-xl px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-gold-500/60 backdrop-blur-sm"
              disabled={isLoading}
            />
            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              className="w-12 h-12 bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-600 hover:to-gold-700 rounded-xl flex items-center justify-center shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
                />
              </svg>
            </button>
          </div>
        </form>
      </HoloCard>
    </div>
  );
}
