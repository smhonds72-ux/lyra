"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function GlitchText({ text, className }: { text: string; className?: string }) {
  const [glitch, setGlitch] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setGlitch(true);
      setTimeout(() => setGlitch(false), 200);
    }, 4000 + Math.random() * 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className={cn("relative inline-block font-mono text-xl md:text-2xl tracking-wider", className)}>
      <AnimatePresence>
        {glitch && (
          <>
            <motion.span
              className="absolute inset-0 opacity-60 text-gold-400"
              initial={{ x: 0 }}
              animate={{ x: [-2, 2, -1, 1, 0] }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              style={{ clipPath: "inset(10% 0 60% 0)" }}
            >
              {text}
            </motion.span>
            <motion.span
              className="absolute inset-0 opacity-40 text-white"
              initial={{ x: 0 }}
              animate={{ x: [2, -2, 1, -1, 0] }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              style={{ clipPath: "inset(50% 0 20% 0)" }}
            >
              {text}
            </motion.span>
          </>
        )}
      </AnimatePresence>

      <motion.span
        className="block text-white font-bold"
        animate={glitch ? {
          x: [0, -1, 1, -1, 1, 0],
          skewX: [0, -2, 2, 0],
        } : {}}
        transition={{ duration: 0.15 }}
      >
        {text}
      </motion.span>
    </div>
  );
}
