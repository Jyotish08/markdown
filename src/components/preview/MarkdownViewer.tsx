'use client';

import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { CodeBlock } from './CodeBlock';

interface MarkdownViewerProps {
  content: string;
}

export function MarkdownViewer({ content }: MarkdownViewerProps) {
  return (
    <div className="markdown-body max-w-none px-6 py-4 text-body-md text-text-medium leading-relaxed">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          h1: ({ node, ...props }) => <h1 className="text-display-lg font-semibold tracking-tight text-text-high mt-8 mb-4" {...props} />,
          h2: ({ node, ...props }) => <h2 className="text-heading-xl font-semibold tracking-tight text-text-high mt-6 mb-3" {...props} />,
          h3: ({ node, ...props }) => <h3 className="text-heading-lg font-medium text-text-high mt-5 mb-2" {...props} />,
          h4: ({ node, ...props }) => <h4 className="text-heading-md font-medium text-text-high mt-4 mb-2" {...props} />,
          p: ({ node, ...props }) => <p className="my-4 leading-relaxed" {...props} />,
          a: ({ node, ...props }) => <a className="text-primary-400 hover:text-primary-500 underline underline-offset-2 transition-colors" target="_blank" rel="noopener noreferrer" {...props} />,
          ul: ({ node, ...props }) => <ul className="list-disc pl-6 my-4 space-y-2" {...props} />,
          ol: ({ node, ...props }) => <ol className="list-decimal pl-6 my-4 space-y-2" {...props} />,
          li: ({ node, ...props }) => <li className="leading-relaxed" {...props} />,
          blockquote: ({ node, ...props }) => <blockquote className="border-l-2 border-primary-500 pl-4 italic text-text-low my-4" {...props} />,
          hr: ({ node, ...props }) => <hr className="border-neutral-600 my-8" {...props} />,
          table: ({ node, ...props }) => (
            <div className="overflow-x-auto my-6 border border-neutral-600 rounded-md">
              <table className="w-full text-left border-collapse" {...props} />
            </div>
          ),
          th: ({ node, ...props }) => <th className="px-4 py-2 border-b border-neutral-600 bg-bg-surface-2 font-medium text-text-high" {...props} />,
          td: ({ node, ...props }) => <td className="px-4 py-2 border-b border-neutral-600" {...props} />,
          code: ({ node, inline, className, children, ...props }: any) => {
            const match = /language-(\w+)/.exec(className || '');
            const codeString = String(children).replace(/\n$/, '');
            
            if (!inline && match) {
              return <CodeBlock language={match[1]} code={codeString} />;
            }
            
            return (
              <code className="px-1.5 py-0.5 rounded-sm bg-bg-surface-3 font-mono text-code-sm text-primary-400" {...props}>
                {children}
              </code>
            );
          },
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
