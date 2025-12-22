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

function analyzeSentiment(text: string): number {
  const lower = text.toLowerCase();
  const positiveWords = ["happy", "great", "good", "love", "amazing", "wonderful", "excited", "awesome", "fantastic", "blessed"];
  const negativeWords = ["sad", "bad", "hate", "terrible", "awful", "depressed", "anxious", "worried", "stressed", "angry"];

  const posCount = positiveWords.filter((word) => lower.includes(word)).length;
  const negCount = negativeWords.filter((word) => lower.includes(word)).length;

  if (posCount > negCount) return 0.7;
  if (negCount > posCount) return -0.7;
  return 0;
}

export function Chatbot() {
  const [messages, setMessages] = useState<
    { role: "user" | "assistant"; content: string; isMirror?: boolean; perspective?: string; id: string }[]
  >([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showEmpathyMirror, setShowEmpathyMirror] = useState(false);
  const [lastUserMessage, setLastUserMessage] = useState("");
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

    const userMessageId = `user-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    const userMessage = { 
      role: "user" as const, 
      content: input,
      id: userMessageId 
    };
    setLastUserMessage(input);

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    try {
      // ✅ PERFECT FIX: Strip ALL extra properties for Groq API
      const historyForAPI: { role: "user" | "assistant"; content: string }[] = messages
        .map(({ id, isMirror, perspective, ...msg }) => msg as { role: "user" | "assistant"; content: string })
        .concat({ role: "user" as const, content: input });

      const res = await fetch("/api/lyra", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          history: historyForAPI,
          message: input,
          perspective: null,
        }),
      });

      if (!res.ok) {
        const errorText = await res.text();
        console.error("API Error:", errorText);
        throw new Error(`Server error: ${res.status}`);
      }

      const data = await res.json();
      const reply = data.reply as string || "No response received";

      // Sentiment analysis
      const moodScore = analyzeSentiment(input);

      await addDoc(collection(db, "mood_entries"), {
        timestamp: serverTimestamp(),
        text: input,
        sentiment: moodScore,
        sessionLength: messages.length + 1,
      });

      setMessages((prev) => [...prev, { 
        role: "assistant" as const, 
        content: reply,
        id: `assistant-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
      }]);
    } catch (error) {
      console.error("Chat failed:", error);
      setMessages((prev) => [...prev, { 
        role: "assistant" as const, 
        content: "Sorry, I'm having trouble connecting. Try again?",
        id: `error-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleEmpathyMirror = async (perspective: string) => {
    setIsLoading(true);
    setShowEmpathyMirror(false);
    
    try {
      const res = await fetch("/api/lyra", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          history: [],
          message: lastUserMessage,
          perspective,
        }),
      });

      if (!res.ok) {
        const errorText = await res.text();
        console.error("Mirror API Error:", errorText);
        throw new Error(`Server error: ${res.status}`);
      }

      const data = await res.json();
      const mirrorReply = data.reply as string || "No response received";

      setMessages((prev) => [...prev, {
        role: "assistant" as const,
        content: mirrorReply,
        isMirror: true,
        perspective: perspective.replace(/-/g, " "),
        id: `mirror-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
      }]);
    } catch (error) {
      console.error("Mirror failed:", error);
      setMessages((prev) => [...prev, {
        role: "assistant" as const,
        content: "Couldn't reflect that perspective right now. Try again?",
        id: `mirror-error-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-32 left-1/2 -translate-x-1/2 w-full max-w-xl z-40">
      <HoloCard className="overflow-hidden flex flex-col rounded-2xl max-h-[70vh]">
        {/* Navbar */}
        <div className="px-3 pt-3">
          <div className="flex items-center justify-between rounded-2xl border border-gray-800/70 bg-black/40 px-4 py-3">
            <div className="flex items-center gap-2">
              <span className="inline-flex h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              <div className="text-xs">
                <p className="font-mono uppercase tracking-[0.25em] text-gray-400">Lyra • Active</p>
                <p className="text-[11px] text-gray-500">Deep reflection channel</p>
              </div>
            </div>
            <div className="flex items-center gap-2 text-[11px] text-gray-400">
              <span className="px-2 py-1 rounded-full bg-gray-900/70 border border-gray-700/70">Mood tracking on</span>
            </div>
          </div>
        </div>

        {/* Messages Container */}
        <div className="flex-1 max-h-[360px] overflow-y-auto p-4 space-y-4 scrollbar-thin scrollbar-thumb-gold-500 scrollbar-track-gray-900/50">
          {/* ONLY messages inside AnimatePresence */}
          <AnimatePresence>
            {messages.map((message) => (
              <motion.div
                key={message.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className={cn(
                  "flex gap-3",
                  message.role === "user" ? "justify-end" : "justify-start"
                )}
              >
                {message.role === "assistant" && message.isMirror ? (
                  <div className="max-w-[85%] space-y-3 p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-2 h-2 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full animate-pulse" />
                      <span className="text-xs font-bold uppercase tracking-wide text-purple-300">
                        🪞 {message.perspective} perspective
                      </span>
                    </div>
                    <div className="space-y-3 bg-gradient-to-br from-purple-500/10 to-pink-500/10 border border-purple-500/30 rounded-2xl p-4 backdrop-blur-sm">
                      <div className="font-medium text-sm text-gray-300">
                        <span className="text-white font-bold">What you expressed:</span><br/>
                        <span className="italic text-gray-400 mt-1 block">"{lastUserMessage}"</span>
                      </div>
                      <div className="font-medium text-sm text-white">
                        <span className="font-bold block mb-1">How {message.perspective?.toLowerCase()} sees it:</span>
                        {message.content}
                      </div>
                    </div>
                  </div>
                ) : (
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
                )}
              </motion.div>
            ))}
          </AnimatePresence>

          {/* Loading dots OUTSIDE AnimatePresence */}
          {isLoading && (
            <div className="flex justify-start p-3">
              <div className="flex space-x-1">
                {Array(3)
                  .fill(0)
                  .map((_, i) => (
                    <motion.div
                      key={`dot-${i}`}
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

          {/* Empathy Mirror Button OUTSIDE AnimatePresence */}
          {lastUserMessage && !showEmpathyMirror && messages.length > 0 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="p-4 pt-0"
            >
              <button
                onClick={() => setShowEmpathyMirror(true)}
                className="w-full py-2 px-4 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-medium rounded-xl border border-purple-500/50 text-sm transition-all duration-200 flex items-center justify-center gap-2 shadow-lg"
              >
                🪞 See this through another perspective
              </button>
            </motion.div>
          )}

          {/* Empathy Mirror Selector OUTSIDE AnimatePresence */}
          {showEmpathyMirror && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="p-3 border-t border-purple-500/30 bg-gradient-to-r from-purple-500/5 to-pink-500/5 rounded-xl mt-2 mb-2"
            >
              <div className="text-xs font-bold text-purple-300 uppercase tracking-wide mb-3 flex items-center gap-2">
                <div className="w-2 h-2 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full animate-pulse" />
                Choose a perspective
              </div>
              <div className="grid grid-cols-1 gap-2 max-h-32 overflow-y-auto">
                {[
                  { id: "future-you", label: "Future You", desc: "One year from now" },
                  { id: "someone-who-cares", label: "Someone Who Cares", desc: "A supportive friend" },
                  { id: "peer-path", label: "A Peer on Your Path", desc: "Walking similar struggles" },
                ].map(({ id, label, desc }) => (
                  <motion.button
                    key={id}
                    onClick={() => handleEmpathyMirror(id)}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="flex items-start gap-2 p-3 bg-white/5 hover:bg-white/10 border border-white/20 rounded-lg text-left transition-all duration-200 group text-xs"
                  >
                    <div className="w-1.5 h-1.5 bg-purple-400 rounded-full mt-1 flex-shrink-0 opacity-70 group-hover:opacity-100" />
                    <div>
                      <div className="font-bold text-white">{label}</div>
                      <div className="text-gray-400 group-hover:text-gray-200">{desc}</div>
                    </div>
                  </motion.button>
                ))}
              </div>
              <button
                onClick={() => setShowEmpathyMirror(false)}
                className="mt-2 w-full py-1.5 text-xs text-gray-400 hover:text-white transition-colors border-t border-gray-700/50 pt-2"
              >
                Cancel
              </button>
            </motion.div>
          )}
          
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <form onSubmit={handleSubmit} className="p-4 bg-black/60 border-t border-gray-800/80 rounded-b-2xl">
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
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
              </svg>
            </button>
          </div>
        </form>
      </HoloCard>
    </div>
  );
}

