import Link from 'next/link';
import { BoxSelect, Twitter, Github, Linkedin } from 'lucide-react';

export function LandingFooter() {
  return (
    <footer className="border-t">
      <div className="container py-12">
        <div className="flex flex-col gap-8 md:flex-row md:justify-between">
          <div className="flex flex-col gap-4">
            <Link href="/" className="flex items-center gap-2 font-semibold">
              <BoxSelect className="h-6 w-6 text-primary" />
              <span className="">Drag & Drop</span>
            </Link>
            <p className="max-w-xs text-muted-foreground">
              The modern website builder for everyone.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            <div className="flex flex-col gap-3">
              <h4 className="font-semibold">Product</h4>
              <Link href="#" className="text-muted-foreground hover:text-primary">Features</Link>
              <Link href="#" className="text-muted-foreground hover:text-primary">Pricing</Link>
              <Link href="#" className="text-muted-foreground hover:text-primary">Templates</Link>
            </div>
            <div className="flex flex-col gap-3">
              <h4 className="font-semibold">Company</h4>
              <Link href="#" className="text-muted-foreground hover:text-primary">About Us</Link>
              <Link href="#" className="text-muted-foreground hover:text-primary">Careers</Link>
              <Link href="#" className="text-muted-foreground hover:text-primary">Contact</Link>
            </div>
            <div className="flex flex-col gap-3">
              <h4 className="font-semibold">Resources</h4>
              <Link href="#" className="text-muted-foreground hover:text-primary">Blog</Link>
              <Link href="#" className="text-muted-foreground hover:text-primary">Support</Link>
              <Link href="#" className="text-muted-foreground hover:text-primary">Community</Link>
            </div>
             <div className="flex flex-col gap-3">
              <h4 className="font-semibold">Legal</h4>
              <Link href="#" className="text-muted-foreground hover:text-primary">Privacy Policy</Link>
              <Link href="#" className="text-muted-foreground hover:text-primary">Terms of Service</Link>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between border-t pt-8 sm:flex-row">
            <p className="text-sm text-muted-foreground">
                © {new Date().getFullYear()} Drag & Drop, Inc. All rights reserved.
            </p>
            <div className="mt-4 flex items-center gap-4 sm:mt-0">
                <Link href="#" className="text-muted-foreground hover:text-primary"><Twitter className="h-5 w-5"/></Link>
                <Link href="#" className="text-muted-foreground hover:text-primary"><Github className="h-5 w-5"/></Link>
                <Link href="#" className="text-muted-foreground hover:text-primary"><Linkedin className="h-5 w-5"/></Link>
            </div>
        </div>
      </div>
    </footer>
  );
}
