'use client';

import {
  Bot,
  Cloud,
  Code,
  Cpu,
  Database,
  GitBranch,
  PenTool,
  Server,
} from 'lucide-react';

const icons = [
  { icon: GitBranch },
  { icon: Database },
  { icon: Cpu },
  { icon: Code },
  { icon: Cloud },
  { icon: PenTool },
  { icon: Server },
  { icon: Bot },
];

export function LandingLogos() {
  return (
    <section className="py-16 sm:py-24">
      <div className="container">
        <h2 className="text-center text-lg font-semibold leading-8 text-muted-foreground">
          Trusted by the world’s most innovative teams
        </h2>
        <div className="relative mt-10 w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,white_20%,white_80%,transparent)]">
            <div className="animate-scroll flex w-max items-center gap-x-12">
                {[...icons, ...icons].map((item, index) => (
                    <div key={index} className="flex-shrink-0">
                        <item.icon className="h-12 w-12 text-muted-foreground/80" />
                    </div>
                ))}
            </div>
        </div>
      </div>
    </section>
  );
}
