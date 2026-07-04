'use client';

import { motion } from 'framer-motion';
import { FileText, Download, Eye, Trash2 } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';

interface HistoryItem {
  id: string;
  fileName: string;
  date: string;
  format: string;
  status: 'Success' | 'Failed';
}

const mockHistory: HistoryItem[] = [
  { id: '1', fileName: 'architecture-spec.pdf', date: 'Oct 24, 2025 10:30 AM', format: 'PDF', status: 'Success' },
  { id: '2', fileName: 'meeting-notes.docx', date: 'Oct 23, 2025 02:15 PM', format: 'DOCX', status: 'Success' },
  { id: '3', fileName: 'financials-Q3.xlsx', date: 'Oct 22, 2025 09:00 AM', format: 'XLSX', status: 'Failed' },
];

export function HistoryTable() {
  return (
    <div className="overflow-hidden border border-neutral-600 rounded-lg">
      <table className="w-full text-left border-collapse">
        <thead className="bg-bg-surface-2 border-b border-neutral-600">
          <tr>
            <th className="p-4 text-caption font-medium text-text-low uppercase tracking-wider">File Name</th>
            <th className="p-4 text-caption font-medium text-text-low uppercase tracking-wider hidden md:table-cell">Format</th>
            <th className="p-4 text-caption font-medium text-text-low uppercase tracking-wider hidden sm:table-cell">Date</th>
            <th className="p-4 text-caption font-medium text-text-low uppercase tracking-wider">Status</th>
            <th className="p-4 text-caption font-medium text-text-low uppercase tracking-wider text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="bg-bg-surface-1 divide-y divide-neutral-600">
          {mockHistory.map((item, index) => (
            <motion.tr 
              key={item.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: index * 0.05 }}
              className="hover:bg-bg-surface-2 transition-colors"
            >
              <td className="p-4 text-body-sm font-medium text-text-high flex items-center gap-3">
                <FileText size={16} className="text-text-low" />
                <span className="truncate max-w-[150px] md:max-w-none">{item.fileName}</span>
              </td>
              <td className="p-4 text-body-sm text-text-medium hidden md:table-cell">
                <Badge variant="outline">{item.format}</Badge>
              </td>
              <td className="p-4 text-body-sm text-text-medium hidden sm:table-cell">{item.date}</td>
              <td className="p-4">
                {item.status === 'Success' ? (
                  <Badge variant="success">{item.status}</Badge>
                ) : (
                  <Badge variant="error">{item.status}</Badge>
                )}
              </td>
              <td className="p-4">
                <div className="flex items-center justify-end gap-1">
                  <button className="p-2 text-text-low hover:text-text-high hover:bg-bg-surface-3 rounded-md transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-400" aria-label="View">
                    <Eye size={16} />
                  </button>
                  {item.status === 'Success' && (
                    <button className="p-2 text-text-low hover:text-text-high hover:bg-bg-surface-3 rounded-md transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-400" aria-label="Download">
                      <Download size={16} />
                    </button>
                  )}
                  <button className="p-2 text-text-low hover:text-error-500 hover:bg-error-500/10 rounded-md transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-error-500" aria-label="Delete">
                    <Trash2 size={16} />
                  </button>
                </div>
              </td>
            </motion.tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
