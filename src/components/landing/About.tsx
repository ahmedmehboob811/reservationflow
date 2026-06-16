import { motion } from "framer-motion";
import { Check } from "lucide-react";

const items = [
  "Table Reservations",
  "Reservation Modifications",
  "Reservation Cancellations",
  "Customer Questions",
  "Opening Hours",
  "Menu Information",
  "Event Bookings",
  "Phone Call Automation",
  "AI Chat Support",
];

export function About() {
  return (
    <section id="about" className="relative py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10 grid lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="relative"
        >
          <div className="relative rounded-3xl overflow-hidden shadow-[0_30px_80px_-30px_rgba(0,0,0,0.6)]">
            <img
              src="https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1600&q=80"
              alt="Elegant dining table at a fine restaurant"
              className="w-full h-[560px] object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-black/60 to-transparent" />
          </div>
          <div className="absolute -bottom-8 -right-6 glass gold-border rounded-2xl p-6 w-64 hidden sm:block">
            <div className="text-xs uppercase tracking-widest text-[#E8C988] mb-2">Live Today</div>
            <div className="font-display text-3xl gold-text">1,284</div>
            <div className="text-sm text-white/60">Reservations automated</div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          <div className="text-xs uppercase tracking-[0.3em] text-[#C8A45D] mb-5">About the Platform</div>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl leading-[1.05]">
            One assistant for every <span className="gold-text">guest interaction</span>.
          </h2>
          <p className="mt-6 text-white/65 text-lg leading-relaxed">
            ReservationFlow AI is the concierge that never sleeps. From the first phone call to the last menu question, it handles every guest interaction with the warmth, precision, and elegance your restaurant is known for.
          </p>

          <ul className="mt-10 grid grid-cols-2 gap-3">
            {items.map((i) => (
              <li key={i} className="flex items-start gap-2.5 text-sm text-white/80">
                <span className="mt-0.5 grid h-5 w-5 place-items-center rounded-full bg-[#C8A45D]/15 text-[#E8C988] shrink-0">
                  <Check className="h-3 w-3" />
                </span>
                {i}
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
