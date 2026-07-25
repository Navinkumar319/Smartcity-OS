import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Cpu, Zap, Droplets, Car, Wind, Heart, AlertTriangle, BarChart3,
  ChevronDown, ArrowRight, Star, Check, ChevronUp, Globe, Shield,
  Users, TrendingUp, Play, Menu, X
} from 'lucide-react';
import clsx from 'clsx';
import { useTheme } from '../contexts/ThemeContext';

const features = [
  { icon: Car, title: 'Smart Transportation', desc: 'Real-time traffic monitoring, predictive routing, and smart signal optimization to reduce congestion by 40%.', color: 'text-blue-500', bg: 'bg-blue-500/10' },
  { icon: Droplets, title: 'Water Intelligence', desc: 'AI-powered leak detection, reservoir monitoring, and consumption analytics for sustainable water management.', color: 'text-cyan-500', bg: 'bg-cyan-500/10' },
  { icon: Zap, title: 'Smart Grid', desc: 'Dynamic load balancing, solar integration, and outage prediction keeping your city powered 24/7.', color: 'text-yellow-500', bg: 'bg-yellow-500/10' },
  { icon: Wind, title: 'Environment Monitor', desc: 'Multi-pollutant AQI tracking with forecasting, helping protect citizens with real-time air quality alerts.', color: 'text-emerald-500', bg: 'bg-emerald-500/10' },
  { icon: Heart, title: 'Healthcare Hub', desc: 'Hospital bed tracking, ambulance dispatch, and emergency response coordination saving critical minutes.', color: 'text-red-500', bg: 'bg-red-500/10' },
  { icon: BarChart3, title: 'City Analytics', desc: 'Deep analytics with AI insights, budget tracking, and performance dashboards across all city departments.', color: 'text-purple-500', bg: 'bg-purple-500/10' },
];

const stats = [
  { value: '99.9%', label: 'System Uptime', icon: Shield },
  { value: '4M+', label: 'Citizens Served', icon: Users },
  { value: '24/7', label: 'Monitoring', icon: Cpu },
  { value: '40%', label: 'Cost Reduction', icon: TrendingUp },
];

const testimonials = [
  { name: 'Dr. Priya Sharma', role: 'Mayor, Neo Mumbai', quote: 'Smart City OS transformed how we manage our city. Response times are down 60% and citizen satisfaction hit an all-time high.', rating: 5, avatar: 'PS' },
  { name: 'Mr. Rajesh Kumar', role: 'City Commissioner, Bangalore', quote: 'The AI insights module predicted 3 major infrastructure failures before they happened. Saved us ₹240 crore in emergency repairs.', rating: 5, avatar: 'RK' },
  { name: 'Ms. Anita Verma', role: 'Director of Digital Services', quote: 'Implementation was smooth and the dashboard is genuinely beautiful. Our team adopted it instantly with zero training friction.', rating: 5, avatar: 'AV' },
];

const faqs = [
  { q: 'Does this require backend infrastructure?', a: 'No. Smart City OS is a fully frontend solution powered by local data and browser storage. No servers, databases, or cloud dependencies needed.' },
  { q: 'How is the data kept secure?', a: 'All data is stored locally in your browser using LocalStorage and IndexedDB with encryption. Nothing leaves your device.' },
  { q: 'Can it be customized for our city?', a: 'Absolutely. The modular architecture allows full customization of dashboards, metrics, and city-specific data through simple JSON configuration.' },
  { q: 'What devices are supported?', a: 'Smart City OS is fully responsive and works on desktops, laptops, tablets, and mobile devices across all modern browsers.' },
  { q: 'Is there a demo available?', a: 'Yes! Click "Launch Demo" from anywhere on this page to instantly access the full platform with realistic mock city data.' },
];

