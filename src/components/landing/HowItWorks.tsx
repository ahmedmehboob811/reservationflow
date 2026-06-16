import { motion } from "framer-motion";

const steps = [
  { n: "01", title: "Customer visits your website", desc: "Guests land on your site or call your phone line — at any hour, in any language." },
  { n: "02", title: "AI answers and books in real time", desc: "ReservationFlow AI understands intent, checks availability, and confirms the booking instantly." },
  { n: "03", title: "You receive confirmed bookings", desc: "Reservations land in your system automatically. Your staff focuses on hospitality, not the phone." },
];

export function HowItWorks() {
  return (
    <section id="how" className="relative py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="max-w-2xl mb-16">
          <div className="text-xs uppercase tracking-[0.3em] text-[#C8A45D] mb-5">How it works</div>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl leading-[1.05]">
            Three steps to <span className="gold-text">effortless</span> hospitality.
          </h2>
        </div>

        <div className="relative grid md:grid-cols-3 gap-8">
          <div className="hidden md:block absolute top-12 left-[12%] right-[12%] h-px bg-gradient-to-r from-transparent via-[#C8A45D]/40 to-transparent" />
          {steps.map((s, i) => (
            <motion.div
              key={s.n}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="relative text-center md:text-left"
            >
              <div className="mx-auto md:mx-0 grid h-24 w-24 place-items-center rounded-full bg-black gold-border font-display text-3xl gold-text relative z-10">
                {s.n}
              </div>
              <h3 className="font-display text-2xl mt-6">{s.title}</h3>
              <p className="text-white/60 mt-3 leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
