"use client";
import { motion } from "framer-motion";

type EchoPose = "idle" | "waving" | "thinking" | "happy" | "floating";

type EchoProps = {
  pose?: EchoPose;
  emotion?: "neutral" | "happy" | "sad" | "anxious";
  size?: number;
  showTrail?: boolean;
  onClick?: () => void;
};

const poseVariants: Record<EchoPose, any> = {
  idle: {
    y: [0, -6, 0],
    rotate: [0, 1.5, 0, -1.5, 0],
    transition: { duration: 3, repeat: Infinity, ease: "easeInOut" }
  },
  waving: {
    rotate: [0, -10, 10, -10, 0],
    y: [-2, 0],
    transition: { duration: 1.2, repeat: 2, ease: "easeInOut" }
  },
  thinking: {
    rotate: [0, 2, -2, 0],
    y: [0, -4, 0],
    transition: { duration: 2, repeat: Infinity, ease: "easeInOut" }
  },
  happy: {
    scale: [1, 1.08, 1],
    y: [-2, -6, -2],
    transition: { duration: 0.8, ease: "easeOut" }
  },
  floating: {
    y: [0, -8, 0],
    transition: { duration: 4, repeat: Infinity, ease: "easeInOut" }
  }
};

export function Echo({
  pose = "idle",
  emotion = "neutral",
  size = 80,
  showTrail = false,
  onClick,
}: EchoProps) {
  const isHappy = emotion === "happy";
  const isSad = emotion === "sad";

  return (
    <motion.div
      style={{ width: size, height: size }}
      className="relative cursor-pointer"
      variants={poseVariants}
      animate={pose}
      whileHover={{ scale: 1.08 }}
      onClick={onClick}
    >
      {/* Body */}
      <motion.div
        className="w-full h-full rounded-full bg-gradient-to-br from-amber-400 via-gold-500 to-amber-600 shadow-[0_12px_40px_rgba(251,191,36,0.4)] border-4 border-gold-500/30"
        animate={{
          boxShadow: isHappy
            ? "0 0 30px rgba(255,229,118,0.7)"
            : isSad
            ? "0 8px 24px rgba(55,65,81,0.7)"
            : "0 12px 40px rgba(251,191,36,0.4)"
        }}
        transition={{ duration: 0.3, ease: "easeOut" }}
      >
        {/* Face */}
        <div className="absolute inset-[20%] flex flex-col items-center justify-center">
          {/* Eyes */}
          <div className="flex gap-2 mb-1.5">
            <motion.div
              className="w-2.5 h-2.5 bg-gray-900 rounded-full shadow-inner"
              animate={{
                y: isSad ? 0.8 : 0,
                scaleY: isSad ? 1.2 : 1,
                scaleX: isHappy ? 1.05 : 1
              }}
              transition={{ duration: 0.25, ease: "easeInOut" }}
            />
            <motion.div
              className="w-2.5 h-2.5 bg-gray-900 rounded-full shadow-inner"
              animate={{
                y: isSad ? 0.8 : 0,
                scaleY: isSad ? 1.2 : 1,
                scaleX: isHappy ? 1.05 : 1
              }}
              transition={{ duration: 0.25, ease: "easeInOut", delay: 0.05 }}
            />
          </div>

          {/* Mouth: simple curved black line */}
          <div className="h-3 flex items-center justify-center">
            <motion.svg
              width="22"
              height="10"
              viewBox="0 0 22 10"
              className="overflow-visible"
            >
              <motion.path
                // happy: deeper curve, sad: inverted, neutral: slight curve
                d={
                  isSad
                    ? "M 3 7 Q 11 3 19 7"  // frown
                    : isHappy
                    ? "M 3 3 Q 11 7 19 3"  // smile
                    : "M 4 4.5 Q 11 6 18 4.5" // neutral-soft
                }
                fill="transparent"
                stroke="black"
                strokeWidth="4"
                strokeLinecap="round"
                initial={false}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
              />
            </motion.svg>
          </div>
        </div>

        {/* Glow ring */}
        <motion.div
          className="absolute inset-0 rounded-full bg-gradient-to-r from-yellow-400/20 via-transparent to-yellow-400/20 blur-xl"
          animate={{
            scale: [1, 1.04, 1],
            opacity: isHappy ? 0.8 : isSad ? 0.4 : 0.5
          }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>

      {showTrail && (
        <motion.div
          className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-gold-400 rounded-full opacity-70"
          animate={{ scale: [0.8, 1.4, 0.8], opacity: [0.7, 1, 0] }}
          transition={{ duration: 1.2, repeat: Infinity }}
        />
      )}
    </motion.div>
  );
}


