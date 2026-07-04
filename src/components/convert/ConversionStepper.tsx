'use client';

import { Check, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';

export type StepStatus = 'pending' | 'active' | 'done';

const steps = ['Parsing', 'Normalizing', 'Generating Markdown', 'Finalizing'];

interface ConversionStepperProps {
  currentStep: number; // 0 to steps.length - 1
}

export function ConversionStepper({ currentStep }: ConversionStepperProps) {
  return (
    <div className="w-full py-4">
      <div className="flex items-center">
        {steps.map((step, index) => {
          let status: StepStatus = 'pending';
          if (index < currentStep) status = 'done';
          if (index === currentStep) status = 'active';

          return (
            <div key={step} className="flex items-center flex-1 last:flex-none">
              <div className="flex flex-col items-center gap-2">
                <motion.div
                  initial={{ scale: 0.8, opacity: 0.5 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className={`w-8 h-8 rounded-full flex items-center justify-center border ${
                    status === 'done'
                      ? 'bg-success-500 border-success-500 text-text-inverse'
                      : status === 'active'
                      ? 'bg-primary-500/10 border-primary-500 text-primary-400'
                      : 'bg-bg-surface-2 border-neutral-600 text-text-low'
                  }`}
                >
                  {status === 'done' && <Check size={16} />}
                  {status === 'active' && <Loader2 size={16} className="animate-spin" />}
                  {status === 'pending' && <span className="text-caption">{index + 1}</span>}
                </motion.div>
                <span
                  className={`text-caption font-medium hidden sm:block ${
                    status === 'pending' ? 'text-text-low' : 'text-text-medium'
                  }`}
                >
                  {step}
                </span>
              </div>
              {index < steps.length - 1 && (
                <div className="flex-1 h-px mx-2 bg-neutral-600 relative top-[-12px]">
                  <motion.div
                    className="absolute h-px bg-success-500"
                    initial={{ width: 0 }}
                    animate={{ width: index < currentStep ? '100%' : '0%' }}
                    transition={{ duration: 0.3 }}
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
