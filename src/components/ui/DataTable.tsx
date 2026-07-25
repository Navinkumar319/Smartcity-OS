import React from 'react';
import { motion } from 'framer-motion';
import clsx from 'clsx';

interface Column<T> {
  key: keyof T | string;
  header: string;
  width?: string;
  render?: (row: T, index: number) => React.ReactNode;
  className?: string;
}

interface DataTableProps<T extends Record<string, unknown>> {
  columns: Column<T>[];
  data: T[];
  className?: string;
  emptyMessage?: string;
  rowKey?: keyof T;
}

export function DataTable<T extends Record<string, unknown>>({
  columns,
  data,
  className,
  emptyMessage = 'No data available',
  rowKey,
}: DataTableProps<T>) {
  return (
    <div className={clsx('overflow-x-auto', className)}>
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-surface-200 dark:border-surface-700">
            {columns.map(col => (
              <th
                key={String(col.key)}
                className={clsx(
                  'text-left py-3 px-4 text-xs font-semibold uppercase tracking-wider text-surface-500 dark:text-surface-400',
                  col.width,
                  col.className
                )}
              >
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-surface-100 dark:divide-surface-800">
          {data.length === 0 ? (
            <tr>
              <td colSpan={columns.length} className="py-8 text-center text-surface-400">
                {emptyMessage}
              </td>
            </tr>
          ) : (
            data.map((row, rowIdx) => (
              <motion.tr
                key={rowKey ? String(row[rowKey]) : rowIdx}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.25, delay: rowIdx * 0.03 }}
                className="hover:bg-surface-50 dark:hover:bg-surface-800/50 transition-colors"
              >
                {columns.map(col => (
                  <td
                    key={String(col.key)}
                    className={clsx('py-3 px-4 text-surface-700 dark:text-surface-300', col.className)}
                  >
                    {col.render
                      ? col.render(row, rowIdx)
                      : String(row[col.key as keyof T] ?? '')}
                  </td>
                ))}
              </motion.tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
