import React, { useState, useRef, useEffect } from "react";
import { MessageSquare, X, Send, MessageCircle, Instagram, HelpCircle, Flame } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface Msg {
  id: string;
  sender: "user" | "barista";
  text: string;
  timestamp: string;
}

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [inputText, setInputText] = useState("");
  const [unread, setUnread] = useState(true);
  const [messages, setMessages] = useState<Msg[]>([
    {
      id: "msg-1",
      sender: "barista",
      text: "Olá! I'm Barista Thiago. Welcome to our coastal escape! 🌊 How can I warm or cool your day?",
      timestamp: "Now"
    }
  ]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      setUnread(false);
    }
  }, [isOpen]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = (textToSend = inputText) => {
    const textTrimmed = textToSend.trim();
    if (!textTrimmed) return;

    const userMsg: Msg = {
      id: `u-${Date.now()}`,
      sender: "user",
      text: textTrimmed,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    if (textToSend === inputText) {
      setInputText("");
    }

    // Process automated barista reply with wave sound or beach vibes
    setTimeout(() => {
      let replyText = "That sounds amazing! Let me grab Rohan or Clara from the espresso machine. Or if you live nearby, swing by Copacabana Posto 4 to discuss over waves! 🏄‍♂️☕";
      const txt = textTrimmed.toLowerCase();

      if (txt.includes("wi-fi") || txt.includes("wifi") || txt.includes("internet") || txt.includes("work")) {
        replyText = "We have ultra-fast 500Mbps fiber internet! Many digital nomads spend hours here. Grab an Ipanema Sea-Salt Cappuccino; we have plugs at every seat! 💻🏝️";
      } else if (txt.includes("menu") || txt.includes("drink") || txt.includes("matcha") || txt.includes("coffee")) {
        replyText = "Our menu features real Uji Ceremonial Matcha, Nitrogen-draft Cold Brews, and signature sea-salt foam. Go check out our 'Menu' tab to slide through the specs! 🍵✨";
      } else if (txt.includes("location") || txt.includes("address") || txt.includes("where") || txt.includes("visit")) {
        replyText = "We are located exactly at Av. Atlântica, 1420 - Copacabana, Rio de Janeiro. We open daily from 7:00 AM to 8:00 PM. Come say hi! 🇧🇷🌴";
      } else if (txt.includes("workshop") || txt.includes("event") || txt.includes("class")) {
        replyText = "Sim! We hold Weekend Cupping and Latte Art Workshops every Saturday at 4 PM. Send us your mail and we will save a seat for you! 🎨";
      } else if (txt.includes("vegan") || txt.includes("milk") || txt.includes("oat")) {
        replyText = "Absolutely! We serve organic oat milk, coconut water lattes, and almond options. Animal-friendly, beach-friendly! 🥥🐄";
      }

      const baristaMsg: Msg = {
        id: `b-${Date.now()}`,
        sender: "barista",
        text: replyText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages((prev) => [...prev, baristaMsg]);
    }, 1000);
  };

  const handleFAQ = (question: string) => {
    handleSend(question);
  };

  return (
    <div className="fixed bottom-6 right-6 z-[2000] font-sans">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 30 }}
            className="mb-4 w-80 md:w-96 h-[480px] bg-[#FDFBF7] rounded-2xl border-2 border-[#E6D2C1] shadow-2xl overflow-hidden flex flex-col"
          >
            {/* Header with Coastal Gradient */}
            <div className="bg-[#2A7996] text-[#FDFBF7] p-4 flex items-center justify-between shadow-md">
              <div className="flex items-center space-x-3">
                <div className="relative">
                  <img
                    src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80"
                    alt="Thiago Avatar"
                    referrerPolicy="no-referrer"
                    className="w-10 h-10 rounded-full border-2 border-[#E6D2C1]/50 object-cover"
                  />
                  <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-[#FDFBF7]" />
                </div>
                <div>
                  <h3 className="font-semibold text-sm">Thiago 🏄‍♂️</h3>
                  <p className="text-xs text-[#FDFBF7]/80">Online | Ready to Brew</p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1 hover:bg-[#1E5D75] rounded-full transition-colors text-[#FDFBF7]/90 hover:text-[#FDFBF7]"
              >
                <X size={18} />
              </button>
            </div>

            {/* Quick Links Overlay */}
            <div className="bg-[#E6D2C1]/40 px-3 py-2 border-b border-[#E6D2C1] flex justify-around text-xs font-medium text-[#4A3525]">
              <a
                href="https://wa.me/552199999999"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-1.5 text-emerald-700 hover:text-emerald-800 transition-colors"
              >
                <MessageCircle size={14} />
                <span>WhatsApp</span>
              </a>
              <a
                href="https://instagram.com/coffeedejaneiro"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-1.5 text-pink-700 hover:text-pink-800 transition-colors"
              >
                <Instagram size={14} />
                <span>Instagram</span>
              </a>
              <span className="text-[#856F5C]/40">|</span>
              <span className="flex items-center space-x-1 text-[#2A7996]">
                <Flame size={14} className="animate-pulse" />
                <span>Beach Café</span>
              </span>
            </div>

            {/* Messages Body */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#FCFAF5]">
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={`flex ${m.sender === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[80%] rounded-2xl px-3.5 py-2 text-sm shadow-sm leading-relaxed ${
                      m.sender === "user"
                        ? "bg-[#2A7996] text-[#FDFBF7] rounded-tr-none"
                        : "bg-white text-[#4A3525] border border-[#E6D2C1] rounded-tl-none"
                    }`}
                  >
                    <p>{m.text}</p>
                    <span
                      className={`text-[10px] block mt-1 text-right ${
                        m.sender === "user" ? "text-white/60" : "text-[#856F5C]/60"
                      }`}
                    >
                      {m.timestamp}
                    </span>
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Preset Helpful FAQs suggestions */}
            <div className="px-3 py-1 bg-[#FCFAF5] border-t border-[#E6D2C1]/40">
              <p className="text-[10px] uppercase tracking-wider text-[#856F5C] font-semibold mb-1 flex items-center space-x-1">
                <HelpCircle size={10} />
                <span>Suggested Questions</span>
              </p>
              <div className="flex flex-wrap gap-1">
                <button
                  onClick={() => handleFAQ("Where is your beach café located?")}
                  className="bg-white hover:bg-[#E6D2C1]/30 border border-[#E6D2C1] text-xs px-2 py-0.5 rounded-full text-[#4A3525] transition-all cursor-none"
                >
                  📍 Location?
                </button>
                <button
                  onClick={() => handleFAQ("What is in the Matcha Coconut Breeze?")}
                  className="bg-white hover:bg-[#E6D2C1]/30 border border-[#E6D2C1] text-xs px-2 py-0.5 rounded-full text-[#4A3525] transition-all cursor-none"
                >
                  🍵 Matcha recipe?
                </button>
                <button
                  onClick={() => handleFAQ("Do you have Wi-Fi for remote workers?")}
                  className="bg-white hover:bg-[#E6D2C1]/30 border border-[#E6D2C1] text-xs px-2 py-0.5 rounded-full text-[#4A3525] transition-all cursor-none"
                >
                  💻 Nomad Wi-Fi?
                </button>
              </div>
            </div>

            {/* Chat Input Field */}
            <div className="p-3 bg-white border-t border-[#E6D2C1] flex items-center space-x-2">
              <input
                type="text"
                placeholder="Type your coffee craving..."
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSend()}
                className="flex-1 text-sm px-3 py-2 bg-[#FCFAF5] border border-[#E6D2C1] rounded-xl focus:outline-none focus:border-[#2A7996] text-[#4A3525]"
              />
              <button
                onClick={() => handleSend()}
                className="bg-[#2A7996] hover:bg-[#1E5D75] text-white p-2 rounded-xl transition-colors shrink-0 cursor-none"
              >
                <Send size={16} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Floating Button */}
      <button
        id="chat-toggle"
        onClick={() => setIsOpen(!isOpen)}
        className="relative bg-[#4A3525] hover:bg-[#2A7996] text-[#FDFBF7] p-4 rounded-full shadow-2xl transition-all duration-300 transform hover:scale-115 active:scale-95 group focus:outline-none flex items-center justify-center cursor-none"
      >
        {isOpen ? <X size={24} /> : <MessageSquare size={24} className="group-hover:rotate-12 transition-transform duration-300" />}

        {/* Unread dot notification */}
        {unread && !isOpen && (
          <span className="absolute top-0 right-0 flex h-3.5 w-3.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#2A7996] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-[#2A7996] border border-[#FDFBF7]"></span>
          </span>
        )}
      </button>
    </div>
  );
}
