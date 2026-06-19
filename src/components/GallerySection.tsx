import React, { useState, useEffect } from "react";
import { GALLERY_ITEMS } from "../data";
import { GalleryItem } from "../types";
import { Image, Eye, X, Upload, Plus, Heart, Compass, MessageCircle } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function GallerySection() {
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedImage, setSelectedImage] = useState<GalleryItem | null>(null);
  const [likes, setLikes] = useState<Record<string, number>>({});
  const [likedStatus, setLikedStatus] = useState<Record<string, boolean>>({});

  // Simulating dragging indicator
  const [dragActive, setDragActive] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("coffeedejaneiro_gallery_v1");
    if (saved) {
      try {
        setItems(JSON.parse(saved));
      } catch (e) {
        setItems(GALLERY_ITEMS);
      }
    } else {
      setItems(GALLERY_ITEMS);
      localStorage.setItem("coffeedejaneiro_gallery_v1", JSON.stringify(GALLERY_ITEMS));
    }

    // Seed mock likes
    const initialLikes: Record<string, number> = {};
    GALLERY_ITEMS.forEach((item) => {
      initialLikes[item.id] = Math.floor(Math.random() * 45) + 5;
    });
    setLikes(initialLikes);
  }, []);

  const saveItems = (updated: GalleryItem[]) => {
    setItems(updated);
    localStorage.setItem("coffeedejaneiro_gallery_v1", JSON.stringify(updated));
  };

  const categories = [
    { key: "all", label: "All Snaps" },
    { key: "coffee", label: "Aroma Coffee" },
    { key: "people", label: "People & Vibe" },
    { key: "interior", label: "The Interiors" },
    { key: "events", label: "Workshops" },
    { key: "travel", label: "Beach Inspiration" }
  ];

  const filteredItems = items.filter(
    (item) => selectedCategory === "all" || item.category === selectedCategory
  );

  const handleLike = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const hasLiked = likedStatus[id];
    setLikedStatus((prev) => ({ ...prev, [id]: !hasLiked }));
    setLikes((prev) => ({
      ...prev,
      [id]: (prev[id] || 0) + (hasLiked ? -1 : 1)
    }));
  };

  // Quick preset snapshot adder to mimic upload mechanics
  const handleAddPreset = () => {
    const presets = [
      {
        src: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80",
        alt: "Ceremonial Latte Beach Breeze client photo",
        category: "coffee" as const
      },
      {
        src: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        alt: "Lively baristas in front of Copacabana espresso machine",
        category: "people" as const
      },
      {
        src: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
        alt: "Sandy ocean sunrise waves client travel log",
        category: "travel" as const
      }
    ];

    const pick = presets[Math.floor(Math.random() * presets.length)];
    const newItem: GalleryItem = {
      id: `custom-gal-${Date.now()}`,
      src: pick.src,
      alt: pick.alt,
      category: pick.category
    };

    const newSet = [newItem, ...items];
    saveItems(newSet);
    
    // Seed likes for new item
    setLikes((p) => ({ ...p, [newItem.id]: 1 }));
  };

  return (
    <section className="py-16 bg-[#FDFBF7] text-[#4A3525]">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Gallery Intro */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <div className="inline-flex space-x-1.5 items-center bg-[#E6D2C1]/30 text-[#4A3525] px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider">
            <Image size={13} className="text-[#2A7996]" />
            <span>Visual Wall</span>
          </div>
          <h2 className="font-display text-4xl lg:text-5xl font-extrabold text-[#4A3525]">
            From Bean to Beach Gallery
          </h2>
          <p className="text-sm text-[#856F5C]">
            A live visual storyboard of our café experience. Browse through curated snapshots of micro-lots, latte designs, local nomads, and beachside wellness spaces.
          </p>
        </div>

        {/* Gallery Toolbar with Upload Vibe simulation */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
          
          {/* Category Tabs */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat.key}
                onClick={() => setSelectedCategory(cat.key)}
                className={`px-4.5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 transform active:scale-95 cursor-none ${
                    selectedCategory === cat.key
                    ? "bg-[#2A7996] text-[#FDFBF7] shadow-md shadow-[#2A7996]/20"
                    : "bg-[#E6D2C1]/20 hover:bg-[#E6D2C1]/50 text-[#4A3525]"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Interactive Upload Widget trigger */}
          <button
            onClick={handleAddPreset}
            className="bg-[#4A3525] hover:bg-[#2A7996] text-white px-5 py-3 rounded-full text-xs font-extrabold uppercase tracking-wider flex items-center space-x-2 shadow-sm shrink-0 cursor-none"
          >
            <Upload size={14} className="animate-bounce" />
            <span>Share Beach Snap</span>
          </button>

        </div>

        {/* Masonry image grid representation */}
        <div id="gallery-masonry" className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {filteredItems.map((item, idx) => {
            const hasLiked = likedStatus[item.id];
            const count = likes[item.id] || 0;

            return (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                onClick={() => setSelectedImage(item)}
                className="group relative cursor-none overflow-hidden rounded-3xl border border-[#E6D2C1] bg-[#FCFAF5] break-inside-avoid block transform transition-all duration-300 hover:shadow-lg"
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  referrerPolicy="no-referrer"
                  className="w-full object-cover rounded-3xl transition-transform duration-700 group-hover:scale-103"
                />

                {/* Cover Overlay on Hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#4A3525]/85 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-350 flex flex-col justify-end p-5">
                  <div className="space-y-2">
                    <span className="bg-[#2A7996] text-white text-[9px] font-bold uppercase tracking-widest px-2.5 py-0.5 rounded-full inline-block">
                      {item.category}
                    </span>
                    <p className="text-white text-xs font-semibold leading-relaxed">
                      {item.alt}
                    </p>

                    <div className="pt-3 border-t border-white/20 flex items-center justify-between text-white text-xs">
                      <button
                        onClick={(e) => handleLike(item.id, e)}
                        className="flex items-center space-x-1 hover:text-red-400 transition-colors cursor-none focus:outline-none"
                      >
                        <Heart size={14} className={hasLiked ? "fill-red-500 text-red-500 text-red-500 scale-110" : "text-white"} />
                        <span>{count}</span>
                      </button>

                      <span className="flex items-center space-x-1 text-[#E6D2C1] px-2 py-0.5 rounded-lg text-[10px] font-bold bg-white/10 uppercase tracking-wider">
                        <Eye size={12} />
                        <span>Zoom</span>
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {filteredItems.length === 0 && (
          <div className="py-16 text-center text-sm text-[#856F5C]">
            No snaps found under this category tab. Go ahead and add some snapshots to try!
          </div>
        )}

        {/* Fullscreen Lightbox Modal */}
        <AnimatePresence>
          {selectedImage && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-[#4A3525]/85 flex items-center justify-center p-4 z-[4000] backdrop-blur-sm"
              onClick={() => setSelectedImage(null)}
            >
              <motion.div
                initial={{ scale: 0.9 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.9 }}
                className="max-w-3xl w-full bg-transparent overflow-hidden rounded-3xl flex flex-col relative"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Image */}
                <div className="relative aspect-[4/3] max-h-[80vh] flex items-center justify-center bg-transparent">
                  <img
                    src={selectedImage.src}
                    alt={selectedImage.alt}
                    referrerPolicy="no-referrer"
                    className="max-h-full max-w-full object-contain rounded-3xl shadow-2xl border-4 border-white/10"
                  />
                  
                  {/* Close floating button */}
                  <button
                    onClick={() => setSelectedImage(null)}
                    className="absolute top-4 right-4 bg-white hover:bg-[#E6D2C1]/20 text-[#4A3525] rounded-full p-2.5 shadow-md flex items-center justify-center cursor-none focus:outline-none"
                  >
                    <X size={18} />
                  </button>
                </div>

                {/* Sub-text details footer */}
                <div className="mt-4 bg-[#FDFBF7] border border-[#E6D2C1] p-6 rounded-3xl shadow-2xl text-center space-y-2">
                  <span className="text-[10px] bg-[#2A7996] text-white px-3.5 py-1 rounded-full uppercase tracking-widest font-extrabold shadow-sm">
                    {selectedImage.category} Category
                  </span>
                  <h4 className="font-display font-bold text-base text-[#4A3525]">
                    {selectedImage.alt}
                  </h4>
                  <p className="text-xs text-[#856F5C]">
                    📍 Taken live at Av. Atlântica, 1420 - Copacabana, Rio de Janeiro
                  </p>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
