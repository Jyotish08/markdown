import { Hero } from '@/components/landing/Hero';
import { TrustSection } from '@/components/landing/TrustSection';
import { FeatureGrid } from '@/components/landing/FeatureGrid';
import { FAQ } from '@/components/landing/FAQ';

export default function HomePage() {
  return (
    <div className="flex flex-col gap-0">
      <Hero />
      <TrustSection />
      <FeatureGrid />
      <FAQ />
    </div>
  );
}
