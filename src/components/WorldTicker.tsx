import React from "react";
import { WORLD_TICKER } from "../data";

export default function WorldTicker() {
  return (
    <div className="bg-[#4A3525] text-[#FDFBF7] py-6 border-y-2 border-[#E6D2C1]/30 overflow-hidden relative select-none">
      {/* Absolute faint backing tint wave mapping global coordinates */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#E6D2C1_1px,transparent_1px)] [background-size:16px_16px]" />

      <div className="flex whitespace-nowrap overflow-hidden">
        {/* Infinite loops - Doubled to ensure seamless scroll wrap */}
        <div className="animate-marquee flex items-center space-x-12 shrink-0">
          {WORLD_TICKER.map((item, idx) => (
            <div key={`loop1-${idx}`} className="flex items-center space-x-4">
              <span className="font-display font-extrabold text-2xl uppercase tracking-wider">
                {item.term}
              </span>
              <span className="font-mono text-[9px] uppercase tracking-widest text-[#E6D2C1]/60 bg-white/5 px-2.5 py-0.5 rounded-full border border-white/10">
                {item.lang}
              </span>
              <span className="text-[#2A7996] text-xl font-bold">•</span>
            </div>
          ))}
        </div>

        <div className="animate-marquee flex items-center space-x-12 shrink-0">
          {WORLD_TICKER.map((item, idx) => (
            <div key={`loop2-${idx}`} className="flex items-center space-x-4">
              <span className="font-display font-extrabold text-2xl uppercase tracking-wider">
                {item.term}
              </span>
              <span className="font-mono text-[9px] uppercase tracking-widest text-[#E6D2C1]/60 bg-white/5 px-2.5 py-0.5 rounded-full border border-white/10">
                {item.lang}
              </span>
              <span className="text-[#2A7996] text-xl font-bold">•</span>
            </div>
          ))}
        </div>

        <div className="animate-marquee flex items-center space-x-12 shrink-0">
          {WORLD_TICKER.map((item, idx) => (
            <div key={`loop3-${idx}`} className="flex items-center space-x-4">
              <span className="font-display font-extrabold text-2xl uppercase tracking-wider">
                {item.term}
              </span>
              <span className="font-mono text-[9px] uppercase tracking-widest text-[#E6D2C1]/60 bg-white/5 px-2.5 py-0.5 rounded-full border border-white/10">
                {item.lang}
              </span>
              <span className="text-[#2A7996] text-xl font-bold">•</span>
            </div>
          ))}
        </div>
      </div>
      
      {/* Animated continuous slide style rules injected directly into head if needed */}
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-33.333%); }
        }
        .animate-marquee {
          animation: marquee 35s linear infinite;
        }
      `}</style>
    </div>
  );
}
