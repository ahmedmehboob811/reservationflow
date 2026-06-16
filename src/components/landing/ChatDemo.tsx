import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Send, Bot, User } from "lucide-react";

type Msg = { role: "user" | "ai"; text: string };

const scripted: Msg[] = [
  { role: "user", text: "Hi! Do you have a table for 4 tonight at 8?" },
  { role: "ai", text: "Hello! Yes — we have a window table available at 8:00 PM for 4 guests. Shall I book it under your name?" },
  { role: "user", text: "Yes please. Also, is the tasting menu still available?" },
  { role: "ai", text: "Absolutely. Our 7-course chef's tasting menu is available all evening. Would you like to add a wine pairing? 🍷" },
  { role: "user", text: "Yes, wine pairing for two of us." },
  { role: "ai", text: "Wonderful. Reservation confirmed — table for 4, 8:00 PM, tasting menu with pairing for two. A confirmation is on its way. ✨" },
];

export function ChatDemo() {
  const [msgs, setMsgs] = useState<Msg[]>([scripted[0]]);
  const [typing, setTyping] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (msgs.length >= scripted.length) return;
    const next = scripted[msgs.length];
    const delay = next.role === "ai" ? 1400 : 1800;
    if (next.role === "ai") setTyping(true);
    const t = setTimeout(() => {
      setTyping(false);
      setMsgs((m) => [...m, next]);
    }, delay);
    return () => clearTimeout(t);
  }, [msgs]);

  useEffect(() => {
    ref.current?.scrollTo({ top: ref.current.scrollHeight, behavior: "smooth" });
  }, [msgs, typing]);

  return (
    <section className="relative py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10 grid lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="order-2 lg:order-1"
        >
          <div className="glass gold-border rounded-3xl p-5 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.8)] max-w-md mx-auto">
            <div className="flex items-center justify-between px-3 pb-4 border-b border-white/5">
              <div className="flex items-center gap-3">
                <div className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-[#E8C988] to-[#C8A45D] text-black">
                  <Bot className="h-4 w-4" />
                </div>
                <div>
                  <div className="font-display text-sm">Maison Lumière</div>
                  <div className="text-[10px] text-white/50 flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> AI Concierge
                  </div>
                </div>
              </div>
              <div className="text-[10px] uppercase tracking-widest text-[#C8A45D]">Live</div>
            </div>

            <div ref={ref} className="h-[400px] overflow-y-auto py-5 px-1 space-y-3 scroll-smooth">
              <AnimatePresence initial={false}>
                {msgs.map((m, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`flex gap-2 ${m.role === "user" ? "justify-end" : "justify-start"}`}
                  >
                    {m.role === "ai" && (
                      <div className="h-7 w-7 shrink-0 grid place-items-center rounded-full bg-[#C8A45D]/15 text-[#E8C988]">
                        <Bot className="h-3.5 w-3.5" />
                      </div>
                    )}
                    <div
                      className={`max-w-[78%] text-sm px-4 py-2.5 rounded-2xl ${
                        m.role === "user"
                          ? "bg-gradient-to-br from-[#E8C988] to-[#C8A45D] text-black rounded-br-sm"
                          : "bg-white/5 border border-white/5 text-white/85 rounded-bl-sm"
                      }`}
                    >
                      {m.text}
                    </div>
                    {m.role === "user" && (
                      <div className="h-7 w-7 shrink-0 grid place-items-center rounded-full bg-white/10 text-white/70">
                        <User className="h-3.5 w-3.5" />
                      </div>
                    )}
                  </motion.div>
                ))}
                {typing && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex gap-2 justify-start"
                  >
                    <div className="h-7 w-7 grid place-items-center rounded-full bg-[#C8A45D]/15 text-[#E8C988]">
                      <Bot className="h-3.5 w-3.5" />
                    </div>
                    <div className="bg-white/5 border border-white/5 rounded-2xl rounded-bl-sm px-4 py-3 flex gap-1">
                      {[0, 1, 2].map((d) => (
                        <span key={d} className="h-1.5 w-1.5 rounded-full bg-[#C8A45D] animate-bounce" style={{ animationDelay: `${d * 0.15}s` }} />
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="mt-3 flex items-center gap-2 rounded-full bg-white/5 border border-white/5 px-4 py-2.5">
              <input
                disabled
                placeholder="Ask about reservations, menu, hours..."
                className="flex-1 bg-transparent text-sm outline-none placeholder:text-white/30"
              />
              <button className="grid h-8 w-8 place-items-center rounded-full bg-gradient-to-br from-[#E8C988] to-[#C8A45D] text-black">
                <Send className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="order-1 lg:order-2"
        >
          <div className="text-xs uppercase tracking-[0.3em] text-[#C8A45D] mb-5">AI Chatbot Demo</div>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl leading-[1.05]">
            A <span className="gold-text">concierge</span> on every page.
          </h2>
          <p className="mt-6 text-white/65 text-lg leading-relaxed">
            Embed the chatbot on your website and let guests get instant, human-like answers about your menu, hours, events, and reservations — without lifting a finger.
          </p>
          <div className="mt-8 grid grid-cols-2 gap-3 max-w-md">
            {["Instant Replies", "Restaurant FAQs", "Menu Questions", "Reservation Support", "Event Booking", "Business Hours"].map((b) => (
              <div key={b} className="flex items-center gap-2 text-sm text-white/75 px-3 py-2 rounded-lg glass">
                <span className="h-1.5 w-1.5 rounded-full bg-[#C8A45D]" /> {b}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
