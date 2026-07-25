import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search, Bell, Moon, Sun, ChevronDown, Menu,
  MessageSquare, Settings, LogOut, User, MapPin,
  CheckCheck, X, Cpu
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../../contexts/ThemeContext';
import { useAuth } from '../../contexts/AuthContext';
import { useCity } from '../../contexts/CityContext';
import { useNotifications } from '../../hooks/useNotifications';
import clsx from 'clsx';

interface TopNavProps {
  onMenuClick: () => void;
  sidebarCollapsed: boolean;
}

/* ── solid dropdown wrapper ── */
const DropMenu = ({
  open, align = 'right', children, className = '',
}: {
  open: boolean;
  align?: 'left' | 'right';
  children: React.ReactNode;
  className?: string;
}) => (
  <AnimatePresence>
    {open && (
      <motion.div
        initial={{ opacity: 0, y: 5, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 5, scale: 0.97 }}
        transition={{ duration: 0.13, ease: 'easeOut' }}
        className={clsx(
          'absolute top-[calc(100%+6px)] z-[999]',
          'bg-white dark:bg-[#111827]',
          'border border-surface-200 dark:border-surface-700/80',
          'rounded-2xl shadow-[0_8px_40px_rgba(0,0,0,0.18)] dark:shadow-[0_8px_40px_rgba(0,0,0,0.5)]',
          'overflow-hidden',
          align === 'right' ? 'right-0' : 'left-0',
          className
        )}
      >
        {children}
      </motion.div>
    )}
  </AnimatePresence>
);

/* ── square icon button ── */
const IconBtn = React.forwardRef<
  HTMLButtonElement,
  {
    onClick?: () => void;
    title?: string;
    badge?: number;
    className?: string;
    children: React.ReactNode;
  }
>(({ onClick, title, badge, className = '', children }, ref) => (
  <button
    ref={ref}
    onClick={onClick}
    title={title}
    className={clsx(
      'relative flex items-center justify-center w-9 h-9 rounded-xl flex-shrink-0',
      'text-surface-500 dark:text-surface-400',
      'hover:bg-surface-100 dark:hover:bg-surface-800',
      'hover:text-surface-900 dark:hover:text-white',
      'transition-colors duration-150',
      className
    )}
  >
    {children}
    {badge != null && badge > 0 && (
      <span
        className="absolute -top-0.5 -right-0.5 min-w-[17px] h-[17px] px-[3px]
                   bg-red-500 text-white text-[9px] font-bold
                   rounded-full flex items-center justify-center"
      >
        {badge > 9 ? '9+' : badge}
      </span>
    )}
  </button>
));
IconBtn.displayName = 'IconBtn';

