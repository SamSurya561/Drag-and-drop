import { LandingHeader } from "@/components/landing/header";
import { LandingHero } from "@/components/landing/hero";
import { LandingLogos } from "@/components/landing/logos";

export default function LandingPage() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-background dark:bg-black">
      <LandingHeader />
      <main className="flex-1">
        <LandingHero />
        <LandingLogos />
      </main>
    </div>
  );
}
