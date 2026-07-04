import type { Metadata } from 'next';
import './globals.css';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { ThemeProvider } from '@/components/ThemeProvider';
import { ToasterProvider } from '@/components/ui/Toaster';

export const metadata: Metadata = {
  title: 'File to Markdown | LocalPDF',
  description: 'Convert any file to clean Markdown locally. No uploads. No noise. Precise Markdown for developers and AI workflows.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className="min-h-screen flex flex-col bg-base text-high">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          <ToasterProvider>
            <Navbar />
            <main className="flex-1 container mx-auto max-w-[1280px] w-full px-6 py-12">
              {children}
            </main>
            <Footer />
          </ToasterProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
