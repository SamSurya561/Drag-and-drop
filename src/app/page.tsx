import { LandingHeader } from "@/components/landing/header";
import { LandingHero } from "@/components/landing/hero";
import { LandingLogos } from "@/components/landing/logos";
import { LandingFeatures } from "@/components/landing/features";
import { LandingShowcase } from "@/components/landing/showcase";
import { LandingFaq } from "@/components/landing/faq";
import { LandingFooter } from "@/components/landing/footer";

export default function LandingPage() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      <LandingHeader />
      <main className="flex-1">
        <LandingHero />
        <LandingLogos />
        <LandingFeatures />
        <LandingShowcase />
        <LandingFaq />
      </main>
      <LandingFooter />
    </div>
  );
}
