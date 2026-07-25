import React, { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard, Globe, Car, Droplets, Zap, Trash2,
  Wind, Heart, AlertTriangle, Users, Building2, BarChart3,
  FileText, Brain, Map, Settings, ChevronLeft, ChevronRight,
  Cpu, Activity
} from 'lucide-react';
import clsx from 'clsx';

const navItems = [
  { path: '/dashboard', icon: LayoutDashboard, label: 'Dashboard', group: 'main' },
  { path: '/dashboard/overview', icon: Globe, label: 'City Overview', group: 'main' },
  { divider: true, label: 'Services', group: 'services' },
  { path: '/dashboard/transportation', icon: Car, label: 'Transportation', group: 'services' },
  { path: '/dashboard/water', icon: Droplets, label: 'Water Management', group: 'services' },
  { path: '/dashboard/electricity', icon: Zap, label: 'Electricity', group: 'services' },
  { path: '/dashboard/waste', icon: Trash2, label: 'Waste Management', group: 'services' },
  { path: '/dashboard/environment', icon: Wind, label: 'Environment', group: 'services' },
  { divider: true, label: 'Emergency', group: 'emergency' },
  { path: '/dashboard/healthcare', icon: Heart, label: 'Healthcare', group: 'emergency' },
  { path: '/dashboard/emergency', icon: AlertTriangle, label: 'Emergency Response', group: 'emergency' },
  { path: '/dashboard/citizens', icon: Users, label: 'Citizen Services', group: 'emergency' },
  { path: '/dashboard/infrastructure', icon: Building2, label: 'Infrastructure', group: 'emergency' },
  { divider: true, label: 'Intelligence', group: 'intel' },
  { path: '/dashboard/analytics', icon: BarChart3, label: 'Analytics', group: 'intel' },
  { path: '/dashboard/reports', icon: FileText, label: 'Reports', group: 'intel' },
  { path: '/dashboard/ai-insights', icon: Brain, label: 'AI Insights', group: 'intel' },
  { path: '/dashboard/map', icon: Map, label: 'City Map', group: 'intel' },
  { path: '/dashboard/custom', icon: Activity, label: 'Custom Dashboard', group: 'intel' },
  { divider: true, label: 'System', group: 'system' },
  { path: '/dashboard/settings', icon: Settings, label: 'Settings', group: 'system' },
];

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
  mobileOpen: boolean;
  onMobileClose: () => void;
}

export function Sidebar({ collapsed, onToggle, mobileOpen, onMobileClose }: SidebarProps) {
  const location = useLocation();

  const sidebarContent = (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="flex items-center gap-3 px-4 py-5 border-b border-surface-200 dark:border-surface-800">
        <div className="flex-shrink-0 w-9 h-9 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center shadow-glow">
          <Cpu className="w-5 h-5 text-white" />
        </div>
        <AnimatePresence>
          {!collapsed && (
            <motion.div
              initial={{ opacity: 0, width: 0 }}
              animate={{ opacity: 1, width: 'auto' }}
              exit={{ opacity: 0, width: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden"
            >
              <span className="text-base font-bold text-surface-900 dark:text-white whitespace-nowrap">Smart City OS</span>
              <p className="text-xs text-surface-400 whitespace-nowrap">v2.4.1 Enterprise</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Nav items */}
      <nav className="flex-1 overflow-y-auto py-3 px-2 scrollbar-hide">
        {navItems.map((item, idx) => {
          if ('divider' in item && item.divider) {
            return (
              <AnimatePresence key={`div-${idx}`}>
                {!collapsed && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="px-3 pt-4 pb-1"
                  >
                    <span className="text-[10px] font-bold uppercase tracking-widest text-surface-400 dark:text-surface-600">
                      {item.label}
                    </span>
                  </motion.div>
                )}
                {collapsed && <div key={`sep-${idx}`} className="my-2 border-t border-surface-200 dark:border-surface-800" />}
              </AnimatePresence>
            );
          }

          if (!('path' in item)) return null;

          const Icon = item.icon!;
          // exact match for /dashboard, prefix match for all sub-routes
          const isActive =
            item.path === '/dashboard'
              ? location.pathname === '/dashboard'
              : location.pathname === item.path ||
                location.pathname.startsWith(item.path! + '/');

          return (
            <NavLink
              key={item.path}
              to={item.path!}
              onClick={onMobileClose}
              className={clsx(
                'sidebar-item mb-0.5',
                isActive ? 'sidebar-item-active' : 'sidebar-item-inactive'
              )}
              title={collapsed ? item.label : undefined}
            >
              <Icon className="w-4 h-4 flex-shrink-0" />
              <AnimatePresence>
                {!collapsed && (
                  <motion.span
                    initial={{ opacity: 0, width: 0 }}
                    animate={{ opacity: 1, width: 'auto' }}
                    exit={{ opacity: 0, width: 0 }}
                    transition={{ duration: 0.2 }}
                    className="truncate overflow-hidden whitespace-nowrap"
                  >
                    {item.label}
                  </motion.span>
                )}
              </AnimatePresence>
              {!collapsed && isActive && (
                <motion.div
                  layoutId="active-indicator"
                  className="ml-auto w-1.5 h-1.5 rounded-full bg-white/70"
                />
              )}
            </NavLink>
          );
        })}
      </nav>

      {/* Collapse toggle */}
      <div className="p-3 border-t border-surface-200 dark:border-surface-800">
        <button
          onClick={onToggle}
          className="w-full flex items-center justify-center gap-2 p-2.5 rounded-xl text-surface-500 hover:bg-surface-100 dark:hover:bg-surface-800 transition-colors"
        >
          {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          {!collapsed && <span className="text-xs font-medium">Collapse</span>}
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <motion.aside
        animate={{ width: collapsed ? 64 : 240 }}
        transition={{ duration: 0.25, ease: 'easeInOut' }}
        className="hidden lg:flex flex-col fixed left-0 top-0 h-full z-30 bg-white dark:bg-[#0d1224] border-r border-surface-200 dark:border-surface-800 overflow-hidden"
      >
        {sidebarContent}
      </motion.aside>

      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onMobileClose}
              className="fixed inset-0 z-40 bg-black/50 lg:hidden"
            />
            <motion.aside
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed left-0 top-0 h-full w-64 z-50 lg:hidden bg-white dark:bg-[#0d1224] border-r border-surface-200 dark:border-surface-800"
            >
              {sidebarContent}
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
