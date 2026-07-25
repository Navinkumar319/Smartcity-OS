import React from 'react';
import { motion } from 'framer-motion';
import { RefreshCw } from 'lucide-react';
import clsx from 'clsx';

interface ModuleHeaderProps {
  title: string;
  subtitle?: string;
  icon: React.ReactNode;
  color?: string;
  actions?: React.ReactNode;
  lastUpdated?: string;
}

export function ModuleHeader({ title, subtitle, icon, color = 'text-blue-500', actions, lastUpdated }: ModuleHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6"
    >
      <div className="flex items-center gap-3">
        <div className={clsx('p-2.5 rounded-xl bg-surface-100 dark:bg-surface-800', color)}>
          {icon}
        </div>
        <div>
          <h1 className="text-xl font-bold text-surface-900 dark:text-white">{title}</h1>
          {subtitle && <p className="text-sm text-surface-500 dark:text-surface-400">{subtitle}</p>}
        </div>
      </div>
      <div className="flex items-center gap-3">
        {lastUpdated && (
          <div className="flex items-center gap-1.5 text-xs text-surface-400">
            <RefreshCw className="w-3 h-3" />
            <span>Updated {lastUpdated}</span>
          </div>
        )}
        {actions}
      </div>
    </motion.div>
  );
}
