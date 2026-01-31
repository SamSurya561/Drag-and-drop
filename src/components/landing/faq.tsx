'use client';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { motion } from 'framer-motion';

const faqs = [
  {
    question: 'Is it beginner-friendly?',
    answer:
      'Absolutely! Our drag-and-drop editor is designed to be intuitive for everyone, regardless of technical skill. You can build a beautiful website without writing a single line of code.',
  },
  {
    question: 'Can I export my code?',
    answer:
      'Yes. At any point, you can export your project as a standard Next.js application. This gives you the freedom to host it anywhere or customize it further with your own development team.',
  },
  {
    question: 'What is the AI feature?',
    answer:
      'Our AI can help you with multiple tasks: generate entire sections based on a text prompt, suggest improvements for your design, write marketing copy, and even help you with custom code snippets.',
  },
  {
    question: 'Do you offer hosting?',
    answer:
      'Yes, we provide one-click deployment and hosting, powered by a global CDN to ensure your site is fast and reliable everywhere.',
  },
  {
      question: 'Is there a free trial?',
      answer: 'We offer a free plan that includes all the basic features to get you started. You can upgrade to a paid plan for more advanced features, custom domains, and more.'
  }
];

export function LandingFaq() {
  return (
    <section className="py-20 md:py-32">
      <div className="container max-w-4xl">
        <div className="text-center">
            <motion.h2 
                initial={{ opacity: 0, y: 20, filter: 'blur(5px)' }}
                whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
                className="text-3xl font-bold tracking-tight sm:text-4xl"
            >
                Frequently Asked Questions
            </motion.h2>
            <motion.p 
                initial={{ opacity: 0, y: 20, filter: 'blur(5px)' }}
                whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.5, delay: 0.1, ease: 'easeOut' }}
                className="mt-4 text-lg text-muted-foreground"
            >
                Have questions? We have answers.
            </motion.p>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20, filter: 'blur(5px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5, delay: 0.2, ease: 'easeOut' }}
          className="mt-12"
        >
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, i) => (
              <AccordionItem key={i} value={`item-${i}`}>
                <AccordionTrigger className="text-lg">{faq.question}</AccordionTrigger>
                <AccordionContent className="text-base text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}
