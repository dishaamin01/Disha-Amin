import React, { useState } from "react";
import { Mail, MapPin, Phone, Clock, Send, CheckCircle, Ticket, Ship, Compass } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function ContactSection() {
  // Inquiry form states
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("Vibe Visit");
  const [msg, setMsg] = useState("");
  const [isSent, setIsSent] = useState(false);
  const [ticketNo, setTicketNo] = useState("");

  // Newsletter signup states
  const [newsEmail, setNewsEmail] = useState("");
  const [newsSigned, setNewsSigned] = useState(false);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !msg.trim()) return;

    // Generate a beautiful mock Travel Ticket/Golden Pass sequence
    const generatedPassNum = "CDJ-" + Math.floor(100000 + Math.random() * 900000);
    setTicketNo(generatedPassNum);
    setIsSent(true);
  };

  const handleNewsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsEmail.trim()) return;
    setNewsSigned(true);
  };

  const handleResetForm = () => {
    setName("");
    setEmail("");
    setSubject("Vibe Visit");
    setMsg("");
    setIsSent(false);
  };

  return (
    <section className="py-16 bg-[#FCFAF5] text-[#4A3525]">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Header Introduction */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <div className="inline-flex space-x-1.5 items-center bg-[#E6D2C1]/30 px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider text-[#2A7996]">
            <Compass size={13} className="text-[#2A7996] animate-spin-slow" />
            <span>Drop Us A Line</span>
          </div>
          <h2 className="font-display text-4xl lg:text-5xl font-extrabold text-[#4A3525]">
            Visit the Sanctuary
          </h2>
          <p className="text-sm text-[#856F5C]">
            Have inquiries regarding weekend workshops, custom single-origin beans, nomad partnerships, or simply want to chat? Fill out our form or connect below.
          </p>
        </div>

        {/* Form and info grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start mb-24">
          
          {/* Informational Cards (Left) */}
          <div className="space-y-6">
            
            {/* Hour Card */}
            <div className="bg-white border-2 border-[#E6D2C1] rounded-3xl p-6 shadow-sm space-y-4">
              <h3 className="font-display text-xl font-bold flex items-center space-x-2 text-[#2A7996]">
                <Clock size={20} />
                <span>Café Coordinates</span>
              </h3>
              <div className="grid grid-cols-2 gap-4 text-xs">
                <div>
                  <p className="font-extrabold text-[#856F5C] uppercase tracking-wider mb-1">Weekdays</p>
                  <p className="font-mono text-[#4A3525] font-semibold">07:00 AM – 08:00 PM</p>
                  <p className="text-[10px] text-[#856F5C] mt-0.5">Fresh bakes & Nitro Cold Brew</p>
                </div>
                <div>
                  <p className="font-extrabold text-[#856F5C] uppercase tracking-wider mb-1">Weekends</p>
                  <p className="font-mono text-[#4A3525] font-semibold">08:00 AM – 09:00 PM</p>
                  <p className="text-[10px] text-[#2A7996] font-semibold mt-0.5">Live Brewing Workshops</p>
                </div>
              </div>
            </div>

            {/* Coordinates details Card */}
            <div className="bg-white border-2 border-[#E6D2C1] rounded-3xl p-6 shadow-sm space-y-4">
              <h3 className="font-display text-xl font-bold flex items-center space-x-2 text-[#688550]">
                <MapPin size={20} />
                <span>Our Coastal Outpost</span>
              </h3>
              <div className="space-y-3.5 text-xs text-[#5C4533]">
                <p className="leading-relaxed font-medium">
                  🌴 <strong>Address:</strong> Av. Atlântica, 1420 - Copacabana, Rio de Janeiro - RJ, 22021-000, Brazil
                </p>
                <div className="flex items-center space-x-3 pt-2 border-t border-[#E6D2C1]/40">
                  <Phone size={14} className="text-[#2A7996]" />
                  <span className="font-mono font-medium">+55 (21) 99999-9999</span>
                </div>
                <div className="flex items-center space-x-3 pt-1">
                  <Mail size={14} className="text-[#2A7996]" />
                  <span className="font-mono font-medium">copa@coffeedejaneiro.com</span>
                </div>
              </div>
            </div>

            {/* Simulated Custom Visual Map */}
            <div className="aspect-[16/9] bg-[#E6D2C1]/30 rounded-3xl border-2 border-[#E6D2C1] overflow-hidden relative shadow-inner">
              <div className="absolute inset-0 bg-[#D4E4E9]/60 mix-blend-multiply pointer-events-none" />
              {/* Abstract ocean coastal lines styled with CSS */}
              <div className="absolute inset-x-0 top-[20%] bottom-0 bg-[#2A7996]/10 -rotate-3 border-t-4 border-dashed border-[#2A7996]/30 flex items-center justify-center">
                <span className="text-[10px] uppercase font-bold tracking-widest text-[#2A7996]/55 flex items-center space-x-1">
                  <Ship size={14} className="animate-bounce" />
                  <span>Atlântic Surf Coastline</span>
                </span>
              </div>
              
              <div className="absolute inset-x-0 bottom-0 top-[48%] bg-amber-50" />

              {/* Marker pin */}
              <div className="absolute top-[42%] left-[45%] flex flex-col items-center">
                <div className="animate-bounce bg-[#4A3525] text-white text-[9px] uppercase font-bold font-mono px-2.5 py-1 rounded-xl shadow-lg border border-[#FDFBF7] flex items-center space-x-1 z-10">
                  <span>☕ Coffee De Janeiro</span>
                </div>
                <div className="w-3 h-3 bg-[#4A3525] rounded-full border-2 border-white -mt-1 shadow-md" />
              </div>

              {/* Coordinates indicators */}
              <div className="absolute bottom-3 left-3 bg-[#FCFAF5]/90 border border-[#E6D2C1] rounded-lg px-2 py-1 text-[10px] font-mono text-[#856F5C] shadow-sm flex items-center space-x-1">
                <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
                <span>22.9698° S, 43.1802° W</span>
              </div>
            </div>

          </div>

          {/* Contact Inquiry Form (Right) */}
          <div className="bg-white border-2 border-[#E6D2C1] rounded-3xl p-8 shadow-md">
            <AnimatePresence mode="wait">
              {isSent ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-6 text-center py-6"
                >
                  <CheckCircle className="text-emerald-500 mx-auto w-14 h-14" />
                  <div className="space-y-2">
                    <h3 className="font-display font-extrabold text-2xl text-[#4A3525]">Message Dispatched!</h3>
                    <p className="text-xs text-[#856F5C]">We've locked in your inquiry. Clara or Thiago will respond within 4 business hours.</p>
                  </div>

                  {/* Gorgeous Travel Golden Ticket rewards card pass */}
                  <div className="bg-[#4A3525] text-white p-6 rounded-3xl shadow-xl relative overflow-hidden text-left space-y-4">
                    {/* Visual waves */}
                    <div className="absolute -right-12 -top-12 w-28 h-28 rounded-full bg-[#2A7996]/30 blur-md" />
                    <div className="absolute right-0 bottom-0 w-24 h-2 bg-[#688550]" />

                    <div className="flex justify-between items-center pb-3 border-b border-white/20">
                      <span className="font-display font-bold uppercase text-xs tracking-widest text-[#E6D2C1]">De Janeiro Pass</span>
                      <Ticket size={16} className="text-amber-400 rotate-12" />
                    </div>

                    <div className="grid grid-cols-2 gap-4 text-xs">
                      <div>
                        <p className="text-[9px] text-white/60 uppercase">Traveler Name</p>
                        <p className="font-bold">{name}</p>
                      </div>
                      <div>
                        <p className="text-[9px] text-white/60 uppercase">Pass Number</p>
                        <p className="font-mono font-bold text-[#E6D2C1]">{ticketNo}</p>
                      </div>
                    </div>

                    <div className="pt-2 border-t border-dashed border-white/20 flex justify-between items-center">
                      <p className="text-[9px] text-white/70 italic">Present this pass at Copacabana bar for 10% off your initial brew!</p>
                      <span className="font-mono text-[9px] bg-white/10 px-2 py-0.5 rounded uppercase font-semibold">Ready</span>
                    </div>
                  </div>

                  <button
                    onClick={handleResetForm}
                    className="w-full border-2 border-[#E6D2C1] text-[#4A3525] hover:border-[#4A3525] py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-none"
                  >
                    Send Another message
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleContactSubmit} className="space-y-4">
                  <h3 className="font-display font-bold text-xl pb-2 border-b border-[#E6D2C1]/40">
                    ✉️ Drop an Inquiry
                  </h3>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold uppercase text-[#856F5C]">Your full name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Alice Cooper"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full text-xs px-3.5 py-2.5 border border-[#E6D2C1] rounded-xl focus:outline-none focus:border-[#2A7996] text-[#4A3525] bg-[#FCFAF5]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold uppercase text-[#856F5C]">Email Address</label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. alice@nomad.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full text-xs px-3.5 py-2.5 border border-[#E6D2C1] rounded-xl focus:outline-none focus:border-[#2A7996] text-[#4A3525] bg-[#FCFAF5]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold uppercase text-[#856F5C]">Subject Vibe</label>
                    <select
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="w-full text-xs px-3.5 py-2.5 border border-[#E6D2C1] rounded-xl focus:outline-none focus:border-[#2A7996] text-[#4A3525] bg-[#FCFAF5]"
                    >
                      <option value="Vibe Visit">Vibe Visit (Swing by details) 🏄‍♂️</option>
                      <option value="Workshop Reserved">Weekend Workshop Seats 🎨</option>
                      <option value="Corporate Nomads">Nomad Work Partnerships 💻</option>
                      <option value="Other Bean Chat">Other Bean Chat Questions 🌿</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold uppercase text-[#856F5C]">Inquiry Message</label>
                    <textarea
                      required
                      rows={4}
                      placeholder="Type details of your request here..."
                      value={msg}
                      onChange={(e) => setMsg(e.target.value)}
                      className="w-full text-xs px-3.5 py-2.5 border border-[#E6D2C1] rounded-xl focus:outline-none focus:border-[#2A7996] text-[#4A3525] bg-[#FCFAF5] resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-[#4A3525] text-white hover:bg-[#2A7996] transition-colors py-3.5 rounded-xl font-bold uppercase tracking-wider text-xs flex items-center justify-center space-x-1.5 cursor-none"
                  >
                    <Send size={13} />
                    <span>Send Coastal Message</span>
                  </button>
                </form>
              )}
            </AnimatePresence>
          </div>

        </div>

        {/* Dynamic high contrast Beachside Newsletter Form Section */}
        <div id="newsletter-signup" className="bg-[#2A7996] text-[#FDFBF7] p-8 md:p-12 rounded-3xl relative overflow-hidden shadow-xl grid grid-cols-1 lg:grid-cols-2 gap-8 items-center mt-6">
          {/* Abstract tropical circle visuals */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#E6D2C1]/10 rounded-full translate-x-20 -translate-y-20 pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-[#688550]/10 rounded-full -translate-x-10 translate-y-20 pointer-events-none" />

          <div className="space-y-3 z-10">
            <span className="bg-white/25 text-white text-[9px] font-bold uppercase tracking-wider px-3 py-1 rounded-full inline-block">
              Live Coastal Newsletter
            </span>
            <h3 className="font-display text-2xl md:text-3xl font-extrabold tracking-tight">
              Get 15% Off Your Wave-Sip
            </h3>
            <p className="text-xs text-[#FDFBF7]/85 leading-relaxed">
              We send monthly post-cards containing secret single-origin arrivals, discounted barista cuppings, and workspace tips. Strictly high-vibe focus, no spam!
            </p>
          </div>

          <div className="z-10">
            <AnimatePresence mode="wait">
              {newsSigned ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-white/10 border border-white/20 p-6 rounded-2xl text-center space-y-2"
                >
                  <CheckCircle className="text-amber-300 mx-auto w-10 h-10" />
                  <h4 className="font-display font-semibold text-lg">Passport Active!</h4>
                  <p className="text-xs text-white/80">Check your inbox for your 15% discount code and our free desktop beach-nomad wallpaper.</p>
                </motion.div>
              ) : (
                <form onSubmit={handleNewsSubmit} className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="email"
                    required
                    placeholder="name@nomadportal.com"
                    value={newsEmail}
                    onChange={(e) => setNewsEmail(e.target.value)}
                    className="flex-1 px-4 py-3 border border-white/30 text-white placeholder-white/50 rounded-xl focus:outline-none focus:border-white text-xs bg-white/15"
                  />
                  <button
                    type="submit"
                    className="bg-[#FDFBF7] hover:bg-[#E6D2C1] text-[#4A3525] font-extrabold uppercase tracking-wider text-xs px-6 py-3 rounded-xl transition-all shadow-md active:scale-95 cursor-none shrink-0"
                  >
                    Subscribe Postcard
                  </button>
                </form>
              )}
            </AnimatePresence>
          </div>
        </div>

      </div>
    </section>
  );
}
