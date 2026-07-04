'use client';

import { AnimatePresence } from 'framer-motion';
import { FileCard, FileQueueItem } from './FileCard';

interface FileQueueProps {
  items: FileQueueItem[];
  onRemove: (id: string) => void;
  onRetry: (id: string) => void;
  onCopy: (id: string) => void;
  onDownload: (id: string) => void;
}

export function FileQueue({ items, ...handlers }: FileQueueProps) {
  if (!items.length) return null;

  return (
    <div className="mt-8 space-y-3">
      <h2 className="text-heading-sm font-medium text-text-medium">Conversion Queue</h2>
      <div className="flex flex-col gap-3">
        <AnimatePresence mode="popLayout">
          {items.map((item) => (
            <FileCard key={item.id} item={item} {...handlers} />
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
