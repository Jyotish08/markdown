'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { ShieldCheck, Zap, FileText } from 'lucide-react';

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden py-24 md:py-32">
      {/* Background Gradient */}
      <div className="absolute inset-0 -z-10 bg-base [background:radial-gradient(50%_50%_at_50%_0%,rgba(94,106,210,0.15),rgba(5,6,10,0))]" />
      
      <div className="container mx-auto max-w-4xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.4, 0.0, 0.2, 1] }}
          className="inline-flex items-center gap-2 rounded-full border border-neutral-600 bg-bg-surface-1 px-4 py-1.5 text-caption text-text-medium mb-8"
        >
          <Zap size={14} className="text-primary-400" />
          Now with AI-optimized formatting
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1, ease: [0.4, 0.0, 0.2, 1] }}
          className="text-display-xl font-semibold tracking-tight text-text-high md:text-display-xl"
        >
          Convert Any File to Clean Markdown,
          <span className="block bg-gradient-to-r from-primary-400 to-primary-600 bg-clip-text text-transparent">
            Locally.
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2, ease: [0.4, 0.0, 0.2, 1] }}
          className="mt-6 text-body-lg text-text-medium md:text-body-lg max-w-2xl mx-auto"
        >
          No uploads. No noise. Just precise Markdown for developers and AI workflows. 
          Privacy-first document conversion built for speed and accuracy.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3, ease: [0.4, 0.0, 0.2, 1] }}
          className="mt-10 flex items-center justify-center gap-4"
        >
          <Link href="/convert">
            <Button size="lg">
              <FileText size={18} className="mr-2" />
              Start Converting
            </Button>
          </Link>
          <Link href="/docs">
            <Button variant="secondary" size="lg">
              View Docs
            </Button>
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-12 flex items-center justify-center gap-6 text-caption text-text-low"
        >
          <div className="flex items-center gap-2">
            <ShieldCheck size={16} className="text-success-500" />
            100% Local Processing
          </div>
        </motion.div>
      </div>
    </section>
  );
}
