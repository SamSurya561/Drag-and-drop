'use client';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';

export function LandingShowcase() {
  const showcaseImage = PlaceHolderImages.find((img) => img.id === 'showcase-builder');

  return (
    <section className="bg-secondary/50 dark:bg-black py-20 md:py-32">
      <div className="container">
        <div className="text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 20, filter: 'blur(5px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="text-3xl font-bold tracking-tight sm:text-4xl"
          >
            Visualize Your Masterpiece
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20, filter: 'blur(5px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.5, delay: 0.1, ease: 'easeOut' }}
            className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground"
          >
            Our powerful builder gives you a live preview of your site as you build it.
          </motion.p>
        </div>
        <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9, filter: 'blur(10px)' }}
            whileInView={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
             className="mt-16"
        >
            <Card className="overflow-hidden border-2 border-primary/10 shadow-2xl shadow-primary/10">
                {showcaseImage && (
                    <Image
                        src={showcaseImage.imageUrl}
                        alt={showcaseImage.description}
                        width={1200}
                        height={750}
                        className="w-full"
                        data-ai-hint={showcaseImage.imageHint}
                        priority
                    />
                )}
            </Card>
        </motion.div>
      </div>
    </section>
  );
}
