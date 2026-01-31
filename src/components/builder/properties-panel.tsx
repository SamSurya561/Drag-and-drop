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
  AlignHorizontalSpaceBetween,
  AlignJustify,
  AlignLeft,
  AlignRight,
  AlignVerticalJustifyCenter,
  AlignVerticalJustifyEnd,
  AlignVerticalJustifyStart,
  ChevronsUpDown,
} from "lucide-react";
import { Button } from "../ui/button";
import { ScrollArea } from "../ui/scroll-area";
import { Separator } from "../ui/separator";

export function PropertiesPanel() {
  return (
    <aside className="w-80 border-l bg-background">
      <div className="border-b p-4 text-center">
        <h3 className="font-semibold">Properties</h3>
      </div>
      <ScrollArea className="h-[calc(100vh-3.5rem)]">
        <Accordion type="multiple" defaultValue={['layout', 'typography', 'appearance']} className="w-full">
          <AccordionItem value="layout">
            <AccordionTrigger className="px-4 py-3 text-sm font-medium">Layout</AccordionTrigger>
            <AccordionContent className="px-4">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label>Display</Label>
                    <Select defaultValue="flex">
                      <SelectTrigger>
                        <SelectValue placeholder="Select display" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="flex">Flex</SelectItem>
                        <SelectItem value="grid">Grid</SelectItem>
                        <SelectItem value="block">Block</SelectItem>
                        <SelectItem value="inline-block">Inline-Block</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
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
                  <Separator />
                  <div className="space-y-2">
                    <Label>Align Content</Label>
                    <div className="flex gap-1">
                      <Button variant="outline" size="icon" className="h-8 w-8"><AlignVerticalJustifyStart className="h-4 w-4" /></Button>
                      <Button variant="outline" size="icon" className="h-8 w-8"><AlignVerticalJustifyCenter className="h-4 w-4" /></Button>
                      <Button variant="outline" size="icon" className="h-8 w-8"><AlignVerticalJustifyEnd className="h-4 w-4" /></Button>
                      <Button variant="outline" size="icon" className="h-8 w-8"><ChevronsUpDown className="h-4 w-4" /></Button>
                    </div>
                  </div>
                   <div className="space-y-2">
                    <Label>Justify Content</Label>
                    <div className="flex gap-1">
                      <Button variant="outline" size="icon" className="h-8 w-8"><AlignHorizontalJustifyStart className="h-4 w-4" /></Button>
                      <Button variant="outline" size="icon" className="h-8 w-8"><AlignHorizontalJustifyCenter className="h-4 w-4" /></Button>
                      <Button variant="outline" size="icon" className="h-8 w-8"><AlignHorizontalJustifyEnd className="h-4 w-4" /></Button>
                      <Button variant="outline" size="icon" className="h-8 w-8"><AlignHorizontalSpaceBetween className="h-4 w-4" /></Button>
                    </div>
                  </div>
                  <Separator />
                  <div className="space-y-2">
                      <Label>Padding</Label>
                      <div className="grid grid-cols-2 gap-2">
                          <Input placeholder="Top" />
                          <Input placeholder="Right" />
                          <Input placeholder="Bottom" />
                          <Input placeholder="Left" />
                      </div>
                  </div>
                </div>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="typography">
            <AccordionTrigger className="px-4 py-3 text-sm font-medium">Typography</AccordionTrigger>
            <AccordionContent className="px-4">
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
                        <Select defaultValue="400">
                           <SelectTrigger>
                              <SelectValue placeholder="Select weight" />
                            </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="400">Regular</SelectItem>
                            <SelectItem value="500">Medium</SelectItem>
                            <SelectItem value="600">Semi-Bold</SelectItem>
                            <SelectItem value="700">Bold</SelectItem>
                          </SelectContent>
                        </Select>
                    </div>
                </div>
                <div className="flex gap-1">
                    <Button variant="outline" size="icon" className="h-8 w-8"><AlignLeft className="h-4 w-4" /></Button>
                    <Button variant="outline" size="icon" className="h-8 w-8"><AlignCenter className="h-4 w-4" /></Button>
                    <Button variant="outline" size="icon" className="h-8 w-8"><AlignRight className="h-4 w-4" /></Button>
                    <Button variant="outline" size="icon" className="h-8 w-8"><AlignJustify className="h-4 w-4" /></Button>
                </div>
              </div>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="appearance">
            <AccordionTrigger className="px-4 py-3 text-sm font-medium">Appearance</AccordionTrigger>
            <AccordionContent className="px-4">
                <div className="space-y-4">
                    <div className="space-y-2">
                        <Label>Background</Label>
                        <div className="flex items-center gap-2">
                            <div className="h-8 w-8 rounded-md border" style={{backgroundColor: 'hsl(var(--card))'}}></div>
                            <Input defaultValue="hsl(var(--card))" className="flex-1"/>
                        </div>
                    </div>
                     <div className="space-y-2">
                        <Label>Text Color</Label>
                        <div className="flex items-center gap-2">
                            <div className="h-8 w-8 rounded-md border" style={{backgroundColor: 'hsl(var(--card-foreground))'}}></div>
                            <Input defaultValue="hsl(var(--card-foreground))" className="flex-1"/>
                        </div>
                    </div>
                    <div className="space-y-2">
                        <Label>Border</Label>
                        <div className="flex items-center gap-2">
                            <div className="h-8 w-8 rounded-md border" style={{borderColor: 'hsl(var(--border))'}}></div>
                            <Input defaultValue="hsl(var(--border))" className="flex-1"/>
                        </div>
                    </div>
                     <div className="space-y-2">
                        <Label>Border Radius</Label>
                        <Input defaultValue="0.75rem" />
                    </div>
                </div>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="effects">
            <AccordionTrigger className="px-4 py-3 text-sm font-medium">Effects</AccordionTrigger>
            <AccordionContent className="px-4">
              <div className="space-y-2">
                  <Label>Opacity</Label>
                  <Input defaultValue="1" />
              </div>
              <div className="mt-4 space-y-2">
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
