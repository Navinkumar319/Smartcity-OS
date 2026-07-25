import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Cpu, Eye, EyeOff, Lock, Mail, ArrowRight, Shield, Globe, Zap } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../contexts/ThemeContext';
import clsx from 'clsx';

export function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const [email, setEmail] = useState('admin@smartcity.gov');
  const [password, setPassword] = useState('demo1234');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) { setError('Please fill in all fields'); return; }
    setError('');
    setLoading(true);
    await new Promise(r => setTimeout(r, 900));
    const ok = login(email, password);
    setLoading(false);
    if (ok) navigate('/dashboard/overview', { replace: true });
    else setError('Invalid credentials');
  };

  const features = [
    { icon: Globe, text: '12+ City Modules' },
    { icon: Shield, text: 'Secure & Private' },
    { icon: Zap, text: 'Real-time Analytics' },
  ];

  return (
    <div className="min-h-screen flex bg-surface-50 dark:bg-surface-950">
      {/* Left Panel */}
      <div className="hidden lg:flex flex-col w-1/2 bg-gradient-to-br from-blue-900 via-blue-800 to-cyan-900 relative overflow-hidden p-12">
        <div className="absolute inset-0">
          {[...Array(15)].map((_, i) => (
            <motion.div key={i}
              className="absolute w-1.5 h-1.5 bg-white/20 rounded-full"
              style={{ left: `${10 + i * 6}%`, top: `${5 + (i % 7) * 13}%` }}
              animate={{ opacity: [0.1, 0.6, 0.1], scale: [1, 1.4, 1] }}
              transition={{ duration: 3 + i % 4, repeat: Infinity, delay: i * 0.4 }}
            />
          ))}
          <div className="absolute top-1/4 -left-20 w-80 h-80 bg-blue-500/20 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 -right-20 w-80 h-80 bg-cyan-500/20 rounded-full blur-3xl" />
        </div>
        <div className="relative flex items-center gap-3 mb-auto">
          <div className="w-10 h-10 bg-white/20 backdrop-blur rounded-xl flex items-center justify-center">
            <Cpu className="w-5 h-5 text-white" />
          </div>
          <div>
            <div className="font-bold text-white text-lg">Smart City OS</div>
            <div className="text-blue-200 text-xs">Enterprise Platform</div>
          </div>
        </div>
        <div className="relative my-auto">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.3 }}>
            <h2 className="text-4xl font-black text-white mb-4 leading-tight">
              The Command Center<br />Your City Deserves
            </h2>
            <p className="text-blue-200 text-lg mb-10 leading-relaxed">
              Monitor, manage, and optimize every aspect of your city from a single, intelligent platform.
            </p>
            <div className="space-y-3">
              {features.map((f, i) => (
                <motion.div key={f.text} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 + i * 0.15 }}
                  className="flex items-center gap-3 bg-white/10 backdrop-blur-sm px-4 py-3 rounded-xl">
                  <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">
                    <f.icon className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-white font-medium">{f.text}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
        <div className="relative mt-auto">
          <p className="text-blue-300 text-sm">© 2024 Smart City OS — One City. One Platform. Smarter Tomorrow.</p>
        </div>
      </div>

      {/* Right Panel */}
      <div className="flex-1 flex flex-col items-center justify-center p-8 relative">
        <button onClick={toggleTheme} className="absolute top-6 right-6 p-2.5 rounded-xl hover:bg-surface-100 dark:hover:bg-surface-800 text-surface-500 transition-colors">
          {theme === 'dark'
            ? <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"/></svg>
            : <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"/></svg>
          }
        </button>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="w-full max-w-md">
          {/* Mobile logo */}
          <div className="lg:hidden flex items-center gap-2.5 mb-8">
            <div className="w-9 h-9 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center">
              <Cpu className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-surface-900 dark:text-white text-lg">Smart City OS</span>
          </div>

          <div className="mb-8">
            <h1 className="text-3xl font-black text-surface-900 dark:text-white mb-2">Welcome back</h1>
            <p className="text-surface-500 dark:text-surface-400">Sign in to your Smart City OS console</p>
          </div>

          {/* Demo credentials */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}
            className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-xl px-4 py-3 mb-6">
            <p className="text-xs text-blue-700 dark:text-blue-400 font-medium">
              🔑 Demo credentials pre-filled. Just click <strong>Sign In</strong> to explore.
            </p>
          </motion.div>

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="block text-sm font-semibold text-surface-700 dark:text-surface-300 mb-2">Email</label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-surface-400" />
                <input type="email" value={email} onChange={e => setEmail(e.target.value)}
                  className="input-field pl-10" placeholder="admin@smartcity.gov" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-semibold text-surface-700 dark:text-surface-300 mb-2">Password</label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-surface-400" />
                <input type={showPass ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)}
                  className="input-field pl-10 pr-11" placeholder="••••••••" />
                <button type="button" onClick={() => setShowPass(!showPass)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-surface-400 hover:text-surface-600">
                  {showPass ? <EyeOff className="w-4.5 h-4.5" /> : <Eye className="w-4.5 h-4.5" />}
                </button>
              </div>
            </div>

            {error && (
              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-sm text-red-500 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 px-4 py-2.5 rounded-xl">
                {error}
              </motion.p>
            )}

            <motion.button type="submit" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
              disabled={loading}
              className={clsx('w-full btn-primary justify-center py-3.5 text-base', loading && 'opacity-75 cursor-not-allowed')}>
              {loading ? (
                <div className="flex items-center gap-2">
                  <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                    className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full" />
                  Signing In...
                </div>
              ) : (
                <>Sign In <ArrowRight className="w-5 h-5" /></>
              )}
            </motion.button>
          </form>

          <div className="mt-6 text-center">
            <button onClick={() => navigate('/')} className="text-sm text-surface-500 hover:text-surface-700 dark:hover:text-surface-300 transition-colors">
              ← Back to home
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
