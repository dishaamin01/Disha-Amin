import React from "react";
import { TEAM_MEMBERS } from "../data";
import { motion } from "motion/react";
import { Smile, Heart, Award, Sparkles, MessageCircle } from "lucide-react";

export default function TeamSection() {
  return (
    <section className="py-16 bg-[#FCFAF5] text-[#4A3525]">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Section title & branding hook */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <div className="inline-flex space-x-1.5 items-center bg-[#E6D2C1]/40 text-[#4A3525] px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider">
            <Heart size={13} className="text-[#2A7996] animate-pulse" />
            <span>Meet Our Crew</span>
          </div>
          <h2 className="font-display text-4xl lg:text-5xl font-extrabold">
            Brewed With Love
          </h2>
          <p className="text-sm text-[#856F5C]">
            Our baristas do not just pull espresso shots; they craft moments of connection and coastal clarity. Discover the talent driving every flavor profile.
          </p>
        </div>

        {/* Team Grid */}
        <div id="team-grid" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {TEAM_MEMBERS.map((member, index) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="group bg-white rounded-3xl border-2 border-[#E6D2C1] shadow-sm hover:shadow-xl transition-all duration-500 overflow-hidden relative flex flex-col"
            >
              {/* Profile Image with subtle steam graphic overlay */}
              <div className="relative aspect-[4/5] overflow-hidden bg-[#E6D2C1]/20">
                <img
                  src={member.image}
                  alt={member.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-750 object-center"
                />

                {/* Steam Ripple Wave on Image hover */}
                <div className="absolute inset-0 bg-[#2A7996]/10 mix-blend-multiply opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                {/* Floating Role Badge */}
                <div className="absolute bottom-4 left-4 bg-[#FDFBF7] text-[#4A3525] px-4.5 py-1.5 rounded-2xl shadow-md border border-[#E6D2C1]">
                  <p className="text-[10px] uppercase font-extrabold tracking-wider text-[#2A7996] mb-0.5">Role</p>
                  <p className="text-xs font-black">{member.role}</p>
                </div>
              </div>

              {/* Body */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-2xl font-black">{member.name}</h3>
                    <div className="text-[#2A7996]">
                      {index === 0 && <Award size={20} />}
                      {index === 1 && <Sparkles size={20} />}
                      {index === 2 && <Smile size={20} />}
                    </div>
                  </div>

                  {/* Personal Story & Qoute */}
                  <div className="bg-[#E6D2C1]/15 p-4.5 rounded-2xl border-l-4 border-[#2A7996]/50 italic text-xs leading-relaxed text-[#5C4533]">
                    "{member.quote}"
                  </div>

                  <p className="text-xs text-[#856F5C] leading-relaxed">
                    {member.bio}
                  </p>
                </div>

                {/* Micro CTA Footer / Intersect Story */}
                <span className="inline-flex items-center text-[10px] font-bold uppercase tracking-wider text-[#2A7996] pt-4 border-t border-[#E6D2C1]/20">
                  <MessageCircle size={12} className="mr-1.5" />
                  <span>Ask {member.name} for local recommendations</span>
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Dynamic Crew Activity Collage highlight cards */}
        <div className="mt-20 bg-[#2A7996]/5 border border-[#2A7996]/20 py-8 px-8 rounded-3xl grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-center">
          <div className="lg:col-span-2 space-y-2">
            <h4 className="font-display text-lg font-extrabold text-[#4A3525]">Want to customize your espresso metrics?</h4>
            <p className="text-xs text-[#5C4533] leading-relaxed">
              Our crew loves adjusting espresso extractions, grind profiles, and milk temperatures for different palates. Ask Clara for the water ratio or Thiago for custom single origins!
            </p>
          </div>
          <div className="flex justify-end">
            <span className="bg-[#2A7996] text-[#FDFBF7] text-xs font-bold uppercase tracking-widest px-4 py-2.5 rounded-2xl shadow-sm text-center">
              🇧🇷 Roasted Fresh in Copacabana
            </span>
          </div>
        </div>

      </div>
    </section>
  );
}
