import { FileStack } from 'lucide-react';

export function EmptyState() {
  return (
    <div className="text-center py-12 border border-dashed border-neutral-600 rounded-lg bg-transparent">
      <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-bg-surface-1 mb-4">
        <FileStack size={24} className="text-text-low" />
      </div>
      <p className="text-body-md font-medium text-text-medium">No active conversions</p>
      <p className="mt-1 text-body-sm text-text-low">
        Files you add will appear here.
      </p>
    </div>
  );
}
