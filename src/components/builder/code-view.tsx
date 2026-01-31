import { ScrollArea } from "@/components/ui/scroll-area";

export function CodeView() {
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
    <div className="flex-1 overflow-hidden">
      <ScrollArea className="h-full">
        <pre className="h-full w-full bg-[#0D1117] p-4 text-sm text-white font-code">
          <code>{codeSnippet}</code>
        </pre>
      </ScrollArea>
    </div>
  );
}
