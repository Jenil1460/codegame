import { useState } from "react";
import Editor from "@monaco-editor/react";
import { runCode } from "@/lib/judge0";

const CodeEditor = () => {
  const [code, setCode] = useState<string>("print('Hello World')");
  const [output, setOutput] = useState<string>("");

  const handleRun = async () => {
    try {
      setOutput("⏳ Running...");
      const result = await runCode({
        source: code,
        language_id: 71, // Python 3 (default). You can replace with dropdown for multi-language
      });
      setOutput(result.stdout || result.stderr || "⚠️ No output");
    } catch (err: any) {
      setOutput("❌ Error: " + err.message);
    }
  };

  return (
    <div className="w-full h-full flex flex-col">
      <Editor
        height="300px"
        defaultLanguage="python"
        value={code}
        theme="vs-dark"
        onChange={(val) => setCode(val || "")}
      />
      <button
        onClick={handleRun}
        className="mt-4 px-6 py-2 bg-green-600 text-white rounded hover:bg-green-700"
      >
        ▶ Run
      </button>
      <pre className="mt-4 bg-black text-green-400 p-4 rounded h-40 overflow-auto">
        {output}
      </pre>
    </div>
  );
};

export default CodeEditor;
