import { Header } from '@/components/builder/header';
import { ComponentSidebar } from '@/components/builder/component-sidebar';
import { Canvas } from '@/components/builder/canvas';
import { PropertiesPanel } from '@/components/builder/properties-panel';
import { BottomPanel } from '@/components/builder/bottom-panel';

export default function BuilderPage() {
  return (
    <div className="flex h-screen w-full flex-col bg-muted/30 dark:bg-muted/10">
      <Header />
      <div className="flex flex-1 overflow-hidden">
        <ComponentSidebar />
        <main className="flex flex-1 flex-col overflow-x-hidden">
          <Canvas />
          <BottomPanel />
        </main>
        <PropertiesPanel />
      </div>
    </div>
  );
}
