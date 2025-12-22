"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useIdle } from "react-use";
import { Echo } from "./Echo";
import { useInView } from "react-intersection-observer";

const prompts: string[] = [
  "Grounding tool: name 3 things you can see, 2 you can touch, 1 you can hear.",
  "Mini-lesson: thoughts are not facts. Notice one thought and gently question it.",
  "Quick check-in: what emotion feels loudest right now?",
  "Tiny self-kindness prompt: what would you say to a friend feeling like you do today?",
  "Try box breathing: inhale 4, hold 4, exhale 4, hold 4. Repeat a few rounds.",
  "Notice one thing that went okay today, even if it feels small.",
  "Skill: label your emotion in one word. Naming it often softens it.",
  "Ask yourself: what is one thing that is in your control right now?",
  "CBT tip: look for evidence for and against the thought worrying you.",
  "If your body could talk, what would it say it needs—rest, water, food, movement?",
  "Try a micro-pause: close your eyes for 10 seconds and feel your feet on the ground.",
  "You are allowed to take up space, even when you are not 'at your best'.",
  "Notice your self-talk. Would you say those words to someone you care about?",
  "Skill: write down one worry, then one compassionate response to it.",
  "You don't have to fix everything today. What is one tiny next step only?",
  "If you feel overwhelmed, shrink the task to something you can finish in 5 minutes.",
  "Try this reframe: from 'I failed' to 'I'm still learning and adjusting.'",
  "Your feelings are valid even if others don't fully understand them.",
  "Check your shoulders and jaw. Can you soften them just a little right now?",
  "Boundaries are acts of self-respect, not selfishness.",
  "Name one person, place, or thing that helps you feel a bit safer.",
  "It's okay to rest before you feel completely burned out.",
  "Ask: what story am I telling myself about this situation? Is there another angle?",
  "You don't have to earn your right to slow down or breathe.",
  "Try a gratitude micro-list: 3 things you are glad exist, no matter how small.",
  "Notice one emotion you've been avoiding. Gently write a sentence to it.",
  "Skill: when a thought loops, imagine placing it on a cloud and letting it drift by.",
  "Your worth is not defined by your productivity today.",
  "If anxiety could be turned into a message, what might it be trying to protect you from?",
  "Take one slow, intentional breath right now. In through the nose, out through the mouth."
];

type EchoPose = "idle" | "waving" | "thinking" | "happy";

export function EchoMascot() {
  const [showPrompt, setShowPrompt] = useState(false);
  const [currentPrompt, setCurrentPrompt] = useState("");
  const [currentPose, setCurrentPose] = useState<EchoPose>("idle");

  const isIdle = useIdle(30000);
  const { ref, inView } = useInView({ threshold: 0.3 });

  // periodic prompts → thinking pose
  useEffect(() => {
    let hideTimeout: ReturnType<typeof setTimeout> | null = null;

    const showRandomPrompt = () => {
      const next = prompts[Math.floor(Math.random() * prompts.length)];
      setCurrentPrompt(next);
      setShowPrompt(true);
      setCurrentPose("thinking");

      if (hideTimeout) clearTimeout(hideTimeout);
      hideTimeout = setTimeout(() => {
        setShowPrompt(false);
        setCurrentPose("idle");
      }, 5000);
    };

    const initial = setTimeout(showRandomPrompt, 2000);
    const interval = setInterval(showRandomPrompt, 15000);

    return () => {
      clearTimeout(initial);
      clearInterval(interval);
      if (hideTimeout) clearTimeout(hideTimeout);
    };
  }, []);

  // extra idle-triggered prompt
  useEffect(() => {
    if (isIdle && !showPrompt) {
      const next = prompts[Math.floor(Math.random() * prompts.length)];
      setCurrentPrompt(next);
      setShowPrompt(true);
      setCurrentPose("thinking");

      const t = setTimeout(() => {
        setShowPrompt(false);
        setCurrentPose("idle");
      }, 5000);

      return () => clearTimeout(t);
    }
  }, [isIdle, showPrompt]);

  // scroll into view → brief wave
  useEffect(() => {
    if (inView) {
      setCurrentPose("waving");
      const t = setTimeout(() => setCurrentPose("idle"), 1500);
      return () => clearTimeout(t);
    }
  }, [inView]);

  // clicking Echo → happy burst + navigate
  const handleClick = () => {
    setCurrentPose("happy");
    setTimeout(() => setCurrentPose("idle"), 800);
    window.location.href = '/session';
  };

  return (
    <motion.div
      ref={ref}
      className="fixed bottom-8 right-8 z-50"
      initial={{ scale: 0, y: 20, opacity: 0 }}
      animate={{ scale: 1, y: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 280, damping: 20 }}
    >
      <Echo
        pose={currentPose}
        size={80}
        showTrail={showPrompt}
        onClick={handleClick}
      />

      <AnimatePresence>
        {showPrompt && currentPrompt && (
          <motion.div
            className="absolute -top-28 right-0 w-[280px] max-w-[70vw]"
            initial={{ opacity: 0, scale: 0.9, y: 10, x: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0, x: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 10, x: 10 }}
            transition={{ duration: 0.25 }}
          >
            <div className="relative rounded-2xl bg-gray-900/85 backdrop-blur-md border border-gold-500/40 overflow-hidden shadow-[0_18px_45px_rgba(0,0,0,0.55)]">
              <div className="absolute inset-0 rounded-2xl border border-gold-500/20 pointer-events-none" />
              <div className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-400/40 to-transparent top-0" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(251,191,36,0.15),_transparent_55%)] pointer-events-none" />
              <div className="relative px-4 py-3 text-xs text-white font-medium">
                {currentPrompt}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
