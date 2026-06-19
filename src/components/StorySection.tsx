import React from "react";
import { motion } from "motion/react";
import { Anchor, Compass, Heart, Award, Coffee, Sunset } from "lucide-react";

export default function StorySection() {
  const timeline = [
    {
      year: "2023",
      title: "The Brazil Trek",
      description: "Founders explored Cerrado Mineiro, discovering Yellow Bourbon beans that possessed unparalleled notes of wild sugarcane and milk chocolate.",
      icon: <Compass className="w-5 h-5 text-[#2A7996]" />,
      image: "https://images.unsplash.com/photo-1510972527409-cef190317417?auto=format&fit=crop&w=600&q=80"
    },
    {
      year: "2024",
      title: "The Bean meets the Beach",
      description: "While watching surfers at Copacabana Posto 4, the vision emerged: pair the focus of single-origin coffee with the relaxing vibe of Rio beaches.",
      icon: <Sunset className="w-5 h-5 text-[#688550]" />,
      image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80"
    },
    {
      year: "2025",
      title: "Establishing De Janeiro",
      description: "Our flagship café store doors opened. A high-contrast space filled with soft sand tones, surfboards, and the sweet rumble of professional espresso machines.",
      icon: <Anchor className="w-5 h-5 text-[#4A3525]" />,
      image: "https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=600&q=80"
    },
    {
      year: "2026",
      title: "The Modern Sanctuary",
      description: "Crowned as Rio's best remote worker refuge, blending high-speed internet, premium micro-lots, and beachside wellness workshops.",
      icon: <Award className="w-5 h-5 text-[#2A7996]" />,
      image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=600&q=80"
    }
  ];

  return (
    <section className="py-16 bg-[#FDFBF7] text-[#4A3525]">
      <div className="max-w-6xl mx-auto px-6">
        {/* Story Intro */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <div className="inline-flex items-center space-x-2 bg-[#E6D2C1]/30 text-[#4A3525] px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider">
              <Coffee size={14} className="text-[#2A7996]" />
              <span>Our Roots</span>
            </div>
            <h2 className="font-display text-4xl lg:text-5xl font-extrabold tracking-tight text-[#4A3525] leading-tight">
              Blowing Sand, Perfect Brews.
            </h2>
            <p className="text-base text-[#5C4533] leading-relaxed">
              Why <strong>Coffee De Janeiro</strong>? Because we believe life is meant to be tasted, not rushed. The name represents a crossroads where the absolute peak of specialty coffee craftsmanship greets the untamed, carefree energy of Brazil's coastlines.
            </p>
            <p className="text-base text-[#5C4533] leading-relaxed">
              Every bean originates in family-owned micro-lots. We trace our green coffee meticulously, roasting on a customized beach-air cooler framework that leaves the final beans light, crisp, and filled with natural sweetness.
            </p>
            <div className="flex border-l-4 border-[#2A7996] pl-4 italic text-sm text-[#856F5C] bg-[#2A7996]/5 p-3 rounded-r-lg">
              "We didn't just want to serve drinks. We wanted to bottle that precise moment when you dig your toes into warm sand and look towards the morning ocean."
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
              <img
                src="https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=1200&q=80"
                alt="Roasting story coffee"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
              />
            </div>
            {/* Overlay brand badge */}
            <div className="absolute -bottom-6 -left-6 bg-[#2A7996] text-[#FDFBF7] p-6 rounded-2xl shadow-lg max-w-xs space-y-1.5">
              <p className="text-xl font-bold font-display">100% Traceable</p>
              <p className="text-xs text-[#FDFBF7]/80">From single-farm mountain slopes in Minas Gerais straight to our ocean sand extraction line.</p>
            </div>
          </motion.div>
        </div>

        {/* Timeline Visual */}
        <div className="mt-24">
          <div className="text-center space-y-3 mb-16">
            <h3 className="font-display text-3xl font-bold">The Journey: From Bean to Beach</h3>
            <p className="text-[#856F5C] text-sm">How we turned custom coastal roasting into your morning getaway.</p>
          </div>

          <div id="story-timeline" className="relative border-l-2 border-[#E6D2C1] ml-4 md:ml-32 space-y-12">
            {timeline.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="relative pl-8 md:pl-12"
              >
                {/* Year tag left-aligned on desktop */}
                <div className="absolute -left-4 top-1.5 md:-left-24 font-display font-extrabold text-lg text-[#2A7996] bg-[#FDFBF7] py-0.5 px-2 md:px-0">
                  {item.year}
                </div>

                {/* Timeline dot */}
                <div className="absolute -left-[17px] top-[14px] bg-[#FDFBF7] border-2 border-[#4A3525] p-1.5 rounded-full z-10 flex items-center justify-center">
                  {item.icon}
                </div>

                {/* Content card */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 bg-[#FCFAF5] p-6 rounded-2xl border border-[#E6D2C1] shadow-sm hover:shadow-md transition-all">
                  <div className="md:col-span-2 space-y-2">
                    <h4 className="font-display text-xl font-bold text-[#4A3525]">{item.title}</h4>
                    <p className="text-sm text-[#5C4533] leading-relaxed">{item.description}</p>
                  </div>
                  <div className="aspect-[16/10] md:aspect-square rounded-xl overflow-hidden shadow-inner">
                    <img
                      src={item.image}
                      alt={item.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
