import { Monitor, Smartphone, Tablet } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

export function Canvas() {
  return (
    <div className="flex flex-1 flex-col">
      <header className="flex h-12 items-center justify-center gap-2 border-b bg-background px-4">
        <Button variant="ghost" size="icon" className="h-8 w-8 text-primary">
          <Monitor className="h-5 w-5" />
        </Button>
        <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground">
          <Tablet className="h-5 w-5" />
        </Button>
        <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground">
          <Smartphone className="h-5 w-5" />
        </Button>
        <Separator orientation="vertical" className="mx-2 h-6" />
        <div className="text-sm text-muted-foreground">1280px</div>
      </header>
      <div className="flex-1 overflow-auto p-4 md:p-8 lg:p-12">
        <div className="mx-auto h-[800px] max-w-full rounded-lg border bg-background shadow-sm transition-all">
          <div
            className="flex h-full w-full items-center justify-center rounded-[inherit]"
            style={{
              backgroundImage:
                "radial-gradient(circle at 1px 1px, hsl(var(--border)) 1px, transparent 0)",
              backgroundSize: "20px 20px",
            }}
          >
            <p className="text-muted-foreground">Drag and drop components here</p>
          </div>
        </div>
      </div>
    </div>
  );
}
