'use client'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  AlignCenter,
  AlignHorizontalJustifyCenter,
  AlignHorizontalJustifyEnd,
  AlignHorizontalJustifyStart,
  AlignHorizontalSpaceAround,
  AlignHorizontalSpaceBetween,
  AlignJustify,
  AlignLeft,
  AlignRight,
  AlignVerticalJustifyCenter,
  AlignVerticalJustifyEnd,
  AlignVerticalJustifyStart,
} from "lucide-react";
import { Button } from "../ui/button";
import { ScrollArea } from "../ui/scroll-area";

export function PropertiesPanel() {
  return (
    <aside className="w-80 border-l bg-background">
      <div className="border-b p-4 text-center">
        <h3 className="font-semibold">Properties</h3>
      </div>
      <ScrollArea className="h-[calc(100vh-3.5rem)]">
        <Accordion type="multiple" defaultValue={['appearance', 'typography', 'layout']} className="w-full px-4">
          <AccordionItem value="layout">
            <AccordionTrigger className="py-3 text-sm font-medium">Layout</AccordionTrigger>
            <AccordionContent>
                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <Label>Width</Label>
                        <Input defaultValue="auto" />
                    </div>
                    <div className="space-y-2">
                        <Label>Height</Label>
                        <Input defaultValue="auto" />
                    </div>
                </div>
                 <div className="mt-4 space-y-2">
                    <Label>Padding</Label>
                    <div className="grid grid-cols-2 gap-2">
                        <Input placeholder="Top" />
                        <Input placeholder="Right" />
                        <Input placeholder="Bottom" />
                        <Input placeholder="Left" />
                    </div>
                 </div>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="typography">
            <AccordionTrigger className="py-3 text-sm font-medium">Typography</AccordionTrigger>
            <AccordionContent>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>Font Family</Label>
                  <Select defaultValue="inter">
                    <SelectTrigger>
                      <SelectValue placeholder="Select font" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="inter">Inter</SelectItem>
                      <SelectItem value="source-code-pro">Source Code Pro</SelectItem>
                      <SelectItem value="system">System</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <Label>Font Size</Label>
                        <Input defaultValue="16px" />
                    </div>
                    <div className="space-y-2">
                        <Label>Font Weight</Label>
                        <Input defaultValue="400" />
                    </div>
                </div>
                <div className="flex gap-1">
                    <Button variant="outline" size="icon" className="h-8 w-8">
                        <AlignLeft className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="icon" className="h-8 w-8">
                        <AlignCenter className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="icon" className="h-8 w-8">
                        <AlignRight className="h-4 w-4" />
                    </Button>
                     <Button variant="outline" size="icon" className="h-8 w-8">
                        <AlignJustify className="h-4 w-4" />
                    </Button>
                </div>
              </div>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="appearance">
            <AccordionTrigger className="py-3 text-sm font-medium">Appearance</AccordionTrigger>
            <AccordionContent>
                <div className="space-y-4">
                    <div className="space-y-2">
                        <Label>Background</Label>
                        <div className="flex items-center gap-2">
                            <div className="h-8 w-8 rounded-md border" style={{backgroundColor: 'hsl(var(--primary))'}}></div>
                            <Input defaultValue="hsl(var(--primary))" className="flex-1"/>
                        </div>
                    </div>
                     <div className="space-y-2">
                        <Label>Text Color</Label>
                        <div className="flex items-center gap-2">
                            <div className="h-8 w-8 rounded-md border bg-primary-foreground"></div>
                            <Input defaultValue="hsl(var(--primary-foreground))" className="flex-1"/>
                        </div>
                    </div>
                     <div className="space-y-2">
                        <Label>Border Radius</Label>
                        <Input defaultValue="0.5rem" />
                    </div>
                </div>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="effects">
            <AccordionTrigger className="py-3 text-sm font-medium">Effects</AccordionTrigger>
            <AccordionContent>
            <div className="space-y-2">
                <Label>Box Shadow</Label>
                <Input defaultValue="0 1px 3px 0 rgb(0 0 0 / 0.1)" />
            </div>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </ScrollArea>
    </aside>
  );
}
