'use client';

import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { cn } from '@/lib/utils';

interface CodeBlockProps {
  language?: string;
  code: string;
}

export function CodeBlock({ language, code }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative group my-6 rounded-md border border-neutral-600 bg-bg-surface-2 overflow-hidden">
      <div className="flex items-center justify-between px-4 py-2 border-b border-neutral-600 bg-bg-surface-1">
        <span className="text-caption text-text-low font-mono">
          {language || 'plaintext'}
        </span>
        <button
          onClick={handleCopy}
          className="flex items-center gap-1 text-caption text-text-low hover:text-text-high transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-400 rounded-sm"
          aria-label="Copy code to clipboard"
        >
          {copied ? (
            <>
              <Check size={14} className="text-success-500" />
              Copied
            </>
          ) : (
            <>
              <Copy size={14} />
              Copy
            </>
          )}
        </button>
      </div>
      <pre className="p-4 overflow-x-auto text-code-md font-mono leading-relaxed text-text-medium">
        <code>{code}</code>
      </pre>
    </div>
  );
}
