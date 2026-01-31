import { Textarea } from "@/components/ui/textarea";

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
      <Textarea 
        defaultValue={codeSnippet}
        className="h-full w-full resize-none border-0 bg-[#0D1117] p-4 font-code text-sm text-white focus-visible:ring-0 focus-visible:ring-offset-0"
      />
    </div>
  );
}
