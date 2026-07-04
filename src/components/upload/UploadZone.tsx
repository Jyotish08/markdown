'use client';

import { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { UploadCloud } from 'lucide-react';
import { cn } from '@/lib/utils';

interface UploadZoneProps {
  onFilesAccepted: (files: File[]) => void;
}

export function UploadZone({ onFilesAccepted }: UploadZoneProps) {
  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      if (acceptedFiles?.length) {
        onFilesAccepted(acceptedFiles);
      }
    },
    [onFilesAccepted]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/pdf': ['.pdf'],
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
      'application/vnd.openxmlformats-officedocument.presentationml.presentation': ['.pptx'],
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': ['.xlsx'],
      'text/html': ['.html'],
      'application/epub+zip': ['.epub'],
      'text/plain': ['.txt'],
      'text/csv': ['.csv'],
      'application/xml': ['.xml'],
      'application/json': ['.json'],
    },
  });

  return (
    <div
      {...getRootProps()}
      role="button"
      aria-label="Upload files by drag and drop or browse"
      className={cn(
        'relative w-full p-12 border-2 border-dashed rounded-lg cursor-pointer transition-colors duration-normal ease-standard flex flex-col items-center justify-center text-center group',
        isDragActive
          ? 'border-primary-500 bg-primary-500/5'
          : 'border-neutral-500 hover:border-neutral-400 hover:bg-bg-surface-1'
      )}
    >
      <input {...getInputProps()} />
      <div
        className={cn(
          'w-16 h-16 mb-6 rounded-full flex items-center justify-center transition-colors duration-normal',
          isDragActive ? 'bg-primary-500/10' : 'bg-bg-surface-2 group-hover:bg-bg-surface-3'
        )}
      >
        <UploadCloud
          size={32}
          className={cn(
            'transition-transform duration-normal',
            isDragActive ? 'text-primary-400 scale-110' : 'text-text-low group-hover:text-text-medium'
          )}
        />
      </div>

      {isDragActive ? (
        <p className="text-heading-md font-medium text-primary-400">Drop to upload</p>
      ) : (
        <>
          <p className="text-heading-md font-medium text-text-high">
            Drag files here or click to browse
          </p>
          <p className="mt-2 text-body-sm text-text-low">
            Supports PDF, DOCX, PPTX, XLSX, HTML, EPUB, TXT, CSV, XML, JSON
          </p>
        </>
      )}
    </div>
  );
}
