import Link from 'next/link';
import { FileText } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-neutral-600 bg-base/80 backdrop-blur-md">
      <div className="container mx-auto max-w-[1280px] flex h-16 items-center justify-between px-6">
        <div className="flex items-center gap-12">
          <Link href="/" className="flex items-center gap-2 text-text-high">
            <FileText size={24} className="text-primary-500" />
            <span className="text-heading-sm font-semibold tracking-tight">File to Markdown</span>
          </Link>
          <nav className="hidden md:flex items-center gap-8">
            <Link href="/convert" className="text-body-sm text-text-medium hover:text-text-high transition-colors duration-fast ease-standard">
              Convert
            </Link>
            <Link href="/history" className="text-body-sm text-text-medium hover:text-text-high transition-colors duration-fast ease-standard">
              History
            </Link>
            <Link href="/settings" className="text-body-sm text-text-medium hover:text-text-high transition-colors duration-fast ease-standard">
              Settings
            </Link>
          </nav>
        </div>
        <div className="flex items-center gap-4">
          <Button variant="secondary" size="sm">GitHub</Button>
          <Button variant="primary" size="sm">Start Converting</Button>
        </div>
      </div>
    </header>
  );
}
