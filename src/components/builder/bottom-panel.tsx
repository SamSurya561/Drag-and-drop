import { Terminal as TerminalIcon } from "lucide-react";

export function BottomPanel() {
  return (
    <div className="h-64 min-h-64 border-t bg-background">
       <div className="flex h-10 items-center border-b px-4">
         <TerminalIcon className="mr-2 h-4 w-4" />
         <h3 className="text-sm font-medium">Terminal</h3>
       </div>
       <div className="h-[calc(100%-2.5rem)] w-full bg-[#0D1117] p-4 font-code text-sm text-white">
          <div className="flex items-center gap-2">
            <span className="text-green-400">user@drag-and-drop:~$</span>
            <span>npm run dev</span>
          </div>
          <div className="mt-2 text-gray-400">
            <p>&gt; next dev --turbopack -p 9002</p>
            <p className="text-cyan-400">  ✓ Ready in 3.2s</p>
          </div>
          <div className="mt-4 flex items-center gap-2">
            <span className="text-green-400">user@drag-and-drop:~$</span>
            <span className="w-2 h-4 animate-pulse bg-white"></span>
          </div>
        </div>
    </div>
  );
}
