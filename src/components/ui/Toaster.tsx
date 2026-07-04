'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { createContext, useContext, useState, ReactNode } from 'react';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

type ToastVariant = 'success' | 'error' | 'info';
interface Toast {
  id: string;
  message: string;
  variant: ToastVariant;
}

const ToastContext = createContext<(message: string, variant?: ToastVariant) => void>(() => {});

export function useToast() {
  return useContext(ToastContext);
}

const variantConfig = {
  success: { icon: CheckCircle2, color: 'text-success-500', border: 'border-success-500/30' },
  error: { icon: AlertCircle, color: 'text-error-500', border: 'border-error-500/30' },
  info: { icon: Info, color: 'text-info-500', border: 'border-info-500/30' },
};

export function ToasterProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const addToast = (message: string, variant: ToastVariant = 'info') => {
    const id = crypto.randomUUID();
    setToasts((prev) => [...prev, { id, message, variant }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  };

  return (
    <ToastContext.Provider value={addToast}>
      {children}
      <div className="fixed bottom-4 right-4 z-[100] flex flex-col gap-2 w-full max-w-sm pointer-events-none">
        <AnimatePresence>
          {toasts.map((toast) => {
            const config = variantConfig[toast.variant];
            return (
              <motion.div
                key={toast.id}
                initial={{ opacity: 0, x: 50, scale: 0.9 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: 50, scale: 0.9 }}
                transition={{ duration: 0.2, ease: [0.4, 0.0, 0.2, 1] }}
                className={`pointer-events-auto flex items-start gap-3 p-4 rounded-md bg-bg-surface-2 border ${config.border} shadow-lg`}
                role="alert"
                aria-live="assertive"
              >
                <config.icon size={18} className={config.color} />
                <p className="flex-1 text-body-sm text-text-high">{toast.message}</p>
                <button
                  onClick={() => setToasts((prev) => prev.filter((t) => t.id !== toast.id))}
                  className="text-text-low hover:text-text-high transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-400 rounded-sm"
                  aria-label="Dismiss notification"
                >
                  <X size={16} />
                </button>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
}
