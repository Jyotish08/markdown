import { Badge } from '@/components/ui/Badge';
import { ShieldCheck, Lock, Github, Accessibility } from 'lucide-react';

export function TrustSection() {
  return (
    <section className="py-16 border-y border-neutral-600 bg-bg-surface-1">
      <div className="container mx-auto flex flex-wrap items-center justify-center gap-8">
        <Badge variant="outline" className="px-4 py-2 text-body-sm border-neutral-500">
          <ShieldCheck size={16} className="mr-2 text-success-500" /> Local-first
        </Badge>
        <Badge variant="outline" className="px-4 py-2 text-body-sm border-neutral-500">
          <Lock size={16} className="mr-2 text-primary-400" /> No cloud uploads
        </Badge>
        <Badge variant="outline" className="px-4 py-2 text-body-sm border-neutral-500">
          <Github size={16} className="mr-2" /> Open source
        </Badge>
        <Badge variant="outline" className="px-4 py-2 text-body-sm border-neutral-500">
          <Accessibility size={16} className="mr-2 text-info-500" /> WCAG 2.2-ready
        </Badge>
      </div>
    </section>
  );
}
