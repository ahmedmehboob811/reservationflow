import { motion } from "framer-motion";
import { Phone, MessageSquare, AudioLines, CalendarClock, BarChart3, Languages } from "lucide-react";

const features = [
  { icon: Phone, title: "AI Reservation Assistant", desc: "Book tables instantly, 24/7, with natural conversational AI." },
  { icon: MessageSquare, title: "AI Chatbot", desc: "Answer customer questions automatically on your website." },
  { icon: AudioLines, title: "Voice AI", desc: "Human-like conversations powered by ElevenLabs." },
  { icon: CalendarClock, title: "Smart Scheduling", desc: "Automatically manage table availability in real time." },
  { icon: BarChart3, title: "Restaurant Analytics", desc: "Track reservations and customer interactions effortlessly." },
  { icon: Languages, title: "Multi-language Support", desc: "Serve guests in over 12 languages, seamlessly." },
];

export function Features() {
  return (
    <section id="features" className="relative py-32 bg-gradient-to-b from-black via-[#0e0e0e] to-black">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="max-w-2xl mb-16">
          <div className="text-xs uppercase tracking-[0.3em] text-[#C8A45D] mb-5">Features</div>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl leading-[1.05]">
            Built to <span className="gold-text">elevate</span> every reservation.
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              whileHover={{ y: -6 }}
              className="group relative p-8 rounded-2xl glass hover:gold-border transition-all overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#C8A45D]/0 to-[#C8A45D]/0 group-hover:from-[#C8A45D]/10 transition-colors" />
              <div className="relative">
                <div className="inline-grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-[#E8C988]/20 to-[#C8A45D]/5 gold-border text-[#E8C988] mb-6">
                  <f.icon className="h-5 w-5" />
                </div>
                <h3 className="font-display text-2xl mb-2">{f.title}</h3>
                <p className="text-white/60 text-sm leading-relaxed">{f.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