// Animated city SVG illustration
function CityIllustration() {
  return (
    <div className="relative w-full max-w-lg mx-auto">
      <motion.svg viewBox="0 0 500 320" className="w-full drop-shadow-2xl" xmlns="http://www.w3.org/2000/svg">
        {/* Sky gradient */}
        <defs>
          <linearGradient id="skyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#0f172a" />
            <stop offset="100%" stopColor="#1e3a8a" />
          </linearGradient>
          <linearGradient id="buildingGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#1e40af" />
            <stop offset="100%" stopColor="#1d4ed8" />
          </linearGradient>
          <filter id="glow"><feGaussianBlur stdDeviation="3" result="coloredBlur"/><feMerge><feMergeNode in="coloredBlur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
        </defs>
        <rect width="500" height="320" fill="url(#skyGrad)" rx="16"/>
        {/* Stars */}
        {[...Array(20)].map((_, i) => (
          <motion.circle key={i} cx={20 + i * 23} cy={10 + (i % 5) * 12} r="1.5"
            fill="white" opacity={0.4 + (i % 3) * 0.2}
            animate={{ opacity: [0.3, 0.8, 0.3] }}
            transition={{ duration: 2 + i % 3, repeat: Infinity, delay: i * 0.3 }}
          />
        ))}
        {/* Moon */}
        <circle cx="430" cy="40" r="18" fill="#fbbf24" opacity="0.9" filter="url(#glow)" />
        {/* Buildings back */}
        <rect x="20" y="160" width="40" height="140" fill="#1e3a8a" rx="2"/>
        <rect x="25" y="140" width="30" height="20" fill="#1e40af" rx="2"/>
        {/* Windows */}
        {[0,1,2,3,4].map(r => [0,1,2].map(c => (
          <motion.rect key={`${r}-${c}`} x={27+c*10} y={145+r*24} width="6" height="8" rx="1"
            fill="#60a5fa" opacity={Math.random() > 0.4 ? 0.8 : 0.1}
            animate={{ opacity: [0.1, 0.9, 0.1] }}
            transition={{ duration: 3+r, repeat: Infinity, delay: r*0.5+c*0.3 }}
          />
        )))}
        {/* Tall center building */}
        <rect x="200" y="80" width="60" height="220" fill="url(#buildingGrad)" rx="3"/>
        <rect x="210" y="60" width="40" height="24" fill="#1d4ed8" rx="2"/>
        <motion.rect x="228" y="40" width="4" height="22" fill="#ef4444" rx="1"
          animate={{ opacity: [1, 0.3, 1] }} transition={{ duration: 1, repeat: Infinity }}
        />
        {[0,1,2,3,4,5].map(r => [0,1,2,3].map(c => (
          <motion.rect key={`c${r}-${c}`} x={205+c*12} y={90+r*28} width="8" height="10" rx="1"
            fill="#93c5fd" opacity={0.7}
            animate={{ opacity: [0.3, 0.9, 0.3] }}
            transition={{ duration: 2+c, repeat: Infinity, delay: r*0.4+c*0.2 }}
          />
        )))}
        {/* Right buildings */}
        <rect x="320" y="130" width="50" height="170" fill="#1e3a8a" rx="2"/>
        <rect x="380" y="150" width="60" height="150" fill="#1e40af" rx="2"/>
        <rect x="450" y="170" width="40" height="130" fill="#172554" rx="2"/>
        {/* Left buildings */}
        <rect x="80" y="140" width="55" height="160" fill="#1e40af" rx="2"/>
        <rect x="140" y="160" width="45" height="140" fill="#1e3a8a" rx="2"/>
        {/* Ground */}
        <rect x="0" y="295" width="500" height="25" fill="#0f172a"/>
        <rect x="0" y="295" width="500" height="5" fill="#1d4ed8" opacity="0.5"/>
        {/* Road */}
        <rect x="0" y="295" width="500" height="8" fill="#111827"/>
        {[0,1,2,3,4,5,6,7,8,9].map(i => (
          <rect key={i} x={i*55+10} y="298" width="30" height="2" fill="#fbbf24" opacity="0.6" rx="1"/>
        ))}
        {/* Moving car */}
        <motion.g animate={{ x: [-50, 550] }} transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}>
          <rect x="0" y="288" width="28" height="10" fill="#3b82f6" rx="2"/>
          <circle cx="6" cy="298" r="3" fill="#1e293b"/>
          <circle cx="22" cy="298" r="3" fill="#1e293b"/>
          <motion.rect x="2" y="290" width="6" height="4" fill="#fbbf24" rx="1"
            animate={{ opacity: [0.4, 1, 0.4] }} transition={{ duration: 0.8, repeat: Infinity }}
          />
        </motion.g>
        {/* Data connections */}
        {[[100,200,230,130],[230,130,340,160],[340,160,410,170]].map(([x1,y1,x2,y2], i) => (
          <motion.line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#3b82f6" strokeWidth="1.5"
            strokeDasharray="8 4"
            animate={{ strokeDashoffset: [0, -24] }}
            transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.5, ease: 'linear' }}
            opacity="0.5"
          />
        ))}
        {/* Signal towers */}
        <motion.circle cx="230" cy="130" r="5" fill="#3b82f6" filter="url(#glow)"
          animate={{ r: [5, 9, 5] }} transition={{ duration: 2, repeat: Infinity }}
        />
        <motion.circle cx="340" cy="160" r="5" fill="#06b6d4" filter="url(#glow)"
          animate={{ r: [5, 8, 5] }} transition={{ duration: 2.5, repeat: Infinity, delay: 0.5 }}
        />
      </motion.svg>
      {/* Floating metric badges */}
      {[
        { label: 'AQI 142', color: 'bg-amber-500', x: '-10%', y: '15%', delay: 0 },
        { label: '✓ Grid OK', color: 'bg-emerald-500', x: '80%', y: '8%', delay: 0.3 },
        { label: '🚨 Alert', color: 'bg-red-500', x: '75%', y: '55%', delay: 0.6 },
        { label: '🚌 Live', color: 'bg-blue-500', x: '-5%', y: '65%', delay: 0.9 },
      ].map((badge, i) => (
        <motion.div key={i}
          className={clsx('absolute text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg', badge.color)}
          style={{ left: badge.x, top: badge.y }}
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 3 + i, repeat: Infinity, delay: badge.delay, ease: 'easeInOut' }}
        >
          {badge.label}
        </motion.div>
      ))}
    </div>
  );
}

