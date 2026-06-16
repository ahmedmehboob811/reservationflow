import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";
import { useState } from "react";

const faqs = [
  { q: "How does the AI reservation system work?", a: "Customers reach out via your website chat or phone. ReservationFlow AI understands their request, checks live availability, and confirms the booking in seconds — pushing it directly to your reservation system." },
  { q: "Can customers modify reservations?", a: "Yes. Guests can move times, change party size, or cancel through voice or chat. The AI handles confirmation messages and updates automatically." },
  { q: "Does it support voice conversations?", a: "Absolutely. Powered by ElevenLabs, the voice agent sounds natural and warm — guests often can't tell they're talking to an AI." },
  { q: "Can it answer menu questions?", a: "Yes. Upload your menu once and the AI can answer questions about dishes, allergens, wine pairings, tasting menus, and seasonal specials." },
  { q: "Does it work on mobile devices?", a: "Yes. The chat widget and voice assistant are fully responsive and optimized for any device." },
  { q: "Is it available 24/7?", a: "Always. ReservationFlow AI never sleeps, never takes a break, and never misses a call — even at 3 AM on a holiday." },
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="relative py-32 bg-[#0a0a0a]">
      <div className="mx-auto max-w-4xl px-6 lg:px-10">
        <div className="text-center mb-14">
          <div className="text-xs uppercase tracking-[0.3em] text-[#C8A45D] mb-5">FAQ</div>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl leading-[1.05]">
            Frequently asked <span className="gold-text">questions</span>
          </h2>
        </div>

        <div className="space-y-3">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <motion.div
                key={f.q}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="glass rounded-2xl overflow-hidden"
              >
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="font-display text-lg sm:text-xl">{f.q}</span>
                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    className="shrink-0 grid h-8 w-8 place-items-center rounded-full bg-[#C8A45D]/15 text-[#E8C988]"
                  >
                    <Plus className="h-4 w-4" />
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <p className="px-6 pb-6 text-white/65 leading-relaxed">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
