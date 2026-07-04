'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface ProgressProps {
  value?: number; // 0 to 100. If undefined, indeterminate.
  className?: string;
  'aria-label'?: string;
}

export function Progress({ value, className, ...props }: ProgressProps) {
  const isIndeterminate = value === undefined;

  return (
    <div
      className={cn(
        'relative h-1.5 w-full overflow-hidden rounded-full bg-bg-surface-3',
        className
      )}
      role="progressbar"
      aria-valuenow={isIndeterminate ? undefined : value}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={props['aria-label'] || 'progress'}
    >
      {isIndeterminate ? (
        <motion.div
          className="absolute h-full w-1/2 bg-primary-500 rounded-full"
          initial={{ left: '-50%' }}
          animate={{ left: '100%' }}
          transition={{ duration: 1.2, ease: 'easeInOut', repeat: Infinity }}
        />
      ) : (
        <motion.div
          className="absolute h-full bg-primary-500 rounded-full"
          initial={{ width: 0 }}
          animate={{ width: `${value}%` }}
          transition={{ duration: 0.3, ease: [0.4, 0.0, 0.2, 1] }}
        />
      )}
    </div>
  );
}
