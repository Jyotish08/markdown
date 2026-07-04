'use client';

import { useState, useEffect } from 'react';
import { HistoryTable } from '@/components/history/HistoryTable';
import { HistorySkeleton } from '@/components/history/HistorySkeleton';
import { Button } from '@/components/ui/Button';
import { Trash2 } from 'lucide-react';

export default function HistoryPage() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate fetching history
    const timer = setTimeout(() => setLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="max-w-6xl mx-auto w-full">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-display-lg font-semibold tracking-tight text-text-high">Conversion History</h1>
          <p className="mt-2 text-body-md text-text-medium">View and manage your past file conversions.</p>
        </div>
        <Button variant="secondary" size="sm">
          <Trash2 size={14} className="mr-2" />
          Clear History
        </Button>
      </div>

      {loading ? <HistorySkeleton /> : <HistoryTable />}
    </div>
  );
}