export function TopNav({ onMenuClick, sidebarCollapsed }: TopNavProps) {
  const { theme, toggleTheme } = useTheme();
  const { user, logout } = useAuth();
  const { selectedCity, cities, setSelectedCity } = useCity();
  const { unreadCount, notifications, markAllRead } = useNotifications();
  const navigate = useNavigate();

  const [searchQ,      setSearchQ]      = useState('');
  const [searchActive, setSearchActive] = useState(false);
  const [cityOpen,     setCityOpen]     = useState(false);
  const [notifOpen,    setNotifOpen]    = useState(false);
  const [profileOpen,  setProfileOpen]  = useState(false);

  const cityRef    = useRef<HTMLDivElement>(null);
  const notifRef   = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);

  /* close on outside click */
  useEffect(() => {
    const fn = (e: MouseEvent) => {
      if (!cityRef.current?.contains(e.target as Node))    setCityOpen(false);
      if (!notifRef.current?.contains(e.target as Node))   setNotifOpen(false);
      if (!profileRef.current?.contains(e.target as Node)) setProfileOpen(false);
    };
    document.addEventListener('mousedown', fn);
    return () => document.removeEventListener('mousedown', fn);
  }, []);

  const closeAll = () => { setCityOpen(false); setNotifOpen(false); setProfileOpen(false); };

  const goTo = (path: string) => {
    closeAll();
    navigate(path);
  };

  const handleLogout = () => {
    closeAll();
    logout();
    navigate('/login');
  };

  return (
    <header
      className={clsx(
        /* positioning */
        'fixed top-0 right-0 z-40 h-16',
        /* colour */
        'bg-white dark:bg-[#0a0f1e]',
        'border-b border-surface-200 dark:border-surface-800',
        /* slide with sidebar */
        'transition-[left] duration-250 ease-in-out',
        sidebarCollapsed ? 'left-16' : 'left-0 lg:left-60',
      )}
    >
      <div className="flex items-center h-full px-4 gap-2 w-full">

        {/* ── hamburger (mobile) ── */}
        <button
          onClick={onMenuClick}
          className="lg:hidden flex items-center justify-center w-9 h-9 rounded-xl
                     text-surface-500 dark:text-surface-400
                     hover:bg-surface-100 dark:hover:bg-surface-800 flex-shrink-0"
        >
          <Menu className="w-5 h-5" />
        </button>

        {/* ── City selector ── */}
        <div ref={cityRef} className="relative hidden sm:block flex-shrink-0">
          <button
            onClick={() => { setCityOpen(v => !v); setNotifOpen(false); setProfileOpen(false); }}
            className="flex items-center gap-1.5 h-9 px-3 rounded-xl
                       bg-surface-100 dark:bg-surface-800
                       hover:bg-surface-200 dark:hover:bg-surface-700
                       text-sm font-semibold
                       text-surface-800 dark:text-surface-100
                       transition-colors duration-150 flex-shrink-0"
          >
            <MapPin className="w-3.5 h-3.5 text-blue-500 flex-shrink-0" />
            <span className="max-w-[120px] truncate">{selectedCity.name}</span>
            <ChevronDown
              className={clsx(
                'w-3.5 h-3.5 text-surface-400 flex-shrink-0 transition-transform duration-200',
                cityOpen && 'rotate-180'
              )}
            />
          </button>

          <DropMenu open={cityOpen} align="left" className="w-52 mt-1">
            {cities.map(city => (
              <button
                key={city.id}
                onClick={() => { setSelectedCity(city); setCityOpen(false); }}
                className={clsx(
                  'w-full flex items-center gap-3 px-4 py-3 text-sm text-left transition-colors',
                  city.id === selectedCity.id
                    ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 font-semibold'
                    : 'text-surface-700 dark:text-surface-300 hover:bg-surface-50 dark:hover:bg-surface-800/60'
                )}
              >
                <MapPin className="w-3.5 h-3.5 opacity-40 flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <div className="font-medium truncate">{city.name}</div>
                  <div className="text-[11px] text-surface-400 mt-0.5">{city.state}</div>
                </div>
                {city.id === selectedCity.id && (
                  <div className="w-1.5 h-1.5 rounded-full bg-blue-500 flex-shrink-0" />
                )}
              </button>
            ))}
          </DropMenu>
        </div>

        {/* ── Search bar (fills remaining space) ── */}
        <div className="flex-1 min-w-0">
          <div
            className={clsx(
              'flex items-center gap-2 h-9 px-3 rounded-xl transition-all duration-200',
              searchActive
                ? 'bg-white dark:bg-surface-800 ring-2 ring-blue-500'
                : 'bg-surface-100 dark:bg-surface-800 hover:bg-surface-200 dark:hover:bg-surface-700'
            )}
          >
            <Search className="w-4 h-4 text-surface-400 flex-shrink-0" />
            <input
              type="text"
              placeholder="Search modules, data…"
              value={searchQ}
              onChange={e => setSearchQ(e.target.value)}
              onFocus={() => setSearchActive(true)}
              onBlur={() => { setSearchActive(false); setSearchQ(''); }}
              className="flex-1 min-w-0 bg-transparent text-sm
                         text-surface-900 dark:text-white
                         placeholder-surface-400 dark:placeholder-surface-500
                         outline-none"
            />
            {searchQ && (
              <button onMouseDown={() => setSearchQ('')} className="flex-shrink-0">
                <X className="w-3.5 h-3.5 text-surface-400 hover:text-surface-600" />
              </button>
            )}
          </div>
        </div>

        {/* ── Right action cluster ── */}
        <div className="flex items-center gap-0.5 flex-shrink-0 ml-1">

          {/* Theme */}
          <IconBtn onClick={toggleTheme} title={theme === 'dark' ? 'Switch to light' : 'Switch to dark'}>
            <motion.div
              key={theme}
              initial={{ rotate: -20, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              transition={{ duration: 0.2 }}
            >
              {theme === 'dark'
                ? <Sun  className="w-[18px] h-[18px]" />
                : <Moon className="w-[18px] h-[18px]" />}
            </motion.div>
          </IconBtn>

          {/* Messages */}
          <IconBtn className="hidden sm:flex" title="Messages">
            <MessageSquare className="w-[18px] h-[18px]" />
          </IconBtn>

          {/* ── Notifications ── */}
          <div ref={notifRef} className="relative">
            <IconBtn
              badge={unreadCount}
              title="Notifications"
              onClick={() => { setNotifOpen(v => !v); setProfileOpen(false); setCityOpen(false); }}
            >
              <Bell className="w-[18px] h-[18px]" />
            </IconBtn>

            <DropMenu open={notifOpen} className="w-80">
              <div className="flex items-center justify-between px-4 py-3 border-b border-surface-100 dark:border-surface-800">
                <span className="text-sm font-semibold text-surface-900 dark:text-white">Notifications</span>
                <button
                  onClick={markAllRead}
                  className="flex items-center gap-1 text-xs text-blue-500 hover:text-blue-600 font-medium"
                >
                  <CheckCheck className="w-3.5 h-3.5" /> Mark all read
                </button>
              </div>

              <div className="max-h-[320px] overflow-y-auto divide-y divide-surface-100 dark:divide-surface-800">
                {notifications.slice(0, 7).map(n => (
                  <div
                    key={n.id}
                    className={clsx(
                      'flex gap-3 px-4 py-3 hover:bg-surface-50 dark:hover:bg-surface-800/50 transition-colors',
                      !n.read && 'bg-blue-50/30 dark:bg-blue-900/10'
                    )}
                  >
                    <span
                      className={clsx(
                        'mt-1.5 w-2 h-2 rounded-full flex-shrink-0',
                        n.type === 'alert'   ? 'bg-red-500'
                        : n.type === 'warning' ? 'bg-amber-500'
                        : n.type === 'success' ? 'bg-emerald-500'
                        : 'bg-blue-500'
                      )}
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-surface-900 dark:text-white truncate">{n.title}</p>
                      <p className="text-xs text-surface-500 dark:text-surface-400 line-clamp-2 mt-0.5">{n.message}</p>
                      <p className="text-[11px] text-surface-400 mt-1">
                        {new Date(n.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="px-4 py-2.5 border-t border-surface-100 dark:border-surface-800 text-center">
                <button className="text-xs text-blue-500 hover:text-blue-700 dark:hover:text-blue-300 font-semibold">
                  View all notifications →
                </button>
              </div>
            </DropMenu>
          </div>

          {/* Settings shortcut */}
          <IconBtn
            className="hidden sm:flex"
            title="Settings"
            onClick={() => goTo('/dashboard/settings')}
          >
            <Settings className="w-[18px] h-[18px]" />
          </IconBtn>

          {/* vertical divider */}
          <div className="w-px h-6 bg-surface-200 dark:bg-surface-700 mx-1.5 flex-shrink-0 hidden sm:block" />

          {/* ── Profile button + dropdown ── */}
          <div ref={profileRef} className="relative">
            <button
              onClick={() => { setProfileOpen(v => !v); setNotifOpen(false); setCityOpen(false); }}
              className="flex items-center gap-2 h-9 pl-1 pr-2 rounded-xl
                         hover:bg-surface-100 dark:hover:bg-surface-800
                         transition-colors duration-150 flex-shrink-0"
            >
              {/* avatar circle */}
              <div
                className="w-7 h-7 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-500
                           flex items-center justify-center text-white text-[11px] font-bold
                           shadow flex-shrink-0"
              >
                {(user?.name ?? 'AC').split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase()}
              </div>
              {/* name + role */}
              <div className="hidden md:flex flex-col min-w-0 items-start">
                <span className="text-xs font-semibold text-surface-900 dark:text-white leading-tight max-w-[100px] truncate">
                  {user?.name || 'Admin'}
                </span>
                <span className="text-[10px] text-surface-400 leading-tight">
                  {user?.role || 'Administrator'}
                </span>
              </div>
              <ChevronDown
                className={clsx(
                  'hidden md:block w-3.5 h-3.5 text-surface-400 flex-shrink-0 transition-transform duration-200',
                  profileOpen && 'rotate-180'
                )}
              />
            </button>

            {/* ── Profile dropdown ── */}
            <DropMenu open={profileOpen} className="w-56">
              {/* header */}
              <div className="flex items-center gap-3 px-4 py-3 border-b border-surface-100 dark:border-surface-800">
                <div
                  className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500
                             flex items-center justify-center text-white text-sm font-bold flex-shrink-0"
                >
                  {(user?.name ?? 'AC').split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase()}
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-surface-900 dark:text-white truncate leading-tight">
                    {user?.name || 'Admin'}
                  </p>
                  <p className="text-[11px] text-surface-400 truncate mt-0.5">{user?.email}</p>
                </div>
              </div>

              {/* nav items */}
              <div className="py-1.5">
                {/* My Profile → /dashboard/settings (profile tab) */}
                <button
                  onClick={() => goTo('/dashboard/settings')}
                  className="w-full flex items-center gap-3 px-4 py-2.5 text-sm
                             text-surface-700 dark:text-surface-200
                             hover:bg-surface-50 dark:hover:bg-surface-800/60
                             transition-colors"
                >
                  <div className="w-8 h-8 rounded-lg bg-surface-100 dark:bg-surface-800 flex items-center justify-center flex-shrink-0">
                    <User className="w-4 h-4 text-blue-500" />
                  </div>
                  <div className="text-left">
                    <div className="font-medium">My Profile</div>
                    <div className="text-[11px] text-surface-400">{user?.department}</div>
                  </div>
                </button>

                <button
                  onClick={() => goTo('/dashboard/settings')}
                  className="w-full flex items-center gap-3 px-4 py-2.5 text-sm
                             text-surface-700 dark:text-surface-200
                             hover:bg-surface-50 dark:hover:bg-surface-800/60
                             transition-colors"
                >
                  <div className="w-8 h-8 rounded-lg bg-surface-100 dark:bg-surface-800 flex items-center justify-center flex-shrink-0">
                    <Settings className="w-4 h-4 text-surface-400" />
                  </div>
                  <div className="text-left">
                    <div className="font-medium">Settings</div>
                    <div className="text-[11px] text-surface-400">Preferences & display</div>
                  </div>
                </button>

                <button
                  onClick={() => goTo('/dashboard/overview')}
                  className="w-full flex items-center gap-3 px-4 py-2.5 text-sm
                             text-surface-700 dark:text-surface-200
                             hover:bg-surface-50 dark:hover:bg-surface-800/60
                             transition-colors"
                >
                  <div className="w-8 h-8 rounded-lg bg-surface-100 dark:bg-surface-800 flex items-center justify-center flex-shrink-0">
                    <Cpu className="w-4 h-4 text-emerald-500" />
                  </div>
                  <div className="text-left">
                    <div className="font-medium">City Overview</div>
                    <div className="text-[11px] text-surface-400">Live dashboard</div>
                  </div>
                </button>
              </div>

              {/* sign out */}
              <div className="border-t border-surface-100 dark:border-surface-800 py-1.5">
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center gap-3 px-4 py-2.5 text-sm
                             text-red-600 dark:text-red-400
                             hover:bg-red-50 dark:hover:bg-red-900/20
                             transition-colors"
                >
                  <div className="w-8 h-8 rounded-lg bg-red-50 dark:bg-red-900/20 flex items-center justify-center flex-shrink-0">
                    <LogOut className="w-4 h-4 text-red-500" />
                  </div>
                  <div className="text-left">
                    <div className="font-semibold">Sign Out</div>
                    <div className="text-[11px] text-red-400/70">End your session</div>
                  </div>
                </button>
              </div>
            </DropMenu>
          </div>
        </div>
        {/* ─── end right cluster ─── */}
      </div>
    </header>
  );
}
