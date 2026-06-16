import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { href: "#about", label: "About" },
  { href: "#features", label: "Features" },
  { href: "#how", label: "How it works" },
  { href: "#demo", label: "Demo" },
  { href: "#faq", label: "FAQ" },
];

export function Nav() {
  const { scrollY } = useScroll();
  const bg = useTransform(scrollY, [0, 80], ["rgba(11,11,11,0)", "rgba(11,11,11,0.85)"]);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      style={{ backgroundColor: bg }}
      className={`fixed top-0 inset-x-0 z-50 transition-all ${scrolled ? "backdrop-blur-xl border-b border-white/5" : ""}`}
    >
      <nav className="mx-auto max-w-7xl px-6 lg:px-10 h-20 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-2.5 group">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-[#E8C988] to-[#A07F3E] text-black font-display text-lg font-bold">R</span>
          <span className="font-display text-xl tracking-wide">
            Reservation<span className="gold-text">Flow</span> AI
          </span>
        </a>

        <ul className="hidden md:flex items-center gap-9 text-sm text-white/70">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="hover:text-white transition-colors story-link">{l.label}</a>
            </li>
          ))}
        </ul>

        <div className="hidden md:flex items-center gap-3">
          <a href="#cta" className="px-5 py-2.5 rounded-full text-sm font-medium bg-gradient-to-br from-[#E8C988] to-[#C8A45D] text-black hover:shadow-[0_10px_30px_-10px_rgba(200,164,93,0.6)] transition-shadow">
            Book a Demo
          </a>
        </div>

        <button className="md:hidden text-white" onClick={() => setOpen(!open)} aria-label="Menu">
          {open ? <X /> : <Menu />}
        </button>
      </nav>

      {open && (
        <div className="md:hidden border-t border-white/5 bg-black/95 backdrop-blur-xl">
          <ul className="px-6 py-5 space-y-4">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={() => setOpen(false)} className="block text-white/80">{l.label}</a>
              </li>
            ))}
            <li>
              <a href="#cta" onClick={() => setOpen(false)} className="inline-block px-5 py-2.5 rounded-full bg-gradient-to-br from-[#E8C988] to-[#C8A45D] text-black text-sm font-medium">
                Book a Demo
              </a>
            </li>
          </ul>
        </div>
      )}
    </motion.header>
  );
}
