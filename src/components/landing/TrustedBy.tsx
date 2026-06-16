import { motion } from "framer-motion";

const brands = ["LUMIÈRE", "MAISON 47", "OAKWOOD", "VELLUTO", "AZURO", "BISTRO NORD"];

export function TrustedBy() {
  return (
    <section className="py-20 border-y border-white/5 bg-black">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <p className="text-center text-xs uppercase tracking-[0.3em] text-white/40 mb-10">
          Trusted by leading restaurants & hospitality brands
        </p>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-8 items-center"
        >
          {brands.map((b) => (
            <div
              key={b}
              className="font-display text-xl tracking-[0.25em] text-white/40 hover:text-[#C8A45D] transition-colors text-center"
            >
              {b}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
