"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function HoloCard({
  children,
  className,
  noHover = false,
}: {
  children: React.ReactNode;
  className?: string;
  noHover?: boolean;
}) {
  const [mousePos, setMousePos] = useState({ x: 0.5, y: 0.5 });
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!cardRef.current || noHover) return;
    const rect = cardRef.current.getBoundingClientRect();
    setMousePos({
      x: (e.clientX - rect.left) / rect.width,
      y: (e.clientY - rect.top) / rect.height,
    });
  };

  return (
    <motion.div
      ref={cardRef}
      className={cn(
        "relative p-6 rounded-2xl overflow-hidden cursor-default group",
        "bg-gray-900/40 backdrop-blur-sm border border-gray-700/50",
        className
      )}
      onMouseMove={handleMouseMove}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      style={
        !noHover
          ? {
              background: `
                radial-gradient(
                  circle at ${mousePos.x * 100}% ${mousePos.y * 100}%,
                  rgba(251, 191, 36, 0.12),
                  rgba(15, 23, 42, 0.96)
                )
              `,
            }
          : undefined
      }
    >
      {/* Outer frame */}
      <div
        className={cn(
          "absolute inset-0 rounded-2xl border transition-all duration-500 pointer-events-none",
          noHover
            ? "border-gray-700"
            : "group-hover:border-gold-500/40 border-gold-500/10"
        )}
      />

      {/* Scanning line */}
      {!noHover && (
        <motion.div
          className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500/30 to-transparent pointer-events-none"
          animate={{ top: ["0%", "100%"] }}
          transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
        />
      )}

      {/* Content */}
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
}

