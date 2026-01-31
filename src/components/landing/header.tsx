'use client';
import Link from 'next/link';
import { BoxSelect } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ThemeToggle } from '../theme-toggle';
import { motion } from 'framer-motion';
import { usePathname } from 'next/navigation';

export function LandingHeader() {
  const pathname = usePathname();

  return (
    <motion.header 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60"
    >
      <div className="container flex h-16 items-center">
        <Link href="/" className="flex items-center gap-2 font-semibold">
          <BoxSelect className="h-6 w-6 text-primary" />
          <span className="">Drag & Drop</span>
        </Link>
        <nav className="ml-auto flex items-center gap-2">
          {pathname !== '/login' && (
            <Button variant="ghost" asChild>
              <Link href="/login">Login</Link>
            </Button>
          )}
          {pathname !== '/signup' && (
            <Button asChild>
              <Link href="/signup">Sign Up</Link>
            </Button>
          )}
          <ThemeToggle />
        </nav>
      </div>
    </motion.header>
  );
}
