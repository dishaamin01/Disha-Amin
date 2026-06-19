import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Coffee, MapPin, Globe, Clock, Instagram, Heart, Sparkles, Navigation, Send, ArrowRight, Star } from "lucide-react";

// Component imports
import IntroAnimation from "./components/IntroAnimation";
import CustomCursor from "./components/CustomCursor";
import ChatWidget from "./components/ChatWidget";
import Navbar from "./components/Navbar";
import HeroCarousel from "./components/HeroCarousel";
import WorldTicker from "./components/WorldTicker";
import StorySection from "./components/StorySection";
import MenuSection from "./components/MenuSection";
import TeamSection from "./components/TeamSection";
import CultureSection from "./components/CultureSection";
import ReviewsSection from "./components/ReviewsSection";
import GallerySection from "./components/GallerySection";
import ContactSection from "./components/ContactSection";

// Data & types
import { MENU_ITEMS, BLOG_POSTS, TEAM_MEMBERS } from "./data";

export default function App() {
  const [showIntro, setShowIntro] = useState(true);
  const [activeTab, setActiveTab] = useState("home");
  const [copiedInstaHandle, setCopiedInstaHandle] = useState(false);

  // Home interactive states
  const [likedInstaFeed, setLikedInstaFeed] = useState<Record<string, boolean>>({});

  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const toggleInstaLike = (id: string) => {
    setLikedInstaFeed((prev) => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const handleCopyHandle = () => {
    navigator.clipboard.writeText("@coffeedejaneiro");
    setCopiedInstaHandle(true);
    setTimeout(() => setCopiedInstaHandle(false), 2000);
  };

  // Mock Instagram Feed Data
  const INSTA_FEED = [
    {
      id: "insta-1",
      image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=600&q=80",
      username: "@copa_surfer",
      tag: "Cold Brew On Sand",
      caption: "Nothing beats a cold brew on Copacabana sand! #frombeantobeach 🌊☕"
    },
    {
      id: "insta-2",
      image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=600&q=80",
      username: "@clara_cafe_art",
      tag: "Marine Latte Art",
      caption: "Swirling ocean waves on a fresh sand beige latte! #latteart #creatives"
    },
    {
      id: "insta-3",
      image: "https://images.unsplash.com/photo-1515694346937-94d85e41e6f0?auto=format&fit=crop&w=600&q=80",
      username: "@nomad_explorer",
      tag: "Matcha Sunset",
      caption: "Calm matcha lattes over beach sunsets in Rio! Perfect remote flow #workspace"
    }
  ];

  return (
    <div className="min-h-screen bg-[#FDFBF7] text-[#4A3525] selection:bg-[#2A7996]/20 relative">
      
      {/* 1. Intro Animation Overlay */}
      {showIntro && (
        <IntroAnimation onComplete={() => setShowIntro(false)} />
      )}

      {/* 2. Custom Coffee Bean Cursor */}
      <CustomCursor />

      {/* 3. Floating Barista Support Chat Widget */}
      <ChatWidget />

      {/* 4. Sticky Header Navigation bar */}
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Container Wrapper */}
      <main className="pt-[76px] md:pt-[84px]">
        {activeTab === "home" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="space-y-0"
          >
            {/* HEROCAROUSEL */}
            <HeroCarousel
              onExploreMenu={() => handleTabChange("menu")}
              onVisitUs={() => handleTabChange("contact")}
            />

            {/* COFFEE AROUND THE WORLD HORIZONTAL SCROLLER */}
            <WorldTicker />

            {/* HIGHLIGHTED MENU / SIGNATURE DRINKS PANEL */}
            <section className="py-20 bg-white border-b border-[#E6D2C1]/40">
              <div className="max-w-6xl mx-auto px-6">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
                  <div className="space-y-3">
                    <span className="text-[10px] uppercase font-mono font-bold tracking-widest text-[#2A7996] bg-[#2A7996]/10 px-3 py-1 rounded-full inline-block">
                      Signature Sips
                    </span>
                    <h2 className="font-display text-3xl md:text-4xl font-extrabold tracking-tight">
                      Crafted Sunset Signatures
                    </h2>
                    <p className="text-sm text-[#856F5C] max-w-xl">
                      From sweet slow-dripped Vietnamese Robusta to nitrogen-enhanced Copacabana drafts, explore our iconic customer-favorite beverages.
                    </p>
                  </div>
                  <button
                    onClick={() => handleTabChange("menu")}
                    className="bg-[#4A3525] hover:bg-[#2A7996] text-white px-6 py-3 rounded-full text-xs font-bold uppercase tracking-wider flex items-center space-x-2 transition-all cursor-none shrink-0"
                  >
                    <span>View Interactive Menu</span>
                    <ArrowRight size={14} />
                  </button>
                </div>

                {/* Grid Displays */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {MENU_ITEMS.slice(0, 3).map((item) => (
                    <div
                      key={item.id}
                      onClick={() => handleTabChange("menu")}
                      className="group bg-[#FCFAF5] border border-[#E6D2C1] rounded-3xl overflow-hidden hover:shadow-lg transition-all duration-300 cursor-none relative"
                    >
                      <div className="relative aspect-[16/10] overflow-hidden">
                        <img
                          src={item.image}
                          alt={item.name}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover group-hover:scale-104 transition-transform duration-700"
                        />
                        <span className="absolute bottom-3 right-3 bg-[#4A3525] text-white text-[10px] font-mono font-bold px-2.5 py-1 rounded-lg">
                          {item.price}
                        </span>
                      </div>
                      <div className="p-6 space-y-3">
                        <div className="flex items-center justify-between">
                          <h3 className="font-display font-extrabold text-base text-[#4A3525] group-hover:text-[#2A7996] transition-colors">
                            {item.name}
                          </h3>
                          <div className="flex space-x-0.5 text-xs">
                            {Array.from({ length: item.strength }).map((_, i) => (
                              <Star key={i} size={11} className="fill-[#4A3525] text-[#4A3525]" />
                            ))}
                          </div>
                        </div>
                        <p className="text-xs text-[#5C4533] leading-relaxed line-clamp-2">
                          {item.description}
                        </p>
                        <div className="pt-4 border-t border-[#E6D2C1]/40 flex items-center justify-between text-[10px] uppercase font-bold text-[#856F5C]">
                          <span>Time: {item.recommendedTime.substring(0, 16)}</span>
                          <span className="text-[#2A7996]">Recipe Specs</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* MEANDER OF OUR STORY CALLOUT HERO */}
            <section className="py-20 bg-[#FDFBF7] border-b border-[#E6D2C1]/30">
              <div className="max-w-6xl mx-auto px-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                  <div className="relative order-last lg:order-first">
                    <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-xl border-4 border-white">
                      <img
                        src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80"
                        alt="Copacabana waves"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    {/* Circle badge */}
                    <div className="absolute -bottom-6 -right-6 bg-[#2A7996] text-[#FDFBF7] w-28 h-28 rounded-full flex flex-col justify-center items-center text-center p-3 shadow-lg rotate-12">
                      <p className="font-display font-black text-[#E6D2C1] text-xs">EST.</p>
                      <p className="font-display font-extrabold text-lg">2023</p>
                      <p className="text-[7px] uppercase tracking-wider">Copacabana</p>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <span className="text-[10px] uppercase font-bold tracking-widest text-[#688550]">
                      The Rio Calling
                    </span>
                    <h2 className="font-display text-3xl md:text-4xl font-extrabold leading-tight">
                      A Cup of Coffee is a Postcard for the Soul
                    </h2>
                    <p className="text-sm text-[#5C4533] leading-relaxed">
                      We didn't set out to open just another commercial local shop. <strong>Coffee De Janeiro</strong> was born on the sandy ridges of Copacabana beach, asking a single question: <em>"Why can't coffee feel like an instant ocean getaway?"</em>
                    </p>
                    <p className="text-sm text-[#5C4533] leading-relaxed">
                      By roasting meticulously profiled Yellow Bourbon micro-lots from Minas Gerais and serving them in a space designed for digital nomads, surfers, and creative travelers, we created a coastal coffee tribe.
                    </p>
                    <div className="pt-4 flex space-x-4">
                      <button
                        onClick={() => handleTabChange("story")}
                        className="bg-[#4A3525] hover:bg-[#2A7996] text-white px-5 py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors cursor-none"
                      >
                        Read Brand Story
                      </button>
                      <button
                        onClick={() => handleTabChange("team")}
                        className="border border-[#E6D2C1] hover:border-[#4A3525] text-[#4A3525] px-5 py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors cursor-none"
                      >
                        Meet Rohan & Clara
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* DYNAMIC INSTAGRAM GRID WALL */}
            <section className="py-20 bg-white border-b border-[#E6D2C1]/40">
              <div className="max-w-6xl mx-auto px-6">
                <div className="text-center max-w-xl mx-auto space-y-3 mb-16">
                  <span className="text-[10px] uppercase font-bold tracking-widest text-[#2A7996] px-3.5 py-1.5 rounded-full bg-[#2A7996]/10 inline-block">
                    #BeanToBeach
                  </span>
                  <h2 className="font-display text-3xl md:text-4xl font-extrabold text-[#4A3525]">
                    Our Live Instagram Wall
                  </h2>
                  <p className="text-sm text-[#856F5C]">
                    Tag <strong className="text-[#4A3525] hover:underline cursor-none" onClick={handleCopyHandle}>@coffeedejaneiro</strong> on your coastal travel workspace logs to get featured!
                  </p>
                  {copiedInstaHandle && (
                    <motion.p
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="text-[10px] font-bold text-emerald-600 uppercase"
                    >
                      Handle copied to clipboard!
                    </motion.p>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {INSTA_FEED.map((item) => {
                    const liked = likedInstaFeed[item.id];
                    return (
                      <div
                        key={item.id}
                        className="bg-[#FCFAF5] border border-[#E6D2C1]/80 rounded-3xl p-5 shadow-sm space-y-4 hover:shadow-md transition-all relative"
                      >
                        {/* Upper profile header */}
                        <div className="flex items-center justify-between text-xs font-bold">
                          <span className="text-[#2A7996] font-mono">{item.username}</span>
                          <span className="text-[10px] font-mono text-[#856F5C] uppercase tracking-wide bg-[#E6D2C1]/30 px-2 py-0.5 rounded-md">
                            {item.tag}
                          </span>
                        </div>

                        {/* Image ratio */}
                        <div className="aspect-square rounded-2xl overflow-hidden relative group">
                          <img
                            src={item.image}
                            alt={item.caption}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover group-hover:scale-104 transition-transform duration-500"
                          />
                          <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                            <span className="bg-white/90 text-xs px-3.5 py-1.5 rounded-xl font-bold text-[#4A3525] shadow border border-[#E6D2C1]">
                              Instagram Feed
                            </span>
                          </div>
                        </div>

                        {/* Likes caption interact */}
                        <div className="space-y-2">
                          <div className="flex items-center justify-between text-xs">
                            <button
                              onClick={() => toggleInstaLike(item.id)}
                              className="flex items-center space-x-1.5 cursor-none font-bold text-[#4A3525] hover:text-red-500 transition-colors focus:outline-none"
                            >
                              <Heart size={16} className={liked ? "fill-red-500 text-red-500 text-red-500 scale-110" : "text-[#4A3525]"} />
                              <span>{liked ? "Liked by you" : "Like post"}</span>
                            </button>
                            <span className="text-[10px] text-[#856F5C] font-mono">152 likes</span>
                          </div>
                          <p className="text-xs text-[#5C4533] leading-relaxed">
                            <strong>{item.username}</strong> {item.caption}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-12 text-center">
                  <button
                    onClick={() => handleTabChange("gallery")}
                    className="border-2 border-[#E6D2C1] hover:border-l-4 hover:border-r-4 hover:border-[#2A7996] hover:text-[#2A7996] px-6 py-3 rounded-full text-xs font-bold uppercase tracking-wider transition-all cursor-none"
                  >
                    Explore Complete Gallery
                  </button>
                </div>
              </div>
            </section>

            {/* FEATURED ARTICLES / REVIEWS INTERTWINE TEASER */}
            <section className="py-20 bg-[#FDFBF7]">
              <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12">
                
                {/* Recent stories */}
                <div className="space-y-8">
                  <div className="flex items-center justify-between pb-4 border-b border-[#E6D2C1]">
                    <h3 className="font-display font-extrabold text-2xl">Visual Coffee Stories</h3>
                    <button
                      onClick={() => handleTabChange("culture")}
                      className="text-xs font-bold uppercase text-[#2A7996] hover:underline cursor-none"
                    >
                      Read Logs
                    </button>
                  </div>

                  <div className="space-y-6">
                    {BLOG_POSTS.slice(0, 2).map((post) => (
                      <div
                        key={post.id}
                        onClick={() => handleTabChange("culture")}
                        className="flex space-x-4 group cursor-none"
                      >
                        <div className="w-24 h-24 rounded-2xl overflow-hidden shrink-0 bg-[#E6D2C1]/20">
                          <img
                            src={post.image}
                            alt={post.title}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover group-hover:scale-104 transition-transform duration-500"
                          />
                        </div>
                        <div className="space-y-1">
                          <span className="text-[9px] uppercase tracking-wider text-[#2A7996] font-extrabold block">
                            {post.category}
                          </span>
                          <h4 className="font-display font-bold text-sm text-[#4A3525] group-hover:text-[#2A7996] transition-colors leading-snug">
                            {post.title}
                          </h4>
                          <p className="text-xs text-[#856F5C] line-clamp-2">
                            {post.excerpt}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Nomad Testimonials Quick preview */}
                <div className="space-y-8">
                  <div className="flex items-center justify-between pb-4 border-b border-[#E6D2C1]">
                    <h3 className="font-display font-extrabold text-2xl">Nomad Testimonials</h3>
                    <button
                      onClick={() => handleTabChange("reviews")}
                      className="text-xs font-bold uppercase text-[#2A7996] hover:underline cursor-none"
                    >
                      See All Praise
                    </button>
                  </div>

                  <div className="bg-white border-2 border-[#E6D2C1] rounded-3xl p-6.5 space-y-4">
                    <div className="flex items-center space-x-1 text-amber-500">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} size={14} className="fill-current" />
                      ))}
                    </div>
                    <p className="text-sm text-[#5C4533] italic leading-relaxed">
                      "I spent two weeks working remotely from Rio, and Coffee De Janeiro was my daily anchor. The Nitro Brew is incredible, and the WiFi was faster than my hotel!"
                    </p>
                    <div className="flex items-center space-x-3 pt-2">
                      <img
                        src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80"
                        alt="Gabriela"
                        referrerPolicy="no-referrer"
                        className="w-8 h-8 rounded-full object-cover border border-[#2A7996]"
                      />
                      <div>
                        <h4 className="font-display font-bold text-xs">Gabriela Mendes</h4>
                        <p className="text-[9px] uppercase font-bold text-[#856F5C]">Verified Nomad | Cerrado regular</p>
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            </section>

          </motion.div>
        )}

        {/* Tab-driven visual panels */}
        {activeTab === "story" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <StorySection />
          </motion.div>
        )}

        {activeTab === "menu" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <MenuSection />
          </motion.div>
        )}

        {activeTab === "team" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <TeamSection />
          </motion.div>
        )}

        {activeTab === "culture" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <CultureSection />
          </motion.div>
        )}

        {activeTab === "reviews" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <ReviewsSection />
          </motion.div>
        )}

        {activeTab === "gallery" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <GallerySection />
          </motion.div>
        )}

        {activeTab === "contact" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <ContactSection />
          </motion.div>
        )}
      </main>

      {/* Sleek footer */}
      <footer className="bg-[#4A3525] text-[#FDFBF7] py-16 border-t border-[#E6D2C1]/20 font-sans">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          
          {/* Logo & Brand description */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <span className="bg-[#FDFBF7] text-[#4A3525] p-1.5 rounded-lg flex items-center justify-center">
                <Coffee size={18} />
              </span>
              <h2 className="font-display font-black tracking-tight text-lg uppercase">
                Coffee<span className="text-[#2A7996]"> De Janeiro</span>
              </h2>
            </div>
            <p className="text-xs text-[#E6D2C1]/80 leading-relaxed max-w-xs">
              Sip your ocean memories. Coffee De Janeiro gathers family-owned micro-lots from Cerrado Mineiro, roasting on sea winds for high focus lattes.
            </p>
          </div>

          {/* Quick Nav links */}
          <div className="space-y-3">
            <h4 className="font-display font-bold text-sm tracking-wider uppercase text-[#E6D2C1]">Departures</h4>
            <div className="grid grid-cols-2 gap-2 text-xs text-[#E6D2C1]/75">
              <button onClick={() => handleTabChange("home")} className="text-left hover:text-white transition-colors cursor-none focus:outline-none">Home</button>
              <button onClick={() => handleTabChange("story")} className="text-left hover:text-white transition-colors cursor-none focus:outline-none">Story</button>
              <button onClick={() => handleTabChange("menu")} className="text-left hover:text-white transition-colors cursor-none focus:outline-none">Menu</button>
              <button onClick={() => handleTabChange("team")} className="text-left hover:text-white transition-colors cursor-none focus:outline-none">Team</button>
              <button onClick={() => handleTabChange("culture")} className="text-left hover:text-white transition-colors cursor-none focus:outline-none">Culture</button>
              <button onClick={() => handleTabChange("reviews")} className="text-left hover:text-white transition-colors cursor-none focus:outline-none">Reviews</button>
              <button onClick={() => handleTabChange("gallery")} className="text-left hover:text-white transition-colors cursor-none focus:outline-none">Gallery</button>
              <button onClick={() => handleTabChange("contact")} className="text-left hover:text-white transition-colors cursor-none focus:outline-none">Contact</button>
            </div>
          </div>

          {/* Core address specs */}
          <div className="space-y-3 text-xs">
            <h4 className="font-display font-bold text-sm tracking-wider uppercase text-[#E6D2C1]">The Sand Line</h4>
            <div className="space-y-1.5 text-[#E6D2C1]/75">
              <p>📍 Av. Atlântica, 1420</p>
              <p>Copacabana, Rio de Janeiro, Brazil</p>
              <p className="font-mono pt-1">🕰️ Open 07:00 AM – 08:00 PM</p>
            </div>
          </div>

          {/* Instagram / Social handles copy list */}
          <div className="space-y-3">
            <h4 className="font-display font-bold text-sm tracking-wider uppercase text-[#E6D2C1]">Beach Coordinates</h4>
            <div className="flex space-x-2">
              <button
                onClick={handleCopyHandle}
                className="bg-white/10 hover:bg-[#2A7996] px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center space-x-1.5 transition-colors cursor-none focus:outline-none"
              >
                <Instagram size={14} />
                <span>@coffeedejaneiro</span>
              </button>
            </div>
            <p className="text-[10px] text-[#E6D2C1]/50 italic">
              "Every cup feels like a mini vacation."
            </p>
          </div>

        </div>

        {/* Copywrite disclaimer */}
        <div className="max-w-6xl mx-auto px-6 pt-10 mt-10 border-t border-white/10 text-center text-[11px] text-[#E6D2C1]/50 flex flex-col md:flex-row justify-between items-center gap-4">
          <p>© 2026 Coffee De Janeiro Ltd. All rights reserved on sandy soil.</p>
          <div className="flex space-x-4">
            <span className="hover:underline">Privacy Policy</span>
            <span className="hover:underline">Workplace Terms</span>
            <span className="hover:underline">Surf Guidelines</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
