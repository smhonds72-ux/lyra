"use client";

import { motion } from "framer-motion";
import { HexGrid } from "@/components/background/HexGrid";
import { PulseWave } from "@/components/background/PulseWave";
import { EchoMascot } from "@/components/EchoMascot";
import { HoloCard } from "@/components/ui/HoloCard";
import { GlitchText } from "@/components/ui/GlitchText";
import { ScrambleText } from "@/components/ui/ScrambleText";
import { MatrixPhrases, GlowingTagline } from "@/components/MatrixPhrases";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-gradient-to-br from-black via-gray-950 to-gray-900 text-white overflow-hidden">
      {/* Background layers – HexGrid must be visible */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Semi-transparent overlay so grid shows through */}
        <div className="absolute inset-0 bg-black/70" />
        <HexGrid />
        <PulseWave />
        <MatrixPhrases />
      </div>

      {/* Centered hero */}
      <div className="relative z-10 flex min-h-screen items-center justify-center px-4">
        <div className="w-full max-w-4xl mx-auto text-center space-y-10">
          {/* Brand wordmark */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
          >
            <GlitchText
              text="LYRA"
              className="text-5xl md:text-7xl font-black tracking-tight"
            />
          </motion.div>

          {/* Single-line scramble tagline */}
          <div className="space-y-4">
            <ScrambleText
              text="Emotionally Intelligent AI Companion"
              delay={400}
              className="whitespace-nowrap text-3xl md:text-5xl font-black tracking-tight bg-gradient-to-r from-gold-400 via-white to-gold-400 bg-clip-text text-transparent"
            />
            <p className="text-gray-300 max-w-2xl mx-auto text-sm md:text-base">
              Deep-listening AI that tracks your emotional patterns, helps you
              process what you feel, and reflects insights back in real time.
            </p>
          </div>

          {/* Central card */}
          <div className="max-w-2xl mx-auto">
            <HoloCard className="p-6 md:p-8" noHover>
              <div className="grid md:grid-cols-3 gap-6 items-center">
                <div className="md:col-span-2 text-left space-y-4">
                  <p className="font-mono text-[10px] tracking-[0.3em] uppercase text-gold-400">
                    Deeply personal reflections
                  </p>
                  <h2 className="text-xl md:text-2xl font-semibold">
                    From overwhelmed to understood in one session.
                  </h2>
                  <p className="text-gray-300 text-sm">
                    Lyra listens like a therapist, responds like a friend, and
                    visualizes your moods like a dashboard — all in a single
                    private space.
                  </p>
                </div>
                <div className="space-y-3">
                  <button
                    onClick={() => (window.location.href = "/session")}
                    className="w-full bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-600 hover:to-gold-700 px-4 py-3 rounded-xl font-semibold text-sm shadow-lg border border-gold-400/40"
                  >
                    Start Deep Session
                  </button>
                  <button
                    onClick={() => (window.location.href = "/insights")}
                    className="w-full bg-gray-900/60 hover:bg-gray-800/80 px-4 py-3 rounded-xl text-sm border border-gray-700/70"
                  >
                    View Mood Insights
                  </button>
                </div>
              </div>
            </HoloCard>
          </div>

          <GlowingTagline text="< emotional intelligence for everyone />" />
        </div>
      </div>

      <EchoMascot />
    </main>
  );
}


