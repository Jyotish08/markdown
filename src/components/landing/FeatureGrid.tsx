import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/Card';
import { Layers, Cpu, WifiOff, Code2, ShieldCheck, FileStack } from 'lucide-react';

const features = [
  {
    icon: Layers,
    title: 'Multi-Format Support',
    description: 'Convert PDF, DOCX, PPTX, XLSX, HTML, EPUB, and more into clean Markdown.',
  },
  {
    icon: Cpu,
    title: 'AI-Ready Markdown',
    description: 'Optimized structure for LLMs. Normalized headings, clean tables, and preserved links.',
  },
  {
    icon: WifiOff,
    title: 'Offline Mode',
    description: 'Works entirely in your browser. No server roundtrips required.',
  },
  {
    icon: Code2,
    title: 'Developer-Friendly',
    description: 'Syntax-highlighted code blocks, copy buttons, and split-view preview.',
  },
  {
    icon: FileStack,
    title: 'Batch Conversion',
    description: 'Drag and drop multiple files. Process queues efficiently with parallel parsing.',
  },
  {
    icon: ShieldCheck,
    title: 'Privacy-First',
    description: 'Files never leave your device. Zero data retention by design.',
  },
];

export function FeatureGrid() {
  return (
    <section className="py-24">
      <div className="container mx-auto">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <h2 className="text-display-lg font-semibold tracking-tight text-text-high">
            Built for Engineers
          </h2>
          <p className="mt-4 text-body-lg text-text-medium">
            Everything you need to bridge the gap between document formats and developer workflows.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature) => (
            <Card key={feature.title} className="bg-bg-surface-1 hover:bg-bg-surface-2">
              <CardHeader>
                <div className="w-12 h-12 flex items-center justify-center rounded-md bg-primary-500/10 mb-4">
                  <feature.icon size={24} className="text-primary-400" />
                </div>
                <CardTitle>{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-body-sm text-text-low">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
