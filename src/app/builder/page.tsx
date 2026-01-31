'use client';

import { useState } from 'react';
import { Header } from '@/components/builder/header';
import { ComponentSidebar } from '@/components/builder/component-sidebar';
import { Canvas } from '@/components/builder/canvas';
import { PropertiesPanel } from '@/components/builder/properties-panel';
import { BottomPanel } from '@/components/builder/bottom-panel';
import { CodeView } from '@/components/builder/code-view';
import { PreviewView } from '@/components/builder/preview-view';

export default function BuilderPage() {
  const [activeTab, setActiveTab] = useState('design');

  return (
    <div className="flex h-screen w-full flex-col bg-muted/30 dark:bg-muted/10">
      <Header activeTab={activeTab} setActiveTab={setActiveTab} />
      <div className="flex flex-1 overflow-hidden">
        {activeTab === 'design' && (
          <>
            <ComponentSidebar />
            <main className="flex flex-1 flex-col overflow-x-hidden">
              <Canvas />
            </main>
            <PropertiesPanel />
          </>
        )}
        {activeTab === 'code' && (
          <div className="flex h-full w-full flex-col">
            <CodeView />
            <BottomPanel />
          </div>
        )}
        {activeTab === 'preview' && <PreviewView />}
      </div>
    </div>
  );
}
