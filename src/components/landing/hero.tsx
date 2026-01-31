'use client';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight, PlayCircle } from 'lucide-react';
import { motion } from 'framer-motion';

export function LandingHero() {
  return (
    <section className="relative w-full overflow-hidden py-20 md:py-32 lg:py-40">
      <div className="absolute inset-0 -z-10 h-full w-full bg-background">
        <div className="animated-gradient absolute inset-0 -z-10"></div>
      </div>
      <div className="container relative z-10 flex flex-col items-center justify-center text-center">
        <motion.div
          initial={{ opacity: 0, filter: 'blur(10px)', y: 20 }}
          animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' }}
        >
          <div className="inline-block rounded-full bg-secondary px-3 py-1 text-sm text-secondary-foreground">
            Introducing our new AI-powered builder
          </div>
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, filter: 'blur(10px)', y: 20 }}
          animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: 'easeOut' }}
          className="mt-4 text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-7xl"
        >
          Start your dream site.
          <br />
          <span className="text-primary">With AI.</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, filter: 'blur(10px)', y: 20 }}
          animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
          className="mt-6 max-w-2xl text-lg text-muted-foreground"
        >
          Build and deploy stunning websites with our intuitive drag-and-drop
          interface, supercharged by AI. From design to development, streamline
          your workflow.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, filter: 'blur(10px)', y: 20 }}
          animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
          transition={{ duration: 0.9, delay: 0.4, ease: 'easeOut' }}
          className="mt-8 flex flex-col items-center gap-4 sm:flex-row"
        >
          <Button size="lg" asChild>
            <Link href="/login">
              Start Designing <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <Link href="#">
              <PlayCircle className="mr-2 h-4 w-4" /> Watch Demo
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
