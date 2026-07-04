'use client';

import { motion } from 'framer-motion';
import { FileText, CheckCircle2, Loader2, XCircle, Download, Copy, Trash2, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { cn } from '@/lib/utils';

export type ConversionStatus = 'queued' | 'converting' | 'done' | 'error';

export interface FileQueueItem {
  id: string;
  file: File;
  status: ConversionStatus;
  progress?: number;
  errorMessage?: string;
  markdownResult?: string;
}

interface FileCardProps {
  item: FileQueueItem;
  onRemove: (id: string) => void;
  onRetry: (id: string) => void;
  onCopy: (id: string) => void;
  onDownload: (id: string) => void;
}

export function FileCard({ item, onRemove, onRetry, onCopy, onDownload }: FileCardProps) {
  const formatBytes = (bytes: number, decimals = 1) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const dm = decimals < 0 ? 0 : decimals;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.2, ease: [0.4, 0.0, 0.2, 1] }}
      className="p-4 border border-neutral-600 rounded-md bg-bg-surface-1 hover:bg-bg-surface-2 transition-colors flex flex-col gap-3"
    >
      <div className="flex items-center gap-4">
        <div className="w-10 h-10 rounded-md bg-bg-surface-3 flex items-center justify-center flex-shrink-0">
          <FileText size={20} className="text-text-medium" />
        </div>
        
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <p className="text-body-sm font-medium text-text-high truncate">{item.file.name}</p>
            <span className="text-caption text-text-low flex-shrink-0">{formatBytes(item.file.size)}</span>
          </div>
          
          <div className="mt-1 flex items-center gap-2">
            {item.status === 'queued' && <Badge variant="default">Queued</Badge>}
            {item.status === 'converting' && (
              <Badge variant="info">
                <Loader2 size={12} className="mr-1 animate-spin" />
                Converting {item.progress ? `${Math.round(item.progress)}%` : ''}
              </Badge>
            )}
            {item.status === 'done' && (
              <Badge variant="success">
                <CheckCircle2 size={12} className="mr-1" />
                Completed
              </Badge>
            )}
            {item.status === 'error' && (
              <Badge variant="error">
                <XCircle size={12} className="mr-1" />
                Failed
              </Badge>
            )}
          </div>
        </div>

        <div className="flex items-center gap-1">
          {item.status === 'converting' && (
            <Button variant="tertiary" size="icon" onClick={() => onRemove(item.id)} aria-label="Cancel conversion">
              <XCircle size={16} />
            </Button>
          )}
          {item.status === 'done' && (
            <>
              <Button variant="tertiary" size="icon" onClick={() => onCopy(item.id)} aria-label="Copy markdown">
                <Copy size={16} />
              </Button>
              <Button variant="tertiary" size="icon" onClick={() => onDownload(item.id)} aria-label="Download markdown">
                <Download size={16} />
              </Button>
            </>
          )}
          {item.status === 'error' && (
            <Button variant="tertiary" size="icon" onClick={() => onRetry(item.id)} aria-label="Retry conversion">
              <RotateCcw size={16} />
            </Button>
          )}
          {(item.status === 'queued' || item.status === 'done' || item.status === 'error') && (
            <Button variant="tertiary" size="icon" onClick={() => onRemove(item.id)} aria-label="Remove file">
              <Trash2 size={16} />
            </Button>
          )}
        </div>
      </div>

      {/* Progress Bar */}
      {item.status === 'converting' && item.progress !== undefined && (
        <div className="w-full h-1 bg-bg-surface-3 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-primary-500"
            initial={{ width: 0 }}
            animate={{ width: `${item.progress}%` }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
          />
        </div>
      )}

      {/* Error Message */}
      {item.status === 'error' && item.errorMessage && (
        <div className="p-3 bg-error-100 rounded-sm text-body-sm text-error-700 border border-error-500/20">
          {item.errorMessage}
        </div>
      )}
    </motion.div>
  );
}
