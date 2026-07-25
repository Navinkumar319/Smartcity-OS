import React from 'react';
import { motion } from 'framer-motion';
import {
  Users, DollarSign, AlertTriangle, Wind, Zap, Droplets,
  Trash2, Route, Car, Bus, Flame, Wifi, TrendingUp, Activity
} from 'lucide-react';
import {
  AreaChart, Area, LineChart, Line, BarChart, Bar,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, PieChart, Pie, Cell
} from 'recharts';
import { StatCard } from '../../components/ui/StatCard';
import { ChartCard } from '../../components/ui/ChartCard';
import { Badge } from '../../components/ui/Badge';
import { useCity } from '../../contexts/CityContext';
import analyticsData from '../../data/analytics.json';
import environmentData from '../../data/environment.json';
import powerData from '../../data/power.json';
import waterData from '../../data/water.json';
import alertsData from '../../data/alerts.json';

const COLORS = ['#3b82f6', '#10b981', '#8b5cf6', '#f59e0b', '#ef4444', '#06b6d4', '#ec4899'];

const customTooltipStyle = {
  backgroundColor: 'rgba(15, 23, 42, 0.95)',
  border: '1px solid rgba(51, 65, 85, 0.8)',
  borderRadius: '12px',
  color: '#f1f5f9',
  fontSize: '12px',
  padding: '8px 12px',
};