export function Landing() {
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  const handleLaunch = () => navigate('/login');

  return (
    <div className="min-h-screen bg-surface-50 dark:bg-surface-950 text-surface-900 dark:text-white">
      {/* Navbar */}
      <header className={clsx(
        'fixed top-0 inset-x-0 z-50 transition-all duration-300',
        scrolled ? 'bg-white/90 dark:bg-surface-950/90 backdrop-blur-md shadow-sm' : 'bg-transparent'
      )}>
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center">
              <Cpu className="w-4.5 h-4.5 text-white" />
            </div>
            <span className="font-bold text-surface-900 dark:text-white text-lg">Smart City OS</span>
          </div>
          <nav className="hidden md:flex items-center gap-8">
            {['Features', 'Why Us', 'Statistics', 'Testimonials', 'FAQ'].map(item => (
              <a key={item} href={`#${item.toLowerCase().replace(' ', '-')}`}
                className="text-sm font-medium text-surface-600 dark:text-surface-400 hover:text-surface-900 dark:hover:text-white transition-colors">
                {item}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <button onClick={toggleTheme} className="p-2 rounded-lg hover:bg-surface-100 dark:hover:bg-surface-800 text-surface-500">
              {theme === 'dark' ? <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"/></svg> : <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"/></svg>}
            </button>
            <button onClick={handleLaunch} className="hidden md:flex btn-primary text-sm">
              Launch Demo <ArrowRight className="w-4 h-4" />
            </button>
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden p-2 rounded-lg hover:bg-surface-100 dark:hover:bg-surface-800">
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }}
              className="md:hidden overflow-hidden bg-white dark:bg-surface-950 border-t border-surface-200 dark:border-surface-800">
              <div className="px-6 py-4 flex flex-col gap-4">
                {['Features', 'Why Us', 'Statistics', 'Testimonials', 'FAQ'].map(item => (
                  <a key={item} href={`#${item.toLowerCase().replace(' ','-')}`}
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-sm font-medium text-surface-700 dark:text-surface-300">
                    {item}
                  </a>
                ))}
                <button onClick={handleLaunch} className="btn-primary w-full justify-center">Launch Demo</button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Hero */}
      <section className="relative pt-24 pb-20 overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-indigo-50 to-cyan-50 dark:from-surface-950 dark:via-blue-950/30 dark:to-surface-950" />
          <div className="absolute top-20 left-1/4 w-96 h-96 bg-blue-400/20 dark:bg-blue-500/10 rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-1/4 w-96 h-96 bg-cyan-400/20 dark:bg-cyan-500/10 rounded-full blur-3xl" />
        </div>
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7 }}>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 text-xs font-semibold mb-6">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
                Live City Intelligence Platform
              </div>
              <h1 className="text-5xl md:text-6xl font-black leading-tight mb-6">
                <span className="text-surface-900 dark:text-white">One City.</span><br />
                <span className="gradient-text">One Platform.</span><br />
                <span className="text-surface-900 dark:text-white">Smarter Tomorrow.</span>
              </h1>
              <p className="text-lg text-surface-600 dark:text-surface-400 mb-8 max-w-lg leading-relaxed">
                The enterprise operating system for modern cities. Monitor transportation, utilities, environment, healthcare, and citizen services from a single intelligent command center.
              </p>
              <div className="flex flex-wrap gap-4">
                <motion.button onClick={handleLaunch} whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}
                  className="btn-primary px-7 py-3.5 text-base shadow-glow">
                  <Play className="w-5 h-5" /> Launch Demo
                </motion.button>
                <motion.a href="#features" whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}
                  className="btn-secondary px-7 py-3.5 text-base">
                  Explore Features <ChevronDown className="w-5 h-5" />
                </motion.a>
              </div>
              <div className="mt-8 flex items-center gap-6">
                {['No Backend', 'Open Source', 'Enterprise Grade'].map(badge => (
                  <div key={badge} className="flex items-center gap-1.5 text-sm text-surface-500 dark:text-surface-400">
                    <Check className="w-4 h-4 text-emerald-500" />
                    {badge}
                  </div>
                ))}
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.2 }} className="relative">
              <CityIllustration />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section id="statistics" className="py-16 bg-surface-900 dark:bg-surface-950 border-y border-surface-800">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <motion.div key={stat.label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }} viewport={{ once: true }} className="text-center">
                <stat.icon className="w-8 h-8 text-blue-400 mx-auto mb-3" />
                <div className="text-4xl font-black text-white mb-1">{stat.value}</div>
                <div className="text-sm text-surface-400">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-xs font-semibold mb-4">
              <Globe className="w-3.5 h-3.5" /> Complete City Management
            </div>
            <h2 className="text-4xl font-black text-surface-900 dark:text-white mb-4">Everything your city needs</h2>
            <p className="text-lg text-surface-500 dark:text-surface-400 max-w-2xl mx-auto">
              A unified platform covering every critical city system with real-time data, intelligent alerts, and actionable insights.
            </p>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <motion.div key={f.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }} viewport={{ once: true }}
                whileHover={{ y: -4 }}
                className="glass-card rounded-2xl p-6 shadow-card dark:shadow-card-dark cursor-default">
                <div className={clsx('w-12 h-12 rounded-xl flex items-center justify-center mb-4', f.bg)}>
                  <f.icon className={clsx('w-6 h-6', f.color)} />
                </div>
                <h3 className="font-bold text-surface-900 dark:text-white mb-2">{f.title}</h3>
                <p className="text-sm text-surface-500 dark:text-surface-400 leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-24 bg-surface-100/50 dark:bg-surface-900/50">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
            <h2 className="text-4xl font-black text-surface-900 dark:text-white mb-4">Trusted by city leaders</h2>
            <p className="text-surface-500 dark:text-surface-400">What city administrators say about Smart City OS</p>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <motion.div key={t.name} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.15 }} viewport={{ once: true }}
                className="glass-card rounded-2xl p-6 shadow-card dark:shadow-card-dark">
                <div className="flex gap-1 mb-4">
                  {[...Array(t.rating)].map((_, j) => (
                    <Star key={j} className="w-4 h-4 text-amber-400 fill-amber-400" />
                  ))}
                </div>
                <p className="text-surface-700 dark:text-surface-300 text-sm leading-relaxed mb-6 italic">"{t.quote}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-white text-xs font-bold">
                    {t.avatar}
                  </div>
                  <div>
                    <div className="font-semibold text-surface-900 dark:text-white text-sm">{t.name}</div>
                    <div className="text-xs text-surface-400">{t.role}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-24">
        <div className="max-w-3xl mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
            <h2 className="text-4xl font-black text-surface-900 dark:text-white mb-4">Frequently asked questions</h2>
          </motion.div>
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07 }} viewport={{ once: true }}
                className="glass-card rounded-xl overflow-hidden shadow-card dark:shadow-card-dark">
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between px-6 py-4 text-left font-semibold text-surface-900 dark:text-white hover:bg-surface-50 dark:hover:bg-surface-800/50 transition-colors">
                  {faq.q}
                  {openFaq === i ? <ChevronUp className="w-4 h-4 text-surface-400" /> : <ChevronDown className="w-4 h-4 text-surface-400" />}
                </button>
                <AnimatePresence>
                  {openFaq === i && (
                    <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} className="overflow-hidden">
                      <p className="px-6 pb-4 text-sm text-surface-600 dark:text-surface-400 leading-relaxed">{faq.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-gradient-to-br from-blue-600 to-cyan-600 dark:from-blue-800 dark:to-cyan-800">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}>
            <h2 className="text-4xl font-black text-white mb-4">Ready to transform your city?</h2>
            <p className="text-blue-100 text-lg mb-8 max-w-2xl mx-auto">Experience the full power of Smart City OS with our interactive demo featuring real city data from Neo Mumbai.</p>
            <motion.button onClick={handleLaunch} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
              className="px-10 py-4 bg-white text-blue-700 font-bold text-lg rounded-2xl shadow-xl hover:shadow-2xl transition-shadow">
              Launch Smart City OS <ArrowRight className="inline w-5 h-5 ml-1" />
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-surface-950 text-surface-400 py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center">
                <Cpu className="w-4 h-4 text-white" />
              </div>
              <div>
                <div className="font-bold text-white">Smart City OS</div>
                <div className="text-xs text-surface-500">One City. One Platform. Smarter Tomorrow.</div>
              </div>
            </div>
            <p className="text-sm text-surface-500">© 2024 Smart City OS — Built for the Future of Urban Governance</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
