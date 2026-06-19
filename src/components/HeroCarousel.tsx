import React, { useState, useEffect } from "react";
import { HERO_SLIDES } from "../data";
import { motion, AnimatePresence } from "motion/react";
import { ArrowLeft, ArrowRight, Sunset, Coffee, Code, Compass } from "lucide-react";

interface HeroCarouselProps {
  onExploreMenu: () => void;
  onVisitUs: () => void;
}

export default function HeroCarousel({ onExploreMenu, onVisitUs }: HeroCarouselProps) {
  const [current, setCurrent] = useState(0);

  // Auto-play the hero carousel
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);
    return () => clearInterval(timer);
  }, []);

  const handleNext = () => {
    setCurrent((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const handlePrev = () => {
    setCurrent((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  return (
    <div className="relative w-full h-[620px] md:h-[680px] bg-neutral-900 overflow-hidden font-sans">
      {/* 1. Immersive Slide Carousel Layer */}
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="absolute inset-0"
        >
          {/* Main Visual Photo with nice soft cover shade */}
          <div className="absolute inset-0 bg-[#4A3525]/35 mix-blend-multiply z-10" />
          <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent to-black/10 z-15" />
          
          <img
            src={HERO_SLIDES[current].image}
            alt={HERO_SLIDES[current].title}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center transform scale-103 transition-transform duration-[5500ms]"
          />

          {/* 2. Text layout content centered */}
          <div className="absolute inset-0 z-20 flex flex-col justify-center max-w-5xl mx-auto px-6 md:px-12 text-white text-left">
            <div className="max-w-2xl space-y-6">
              
              {/* Badge */}
              <motion.span
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="inline-flex items-center space-x-1.5 bg-[#2A7996] text-white text-[10px] uppercase tracking-widest font-extrabold px-3.5 py-1.5 rounded-full shadow-sm"
              >
                <Compass size={12} className="animate-spin-slow text-[#E6D2C1]" />
                <span>{HERO_SLIDES[current].badge}</span>
              </motion.span>

              {/* Title & Slogan */}
              <motion.h1
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="font-display text-4xl sm:text-5xl md:text-6xl font-black tracking-tight leading-tight uppercase"
              >
                {HERO_SLIDES[current].title === "Sip Ocean Breezes" ? (
                  <>Sip <span className="text-[#2A7996] drop-shadow-sm font-light italic">Ocean</span> Breezes</>
                ) : HERO_SLIDES[current].title === "Our Matcha Sanctuary" ? (
                  <>Our <span className="text-[#688550] drop-shadow-sm font-light italic">Matcha</span> Sanctuary</>
                ) : (
                  HERO_SLIDES[current].title
                )}
              </motion.h1>

              {/* Description */}
              <motion.p
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="text-sm md:text-base text-white/90 leading-relaxed max-w-xl"
              >
                {HERO_SLIDES[current].description}
              </motion.p>

              {/* CTA Triggers */}
              <motion.div
                initial={{ y: 25, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="flex flex-wrap gap-4 pt-2"
              >
                <button
                  onClick={onExploreMenu}
                  className="bg-[#2A7996] hover:bg-[#1E5D75] text-white px-7 py-3.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all transform hover:scale-105 active:scale-95 shadow-lg shadow-[#2A7996]/30 cursor-none"
                >
                  Explore Our Menu
                </button>
                <button
                  onClick={onVisitUs}
                  className="bg-[#FDFBF7] text-[#4A3525] hover:bg-[#E6D2C1] px-7 py-3.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all transform hover:scale-105 active:scale-95 shadow-lg border border-[#E6D2C1]/40 cursor-none"
                >
                  Visit Us
                </button>
              </motion.div>

            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* 3. Navigation Controls Arrow Hooks */}
      <button
        onClick={handlePrev}
        className="absolute left-6 top-1/2 -translate-y-1/2 z-30 bg-black/15 hover:bg-black/30 text-white rounded-full p-3 transition-colors border border-white/10 flex items-center justify-center cursor-none focus:outline-none"
      >
        <ArrowLeft size={18} />
      </button>

      <button
        onClick={handleNext}
        className="absolute right-6 top-1/2 -translate-y-1/2 z-30 bg-black/15 hover:bg-black/30 text-white rounded-full p-3 transition-colors border border-white/10 flex items-center justify-center cursor-none focus:outline-none"
      >
        <ArrowRight size={18} />
      </button>

      {/* 4. Timeline Slides dots and progress bars */}
      <div className="absolute bottom-8 left-6 md:left-12 z-30 flex space-x-2.5">
        {HERO_SLIDES.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrent(idx)}
            className="flex items-center space-x-1.5 focus:outline-none cursor-none group"
          >
            <div
              className={`h-2 rounded-full transition-all duration-500 bg-white ${
                current === idx ? "w-8 opacity-100" : "w-2.5 opacity-40 group-hover:opacity-75"
              }`}
            />
          </button>
        ))}
      </div>
      
    </div>
  );
}
