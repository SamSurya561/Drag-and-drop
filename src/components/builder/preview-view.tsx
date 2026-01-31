'use client';

import { useState } from 'react';
import { Monitor, Smartphone, Tablet } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { cn } from '@/lib/utils';

export function PreviewView() {
  const [device, setDevice] = useState('desktop');

  const getDeviceWidth = () => {
    switch (device) {
      case 'mobile':
        return '375px';
      case 'tablet':
        return '768px';
      default:
        return '100%';
    }
  };

  const getDeviceHeight = () => {
    switch (device) {
        case 'mobile':
            return '667px';
        case 'tablet':
            return '1024px';
        default:
            return '100%';
    }
  }

  return (
    <div className="flex flex-1 flex-col">
      <header className="flex h-12 items-center justify-center gap-2 border-b bg-background px-4">
        <Button variant="ghost" size="icon" className={cn("h-8 w-8", device === 'desktop' ? 'text-primary' : 'text-muted-foreground')} onClick={() => setDevice('desktop')}>
          <Monitor className="h-5 w-5" />
        </Button>
        <Button variant="ghost" size="icon" className={cn("h-8 w-8", device === 'tablet' ? 'text-primary' : 'text-muted-foreground')} onClick={() => setDevice('tablet')}>
          <Tablet className="h-5 w-5" />
        </Button>
        <Button variant="ghost" size="icon" className={cn("h-8 w-8", device === 'mobile' ? 'text-primary' : 'text-muted-foreground')} onClick={() => setDevice('mobile')}>
          <Smartphone className="h-5 w-5" />
        </Button>
        <Separator orientation="vertical" className="mx-2 h-6" />
        <div className="text-sm text-muted-foreground">{device === 'desktop' ? '1280px' : device === 'tablet' ? '768px' : '375px'}</div>
      </header>
      <div className="flex-1 overflow-auto bg-muted/40 p-4 md:p-8 lg:p-12 flex justify-center items-start">
        <div 
          className="mx-auto rounded-lg border bg-background shadow-sm transition-all"
          style={{ width: getDeviceWidth(), height: getDeviceHeight() }}
        >
          <div
            className="flex h-full w-full items-center justify-center rounded-[inherit]"
          >
             <p className="text-muted-foreground">Preview of your website</p>
          </div>
        </div>
      </div>
    </div>
  );
}
