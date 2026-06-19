import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MENU_ITEMS } from "../data";
import { MenuItem } from "../types";
import { SlidersHorizontal, Flame, Compass, RefreshCw, Layers, Clock, Info } from "lucide-react";

export default function MenuSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [maxStrength, setMaxStrength] = useState<number>(5);
  const [selectedDrink, setSelectedDrink] = useState<MenuItem | null>(null);
  const [hoveredDrinkId, setHoveredDrinkId] = useState<string | null>(null);

  const categories = [
    { key: "all", label: "All Creations" },
    { key: "cold", label: "Beach Cold Brews" },
    { key: "hot", label: "Hot Specialty" },
    { key: "matcha", label: "Matcha Moment" },
    { key: "signature", label: "Our Signatures" }
  ];

  // Filtering Logic
  const filteredItems = MENU_ITEMS.filter((item) => {
    const matchesCategory = selectedCategory === "all" || item.category === selectedCategory;
    const matchesStrength = item.strength <= maxStrength;
    return matchesCategory && matchesStrength;
  });

  const resetFilters = () => {
    setSelectedCategory("all");
    setMaxStrength(5);
  };

  return (
    <section className="py-16 bg-[#FDFBF7] text-[#4A3525]">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <div className="inline-flex space-x-1.5 items-center justify-center text-xs tracking-widest uppercase text-[#2A7996] font-extrabold bg-[#2A7996]/10 px-3 py-1 rounded-full">
            <span>Specialty Craft</span>
          </div>
          <h2 className="font-display text-4xl lg:text-5xl font-extrabold text-[#4A3525]">
            Beachside Brew Menu
          </h2>
          <p className="text-sm text-[#856F5C]">
            Each drink is designed like a micro-vacation. Filter by flavor profile or slide the coffee strength meter to match your current vibe.
          </p>
        </div>

        {/* Filter Toolbar */}
        <div className="bg-[#FCFAF5] border border-[#E6D2C1] p-6 rounded-3xl mb-12 shadow-sm space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            
            {/* Category Tabs */}
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat.key}
                  onClick={() => setSelectedCategory(cat.key)}
                  className={`px-4.5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-300 transform active:scale-95 cursor-none ${
                    selectedCategory === cat.key
                      ? "bg-[#2A7996] text-[#FDFBF7] shadow-md shadow-[#2A7996]/20"
                      : "bg-[#E6D2C1]/20 hover:bg-[#E6D2C1]/50 text-[#4A3525]"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            {/* Coffee Strength Slider */}
            <div className="flex items-center space-x-4 min-w-[220px]">
              <div className="text-xs font-bold uppercase text-[#856F5C] flex items-center space-x-1">
                <SlidersHorizontal size={14} className="text-[#2A7996]" />
                <span>Max Strength:</span>
              </div>
              <input
                type="range"
                min="1"
                max="5"
                value={maxStrength}
                onChange={(e) => setMaxStrength(parseInt(e.target.value))}
                className="flex-1 accent-[#2A7996] cursor-none h-1.5 bg-[#E6D2C1] rounded-full focus:outline-none"
              />
              <span className="font-mono text-xs font-bold bg-[#4A3525] text-white px-2.5 py-0.5 rounded-full">
                {maxStrength}/5
              </span>
            </div>

          </div>

          {/* Filter Status Reset */}
          {(selectedCategory !== "all" || maxStrength < 5) && (
            <div className="flex items-center justify-between pt-2 border-t border-[#E6D2C1]/40 text-xs">
              <span className="text-[#856F5C]">
                Showing <strong className="text-[#4A3525]">{filteredItems.length}</strong> creations matching filters.
              </span>
              <button
                onClick={resetFilters}
                className="flex items-center space-x-1.5 text-[#2A7996] hover:text-[#1E5D75] font-semibold cursor-none"
              >
                <RefreshCw size={12} />
                <span>Reset Filters</span>
              </button>
            </div>
          )}
        </div>

        {/* Menu Grid */}
        <div id="menu-grid" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => {
              const isHovered = hoveredDrinkId === item.id;
              
              return (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  className="group bg-white rounded-3xl border-2 border-[#E6D2C1] shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col overflow-hidden relative"
                  onMouseEnter={() => setHoveredDrinkId(item.id)}
                  onMouseLeave={() => setHoveredDrinkId(null)}
                >
                  
                  {/* Photo Container with Custom Ripple Hover */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#E6D2C1]/20">
                    <img
                      src={item.image}
                      alt={item.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />

                    {/* Category Label Overlay */}
                    <span className="absolute top-4 left-4 bg-[#FDFBF7]/90 text-[#4A3525] text-[10px] uppercase font-bold tracking-widest px-3 py-1 rounded-full shadow-sm backdrop-blur-[2px]">
                      {item.category}
                    </span>

                    <span className="absolute bottom-4 right-4 bg-[#2A7996] text-[#FDFBF7] text-xs font-mono font-bold px-3.5 py-1 rounded-full shadow-md z-10">
                      {item.price}
                    </span>

                    {/* Splash Overlay Animation on Hover */}
                    <AnimatePresence>
                      {isHovered && (
                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="absolute inset-0 bg-[#4A3525]/35 flex flex-col justify-center items-center p-4 backdrop-blur-[1px]"
                        >
                          {/* S-curve cup ripple effect */}
                          <div className="absolute inset-x-0 bottom-0 top-[60%] overflow-hidden">
                            <motion.svg
                              viewBox="0 0 120 28"
                              className="absolute bottom-0 w-full text-[#E6D2C1]/40"
                              animate={{ x: [-100, 0, 100], y: [-2, 2, -2] }}
                              transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
                            >
                              <path d="M0 15 C 30 10, 30 20, 60 15 C 90 10, 90 20, 120 15 L 120 28 L 0 28 Z" fill="currentColor"/>
                            </motion.svg>
                          </div>

                          <span className="text-white text-xs uppercase tracking-widest font-bold mb-1">Splash Aroma</span>
                          <p className="text-white/90 text-[11px] italic text-center px-4">
                            "{item.funFact.substring(0, 75)}..."
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Body Info */}
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div className="space-y-3">
                      <h3 className="font-display text-xl font-bold text-[#4A3525] group-hover:text-[#2A7996] transition-colors">
                        {item.name}
                      </h3>
                      <p className="text-xs text-[#5C4533] line-clamp-2 leading-relaxed">
                        {item.description}
                      </p>

                      {/* Display Coffee Strength in Card */}
                      <div className="flex items-center space-x-2 pt-2">
                        <span className="text-[10px] font-bold uppercase text-[#856F5C]">Intensity:</span>
                        <div className="flex space-x-1">
                          {[1, 2, 3, 4, 5].map((s) => (
                            <span
                              key={s}
                              className={`w-2.5 h-2.5 rounded-full ${
                                s <= item.strength ? "bg-[#4A3525]" : "bg-[#E6D2C1]/40"
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="pt-5 mt-4 border-t border-[#E6D2C1]/30 flex items-center justify-between gap-2">
                      <div className="flex items-center text-[10px] text-[#856F5C] uppercase tracking-wider font-semibold">
                        <Clock size={12} className="text-[#2A7996] mr-1" />
                        <span>{item.recommendedTime.substring(0, 18)}...</span>
                      </div>

                      <button
                        onClick={() => setSelectedDrink(item)}
                        className="text-xs font-bold text-[#2A7996] group-hover:underline flex items-center space-x-1 cursor-none focus:outline-none"
                      >
                        <Info size={13} />
                        <span>Recipe Specs</span>
                      </button>
                    </div>
                  </div>

                </motion.div>
              );
            })}
          </AnimatePresence>

          {filteredItems.length === 0 && (
            <div className="col-span-full py-12 text-center space-y-4">
              <p className="text-sm text-[#856F5C]">No beach blends match your exact strength parameters currently.</p>
              <button
                onClick={resetFilters}
                className="bg-[#4A3525] text-white px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider hover:bg-[#2A7996] transition-colors cursor-none"
              >
                Reset Filter Thresholds
              </button>
            </div>
          )}
        </div>

        {/* Recipe Detail Spec Modal Overlay */}
        <AnimatePresence>
          {selectedDrink && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-[#4A3525]/60 flex items-center justify-center p-6 z-[3000] backdrop-blur-sm"
            >
              <motion.div
                initial={{ scale: 0.9, y: 30 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.9, y: 30 }}
                className="bg-[#FDFBF7] max-w-lg w-full rounded-3xl border-2 border-[#E6D2C1] shadow-2xl overflow-hidden flex flex-col relative text-[#4A3525] font-sans"
              >
                {/* Header Badge */}
                <div className="bg-[#2A7996] p-6 text-[#FDFBF7] relative">
                  <h3 className="font-display text-2xl font-bold">{selectedDrink.name}</h3>
                  <p className="text-xs uppercase tracking-widest text-[#FDFBF7]/85 mt-1">{selectedDrink.category} Brew Profile</p>
                  <button
                    onClick={() => setSelectedDrink(null)}
                    className="absolute top-4 right-4 bg-white/20 hover:bg-white/30 text-white rounded-full p-1.5 transition-colors cursor-none focus:outline-none"
                  >
                    Close
                  </button>
                </div>

                <div className="p-6 space-y-5 max-h-[400px] overflow-y-auto">
                  {/* Recipe Description */}
                  <div className="space-y-1.5">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#856F5C]">Description</span>
                    <p className="text-sm text-[#5C4533] leading-relaxed">{selectedDrink.description}</p>
                  </div>

                  {/* Ingredients Tags */}
                  <div className="space-y-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#856F5C] block">Ingredients</span>
                    <div className="flex flex-wrap gap-2">
                      {selectedDrink.ingredients.map((ing, i) => (
                        <span key={i} className="text-xs bg-[#E6D2C1]/30 text-[#4A3525] px-3 py-1 rounded-full font-medium">
                          🌱 {ing}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Strength & Drink Time */}
                  <div className="grid grid-cols-2 gap-4 pt-3 border-t border-[#E6D2C1]/45">
                    <div className="space-y-1">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#856F5C] block">Recommended Time</span>
                      <p className="text-xs font-semibold text-[#2A7996] flex items-center">
                        <Clock size={12} className="mr-1 inline" /> {selectedDrink.recommendedTime}
                      </p>
                    </div>

                    <div className="space-y-1">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#856F5C] block">Coffee Strength</span>
                      <p className="text-xs font-semibold text-[#4A3525] flex items-center">
                        🔥 Intensity {selectedDrink.strength} / 5
                      </p>
                    </div>
                  </div>

                  {/* Fun Fact Callout block */}
                  <div className="bg-[#E6D2C1]/20 p-4 rounded-2xl border-l-4 border-[#2A7996] space-y-1.5">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#2A7996] block">Beachside Fun Fact</span>
                    <p className="text-xs text-[#5C4533] leading-relaxed italic">
                      "{selectedDrink.funFact}"
                    </p>
                  </div>
                </div>

                {/* Footer close */}
                <div className="bg-[#FCFAF5] p-4 border-t border-[#E6D2C1] flex justify-end">
                  <button
                    onClick={() => setSelectedDrink(null)}
                    className="bg-[#4A3525] hover:bg-[#2A7996] text-[#FDFBF7] px-5 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-colors cursor-none"
                  >
                    Sweet! Got It
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
