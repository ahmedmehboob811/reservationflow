import { motion } from "framer-motion";
import { PhoneOff, TrendingUp, Clock, HeartHandshake, Zap, Users } from "lucide-react";

const benefits = [
  { icon: PhoneOff, title: "Reduce Missed Calls", desc: "Never miss a booking opportunity again." },
  { icon: TrendingUp, title: "Increase Reservations", desc: "Convert every inquiry into a confirmed table." },
  { icon: Clock, title: "Available 24/7", desc: "Always on, even when your team is off." },
  { icon: HeartHandshake, title: "Better Customer Experience", desc: "Warm, instant, and personalized service." },
  { icon: Zap, title: "Faster Response Times", desc: "Sub-second replies on chat and voice." },
  { icon: Users, title: "Save Staff Time", desc: "Free your team to focus on hospitality." },
];

export function Benefits() {
  return (
    <section className="relative py-32 bg-[#0a0a0a]">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="max-w-2xl mb-16">
          <div className="text-xs uppercase tracking-[0.3em] text-[#C8A45D] mb-5">Benefits</div>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl leading-[1.05]">
            Results you'll feel <span className="gold-text">from day one</span>.
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-white/5 rounded-3xl overflow-hidden">
          {benefits.map((b, i) => (
            <motion.div
              key={b.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="bg-black p-8 hover:bg-[#0e0e0e] transition-colors group"
            >
              <b.icon className="h-7 w-7 text-[#C8A45D] mb-5 group-hover:scale-110 transition-transform" />
              <h3 className="font-display text-xl mb-2">{b.title}</h3>
              <p className="text-white/60 text-sm">{b.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
