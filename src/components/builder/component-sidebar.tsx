import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  ChevronDown,
  LayoutTemplate,
  MousePointer,
  Sparkles,
  Type,
  Image as ImageIcon,
  RectangleHorizontal,
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { ScrollArea } from "@/components/ui/scroll-area";

const components = {
  Layout: [
    { name: "Section", icon: RectangleHorizontal },
    { name: "Container", icon: LayoutTemplate },
  ],
  Basic: [
    { name: "Heading", icon: Type },
    { name: "Button", icon: MousePointer },
    { name: "Image", icon: ImageIcon },
  ],
};

export function ComponentSidebar() {
  return (
    <aside className="flex w-72 flex-col border-r bg-background">
      <div className="p-4">
        <Input placeholder="Search components..." />
      </div>
      <div className="p-4 pt-0">
        <Button className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
          <Sparkles className="mr-2 h-4 w-4" />
          Suggest Components
        </Button>
      </div>
      <ScrollArea className="flex-1">
        <Accordion type="multiple" defaultValue={["layout", "basic"]} className="w-full px-4">
          <AccordionItem value="layout">
            <AccordionTrigger className="py-2 text-sm font-medium">Layout</AccordionTrigger>
            <AccordionContent className="pt-2">
              <div className="grid grid-cols-2 gap-2">
                {components.Layout.map((comp) => (
                  <div key={comp.name} className="flex cursor-grab flex-col items-center gap-2 rounded-md border bg-card p-3 text-center transition-transform hover:shadow-md hover:scale-105 active:cursor-grabbing">
                    <comp.icon className="h-6 w-6 text-muted-foreground" />
                    <span className="text-xs font-medium">{comp.name}</span>
                  </div>
                ))}
              </div>
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="basic">
            <AccordionTrigger className="py-2 text-sm font-medium">Basic</AccordionTrigger>
            <AccordionContent className="pt-2">
            <div className="grid grid-cols-2 gap-2">
                {components.Basic.map((comp) => (
                  <div key={comp.name} className="flex cursor-grab flex-col items-center gap-2 rounded-md border bg-card p-3 text-center transition-transform hover:shadow-md hover:scale-105 active:cursor-grabbing">
                    <comp.icon className="h-6 w-6 text-muted-foreground" />
                    <span className="text-xs font-medium">{comp.name}</span>
                  </div>
                ))}
              </div>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </ScrollArea>
    </aside>
  );
}
