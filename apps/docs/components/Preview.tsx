"use client";

import { useEffect, useState } from "react";
import Prism from "prismjs";
import "prismjs/components/prism-jsx"; // for JSX/TSX highlighting

interface CodePreviewProps {
  code: string;
  children: React.ReactNode;
}

export default function CodePreview({ code, children }: CodePreviewProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    Prism.highlightAll();
  }, []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy code", err);
    }
  };

  return (
    <div className='card mb-4'>
      {/* Live Preview */}
      <div className='card-body'>{children}</div>

      {/* Code block */}
      <div className='position-relative'>
        <button
          onClick={handleCopy}
          className='btn btn-sm btn-outline-secondary position-absolute top-0 end-0 m-2'
        >
          {copied ? "Copied!" : "Copy"}
        </button>
        <pre className='m-0'>
          <code className='language-jsx'>{code}</code>
        </pre>
      </div>
    </div>
  );
}
