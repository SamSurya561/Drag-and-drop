import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

export function LandingHero() {
  return (
    <section className="relative h-[calc(100vh-3.5rem)] w-full">
      <div className="absolute inset-0 bg-background dark:bg-black dark:bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.3),rgba(255,255,255,0))]"></div>
      <div className="container relative z-10 flex h-full flex-col items-center justify-center text-center">
        <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-7xl">
          Build & Deploy with Ease
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
          A visual builder that streamlines your workflow, from design to development. Create stunning websites with our intuitive drag-and-drop interface.
        </p>
        <div className="mt-8 flex gap-4">
          <Button size="lg" asChild>
            <Link href="/login">
              Start Designing <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <Link href="/login">Start Developing</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
