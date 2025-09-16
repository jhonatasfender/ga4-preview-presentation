"use client";

import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism";

type CodeBlockProps = {
  code: string;
  language?: "tsx" | "typescript" | "javascript" | "json" | "css" | string;
};

export default function CodeBlock({ code, language = "tsx" }: CodeBlockProps) {
  return (
    <SyntaxHighlighter
      language={language}
      style={oneDark}
      customStyle={{
        borderRadius: 8,
        border: "1px solid var(--border-color, #e5e5e5)",
        background: "#0a0a0a",
        padding: 12,
        fontSize: 13,
        overflow: "auto",
      }}
      wrapLongLines
      showLineNumbers={false}
    >
      {code.trim()}
    </SyntaxHighlighter>
  );
}
