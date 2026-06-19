import React, { useState, useEffect, useRef } from "react";
import { INITIAL_REVIEWS } from "../data";
import { Review } from "../types";
import { Star, MessageSquare, Quote, PenTool, CheckCircle, RefreshCw } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function ReviewsSection() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [activeSlide, setActiveSlide] = useState(0);
  const [formOpen, setFormOpen] = useState(false);

  // Form states
  const [newName, setNewName] = useState("");
  const [newRating, setNewRating] = useState(5);
  const [newText, setNewText] = useState("");
  const [newTag, setNewTag] = useState("Local Regular");
  const [isSuccess, setIsSuccess] = useState(false);

  const carouselRef = useRef<HTMLDivElement>(null);

  // Load reviews from LocalStorage or default to INITIAL_REVIEWS
  useEffect(() => {
    const saved = localStorage.getItem("coffeedejaneiro_reviews_v1");
    if (saved) {
      try {
        setReviews(JSON.parse(saved));
      } catch (e) {
        setReviews(INITIAL_REVIEWS);
      }
    } else {
      setReviews(INITIAL_REVIEWS);
      localStorage.setItem("coffeedejaneiro_reviews_v1", JSON.stringify(INITIAL_REVIEWS));
    }
  }, []);

  // Sync reviews to local storage when changed
  const saveReviews = (updated: Review[]) => {
    setReviews(updated);
    localStorage.setItem("coffeedejaneiro_reviews_v1", JSON.stringify(updated));
  };

  // Auto-scroll the review carousel every 4 seconds
  useEffect(() => {
    if (reviews.length === 0) return;
    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % reviews.length);
    }, 4500);
    return () => clearInterval(interval);
  }, [reviews]);

  const handleNext = () => {
    setActiveSlide((prev) => (prev + 1) % reviews.length);
  };

  const handlePrev = () => {
    setActiveSlide((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim() || !newText.trim()) return;

    const randomAvatars = [
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80",
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=150&q=80",
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=150&q=80",
      "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=150&q=80"
    ];
    const randomAvatar = randomAvatars[Math.floor(Math.random() * randomAvatars.length)];

    const addedReview: Review = {
      id: `custom-rev-${Date.now()}`,
      name: newName,
      rating: newRating,
      text: newText,
      date: new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" }),
      avatar: randomAvatar,
      tag: newTag
    };

    const newSet = [addedReview, ...reviews];
    saveReviews(newSet);

    // reset fields
    setNewName("");
    setNewRating(5);
    setNewText("");
    setNewTag("Local Regular");
    setIsSuccess(true);
    setTimeout(() => {
      setIsSuccess(false);
      setFormOpen(false);
    }, 2000);
  };

  const resetAllReviews = () => {
    saveReviews(INITIAL_REVIEWS);
    setActiveSlide(0);
  };

  return (
    <section className="py-16 bg-[#FCFAF5] text-[#4A3525]">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <div className="inline-flex space-x-1.5 items-center bg-[#E1D1C1]/50 text-[#4A3525] px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider">
            <MessageSquare size={13} className="text-[#2A7996]" />
            <span>Customer Praise</span>
          </div>
          <h2 className="font-display text-4xl lg:text-5xl font-extrabold text-[#4A3525]">
            Loved by Nomads & Locals
          </h2>
          <p className="text-sm text-[#856F5C]">
            Inspired by specialty coffee culture globally. Read genuine reviews left by remote workers, beach surfers, and coffee purists alike.
          </p>
        </div>

        {/* 1. Main Interactive Auto-scrolling Card Carousel */}
        {reviews.length > 0 && (
          <div className="relative max-w-3xl mx-auto mb-16 px-4">
            <div className="overflow-hidden min-h-[220px] flex items-center justify-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSlide}
                  initial={{ opacity: 0, scale: 0.95, x: 20 }}
                  animate={{ opacity: 1, scale: 1, x: 0 }}
                  exit={{ opacity: 0, scale: 0.95, x: -20 }}
                  transition={{ duration: 0.4 }}
                  className="bg-white border-2 border-[#E6D2C1] rounded-3xl p-8 shadow-md relative w-full flex flex-col md:flex-row items-center gap-6"
                >
                  {/* Big Quote watermark */}
                  <Quote className="absolute right-6 top-6 text-[#E6D2C1]/20 w-24 h-24 pointer-events-none" />

                  {/* Avatar section */}
                  <div className="shrink-0 text-center">
                    <img
                      src={reviews[activeSlide]?.avatar}
                      alt={reviews[activeSlide]?.name}
                      referrerPolicy="no-referrer"
                      className="w-20 h-20 rounded-full object-cover border-4 border-[#2A7996]/20 mx-auto"
                    />
                    <span className="inline-block mt-2 text-[10px] uppercase font-bold text-[#2A7996] bg-[#2A7996]/10 px-2.5 py-0.5 rounded-full">
                      {reviews[activeSlide]?.tag || "Explorer"}
                    </span>
                  </div>

                  {/* Message body */}
                  <div className="flex-1 space-y-3">
                    <div className="flex items-center space-x-1 text-amber-500 justify-center md:justify-start">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          size={16}
                          className={i < reviews[activeSlide]?.rating ? "fill-current" : "opacity-30"}
                        />
                      ))}
                    </div>

                    <p className="text-sm md:text-base italic font-medium text-[#4A3525] text-center md:text-left leading-relaxed">
                      "{reviews[activeSlide]?.text}"
                    </p>

                    <div className="text-center md:text-left">
                      <h4 className="font-display font-bold text-sm text-[#4A3525]">{reviews[activeSlide]?.name}</h4>
                      <p className="text-[10px] text-[#856F5C] font-mono">{reviews[activeSlide]?.date}</p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Slider Dots */}
            <div className="flex justify-center space-x-2 mt-6">
              {reviews.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveSlide(idx)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 focus:outline-none cursor-none ${
                    activeSlide === idx ? "bg-[#2A7996] scale-125 w-6" : "bg-[#E6D2C1] hover:bg-[#2A7996]/50"
                  }`}
                />
              ))}
            </div>
          </div>
        )}

        {/* 2. Review Actions Block */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-4 mb-16">
          <button
            onClick={() => setFormOpen(!formOpen)}
            className="bg-[#2A7996] hover:bg-[#1E5D75] text-[#FDFBF7] px-6 py-3 rounded-full text-xs font-bold uppercase tracking-wider shadow-md transform hover:scale-105 active:scale-95 transition-all text-center flex items-center space-x-2 cursor-none"
          >
            <PenTool size={14} />
            <span>{formOpen ? "Close Review Form" : "Share Your Vibe"}</span>
          </button>

          <button
            onClick={resetAllReviews}
            className="border-2 border-[#E6D2C1] hover:border-[#4A3525] text-[#4A3525] px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider hover:bg-[#E6D2C1]/10 transition-colors flex items-center space-x-1.5 cursor-none"
          >
            <RefreshCw size={13} />
            <span>Reset Demo Reviews</span>
          </button>
        </div>

        {/* 3. Drop-down Review Submission Form */}
        <AnimatePresence>
          {formOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden max-w-xl mx-auto mb-16 bg-white border-2 border-[#E6D2C1] rounded-3xl p-6 shadow-lg"
            >
              {isSuccess ? (
                <div className="py-8 text-center space-y-3">
                  <CheckCircle className="text-emerald-600 mx-auto w-12 h-12 animate-bounce" />
                  <h4 className="font-display font-bold text-lg text-[#4A3525]">Obrigado! Review Submitted</h4>
                  <p className="text-xs text-[#856F5C]">Your beach experience has been appended to our visual wall locally!</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <h3 className="font-display font-bold text-lg text-[#4A3525] flex items-center space-x-1.5 pb-2 border-b border-[#E6D2C1]/40">
                    <span>✨ Help us grow our Coffee Culture</span>
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Name input */}
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold uppercase text-[#856F5C]">Your Name</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Clara Croft"
                        value={newName}
                        onChange={(e) => setNewName(e.target.value)}
                        className="w-full text-xs px-3.5 py-2.5 border border-[#E6D2C1] rounded-xl focus:outline-none focus:border-[#2A7996] text-[#4A3525] bg-[#FCFAF5]"
                      />
                    </div>

                    {/* Vibe selection */}
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold uppercase text-[#856F5C]">Your Beach Vibe</label>
                      <select
                        value={newTag}
                        onChange={(e) => setNewTag(e.target.value)}
                        className="w-full text-xs px-3.5 py-2.5 border border-[#E6D2C1] rounded-xl focus:outline-none focus:border-[#2A7996] text-[#4A3525] bg-[#FCFAF5]"
                      >
                        <option value="Local Regular">Local Regular ☕</option>
                        <option value="Verified Nomad">Digital Nomad 💻</option>
                        <option value="Wanderlust Surfer">Surf Traveler 🏄‍♂️</option>
                        <option value="Matcha Enthusiast">Matcha Addict 🍵</option>
                      </select>
                    </div>
                  </div>

                  {/* Rating Selector */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold uppercase text-[#856F5C] block">Stars Rating</label>
                    <div className="flex space-x-1 bg-[#FCFAF5] p-2 border border-[#E6D2C1] rounded-xl w-fit">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setNewRating(star)}
                          className="text-amber-500 hover:scale-115 transition-transform pointer-events-auto cursor-none focus:outline-none"
                        >
                          <Star className={star <= newRating ? "fill-current" : "opacity-30"} size={18} />
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Review Textarea */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold uppercase text-[#856F5C]">Review Message</label>
                    <textarea
                      required
                      rows={3}
                      placeholder="Share details about the lattes, speed of internet, coconut water taste, beach views..."
                      value={newText}
                      onChange={(e) => setNewText(e.target.value)}
                      className="w-full text-xs px-3.5 py-2.5 border border-[#E6D2C1] rounded-xl focus:outline-none focus:border-[#2A7996] text-[#4A3525] bg-[#FCFAF5] resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="w-full bg-[#4A3525] text-white hover:bg-[#2A7996] transition-colors py-2.5 rounded-xl font-bold uppercase tracking-wider text-xs cursor-none"
                  >
                    Post Beach Review
                  </button>
                </form>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* 4. Complete List grid containing reviews */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.slice(0, 6).map((rev) => (
            <motion.div
              key={rev.id}
              layout
              className="bg-white border border-[#E6D2C1] rounded-2xl p-5 shadow-inner hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2.5">
                    <img
                      src={rev.avatar}
                      alt={rev.name}
                      referrerPolicy="no-referrer"
                      className="w-9 h-9 rounded-full object-cover border border-[#2A7996]/20"
                    />
                    <div>
                      <h4 className="font-display font-extrabold text-xs text-[#4A3525]">{rev.name}</h4>
                      <p className="text-[9px] uppercase tracking-wider text-[#2A7996] font-bold">{rev.tag || "Local"}</p>
                    </div>
                  </div>

                  <div className="flex space-x-0.5 text-amber-500">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} size={11} className={i < rev.rating ? "fill-current" : "opacity-20"} />
                    ))}
                  </div>
                </div>

                <p className="text-xs text-[#5C4533] leading-relaxed italic italic">
                  "{rev.text}"
                </p>
              </div>

              <div className="pt-3.5 mt-3 border-t border-[#E6D2C1]/20 text-[9px] text-[#856F5C] flex justify-between font-mono">
                <span>📍 Copacabana Posto 4</span>
                <span>{rev.date}</span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
