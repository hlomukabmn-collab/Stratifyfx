import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { HowItWorks } from "@/components/HowItWorks";
import { Tiers } from "@/components/Tiers";
import { Tools } from "@/components/Tools";
import { LiveSessions } from "@/components/LiveSessions";
import { Proof } from "@/components/Proof";
import { FinalCTA } from "@/components/FinalCTA";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-ink">
      <Header />
      <Hero />
      <HowItWorks />
      <Tiers />
      <Tools />
      <LiveSessions />
      <Proof />
      <FinalCTA />
      <Footer />
    </main>
  );
}
