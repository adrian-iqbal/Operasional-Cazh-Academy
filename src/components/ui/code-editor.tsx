import React, { useState } from "react";
import MonacoEditor from "@monaco-editor/react";

interface CodeEditorProps {
  language?: string;
  initialCode?: string;
  onChange?: (value: string) => void;
  options?: {
    selectOnLineNumbers: boolean;
    automaticLayout: boolean;
  };
}

const CodeEditor: React.FC<CodeEditorProps> = ({
  language = "javascript",
  initialCode = `// Start typing your code here\nconsole.log('Hello, World!');`,
  onChange,
  options = {
    selectOnLineNumbers: true,
    automaticLayout: true,
  },
}) => {
  const [code, setCode] = useState<string>(initialCode);

  const handleEditorChange = (value: string | undefined) => {
    setCode(value || "");

    if (onChange) {
      onChange(value || "");
    }
  };

  return (
    <div className="h-[200px] rounded-md overflow-hidden">
      <MonacoEditor
        height="100%"
        theme="vs-dark"
        language={language}
        value={code}
        onChange={handleEditorChange}
        options={options}
      />
    </div>
  );
};

export default CodeEditor;
