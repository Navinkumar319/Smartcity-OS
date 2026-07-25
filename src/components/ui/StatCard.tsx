import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { useAnimatedCounter } from '../../hooks/useAnimatedCounter';
import clsx from 'clsx';

interface StatCardProps {
  title: string;
  value: number;
  displayValue?: string;
  unit?: string;
  change?: number;
  changeType?: 'increase' | 'decrease' | 'neutral';
  status?: 'good' | 'warning' | 'critical' | 'info';
  icon: React.ReactNode;
  color?: string;
  subtitle?: string;
  index?: number;
  sparkline?: number[];
}

const statusColors = {
  good: 'text-emerald-600 dark:text-emerald-400',
  warning: 'text-amber-600 dark:text-amber-400',
  critical: 'text-red-600 dark:text-red-400',
  info: 'text-blue-600 dark:text-blue-400',
};

const statusBg = {
  good: 'bg-emerald-50 dark:bg-emerald-900/20',
  warning: 'bg-amber-50 dark:bg-amber-900/20',
  critical: 'bg-red-50 dark:bg-red-900/20',
  info: 'bg-blue-50 dark:bg-blue-900/20',
};

const statusGlow = {
  good: 'shadow-emerald-200 dark:shadow-emerald-900/40',
  warning: 'shadow-amber-200 dark:shadow-amber-900/40',
  critical: 'shadow-red-200 dark:shadow-red-900/40',
  info: 'shadow-blue-200 dark:shadow-blue-900/40',
};

export function StatCard({
  title,
  value,
  displayValue,
  unit,
  change,
  changeType = 'neutral',
  status = 'info',
  icon,
  subtitle,
  index = 0,
}: StatCardProps) {
  const animatedValue = useAnimatedCounter(value, 1200, index * 80);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.06, ease: 'easeOut' }}
      className={clsx(
        'stat-card group cursor-default select-none',
        'shadow-sm hover:shadow-md',
        statusGlow[status]
      )}
    >
      <div className="flex items-start justify-between mb-3">
        <div className={clsx('p-2.5 rounded-xl', statusBg[status])}>
          <div className={clsx('w-5 h-5', statusColors[status])}>
            {icon}
          </div>
        </div>
        {change !== undefined && (
          <div className={clsx(
            'flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-full',
            changeType === 'increase' ? 'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400' :
            changeType === 'decrease' ? 'bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400' :
            'bg-surface-100 dark:bg-surface-800 text-surface-500'
          )}>
            {changeType === 'increase' ? <TrendingUp className="w-3 h-3" /> :
             changeType === 'decrease' ? <TrendingDown className="w-3 h-3" /> :
             <Minus className="w-3 h-3" />}
            {Math.abs(change)}%
          </div>
        )}
      </div>

      <div className="mt-2">
        <div className="flex items-baseline gap-1">
          <span className="text-2xl font-bold text-surface-900 dark:text-white tabular-nums">
            {displayValue || animatedValue.toLocaleString()}
          </span>
          {unit && <span className="text-sm font-medium text-surface-400 dark:text-surface-500">{unit}</span>}
        </div>
        <p className="text-sm font-medium text-surface-600 dark:text-surface-400 mt-0.5">{title}</p>
        {subtitle && (
          <p className="text-xs text-surface-400 dark:text-surface-600 mt-1">{subtitle}</p>
        )}
      </div>

      {/* Bottom accent bar */}
      <div className={clsx('mt-4 h-1 rounded-full', statusBg[status])}>
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${Math.min((value / (value * 1.2)) * 100, 100)}%` }}
          transition={{ duration: 1, delay: index * 0.06 + 0.3 }}
          className={clsx('h-full rounded-full', {
            'bg-emerald-500': status === 'good',
            'bg-amber-500': status === 'warning',
            'bg-red-500': status === 'critical',
            'bg-blue-500': status === 'info',
          })}
        />
      </div>
    </motion.div>
  );
}
