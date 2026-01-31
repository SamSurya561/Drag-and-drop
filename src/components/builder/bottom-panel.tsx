import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollArea } from "@/components/ui/scroll-area";
import { ChevronRight, Code, Terminal as TerminalIcon } from "lucide-react";

export function BottomPanel() {
  const codeSnippet = `
<div className="p-4 bg-white rounded-lg shadow-md">
  <h1 className="text-2xl font-bold text-gray-800">
    Welcome to Your New Site
  </h1>
  <p className="mt-2 text-gray-600">
    Start building your amazing website with our components.
  </p>
  <button className="mt-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600">
    Get Started
  </button>
</div>
  `.trim();

  return (
    <div className="h-64 min-h-64 border-t bg-background">
      <Tabs defaultValue="code" className="flex h-full flex-col">
        <TabsList className="rounded-none border-b bg-transparent p-0">
          <TabsTrigger
            value="code"
            className="h-10 rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none"
          >
            <Code className="mr-2 h-4 w-4" /> Code
          </TabsTrigger>
          <TabsTrigger
            value="terminal"
            className="h-10 rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none"
          >
            <TerminalIcon className="mr-2 h-4 w-4" /> Terminal
          </TabsTrigger>
        </TabsList>
        <div className="flex-1 overflow-hidden">
          <ScrollArea className="h-full">
            <TabsContent value="code" className="mt-0 h-full">
              <pre className="h-full w-full bg-[#0D1117] p-4 text-sm text-white font-code">
                <code>{codeSnippet}</code>
              </pre>
            </TabsContent>
            <TabsContent value="terminal" className="mt-0 h-full font-code">
              <div className="h-full w-full bg-[#0D1117] p-4 text-sm text-white">
                <div className="flex items-center gap-2">
                  <span className="text-green-400">user@drag-and-drop:~$</span>
                  <span>npm install lucide-react</span>
                </div>
                <div className="mt-2 text-gray-400">
                  <p>up to date, audited 2482 packages in 3s</p>
                  <p>256 packages are looking for funding</p>
                  <p>  run `npm fund` for details</p>
                  <p className="mt-2">found 0 vulnerabilities</p>
                </div>
                <div className="mt-4 flex items-center gap-2">
                  <span className="text-green-400">user@drag-and-drop:~$</span>
                  <span className="w-2 h-4 animate-pulse bg-white"></span>
                </div>
              </div>
            </TabsContent>
          </ScrollArea>
        </div>
      </Tabs>
    </div>
  );
}
