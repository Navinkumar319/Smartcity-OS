import React from 'react';
import { motion } from 'framer-motion';
import clsx from 'clsx';

interface ProgressBarProps {
  value: number;
  max?: number;
  label?: string;
  showValue?: boolean;
  size?: 'sm' | 'md' | 'lg';
  color?: 'blue' | 'green' | 'yellow' | 'red' | 'purple' | 'cyan' | 'auto';
  className?: string;
  animated?: boolean;
}

function getAutoColor(value: number): string {
  if (value >= 90) return 'bg-red-500';
  if (value >= 75) return 'bg-amber-500';
  if (value >= 50) return 'bg-blue-500';
  return 'bg-emerald-500';
}

const colorMap: Record<string, string> = {
  blue: 'bg-blue-500',
  green: 'bg-emerald-500',
  yellow: 'bg-amber-500',
  red: 'bg-red-500',
  purple: 'bg-purple-500',
  cyan: 'bg-cyan-500',
};

const sizeMap = { sm: 'h-1.5', md: 'h-2.5', lg: 'h-4' };

export function ProgressBar({
  value,
  max = 100,
  label,
  showValue = false,
  size = 'md',
  color = 'auto',
  className,
  animated = true,
}: ProgressBarProps) {
  const pct = Math.min((value / max) * 100, 100);
  const barColor = color === 'auto' ? getAutoColor(pct) : colorMap[color] || 'bg-blue-500';

  return (
    <div className={clsx('w-full', className)}>
      {(label || showValue) && (
        <div className="flex justify-between items-center mb-1.5">
          {label && <span className="text-xs font-medium text-surface-600 dark:text-surface-400">{label}</span>}
          {showValue && <span className="text-xs font-bold text-surface-700 dark:text-surface-300">{Math.round(pct)}%</span>}
        </div>
      )}
      <div className={clsx('w-full bg-surface-200 dark:bg-surface-700 rounded-full overflow-hidden', sizeMap[size])}>
        <motion.div
          initial={animated ? { width: 0 } : { width: `${pct}%` }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className={clsx('h-full rounded-full', barColor)}
        />
      </div>
    </div>
  );
}
