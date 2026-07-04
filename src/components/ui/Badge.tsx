import React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const badgeVariants = cva(
  'inline-flex items-center rounded-full border px-2.5 py-0.5 text-caption font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-primary-400 focus:ring-offset-2 focus:ring-offset-base',
  {
    variants: {
      variant: {
        default: 'border-transparent bg-bg-surface-3 text-text-medium',
        success: 'border-transparent bg-success-100 text-success-500',
        warning: 'border-transparent bg-warning-100 text-warning-500',
        error: 'border-transparent bg-error-100 text-error-500',
        info: 'border-transparent bg-info-100 text-info-500',
        outline: 'text-text-high border-neutral-600',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}
