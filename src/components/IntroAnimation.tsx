import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";

interface IntroAnimationProps {
  onComplete: () => void;
}

export default function IntroAnimation({ onComplete }: IntroAnimationProps) {
  const [stage, setStage] = useState<"dropping" | "filling" | "steaming" | "logo" | "out">("dropping");

  useEffect(() => {
    // 0s to 0.8s: Coffee drop falls
    const t1 = setTimeout(() => setStage("filling"), 800);
    // 0.8s to 1.8s: Liquid fills up, steam starts
    const t2 = setTimeout(() => setStage("steaming"), 1800);
    // 1.8s to 3.2s: Brand branding logo fades in elegantly
    const t3 = setTimeout(() => setStage("logo"), 2800);
    // 3.2s: trigger out and complete
    const t4 = setTimeout(() => {
      setStage("out");
      onComplete();
    }, 4200);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      <motion.div
        id="intro-container"
        className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#FDFBF7] text-[#4A3525]"
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.6, ease: "easeInOut" }}
      >
        {/* Floating coffee beans in background */}
        <div className="absolute inset-0 overflow-hidden opacity-5 pointer-events-none">
          <div className="absolute top-[10%] left-[15%] w-6 h-8 bg-[#4A3525] rounded-full rotate-45" />
          <div className="absolute top-[25%] right-[20%] w-8 h-10 bg-[#4A3525] rounded-full -rotate-12" />
          <div className="absolute bottom-[20%] left-[25%] w-7 h-9 bg-[#4A3525] rounded-full rotate-[60deg]" />
          <div className="absolute bottom-[10%] right-[10%] w-5 h-7 bg-[#4A3525] rounded-full -rotate-[45deg]" />
        </div>

        <div className="relative flex flex-col items-center justify-center max-w-md px-6 text-center">
          
          {/* Main Visual: Glass/Cup */}
          <div className="relative w-40 h-48 flex items-end justify-center mb-10">
            {/* The Drooping Drip */}
            {stage === "dropping" && (
              <motion.div
                initial={{ y: -160, opacity: 0, scale: 0.4 }}
                animate={{ y: 20, opacity: 1, scale: [0.4, 1, 0.8] }}
                transition={{ duration: 0.7, ease: "easeIn" }}
                className="absolute top-0 w-6 h-8 bg-[#4A3525] rounded-b-full rounded-t-lg"
                style={{
                  clipPath: "polygon(50% 0%, 100% 60%, 100% 100%, 0% 100%, 0% 60%)"
                }}
              />
            )}

            {/* Rising Steam Lines */}
            {(stage === "steaming" || stage === "logo") && (
              <div className="absolute -top-12 flex space-x-3 justify-center w-full">
                <motion.div
                  animate={{ y: [-5, -25, -20], opacity: [0, 0.7, 0] }}
                  transition={{ repeat: Infinity, duration: 2, ease: "easeInOut", delay: 0 }}
                  className="w-1.5 h-8 bg-[#2A7996]/30 rounded-full blur-[1px]"
                  style={{ borderRadius: "50%" }}
                />
                <motion.div
                  animate={{ y: [-5, -35, -20], opacity: [0, 0.8, 0] }}
                  transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut", delay: 0.3 }}
                  className="w-1.5 h-10 bg-[#4A3525]/20 rounded-full blur-[1px]"
                  style={{ borderRadius: "50%" }}
                />
                <motion.div
                  animate={{ y: [-5, -28, -20], opacity: [0, 0.6, 0] }}
                  transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut", delay: 0.6 }}
                  className="w-1.5 h-8 bg-[#2A7996]/20 rounded-full blur-[1px]"
                  style={{ borderRadius: "50%" }}
                />
              </div>
            )}

            {/* Glass Container Outer Outline */}
            <div className="absolute inset-0 border-4 border-t-0 border-[#4D382A]/70 rounded-b-3xl flex items-end overflow-hidden p-1 bg-white/10 shadow-inner">
              <div className="absolute top-2 left-0 right-0 h-1 border-t-2 border-[#4D382A]/10" />
              {/* Blue sea wave overlay on water */}
              <div className="absolute inset-x-0 bottom-0 top-0 bg-[#2A7996]/5 mix-blend-multiply pointer-events-none" />

              {/* Liquid Level */}
              <motion.div
                className="w-full bg-[#4A3525] rounded-b-2xl relative"
                initial={{ height: "0%" }}
                animate={{
                  height: stage === "dropping" ? "0%" : stage === "filling" ? "65%" : "85%"
                }}
                transition={{
                  duration: stage === "filling" ? 1.0 : 1.2,
                  ease: "easeInOut"
                }}
              >
                {/* Frothy Bubbles at Liquid Top */}
                <div className="absolute -top-1.5 inset-x-0 h-3 bg-[#E6D2C1]/90 rounded-full blur-[0.5px] flex justify-around overflow-hidden px-2">
                  <span className="w-1.5 h-1.5 bg-white rounded-full opacity-70 animate-ping" />
                  <span className="w-1 h-1 bg-white rounded-full opacity-50" />
                  <span className="w-2 h-1 bg-white rounded-full opacity-60" />
                  <span className="w-1.5 h-1.5 bg-white rounded-full opacity-80" />
                </div>
              </motion.div>
            </div>
            
            {/* Elegant glass shadow base */}
            <div className="absolute -bottom-2 w-32 h-1.5 bg-[#4A3525]/10 rounded-full blur-[1px]" />
          </div>

          {/* Typography Fades */}
          <div className="min-h-[100px] flex flex-col items-center">
            {stage === "logo" && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="space-y-2"
              >
                <h1 className="font-display text-4xl font-extrabold tracking-tight text-[#4A3525]">
                  Coffee<span className="text-[#2A7996]"> De Janeiro</span>
                </h1>
                <p className="font-sans text-sm uppercase tracking-[0.25em] text-[#856F5C]">
                  From Bean to Beach
                </p>
                <div className="flex justify-center space-x-1.5 pt-1">
                  <span className="w-2 h-2 rounded-full bg-[#4A3525]" />
                  <span className="w-2 h-2 rounded-full bg-[#E6D2C1]" />
                  <span className="w-2 h-2 rounded-full bg-[#2A7996]" />
                  <span className="w-2 h-2 rounded-full bg-[#688550]" />
                </div>
              </motion.div>
            )}

            {stage !== "logo" && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.5 }}
                exit={{ opacity: 0 }}
                className="text-xs uppercase tracking-widest font-mono text-[#856F5C]"
              >
                {stage === "dropping" ? "Dropping Fresh Extracts..." : "Brewing Your Ocean Mindset..."}
              </motion.p>
            )}
          </div>
          
          {/* Skip button for comfortable browsing */}
          <button
            onClick={onComplete}
            className="mt-6 px-4 py-1 text-xs border border-[#4A3525]/20 text-[#4A3525]/60 hover:text-[#4A3525] hover:border-[#4A3525]/50 rounded-full transition-all tracking-wider font-sans uppercase pointer-events-auto"
          >
            Skip Intro
          </button>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
