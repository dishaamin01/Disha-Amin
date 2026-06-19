import React, { useState, useEffect } from "react";
import { Coffee, Menu, X, Globe, MapPin, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export default function Navbar({ activeTab, setActiveTab }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const tabs = [
    { key: "home", label: "Home" },
    { key: "story", label: "Our Story" },
    { key: "menu", label: "Menu" },
    { key: "team", label: "Meet The Team" },
    { key: "culture", label: "Coffee Culture" },
    { key: "reviews", label: "Reviews" },
    { key: "gallery", label: "Gallery" },
    { key: "contact", label: "Contact Us" }
  ];

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleTabChange = (key: string) => {
    setActiveTab(key);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-[1000] transition-all duration-300 font-sans ${
        scrolled
          ? "bg-[#FDFBF7]/90 backdrop-blur-md shadow-md border-b border-[#E6D2C1] py-3.5"
          : "bg-[#FDFBF7] border-b border-[#E6D2C1]/30 py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        
        {/* Brand identity: Coffee De Janeiro */}
        <div
          onClick={() => handleTabChange("home")}
          className="flex items-center space-x-2 bg-transparent border-0 select-none cursor-none focus:outline-none"
        >
          <div className="bg-[#4A3525] p-2 rounded-xl text-white shadow-md flex items-center justify-center">
            <Coffee size={20} className="transform -rotate-12 hover:rotate-12 transition-transform" />
          </div>
          <div>
            <h1 className="font-display font-extrabold text-lg md:text-xl text-[#4A3525] tracking-tight leading-none uppercase">
              Coffee<span className="text-[#2A7996]"> De Janeiro</span>
            </h1>
            <p className="text-[9px] uppercase tracking-[0.25em] text-[#856F5C] font-semibold mt-0.5">
              From Bean to Beach
            </p>
          </div>
        </div>

        {/* Desktop Navbar Menu Links */}
        <nav className="hidden lg:flex items-center space-x-1.5 bg-[#E6D2C1]/15 border border-[#E6D2C1]/40 px-3 py-1.5 rounded-full">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                onClick={() => handleTabChange(tab.key)}
                className={`px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider rounded-full transition-all duration-300 relative cursor-none ${
                  isActive
                    ? "text-[#FDFBF7] bg-[#4A3525]"
                    : "text-[#4A3525]/70 hover:text-[#4A3525] hover:bg-[#E6D2C1]/30"
                }`}
              >
                {/* Active Dot indicator */}
                {isActive && (
                  <motion.span
                    layoutId="navbar-selector-pill"
                    className="absolute inset-0 bg-[#4A3525] rounded-full -z-10"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Dynamic Reservation / Vibe quick Indicator */}
        <div className="hidden lg:flex items-center space-x-3 text-xs">
          <div className="flex items-center bg-[#688550]/15 text-[#5C7E4B] border border-[#688550]/25 px-3 py-1 rounded-full font-bold uppercase tracking-wider">
            <span className="w-1.5 h-1.5 bg-green-500 rounded-full mr-2 animate-pulse" />
            <span>Café Open Daily</span>
          </div>
        </div>

        {/* Mobile menu hamburger toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden p-2 text-[#4A3525] hover:bg-[#E6D2C1]/30 rounded-xl transition-colors cursor-none focus:outline-none"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

      </div>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="absolute top-full left-0 right-0 bg-[#FDFBF7] border-b-2 border-[#E6D2C1] shadow-2xl flex flex-col p-6 z-50 lg:hidden space-y-4"
          >
            <div className="flex flex-col space-y-2">
              {tabs.map((tab) => {
                const isActive = activeTab === tab.key;
                return (
                  <button
                    key={tab.key}
                    onClick={() => handleTabChange(tab.key)}
                    className={`w-full py-2.5 px-4 text-xs font-bold uppercase tracking-widest text-left rounded-xl transition-all cursor-none ${
                        isActive
                        ? "bg-[#2A7996] text-[#FDFBF7] font-black"
                        : "bg-[#E6D2C1]/15 text-[#4A3525] hover:bg-[#E6D2C1]/35 animate-hover"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Mobile Utility Footer info */}
            <div className="p-4 border-t border-[#E6D2C1]/40 flex flex-col space-y-2 text-xs text-[#856F5C]">
              <div className="flex items-center space-x-2">
                <MapPin size={14} className="text-[#2A7996]" />
                <span>Av. Atlântica, 1420 - Copacabana, Rio</span>
              </div>
              <div className="flex items-center space-x-2">
                <Globe size={14} className="text-[#688550]" />
                <span>Open daily from 7:00 AM – 8:00 PM</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
