import React, { useState } from 'react';
import { Outlet, Navigate } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { TopNav } from './TopNav';
import { useAuth } from '../../contexts/AuthContext';
import clsx from 'clsx';

export function DashboardLayout() {
  const { isAuthenticated } = useAuth();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen]             = useState(false);

  if (!isAuthenticated) return <Navigate to="/login" replace />;

  return (
    <div className="min-h-screen bg-surface-50 dark:bg-[#0a0f1e]">
      {/* Sidebar is position:fixed — takes no layout space */}
      <Sidebar
        collapsed={sidebarCollapsed}
        onToggle={() => setSidebarCollapsed(p => !p)}
        mobileOpen={mobileOpen}
        onMobileClose={() => setMobileOpen(false)}
      />

      {/* TopNav is also position:fixed — its left offset matches sidebar */}
      <TopNav
        onMenuClick={() => setMobileOpen(true)}
        sidebarCollapsed={sidebarCollapsed}
      />

      {/*
        Main content:
        - pt-16  → clear the 64px fixed TopNav
        - lg:pl-60 or lg:pl-16 → clear the fixed Sidebar (240px / 64px)
        - NO motion.layout — it caused a rendering flicker
      */}
      <main
        className={clsx(
          'min-h-screen pt-16 transition-[padding-left] duration-250 ease-in-out',
          sidebarCollapsed ? 'lg:pl-16' : 'lg:pl-60'
        )}
      >
        <div className="p-4 md:p-6 xl:p-8 max-w-screen-2xl mx-auto">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
