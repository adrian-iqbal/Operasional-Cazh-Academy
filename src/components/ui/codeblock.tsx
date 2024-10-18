import { FC, ReactNode } from "react";
import { PrismAsyncLight as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneDark } from "react-syntax-highlighter/dist/cjs/styles/prism";

interface CodeBlockProps {
  children: string | string[];
  language: string;
  showLineNumbers?: boolean;
}

const CodeBlock: FC<CodeBlockProps> = ({
  children,
  language,
  showLineNumbers = true,
}): ReactNode => {
  return (
    <div className="code relative">
      <SyntaxHighlighter
        language={language}
        style={oneDark}
        showLineNumbers={showLineNumbers}
      >
        {children}
      </SyntaxHighlighter>
    </div>
  );
};

export default CodeBlock;
