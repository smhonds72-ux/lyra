"use client";
import { Chatbot } from "@/components/Chatbot";
import { Echo } from "@/components/Echo";
import { motion } from "framer-motion";
import { HexGrid } from "@/components/background/HexGrid";
import { PulseWave } from "@/components/background/PulseWave";

export default function SessionPage() {
  return (
    <div className="relative h-screen w-screen overflow-hidden bg-gradient-to-br from-gray-950 via-gray-950/20 to-gray-900 text-white">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <HexGrid />
        <PulseWave />
      </div>

      {/* Foreground layout */}
      <main className="relative z-20 flex h-full w-full flex-col">
        {/* Header */}
        <header className="px-8 pt-8 pb-6 backdrop-blur-md border-b border-gold-500/20 shrink-0">
          <div className="max-w-4xl mx-auto flex items-center justify-between">
            <div className="space-y-1">
              <p className="text-xs uppercase tracking-wider text-gold-400 font-mono">
                LYRA • deep session
              </p>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-white to-gray-200 bg-clip-text text-transparent">
                Private reflection space
              </h1>
            </div>
            <a
              href="/"
              className="group text-xs px-4 py-2 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl hover:bg-gold-500/10 hover:border-gold-400/50 transition-all duration-300 flex items-center gap-2"
            >
              <span>← Home</span>
            </a>
          </div>
        </header>

        {/* Chat area – simple */}
        <section className="flex-1 flex justify-center px-4 py-4">
          <div className="w-full max-w-2xl">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
            >
              <Chatbot />
            </motion.div>
          </div>
        </section>

        {/* Floating Echo */}
        <div className="fixed bottom-8 right-8 z-30">
          <Echo pose="floating" size={90} emotion="neutral" />
        </div>
      </main>
    </div>
  );
}
