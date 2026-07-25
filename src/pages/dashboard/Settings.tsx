import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Settings as SettingsIcon, Moon, Sun, Bell, Save,
  CheckCircle, User, Palette, Database, Monitor, Shield,
  LogOut, Trash2
} from 'lucide-react';
import { ModuleHeader } from '../../components/ui/ModuleHeader';
import { useTheme } from '../../contexts/ThemeContext';
import { useAuth } from '../../contexts/AuthContext';
import { useCity } from '../../contexts/CityContext';
import { useNavigate } from 'react-router-dom';

/* ── Toggle ── */
function Toggle({ checked, onChange }: { checked: boolean; onChange: () => void }) {
  return (
    <button onClick={onChange}
      className={`relative w-11 h-6 rounded-full transition-colors duration-200 flex-shrink-0 focus:outline-none
        ${checked ? 'bg-blue-600' : 'bg-surface-300 dark:bg-surface-600'}`}>
      <motion.div
        animate={{ x: checked ? 20 : 2 }}
        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
        className="absolute top-1 w-4 h-4 bg-white rounded-full shadow"
      />
    </button>
  );
}

/* ── Section card ── */
function Section({ title, icon, children }: { title: string; icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
      className="bg-white dark:bg-surface-900 rounded-2xl border border-surface-200 dark:border-surface-700/70 overflow-hidden shadow-card dark:shadow-card-dark">
      <div className="flex items-center gap-3 px-6 py-4 border-b border-surface-100 dark:border-surface-800">
        <div className="p-2 rounded-lg bg-blue-50 dark:bg-blue-900/20 text-blue-500">{icon}</div>
        <h3 className="font-bold text-surface-900 dark:text-white">{title}</h3>
      </div>
      <div className="px-6 py-5 space-y-5">{children}</div>
    </motion.div>
  );
}

/* ── Row ── */
function Row({ label, sub, children }: { label: string; sub?: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-6 py-0.5">
      <div className="min-w-0">
        <p className="text-sm font-medium text-surface-800 dark:text-surface-200">{label}</p>
        {sub && <p className="text-xs text-surface-400 dark:text-surface-500 mt-0.5">{sub}</p>}
      </div>
      <div className="flex-shrink-0">{children}</div>
    </div>
  );
}

/* ── Divider ── */
const Div = () => <div className="border-t border-surface-100 dark:border-surface-800" />;