export function Overview() {
  const { selectedCity } = useCity();
  const { monthly, budgetAllocation, radar } = analyticsData;

  const overviewCards = [
    { title: 'Total Population', value: selectedCity.population, unit: '', change: 2.4, changeType: 'increase' as const, status: 'info' as const, icon: <Users className="w-5 h-5" />, subtitle: 'Registered citizens' },
    { title: 'Budget Utilized', value: 78, displayValue: '78%', unit: '', change: 3.1, changeType: 'increase' as const, status: 'warning' as const, icon: <DollarSign className="w-5 h-5" />, subtitle: '₹35.1K Cr of ₹45K Cr' },
    { title: 'Active Alerts', value: 8, unit: '', change: 12, changeType: 'increase' as const, status: 'critical' as const, icon: <AlertTriangle className="w-5 h-5" />, subtitle: '3 critical, 5 warnings' },
    { title: 'Air Quality Index', value: environmentData.current.aqi, unit: 'AQI', change: 8, changeType: 'increase' as const, status: 'warning' as const, icon: <Wind className="w-5 h-5" />, subtitle: environmentData.current.aqiCategory },
    { title: 'Electricity Usage', value: powerData.overview.loadDistribution, unit: '%', change: 2, changeType: 'decrease' as const, status: 'good' as const, icon: <Zap className="w-5 h-5" />, subtitle: `${powerData.overview.totalConsumption} MW consumed` },
    { title: 'Water Usage', value: waterData.overview.reservoirLevel, unit: '%', change: 3, changeType: 'decrease' as const, status: 'warning' as const, icon: <Droplets className="w-5 h-5" />, subtitle: 'Reservoir at 68% capacity' },
    { title: 'Waste Collected', value: 91, unit: '%', change: 2, changeType: 'increase' as const, status: 'good' as const, icon: <Trash2 className="w-5 h-5" />, subtitle: '4,850 tons today' },
    { title: 'Road Condition', value: 69, unit: '%', change: 1, changeType: 'decrease' as const, status: 'warning' as const, icon: <Route className="w-5 h-5" />, subtitle: '31% need repair' },
    { title: 'Traffic Index', value: 68, unit: '%', change: 15, changeType: 'increase' as const, status: 'warning' as const, icon: <Car className="w-5 h-5" />, subtitle: 'Heavy in 3 corridors' },
    { title: 'Public Transport', value: 87, unit: '%', change: 4, changeType: 'increase' as const, status: 'good' as const, icon: <Bus className="w-5 h-5" />, subtitle: '284 active vehicles' },
    { title: 'Emergency Cases', value: 18, unit: '', change: 5, changeType: 'decrease' as const, status: 'info' as const, icon: <Flame className="w-5 h-5" />, subtitle: 'Response time: 8.4 min' },
    { title: 'Connectivity', value: 96, unit: '%', change: 1, changeType: 'increase' as const, status: 'good' as const, icon: <Wifi className="w-5 h-5" />, subtitle: 'City-wide coverage' },
  ];

  const recentAlerts = alertsData.filter(a => !a.resolved).slice(0, 5);

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-black text-surface-900 dark:text-white">
            {selectedCity.name} <span className="gradient-text">Command Center</span>
          </h1>
          <p className="text-sm text-surface-500 dark:text-surface-400 mt-1">
            Live city overview • Mayor: {selectedCity.mayor} • {new Date().toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="flex items-center gap-1.5 text-xs bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 px-3 py-1.5 rounded-full font-semibold">
            <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
            Live • {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </span>
          <Badge variant="info">v2.4.1</Badge>
        </div>
      </motion.div>

      {/* Stat Cards Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
        {overviewCards.map((card, i) => (
          <StatCard key={card.title} {...card} index={i} />
        ))}
      </div>

      {/* Charts Row 1 */}
      <div className="grid lg:grid-cols-3 gap-6">
        <ChartCard title="City Performance Trend" subtitle="Monthly KPIs · 2024" className="lg:col-span-2" index={0}>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={monthly.filter(m => m.spent > 0)}>
              <defs>
                <linearGradient id="budgetGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="spentGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(100,116,139,0.15)" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={customTooltipStyle} />
              <Legend wrapperStyle={{ fontSize: '11px' }} />
              <Area type="monotone" dataKey="budget" stroke="#3b82f6" strokeWidth={2} fill="url(#budgetGrad)" name="Budget (Cr)" />
              <Area type="monotone" dataKey="spent" stroke="#10b981" strokeWidth={2} fill="url(#spentGrad)" name="Spent (Cr)" />
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Budget Allocation" subtitle="By Department" index={1}>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={budgetAllocation} cx="50%" cy="50%" innerRadius={55} outerRadius={85}
                paddingAngle={3} dataKey="value" nameKey="name">
                {budgetAllocation.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color || COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip contentStyle={customTooltipStyle} formatter={(v) => [`${v}%`, 'Allocation']} />
              <Legend wrapperStyle={{ fontSize: '11px' }} />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {/* Charts Row 2 */}
      <div className="grid lg:grid-cols-2 gap-6">
        <ChartCard title="Citizen Satisfaction" subtitle="Monthly trend vs. incidents" index={2}>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={monthly.filter(m => m.satisfaction > 0)}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(100,116,139,0.15)" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={customTooltipStyle} />
              <Legend wrapperStyle={{ fontSize: '11px' }} />
              <Line type="monotone" dataKey="satisfaction" stroke="#10b981" strokeWidth={2.5} dot={{ r: 4, fill: '#10b981' }} name="Satisfaction %" />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Monthly Incidents" subtitle="By category count" index={3}>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={monthly.filter(m => m.incidents > 0)}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(100,116,139,0.15)" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={customTooltipStyle} />
              <Bar dataKey="incidents" fill="#8b5cf6" radius={[4,4,0,0]} name="Incidents" />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {/* Recent Alerts */}
      <ChartCard title="Active Alerts" subtitle={`${recentAlerts.length} unresolved alerts`}
        actions={<Badge variant="danger" dot>{alertsData.filter(a => !a.resolved && a.priority === 'high').length} Critical</Badge>}
        index={4}>
        <div className="space-y-3">
          {recentAlerts.map((alert, i) => (
            <motion.div key={alert.id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.07 }}
              className="flex items-start gap-3 p-3 rounded-xl bg-surface-50 dark:bg-surface-800/50 border border-surface-200 dark:border-surface-700">
              <div className={`w-2.5 h-2.5 rounded-full mt-1.5 flex-shrink-0 ${
                alert.type === 'critical' ? 'bg-red-500 animate-pulse' :
                alert.type === 'warning' ? 'bg-amber-500' : 'bg-blue-500'
              }`} />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-semibold text-sm text-surface-900 dark:text-white">{alert.title}</span>
                  <Badge variant={alert.type === 'critical' ? 'danger' : alert.type === 'warning' ? 'warning' : 'info'}>
                    {alert.category}
                  </Badge>
                  <Badge variant={alert.priority === 'high' ? 'danger' : alert.priority === 'medium' ? 'warning' : 'neutral'}>
                    {alert.priority}
                  </Badge>
                </div>
                <p className="text-xs text-surface-500 dark:text-surface-400 mt-0.5">{alert.description}</p>
                <p className="text-xs text-surface-400 mt-1">{alert.location} · {new Date(alert.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </ChartCard>

      {/* Department Performance */}
      <ChartCard title="Department Performance Scores" subtitle="vs. targets · Live" index={5}
        actions={<span className="flex items-center gap-1.5 text-xs text-emerald-600 dark:text-emerald-400 font-medium"><TrendingUp className="w-3.5 h-3.5"/>Trending Up</span>}>
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={analyticsData.departmentPerformance} layout="vertical" barSize={12}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(100,116,139,0.15)" horizontal={false} />
            <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
            <YAxis type="category" dataKey="dept" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} width={75} />
            <Tooltip contentStyle={customTooltipStyle} />
            <Legend wrapperStyle={{ fontSize: '11px' }} />
            <Bar dataKey="score" fill="#3b82f6" radius={[0,4,4,0]} name="Actual Score" />
            <Bar dataKey="target" fill="#e2e8f0" radius={[0,4,4,0]} name="Target" />
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>
    </div>
  );
}
