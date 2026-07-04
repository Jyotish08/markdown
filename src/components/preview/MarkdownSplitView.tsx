'use client';

import { useRef, useState, useCallback, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Toolbar, ViewMode } from './Toolbar';
import { MarkdownViewer } from './MarkdownViewer';

interface MarkdownSplitViewProps {
  content: string;
  fileName: string;
}

export function MarkdownSplitView({ content, fileName }: MarkdownSplitViewProps) {
  const [mode, setMode] = useState<ViewMode>('split');
  const editorRef = useRef<HTMLDivElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const isScrolling = useRef<'editor' | 'preview' | null>(null);

  const handleEditorScroll = useCallback(() => {
    if (mode !== 'split') return;
    if (isScrolling.current === 'preview') return;
    isScrolling.current = 'editor';

    if (editorRef.current && previewRef.current) {
      const editor = editorRef.current;
      const preview = previewRef.current;
      const percentage = editor.scrollTop / (editor.scrollHeight - editor.clientHeight);
      preview.scrollTop = percentage * (preview.scrollHeight - preview.clientHeight);
    }

    requestAnimationFrame(() => {
      isScrolling.current = null;
    });
  }, [mode]);

  const handlePreviewScroll = useCallback(() => {
    if (mode !== 'split') return;
    if (isScrolling.current === 'editor') return;
    isScrolling.current = 'preview';

    if (editorRef.current && previewRef.current) {
      const editor = editorRef.current;
      const preview = previewRef.current;
      const percentage = preview.scrollTop / (preview.scrollHeight - preview.clientHeight);
      editor.scrollTop = percentage * (editor.scrollHeight - editor.clientHeight);
    }

    requestAnimationFrame(() => {
      isScrolling.current = null;
    });
  }, [mode]);

  // Reset scroll positions when mode changes
  useEffect(() => {
    if (editorRef.current) editorRef.current.scrollTop = 0;
    if (previewRef.current) previewRef.current.scrollTop = 0;
  }, [mode]);

  const handleCopy = () => {
    navigator.clipboard.writeText(content);
  };

  const handleDownload = () => {
    const blob = new Blob([content], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${fileName.replace(/\.[^/.]+$/, '')}.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <motion.div 
      layout
      className="w-full border border-neutral-600 rounded-lg overflow-hidden bg-base shadow-md flex flex-col h-[70vh] min-h-[400px]"
    >
      <Toolbar mode={mode} onModeChange={setMode} onCopy={handleCopy} onDownload={handleDownload} />
      
      <div className="flex-1 flex overflow-hidden">
        {mode !== 'preview' && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className={`h-full overflow-y-auto ${mode === 'split' ? 'w-1/2 border-r border-neutral-600' : 'w-full'}`}
            ref={editorRef}
            onScroll={handleEditorScroll}
          >
            <pre className="p-4 text-code-md font-mono leading-relaxed text-text-medium whitespace-pre-wrap break-words">
              {content}
            </pre>
          </motion.div>
        )}

        {mode !== 'markdown' && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className={`h-full overflow-y-auto ${mode === 'split' ? 'w-1/2' : 'w-full'}`}
            ref={previewRef}
            onScroll={handlePreviewScroll}
          >
            <MarkdownViewer content={content} />
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}
