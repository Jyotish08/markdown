import Link from 'next/link';

export function Footer() {
  return (
    <footer className="border-t border-neutral-600 bg-base">
      <div className="container mx-auto max-w-[1280px] px-6 py-12 flex flex-col md:flex-row justify-between items-start gap-8">
        <div className="max-w-sm">
          <p className="text-body-sm font-medium text-text-high">LocalPDF</p>
          <p className="mt-2 text-caption text-text-low">
            Privacy-first file conversion tools. Files never leave your device.
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-12">
          <div>
            <p className="text-caption font-semibold text-text-low uppercase tracking-wider">Product</p>
            <ul className="mt-4 space-y-3">
              <li><Link href="/convert" className="text-body-sm text-text-medium hover:text-text-high transition-colors">Convert</Link></li>
              <li><Link href="/history" className="text-body-sm text-text-medium hover:text-text-high transition-colors">History</Link></li>
            </ul>
          </div>
          <div>
            <p className="text-caption font-semibold text-text-low uppercase tracking-wider">Resources</p>
            <ul className="mt-4 space-y-3">
              <li><Link href="/docs" className="text-body-sm text-text-medium hover:text-text-high transition-colors">Docs</Link></li>
              <li><Link href="/github" className="text-body-sm text-text-medium hover:text-text-high transition-colors">GitHub</Link></li>
            </ul>
          </div>
          <div>
            <p className="text-caption font-semibold text-text-low uppercase tracking-wider">Legal</p>
            <ul className="mt-4 space-y-3">
              <li><Link href="/privacy" className="text-body-sm text-text-medium hover:text-text-high transition-colors">Privacy</Link></li>
              <li><Link href="/terms" className="text-body-sm text-text-medium hover:text-text-high transition-colors">Terms</Link></li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
