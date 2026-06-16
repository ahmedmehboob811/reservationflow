import { motion } from "framer-motion";

export function CTA() {
  return (
    <section id="cta" className="relative py-32 overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=2400&q=80"
          alt=""
          className="w-full h-full object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black via-black/90 to-black" />
      </div>

      <div className="relative mx-auto max-w-4xl px-6 lg:px-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="text-xs uppercase tracking-[0.3em] text-[#C8A45D] mb-6">Get started</div>
          <h2 className="font-display text-5xl sm:text-6xl lg:text-7xl leading-[1.02]">
            Ready to transform <br /> your <span className="gold-text">restaurant?</span>
          </h2>
          <p className="mt-6 text-white/65 text-lg max-w-xl mx-auto">
            Join the restaurants reinventing hospitality with ReservationFlow AI. Book your free demo and see it in action.
          </p>
          <a
            href="mailto:hello@reservationflow.ai"
            className="mt-10 inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-br from-[#E8C988] to-[#C8A45D] text-black font-medium shadow-[0_25px_70px_-15px_rgba(200,164,93,0.7)] hover:-translate-y-0.5 transition-transform"
          >
            Book Your Free Demo
            <span>→</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
