import React, { Suspense, lazy } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ThemeProvider } from './contexts/ThemeContext';
import { AuthProvider } from './contexts/AuthContext';
import { CityProvider } from './contexts/CityContext';
import { DashboardLayout } from './components/layout/DashboardLayout';

// Lazy-loaded pages
const Landing         = lazy(() => import('./pages/Landing').then(m => ({ default: m.Landing })));
const Login           = lazy(() => import('./pages/Login').then(m => ({ default: m.Login })));
const Overview        = lazy(() => import('./pages/dashboard/Overview').then(m => ({ default: m.Overview })));
const Transportation  = lazy(() => import('./pages/dashboard/Transportation').then(m => ({ default: m.Transportation })));
const Water           = lazy(() => import('./pages/dashboard/Water').then(m => ({ default: m.Water })));
const Electricity     = lazy(() => import('./pages/dashboard/Electricity').then(m => ({ default: m.Electricity })));
const Waste           = lazy(() => import('./pages/dashboard/Waste').then(m => ({ default: m.Waste })));
const Environment     = lazy(() => import('./pages/dashboard/Environment').then(m => ({ default: m.Environment })));
const Healthcare      = lazy(() => import('./pages/dashboard/Healthcare').then(m => ({ default: m.Healthcare })));
const Emergency       = lazy(() => import('./pages/dashboard/Emergency').then(m => ({ default: m.Emergency })));
const Citizens        = lazy(() => import('./pages/dashboard/Citizens').then(m => ({ default: m.Citizens })));
const Infrastructure  = lazy(() => import('./pages/dashboard/Infrastructure').then(m => ({ default: m.Infrastructure })));
const Analytics       = lazy(() => import('./pages/dashboard/Analytics').then(m => ({ default: m.Analytics })));
const Reports         = lazy(() => import('./pages/dashboard/Reports').then(m => ({ default: m.Reports })));
const AIInsights      = lazy(() => import('./pages/dashboard/AIInsights').then(m => ({ default: m.AIInsights })));
const CityMap         = lazy(() => import('./pages/dashboard/CityMap').then(m => ({ default: m.CityMap })));
const CustomDashboard = lazy(() => import('./pages/dashboard/CustomDashboard').then(m => ({ default: m.CustomDashboard })));
const Settings        = lazy(() => import('./pages/dashboard/Settings').then(m => ({ default: m.Settings })));

function PageLoader() {
  return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
        className="w-10 h-10 border-3 border-blue-200 dark:border-blue-900 border-t-blue-600 rounded-full"
        style={{ borderWidth: 3 }}
      />
    </div>
  );
}

function PageTransition({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <CityProvider>
          <Suspense fallback={<PageLoader />}>
            <Routes>
              {/* Public */}
              <Route path="/" element={<PageTransition><Landing /></PageTransition>} />
              <Route path="/login" element={<PageTransition><Login /></PageTransition>} />

              {/* Dashboard */}
              <Route path="/dashboard" element={<DashboardLayout />}>
                <Route index element={<Navigate to="overview" replace />} />
                <Route path="overview"        element={<PageTransition><Overview /></PageTransition>} />
                <Route path="transportation"  element={<PageTransition><Transportation /></PageTransition>} />
                <Route path="water"           element={<PageTransition><Water /></PageTransition>} />
                <Route path="electricity"     element={<PageTransition><Electricity /></PageTransition>} />
                <Route path="waste"           element={<PageTransition><Waste /></PageTransition>} />
                <Route path="environment"     element={<PageTransition><Environment /></PageTransition>} />
                <Route path="healthcare"      element={<PageTransition><Healthcare /></PageTransition>} />
                <Route path="emergency"       element={<PageTransition><Emergency /></PageTransition>} />
                <Route path="citizens"        element={<PageTransition><Citizens /></PageTransition>} />
                <Route path="infrastructure"  element={<PageTransition><Infrastructure /></PageTransition>} />
                <Route path="analytics"       element={<PageTransition><Analytics /></PageTransition>} />
                <Route path="reports"         element={<PageTransition><Reports /></PageTransition>} />
                <Route path="ai-insights"     element={<PageTransition><AIInsights /></PageTransition>} />
                <Route path="map"             element={<PageTransition><CityMap /></PageTransition>} />
                <Route path="custom"          element={<PageTransition><CustomDashboard /></PageTransition>} />
                <Route path="settings"        element={<PageTransition><Settings /></PageTransition>} />
              </Route>

              {/* Catch-all */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
        </CityProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}