export function Settings() {
  const { theme, setTheme } = useTheme();
  const { user, logout }    = useAuth();
  const { selectedCity }    = useCity();
  const navigate            = useNavigate();

  const [saved, setSaved]   = useState(false);
  const [notifs, setNotifs] = useState({ critical: true, warning: true, info: true, email: false, sound: true });
  const [display, setDisplay] = useState({ animations: true, compactMode: false, autoRefresh: true, highContrast: false });
  const [privacy, setPrivacy] = useState({ analytics: true, crash: true, updates: true });

  const handleSave = () => {
    setSaved(true);
    localStorage.setItem('smartcity-settings', JSON.stringify({ notifs, display, privacy, theme }));
    setTimeout(() => setSaved(false), 2500);
  };

  const handleLogout = () => { logout(); navigate('/login'); };

  return (
    <div className="space-y-6">
      {/* Header */}
      <ModuleHeader
        title="Settings"
        subtitle="Manage your profile, appearance, notifications and system preferences"
        icon={<SettingsIcon className="w-5 h-5" />}
        color="text-surface-500"
        actions={
          <motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}
            onClick={handleSave}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all shadow ${
              saved ? 'bg-emerald-600 text-white' : 'bg-blue-600 hover:bg-blue-700 text-white shadow-glow'
            }`}>
            {saved ? <><CheckCircle className="w-4 h-4" /> Saved!</> : <><Save className="w-4 h-4" /> Save Changes</>}
          </motion.button>
        }
      />

      {/* ── 2-column grid on large screens ── */}
      <div className="grid lg:grid-cols-2 gap-6">

        {/* Profile */}
        <Section title="Profile" icon={<User className="w-4 h-4" />}>
          {/* Avatar row */}
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-500
                            flex items-center justify-center text-white text-2xl font-black shadow-glow flex-shrink-0">
              {(user?.name ?? 'AC').split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase()}
            </div>
            <div className="min-w-0">
              <p className="font-bold text-surface-900 dark:text-white">{user?.name}</p>
              <p className="text-sm text-surface-500 mt-0.5">{user?.email}</p>
              <p className="text-xs text-surface-400 mt-0.5">{user?.role} · {user?.department}</p>
            </div>
          </div>
          <Div />
          {/* Fields */}
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              ['Full Name',  user?.name       || ''],
              ['Email',      user?.email      || ''],
              ['Department', user?.department || ''],
              ['City',       selectedCity.name],
            ].map(([label, val]) => (
              <div key={label}>
                <label className="block text-xs font-semibold text-surface-500 dark:text-surface-400 mb-1.5 uppercase tracking-wide">
                  {label}
                </label>
                <input
                  defaultValue={val}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-surface-50 dark:bg-surface-800
                             border border-surface-200 dark:border-surface-700
                             text-sm text-surface-900 dark:text-white
                             focus:outline-none focus:ring-2 focus:ring-blue-500
                             transition-all"
                />
              </div>
            ))}
          </div>
        </Section>

        {/* Appearance */}
        <Section title="Appearance" icon={<Palette className="w-4 h-4" />}>
          <Row label="Color Theme" sub="Choose light or dark mode for the interface">
            <div className="flex bg-surface-100 dark:bg-surface-800 rounded-xl p-1 gap-1">
              <button onClick={() => setTheme('light')}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                  theme === 'light' ? 'bg-white dark:bg-surface-700 shadow text-surface-900 dark:text-white' : 'text-surface-500 hover:text-surface-700 dark:hover:text-surface-300'
                }`}>
                <Sun className="w-4 h-4 text-amber-400" /> Light
              </button>
              <button onClick={() => setTheme('dark')}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                  theme === 'dark' ? 'bg-white dark:bg-surface-700 shadow text-surface-900 dark:text-white' : 'text-surface-500 hover:text-surface-700 dark:hover:text-surface-300'
                }`}>
                <Moon className="w-4 h-4 text-blue-400" /> Dark
              </button>
            </div>
          </Row>
          <Div />
          <Row label="Smooth Animations" sub="Page transitions and card animations">
            <Toggle checked={display.animations} onChange={() => setDisplay(d => ({ ...d, animations: !d.animations }))} />
          </Row>
          <Row label="Compact Mode" sub="Reduce padding for denser information">
            <Toggle checked={display.compactMode} onChange={() => setDisplay(d => ({ ...d, compactMode: !d.compactMode }))} />
          </Row>
          <Row label="High Contrast" sub="Improve accessibility and readability">
            <Toggle checked={display.highContrast} onChange={() => setDisplay(d => ({ ...d, highContrast: !d.highContrast }))} />
          </Row>
          <Row label="Auto Refresh" sub="Refresh live data every 30 seconds">
            <Toggle checked={display.autoRefresh} onChange={() => setDisplay(d => ({ ...d, autoRefresh: !d.autoRefresh }))} />
          </Row>
        </Section>

        {/* Notifications */}
        <Section title="Notifications" icon={<Bell className="w-4 h-4" />}>
          <Row label="Critical Alerts" sub="Fires, power outages, major accidents">
            <Toggle checked={notifs.critical} onChange={() => setNotifs(n => ({ ...n, critical: !n.critical }))} />
          </Row>
          <Div />
          <Row label="Warning Alerts" sub="High AQI, low water reserves, congestion">
            <Toggle checked={notifs.warning} onChange={() => setNotifs(n => ({ ...n, warning: !n.warning }))} />
          </Row>
          <Div />
          <Row label="Info Notifications" sub="Scheduled maintenance, system updates">
            <Toggle checked={notifs.info} onChange={() => setNotifs(n => ({ ...n, info: !n.info }))} />
          </Row>
          <Div />
          <Row label="Sound Alerts" sub="Play an alert tone for critical events">
            <Toggle checked={notifs.sound} onChange={() => setNotifs(n => ({ ...n, sound: !n.sound }))} />
          </Row>
          <Div />
          <Row label="Email Digest" sub="Daily summary delivered to your inbox">
            <Toggle checked={notifs.email} onChange={() => setNotifs(n => ({ ...n, email: !n.email }))} />
          </Row>
        </Section>

        {/* System & Privacy */}
        <Section title="System & Privacy" icon={<Shield className="w-4 h-4" />}>
          <Row label="Share Analytics" sub="Help improve Smart City OS (anonymous)">
            <Toggle checked={privacy.analytics} onChange={() => setPrivacy(p => ({ ...p, analytics: !p.analytics }))} />
          </Row>
          <Div />
          <Row label="Crash Reports" sub="Automatically send crash diagnostics">
            <Toggle checked={privacy.crash} onChange={() => setPrivacy(p => ({ ...p, crash: !p.crash }))} />
          </Row>
          <Div />
          <Row label="Auto-check Updates" sub="Notify when a new version is available">
            <Toggle checked={privacy.updates} onChange={() => setPrivacy(p => ({ ...p, updates: !p.updates }))} />
          </Row>
          <Div />
          {/* Data storage */}
          <div>
            <p className="text-xs font-bold text-surface-500 uppercase tracking-wide mb-3">Local Storage</p>
            <div className="space-y-2">
              {[
                { label: 'App Settings',    size: '2.4 KB', key: 'smartcity-settings'       },
                { label: 'User Profile',    size: '0.8 KB', key: 'smartcity-user'           },
                { label: 'Custom Layout',   size: '1.2 KB', key: 'smartcity-custom-widgets' },
                { label: 'Theme',           size: '0.1 KB', key: 'smartcity-theme'          },
              ].map(item => (
                <div key={item.key}
                  className="flex items-center justify-between px-4 py-2.5 rounded-xl
                             bg-surface-50 dark:bg-surface-800/60
                             border border-surface-100 dark:border-surface-700/50">
                  <div>
                    <p className="text-sm font-medium text-surface-700 dark:text-surface-300">{item.label}</p>
                    <p className="text-xs text-surface-400 mt-0.5">{item.size}</p>
                  </div>
                  <button
                    onClick={() => localStorage.removeItem(item.key)}
                    className="flex items-center gap-1 text-xs text-red-500 hover:text-red-600 font-semibold
                               px-2.5 py-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors">
                    <Trash2 className="w-3 h-3" /> Clear
                  </button>
                </div>
              ))}
            </div>
          </div>
        </Section>
      </div>

      {/* Sign out / danger zone */}
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
        className="bg-red-50 dark:bg-red-900/10 rounded-2xl border border-red-200 dark:border-red-900/30 p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <p className="font-bold text-red-700 dark:text-red-400">Sign Out</p>
          <p className="text-sm text-red-500/80 dark:text-red-500/60 mt-0.5">
            End your current session. All unsaved preferences will be lost.
          </p>
        </div>
        <button onClick={handleLogout}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-700
                     text-white text-sm font-semibold transition-colors shadow flex-shrink-0">
          <LogOut className="w-4 h-4" /> Sign Out
        </button>
      </motion.div>

      <p className="text-center text-xs text-surface-400 dark:text-surface-600 py-2">
        Smart City OS v2.4.1 Enterprise · © 2024 · Built for the Future of Urban Governance
      </p>
    </div>
  );
}
