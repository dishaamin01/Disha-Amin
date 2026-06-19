import React, { useState } from "react";
import { BLOG_POSTS } from "../data";
import { BlogPost } from "../types";
import { motion, AnimatePresence } from "motion/react";
import { BookOpen, Calendar, User, Clock, ArrowRight, X, Heart, Sparkles } from "lucide-react";

export default function CultureSection() {
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  const [likedPosts, setLikedPosts] = useState<Record<string, boolean>>({});

  const toggleLike = (postId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setLikedPosts((prev) => ({
      ...prev,
      [postId]: !prev[postId]
    }));
  };

  return (
    <section className="py-16 bg-[#FDFBF7] text-[#4A3525]">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Culture Intro */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <div className="inline-flex space-x-1.5 items-center bg-[#E6D2C1]/40 text-[#4A3525] px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider">
            <BookOpen size={13} className="text-[#2A7996]" />
            <span>Coffee Stories</span>
          </div>
          <h2 className="font-display text-4xl lg:text-5xl font-extrabold text-[#4A3525]">
            Behind The Extract
          </h2>
          <p className="text-sm text-[#856F5C]">
            We look at coffee as a universal passport for curiosity, wellness, and mental high-flow. Read through our travel chronicles and barista logs.
          </p>
        </div>

        {/* Blog Grid Layout */}
        <div id="blog-grid" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {BLOG_POSTS.map((post) => {
            const isLiked = likedPosts[post.id];
            return (
              <article
                key={post.id}
                onClick={() => setSelectedPost(post)}
                className="group bg-white rounded-3xl border-2 border-[#E6D2C1] overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col justify-between cursor-none"
              >
                <div>
                  {/* Photo with category badge */}
                  <div className="relative aspect-[16/10] overflow-hidden bg-[#E6D2C1]/20">
                    <img
                      src={post.image}
                      alt={post.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />

                    <span className="absolute top-4 left-4 bg-[#2A7996] text-[#FDFBF7] text-[10px] uppercase font-bold tracking-widest px-3 py-1 rounded-full shadow-sm">
                      {post.category}
                    </span>
                  </div>

                  {/* Body Content */}
                  <div className="p-6 space-y-3">
                    <div className="flex items-center space-x-4 text-[10px] uppercase font-bold tracking-widest text-[#856F5C]">
                      <span className="flex items-center">
                        <Calendar size={11} className="mr-1" />
                        {post.date}
                      </span>
                      <span>•</span>
                      <span className="flex items-center">
                        <Clock size={11} className="mr-1" />
                        {post.readTime}
                      </span>
                    </div>

                    <h3 className="font-display text-lg font-bold group-hover:text-[#2A7996] transition-colors leading-snug">
                      {post.title}
                    </h3>

                    <p className="text-xs text-[#5C4533] leading-relaxed line-clamp-3">
                      {post.excerpt}
                    </p>
                  </div>
                </div>

                {/* Footer with read interaction */}
                <div className="p-6 pt-0 border-t border-[#E6D2C1]/20 flex items-center justify-between">
                  {/* Author tag */}
                  <div className="flex items-center space-x-2">
                    <span className="w-6 h-6 rounded-full bg-[#E6D2C1] flex items-center justify-center text-[10px] font-bold text-[#4A3525] uppercase">
                      {post.author[0]}
                    </span>
                    <span className="text-[10px] font-bold text-[#4A3525] uppercase tracking-wide">
                      By {post.author}
                    </span>
                  </div>

                  <div className="flex items-center space-x-3">
                    {/* Like button */}
                    <button
                      onClick={(e) => toggleLike(post.id, e)}
                      className="p-1.5 hover:bg-[#E6D2C1]/20 rounded-full transition-colors cursor-none focus:outline-none"
                    >
                      <Heart
                        size={16}
                        className={isLiked ? "fill-red-500 text-red-500 scale-110 transition-transform" : "text-[#856F5C]"}
                      />
                    </button>

                    <span className="text-xs font-bold text-[#2A7996] group-hover:text-[#1E5D75] flex items-center space-x-1">
                      <span>Read</span>
                      <ArrowRight size={13} className="transform group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Detailed Fullscreen Article Reader Modal */}
        <AnimatePresence>
          {selectedPost && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-[#4A3525]/50 flex items-center justify-center p-6 z-[3000] backdrop-blur-sm"
            >
              <motion.div
                initial={{ scale: 0.95, y: 30 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.95, y: 30 }}
                className="bg-[#FDFBF7] max-w-2xl w-full rounded-3xl border-2 border-[#E6D2C1] shadow-2xl overflow-hidden flex flex-col relative text-[#4A3525] font-sans"
              >
                {/* Modal Header Actions */}
                <div className="absolute top-4 right-4 z-10 flex space-x-2">
                  <button
                    onClick={() => setSelectedPost(null)}
                    className="bg-[#FDFBF7]/90 hover:bg-white text-[#4A3525] rounded-full p-2 shadow-md transition-colors cursor-none focus:outline-none"
                  >
                    <X size={18} />
                  </button>
                </div>

                {/* Banner Photo */}
                <div className="relative h-64 overflow-hidden bg-[#E6D2C1]/20">
                  <img
                    src={selectedPost.image}
                    alt={selectedPost.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#4A3525]/80 to-transparent" />
                  
                  {/* Category label */}
                  <span className="absolute bottom-6 left-6 bg-[#2A7996] text-[#FDFBF7] text-xs font-bold uppercase tracking-widest px-3 py-1.5 rounded-full shadow-md">
                    {selectedPost.category}
                  </span>
                </div>

                {/* Scrollable Article Body */}
                <div className="p-8 space-y-6 overflow-y-auto max-h-[420px] scrollbar-thin">
                  {/* Article Metadata */}
                  <div className="flex items-center space-x-4 text-xs font-semibold text-[#856F5C]">
                    <span className="flex items-center">
                      <Calendar size={13} className="mr-1 inline" /> {selectedPost.date}
                    </span>
                    <span>•</span>
                    <span className="flex items-center">
                      <Clock size={13} className="mr-1 inline" /> {selectedPost.readTime}
                    </span>
                    <span>•</span>
                    <span className="flex items-center font-bold text-[#4A3525]">
                      <User size={13} className="mr-1 inline" /> By {selectedPost.author}
                    </span>
                  </div>

                  <h3 className="font-display text-2xl md:text-3xl font-extrabold leading-tight text-[#4A3525]">
                    {selectedPost.title}
                  </h3>

                  {/* Markdown-style content block with nice paragraphs */}
                  <div className="text-sm text-[#5C4533] leading-relaxed space-y-4">
                    {selectedPost.content.split("\n\n").map((para, idx) => (
                      <p key={idx} className="first-letter:text-xl first-letter:font-bold first-letter:text-[#2A7996] first-letter:mr-1">
                        {para}
                      </p>
                    ))}
                  </div>

                  {/* Sign-off Callout */}
                  <div className="p-4 bg-[#2A7996]/5 border-l-4 border-[#2A7996] rounded-r-2xl flex items-start space-x-3">
                    <Sparkles className="text-[#2A7996] shrink-0 mt-0.5" size={16} />
                    <p className="text-xs text-[#5C4533] italic leading-relaxed">
                      Enjoying the read? Swing by Copacabana Posto 4 and ask Barista {selectedPost.author} for a personalized breakdown of the beans in this article. Every cup tells a story!
                    </p>
                  </div>
                </div>

                {/* Footer Modal close */}
                <div className="bg-[#FCFAF5] p-4.5 border-t border-[#E6D2C1] flex items-center justify-between">
                  <button
                    onClick={(e) => toggleLike(selectedPost.id, e)}
                    className="flex items-center space-x-1.5 text-xs font-semibold text-[#4A3525]/80 hover:text-red-500 transition-colors cursor-none focus:outline-none"
                  >
                    <Heart size={16} className={likedPosts[selectedPost.id] ? "fill-red-500 text-red-500" : ""} />
                    <span>{likedPosts[selectedPost.id] ? "Liked this story" : "Like this story"}</span>
                  </button>

                  <button
                    onClick={() => setSelectedPost(null)}
                    className="bg-[#4A3525] hover:bg-[#2A7996] text-[#FDFBF7] px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-colors cursor-none"
                  >
                    Close Article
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
