"use client";

import { useState } from "react";

export function CodeBlock({ code, lang = "bash" }: { code: string; lang?: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {}
  };

  return (
    <div className="relative group my-4">
      <div className="flex items-center justify-between bg-slate-800 text-slate-400 text-xs px-4 py-1.5 rounded-t-lg font-mono">
        <span>{lang}</span>
        <button onClick={copy} className="hover:text-white transition">
          {copied ? "✓ copied" : "copy"}
        </button>
      </div>
      <pre className="code-block rounded-t-none m-0 whitespace-pre-wrap">{code}</pre>
    </div>
  );
}
