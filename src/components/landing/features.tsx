'use client';
import { motion } from 'framer-motion';
import { Bot, Code, Edit, Puzzle, Rocket, Zap } from 'lucide-react';

const features = [
  {
    icon: Edit,
    title: 'Intuitive Drag & Drop',
    description: 'Easily build and customize your site with a powerful visual editor. No coding required.',
  },
  {
    icon: Zap,
    title: 'AI-Powered Generation',
    description: 'Let our AI generate layouts, suggest components, and write copy for you in seconds.',
  },
  {
    icon: Rocket,
    title: 'One-Click Deploy',
    description: 'Go live instantly. We handle the hosting, so you can focus on creating.',
  },
  {
    icon: Code,
    title: 'Developer Friendly',
    description: 'Export clean, production-ready code anytime you need to take full control.',
  },
  {
    icon: Puzzle,
    title: 'Extensible Components',
    description: 'Use a rich library of pre-built components or create your own with React.',
  },
  {
    icon: Bot,
    title: 'AI Assistant',
    description: 'Your coding partner that can help you with anything from styling to logic.',
  },
];

export function LandingFeatures() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0, filter: 'blur(5px)' },
    visible: {
      y: 0,
      opacity: 1,
      filter: 'blur(0px)',
      transition: {
        duration: 0.5,
        ease: 'easeOut'
      },
    },
  };

  return (
    <section className="py-20 md:py-32">
      <div className="container">
        <div className="text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 20, filter: 'blur(5px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="text-3xl font-bold tracking-tight sm:text-4xl"
          >
            Everything you need to build your site
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20, filter: 'blur(5px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.5, delay: 0.1, ease: 'easeOut' }}
            className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground"
          >
            From idea to production, we've got you covered.
          </motion.p>
        </div>

        <motion.div 
          className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {features.map((feature) => (
            <motion.div key={feature.title} className="flex flex-col gap-4 rounded-lg border bg-card p-6 shadow-sm" variants={itemVariants}>
              <div className="flex h-12 w-12 items-center justify-center rounded-md bg-primary text-primary-foreground">
                <feature.icon className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-semibold">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
