import { motion } from "framer-motion";
import { Mic, PhoneCall } from "lucide-react";
import { ElevenLabsWidget } from "./ElevenLabsWidget";

export function VoiceDemo() {
  return (
    <section id="demo" className="relative py-32 bg-gradient-to-b from-black to-[#0a0a0a] overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(200,164,93,0.08),_transparent_60%)]" />
      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-[#C8A45D] mb-5">
              <PhoneCall className="h-3.5 w-3.5" /> Live Voice Demo
            </div>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl leading-[1.05]">
              Talk to our <span className="gold-text">AI Reservation</span> Assistant.
            </h2>
            <p className="mt-6 text-white/65 text-lg leading-relaxed">
              Experience how ReservationFlow AI can book, modify, or cancel reservations in real time using ElevenLabs conversational AI. Click the widget and start talking.
            </p>
            <ul className="mt-8 space-y-3 text-white/70">
              {["Book a table for tonight", "Change tomorrow's reservation to 8 PM", "Ask about our tasting menu"].map((q) => (
                <li key={q} className="flex items-center gap-3">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#C8A45D]" /> "{q}"
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="absolute -inset-4 bg-gradient-to-br from-[#C8A45D]/20 to-transparent blur-2xl rounded-3xl" />
            <div className="relative glass gold-border rounded-3xl p-10 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.8)]">
              <div className="flex items-center gap-3 mb-6">
                <div className="grid h-12 w-12 place-items-center rounded-full bg-gradient-to-br from-[#E8C988] to-[#C8A45D] text-black">
                  <Mic className="h-5 w-5" />
                </div>
                <div>
                  <div className="font-display text-lg">Reservation Concierge</div>
                  <div className="text-xs text-white/50 flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" /> Online
                  </div>
                </div>
              </div>

              <div className="min-h-[300px] flex items-center justify-center rounded-2xl bg-black/40 border border-white/5 p-6">
                <ElevenLabsWidget agentId="agent_9101kv5k1e5zfhm8wn2yjkt0drra" />
              </div>

              <p className="text-xs text-white/40 mt-5 text-center">
                Make sure your microphone is enabled. Powered by ElevenLabs.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
