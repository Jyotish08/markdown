'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card';
import { useToast } from '@/components/ui/Toaster';
import { Save } from 'lucide-react';
import { motion } from 'framer-motion';

const settingsSchema = z.object({
  defaultViewMode: z.enum(['split', 'preview', 'markdown']),
  autoCopyToClipboard: z.boolean(),
  maxFileSizeMB: z.number().min(1, 'Must be at least 1MB').max(500, 'Max limit is 500MB'),
  stripHtmlComments: z.boolean(),
});

type SettingsValues = z.infer<typeof settingsSchema>;

export default function SettingsPage() {
  const toast = useToast();
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<SettingsValues>({
    resolver: zodResolver(settingsSchema),
    defaultValues: {
      defaultViewMode: 'split',
      autoCopyToClipboard: true,
      maxFileSizeMB: 100,
      stripHtmlComments: false,
    },
  });

  const onSubmit = async (data: SettingsValues) => {
    await new Promise((resolve) => setTimeout(resolve, 800)); // Simulate API call
    toast('Settings saved successfully', 'success');
    console.log(data);
  };

  return (
    <div className="max-w-2xl mx-auto w-full">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <h1 className="text-display-lg font-semibold tracking-tight text-text-high mb-2">Settings</h1>
        <p className="text-body-md text-text-medium mb-12">
          Manage your conversion preferences and application defaults.
        </p>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
          <Card>
            <CardHeader>
              <CardTitle>Conversion Defaults</CardTitle>
              <CardDescription>Configure how files are processed and displayed.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* View Mode Select */}
              <div className="flex flex-col gap-2">
                <label htmlFor="defaultViewMode" className="text-body-sm font-medium text-text-high">
                  Default Preview Mode
                </label>
                <select
                  id="defaultViewMode"
                  {...register('defaultViewMode')}
                  className="h-11 px-4 rounded-md bg-bg-surface-1 border border-neutral-600 text-text-high focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-transparent transition-all"
                >
                  <option value="split">Split View</option>
                  <option value="preview">Preview Only</option>
                  <option value="markdown">Markdown Only</option>
                </select>
              </div>

              {/* Max File Size */}
              <div className="flex flex-col gap-2">
                <label htmlFor="maxFileSizeMB" className="text-body-sm font-medium text-text-high">
                  Maximum File Size (MB)
                </label>
                <Input
                  id="maxFileSizeMB"
                  type="number"
                  {...register('maxFileSizeMB', { valueAsNumber: true })}
                  error={errors.maxFileSizeMB?.message}
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Post-Processing</CardTitle>
              <CardDescription>Rules applied to the generated Markdown.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-body-sm font-medium text-text-high">Auto-copy to clipboard</p>
                  <p className="text-caption text-text-low">Automatically copy Markdown upon completion.</p>
                </div>
                <input
                  type="checkbox"
                  {...register('autoCopyToClipboard')}
                  className="h-5 w-5 rounded border-neutral-600 bg-bg-surface-2 text-primary-500 focus:ring-primary-400"
                />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-body-sm font-medium text-text-high">Strip HTML comments</p>
                  <p className="text-caption text-text-low">Remove {"<!-- comments -->"} from output.</p>
                </div>
                <input
                  type="checkbox"
                  {...register('stripHtmlComments')}
                  className="h-5 w-5 rounded border-neutral-600 bg-bg-surface-2 text-primary-500 focus:ring-primary-400"
                />
              </div>
            </CardContent>
          </Card>

          <div className="flex justify-end">
            <Button type="submit" size="lg" disabled={isSubmitting}>
              <Save size={18} className="mr-2" />
              {isSubmitting ? 'Saving...' : 'Save Changes'}
            </Button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}
