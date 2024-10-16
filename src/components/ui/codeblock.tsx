import { FC, ReactNode } from "react";
import { PrismAsyncLight as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneDark } from "react-syntax-highlighter/dist/cjs/styles/prism";

const CodeBlock: FC<{ children: string | string[]; language: string }> = ({
  children,
  language,
}): ReactNode => {
  return (
    <div className="code relative">
      <SyntaxHighlighter language={language} style={oneDark} showLineNumbers>
        {children}
      </SyntaxHighlighter>
    </div>
  );
};

export default CodeBlock;
