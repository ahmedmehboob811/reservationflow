import { Instagram, Twitter, Linkedin, Facebook, Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative pt-20 pb-10 border-t border-white/5 bg-black">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid lg:grid-cols-4 gap-10 pb-12 border-b border-white/5">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2.5 mb-5">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-[#E8C988] to-[#A07F3E] text-black font-display text-lg font-bold">R</span>
              <span className="font-display text-xl tracking-wide">
                Reservation<span className="gold-text">Flow</span> AI
              </span>
            </div>
            <p className="text-white/55 max-w-md text-sm leading-relaxed">
              The smart AI reservation & customer support platform for restaurants, cafés, and hospitality businesses.
            </p>
            <div className="mt-6 flex gap-3">
              {[Instagram, Twitter, Linkedin, Facebook].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label="Social link"
                  className="grid h-10 w-10 place-items-center rounded-full glass hover:gold-border hover:text-[#E8C988] transition-colors text-white/70"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <div className="text-xs uppercase tracking-[0.25em] text-white/40 mb-5">Contact</div>
            <ul className="space-y-3 text-sm text-white/65">
              <li className="flex items-center gap-3"><Mail className="h-4 w-4 text-[#C8A45D]" /> hello@reservationflow.ai</li>
              <li className="flex items-center gap-3"><Phone className="h-4 w-4 text-[#C8A45D]" /> +1 (415) 555-0142</li>
              <li className="flex items-start gap-3"><MapPin className="h-4 w-4 text-[#C8A45D] mt-0.5" /> 1 Market Street, San Francisco, CA</li>
            </ul>
          </div>

          <div>
            <div className="text-xs uppercase tracking-[0.25em] text-white/40 mb-5">Company</div>
            <ul className="space-y-3 text-sm text-white/65">
              <li><a href="#about" className="hover:text-[#E8C988] transition-colors">About</a></li>
              <li><a href="#features" className="hover:text-[#E8C988] transition-colors">Features</a></li>
              <li><a href="#demo" className="hover:text-[#E8C988] transition-colors">Demo</a></li>
              <li><a href="#faq" className="hover:text-[#E8C988] transition-colors">FAQ</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/40">
          <div>© {new Date().getFullYear()} ReservationFlow AI. All rights reserved.</div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
