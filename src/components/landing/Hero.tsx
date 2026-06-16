import { motion } from "framer-motion";
import { Play, Sparkles } from "lucide-react";

export function Hero() {
  return (
    <section id="top" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=2400&q=80"
          alt="Luxury fine dining restaurant interior"
          className="w-full h-full object-cover"
          loading="eager"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/85 via-black/70 to-black" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(200,164,93,0.15),_transparent_60%)]" />
      </div>

      {/* Floating ornaments */}
      <motion.div
        className="absolute top-32 right-10 h-72 w-72 rounded-full bg-[#C8A45D]/20 blur-3xl animate-float"
        aria-hidden
      />
      <motion.div
        className="absolute bottom-20 left-10 h-64 w-64 rounded-full bg-[#C8A45D]/10 blur-3xl animate-float"
        style={{ animationDelay: "2s" }}
        aria-hidden
      />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-10 pt-32 pb-20 w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-3xl"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass gold-border text-xs uppercase tracking-[0.2em] text-[#E8C988] mb-8">
            <Sparkles className="h-3.5 w-3.5" /> Powered by ElevenLabs Voice AI
          </div>

          <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl xl:text-8xl leading-[1.05] tracking-tight">
            Experience <span className="gold-text">AI-Powered</span> Restaurant Reservations
          </h1>

          <p className="mt-8 text-lg sm:text-xl text-white/70 max-w-2xl leading-relaxed">
            Automate reservations, answer customer questions instantly, and deliver a premium dining experience with ReservationFlow AI.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#cta"
              className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-br from-[#E8C988] to-[#C8A45D] text-black font-medium shadow-[0_20px_60px_-20px_rgba(200,164,93,0.6)] hover:shadow-[0_25px_70px_-15px_rgba(200,164,93,0.8)] transition-all hover:-translate-y-0.5"
            >
              Start Free Demo
              <span className="transition-transform group-hover:translate-x-0.5">→</span>
            </a>
            <a
              href="#demo"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full glass gold-border text-white hover:bg-white/10 transition-colors"
            >
              <Play className="h-4 w-4" /> Watch Demo
            </a>
          </div>

          <div className="mt-16 grid grid-cols-3 gap-6 max-w-lg">
            {[
              { n: "24/7", l: "Availability" },
              { n: "98%", l: "Booking Accuracy" },
              { n: "12+", l: "Languages" },
            ].map((s) => (
              <div key={s.l}>
                <div className="font-display text-3xl sm:text-4xl gold-text">{s.n}</div>
                <div className="text-xs uppercase tracking-widest text-white/50 mt-1">{s.l}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/40 text-xs uppercase tracking-[0.3em]"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        Scroll
      </motion.div>
    </section>
  );
}
