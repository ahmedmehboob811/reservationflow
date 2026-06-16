import { motion } from "framer-motion";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Sophia Laurent",
    restaurant: "Maison Lumière, Paris",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80",
    quote: "Our missed-call rate dropped to zero. ReservationFlow AI feels like adding a five-star concierge to the team — at a fraction of the cost.",
  },
  {
    name: "Marco Rossi",
    restaurant: "Velluto Ristorante, Milan",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
    quote: "Guests genuinely think they're talking to a person. The voice quality is extraordinary and bookings have grown 32% in two months.",
  },
  {
    name: "Amelia Chen",
    restaurant: "Oakwood House, London",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=200&q=80",
    quote: "It answers menu questions, handles changes, and books events — all in three languages. My team finally has time to focus on guests.",
  },
];

export function Testimonials() {
  return (
    <section className="relative py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="max-w-2xl mb-16">
          <div className="text-xs uppercase tracking-[0.3em] text-[#C8A45D] mb-5">Testimonials</div>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl leading-[1.05]">
            Loved by <span className="gold-text">restaurateurs</span> worldwide.
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.figure
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              whileHover={{ y: -6 }}
              className="glass gold-border rounded-2xl p-8 flex flex-col"
            >
              <div className="flex gap-1 mb-5 text-[#E8C988]">
                {Array.from({ length: 5 }).map((_, k) => (
                  <Star key={k} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <blockquote className="font-display text-xl leading-snug text-white/90 flex-1">
                "{t.quote}"
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <img src={t.avatar} alt={t.name} loading="lazy" className="h-12 w-12 rounded-full object-cover gold-border" />
                <div>
                  <div className="font-medium">{t.name}</div>
                  <div className="text-sm text-white/50">{t.restaurant}</div>
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
