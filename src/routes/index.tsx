import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/landing/Nav";
import { Hero } from "@/components/landing/Hero";
import { TrustedBy } from "@/components/landing/TrustedBy";
import { About } from "@/components/landing/About";
import { Features } from "@/components/landing/Features";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { VoiceDemo } from "@/components/landing/VoiceDemo";
import { ChatDemo } from "@/components/landing/ChatDemo";
import { Benefits } from "@/components/landing/Benefits";
import { Testimonials } from "@/components/landing/Testimonials";
import { FAQ } from "@/components/landing/FAQ";
import { CTA } from "@/components/landing/CTA";
import { Footer } from "@/components/landing/Footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ReservationFlow AI — AI Reservations & Chatbot for Restaurants" },
      {
        name: "description",
        content: "Automate reservations, answer customer questions instantly, and deliver a premium dining experience with ReservationFlow AI — voice and chat AI built for restaurants.",
      },
      { property: "og:title", content: "ReservationFlow AI — Smart AI for Restaurants" },
      { property: "og:description", content: "Voice and chat AI that books, modifies, and supports reservations 24/7." },
      { property: "og:image", content: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1600&q=80" },
      { property: "twitter:image", content: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1600&q=80" },
    ],
  }),
  component: Landing,
});

function Landing() {
  return (
    <main className="bg-background text-foreground">
      <Nav />
      <Hero />
      <TrustedBy />
      <About />
      <Features />
      <HowItWorks />
      <VoiceDemo />
      <ChatDemo />
      <Benefits />
      <Testimonials />
      <FAQ />
      <CTA />
      <Footer />
    </main>
  );
}
