'use client';

import { Columns2, Eye, Code2, Copy, Download } from 'lucide-react';
import { cn } from '@/lib/utils';

export type ViewMode = 'split' | 'preview' | 'markdown';

interface ToolbarProps {
  mode: ViewMode;
  onModeChange: (mode: ViewMode) => void;
  onCopy: () => void;
  onDownload: () => void;
}

export function Toolbar({ mode, onModeChange, onCopy, onDownload }: ToolbarProps) {
  const modes: { id: ViewMode; label: string; icon: React.ElementType }[] = [
    { id: 'split', label: 'Split', icon: Columns2 },
    { id: 'preview', label: 'Preview', icon: Eye },
    { id: 'markdown', label: 'Markdown', icon: Code2 },
  ];

  return (
    <div className="flex items-center justify-between p-2 border-b border-neutral-600 bg-bg-surface-1 sticky top-0 z-10 rounded-t-lg">
      <div className="flex items-center gap-1 p-1 rounded-md bg-bg-surface-3">
        {modes.map((m) => (
          <button
            key={m.id}
            onClick={() => onModeChange(m.id)}
            className={cn(
              'flex items-center gap-2 px-3 py-1.5 rounded-sm text-caption font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-400',
              mode === m.id
                ? 'bg-bg-surface-1 text-text-high shadow-sm'
                : 'text-text-low hover:text-text-medium'
            )}
            aria-pressed={mode === m.id}
          >
            <m.icon size={14} />
            {m.label}
          </button>
        ))}
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={onCopy}
          className="flex items-center gap-2 px-3 py-1.5 rounded-md text-caption font-medium text-text-low hover:text-text-high hover:bg-bg-surface-3 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-400"
          aria-label="Copy markdown"
        >
          <Copy size={14} />
          Copy
        </button>
        <button
          onClick={onDownload}
          className="flex items-center gap-2 px-3 py-1.5 rounded-md text-caption font-medium text-text-low hover:text-text-high hover:bg-bg-surface-3 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-400"
          aria-label="Download markdown"
        >
          <Download size={14} />
          Download
        </button>
      </div>
    </div>
  );
}
