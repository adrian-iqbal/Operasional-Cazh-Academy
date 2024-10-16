import React, { useState } from "react";
import MonacoEditor from "@monaco-editor/react";

interface CodeBlockProps {
  language?: string;
  initialCode?: string;
  onChange?: (value: string) => void;
}

const CodeBlock: React.FC<CodeBlockProps> = ({
  language = "javascript",
  initialCode = `// Start typing your code here\nconsole.log('Hello, World!');`,
  onChange,
}) => {
  const [code, setCode] = useState<string>(initialCode);

  const handleEditorChange = (value: string | undefined) => {
    setCode(value || "");

    if (onChange) {
      onChange(value || "");
    }
  };

  return (
    <div style={{ height: "500px", border: "1px solid #ddd" }}>
      <MonacoEditor
        height="100%"
        language={language}
        theme="vs-dark"
        value={code}
        onChange={handleEditorChange}
        options={{
          selectOnLineNumbers: true,
          automaticLayout: true,
        }}
      />
    </div>
  );
};

export default CodeBlock;
