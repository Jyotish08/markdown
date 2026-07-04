'use client';

import { useState } from 'react';
import { UploadZone } from '@/components/upload/UploadZone';
import { FileQueue } from '@/components/upload/FileQueue';
import { EmptyState } from '@/components/upload/EmptyState';
import { FileQueueItem } from '@/components/upload/FileCard';
import { MarkdownSplitView } from '@/components/preview/MarkdownSplitView';

export default function ConvertPage() {
  // Dummy completed file for demonstration of Phase 4 integration
  const [queue, setQueue] = useState<FileQueueItem[]>([
    {
      id: '1',
      file: { name: 'example-document.pdf', size: 102400 } as File,
      status: 'done',
      markdownResult: '# Example Document\n\nThis is a **sample** markdown output generated from a file conversion.\n\n## Features\n\n- Clean typography\n- Syntax highlighting\n\n```typescript\nconst convertFile = (file: File) => {\n  return processToMarkdown(file);\n};\n```',
    }
  ]);

  const handleFilesAccepted = (files: File[]) => {
    const newItems: FileQueueItem[] = files.map((file) => ({
      id: crypto.randomUUID(),
      file,
      status: 'queued',
    }));
    setQueue((prev) => [...prev, ...newItems]);
  };

  const handleRemove = (id: string) => setQueue((prev) => prev.filter((i) => i.id !== id));
  const handleRetry = (id: string) => setQueue((prev) => prev.map((i) => (i.id === id ? { ...i, status: 'queued', errorMessage: undefined } : i)));
  
  // Find the first completed file to show in the preview
  const activePreviewFile = queue.find((i) => i.status === 'done' && i.markdownResult);

  return (
    <div className="max-w-6xl mx-auto w-full">
      <div className="mb-12 text-center">
        <h1 className="text-display-lg font-semibold tracking-tight text-text-high">Convert Documents</h1>
        <p className="mt-4 text-body-md text-text-medium">
          Securely convert your documents into high-quality Markdown, right in your browser.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        <div className="space-y-8">
          <UploadZone onFilesAccepted={handleFilesAccepted} />
          {queue.length === 0 ? (
            <EmptyState />
          ) : (
            <FileQueue
              items={queue}
              onRemove={handleRemove}
              onRetry={handleRetry}
              onCopy={() => {}}
              onDownload={() => {}}
            />
          )}
        </div>

        <div className="lg:sticky lg:top-24">
          {activePreviewFile ? (
            <MarkdownSplitView 
              content={activePreviewFile.markdownResult!} 
              fileName={activePreviewFile.file.name} 
            />
          ) : (
            <div className="flex items-center justify-center h-[70vh] min-h-[400px] border border-dashed border-neutral-600 rounded-lg text-text-low">
              <p>Markdown preview will appear here</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
