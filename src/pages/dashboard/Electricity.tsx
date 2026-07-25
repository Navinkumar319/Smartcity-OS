import React from 'react';
import { motion } from 'framer-motion';
import { Zap, AlertTriangle, Sun, Activity, Lightbulb, Grid } from 'lucide-react';
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Legend, PieChart, Pie, Cell
} from 'recharts';
import { ModuleHeader } from '../../components/ui/ModuleHeader';
import { ChartCard } from '../../components/ui/ChartCard';
import { ProgressBar } from '../../components/ui/ProgressBar';
import { Badge } from '../../components/ui/Badge';
import powerData from '../../data/power.json';

const tt = { backgroundColor:'rgba(15,23,42,0.95)',border:'1px solid rgba(51,65,85,0.8)',borderRadius:'12px',color:'#f1f5f9',fontSize:'12px',padding:'8px 12px' };
const COLORS = ['#3b82f6','#10b981','#f59e0b','#ef4444'];

export function Electricity() {
  const { overview, transformers, streetLights, zones, outages, solarFarms, hourlyLoad } = powerData;

  const metricCards = [
    { label: 'Power Consumption', value: `${overview.totalConsumption} MW`, sub: `${overview.loadDistribution}% of capacity`, color: 'text-yellow-500', bg: 'bg-yellow-50 dark:bg-yellow-900/20', icon: Zap },
    { label: 'Grid Health', value: `${overview.gridHealth}%`, sub: `${overview.frequency} Hz · ${overview.voltage}V`, color: 'text-emerald-500', bg: 'bg-emerald-50 dark:bg-emerald-900/20', icon: Activity },
    { label: 'Solar Output', value: `${overview.solarOutput} MW`, sub: `${Math.round((overview.solarOutput/overview.totalConsumption)*100)}% of total`, color: 'text-amber-500', bg: 'bg-amber-50 dark:bg-amber-900/20', icon: Sun },
    { label: 'Active Outages', value: outages.length, sub: `${outages.reduce((s,o)=>s+o.affectedCustomers,0).toLocaleString()} customers affected`, color: 'text-red-500', bg: 'bg-red-50 dark:bg-red-900/20', icon: AlertTriangle },
  ];

  const transformerPie = [
    { name: 'Active', value: transformers.active, color: '#10b981' },
    { name: 'Faulty', value: transformers.faulty, color: '#ef4444' },
    { name: 'Maintenance', value: transformers.maintenance, color: '#f59e0b' },
  ];

  return (
    <div className="space-y-6">
      <ModuleHeader title="Electricity" subtitle="Power grid, consumption & renewable energy"
        icon={<Zap className="w-5 h-5" />} color="text-yellow-500" lastUpdated="1 min ago" />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {metricCards.map((c, i) => (
          <motion.div key={c.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
            className="glass-card rounded-2xl p-5 shadow-card dark:shadow-card-dark">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${c.bg}`}>
              <c.icon className={`w-5 h-5 ${c.color}`} />
            </div>
            <div className="text-2xl font-bold text-surface-900 dark:text-white">{String(c.value)}</div>
            <div className="text-xs text-surface-500 dark:text-surface-400 mt-0.5">{c.label}</div>
            <div className="text-xs text-surface-400 mt-0.5">{c.sub}</div>
          </motion.div>
        ))}
      </div>

      {/* Load Chart */}
      <div className="grid lg:grid-cols-3 gap-6">
        <ChartCard title="Hourly Load vs Solar Generation" subtitle="MW · Today" className="lg:col-span-2" index={0}>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={hourlyLoad}>
              <defs>
                <linearGradient id="loadGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/><stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="solarGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.3}/><stop offset="95%" stopColor="#f59e0b" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(100,116,139,0.15)" />
              <XAxis dataKey="hour" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={tt} />
              <Legend wrapperStyle={{ fontSize: '11px' }} />
              <Area type="monotone" dataKey="load" stroke="#3b82f6" strokeWidth={2} fill="url(#loadGrad)" name="Load (MW)" />
              <Area type="monotone" dataKey="solar" stroke="#f59e0b" strokeWidth={2} fill="url(#solarGrad)" name="Solar (MW)" />
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Transformer Status" subtitle={`${transformers.total} total units`} index={1}>
          <ResponsiveContainer width="100%" height={160}>
            <PieChart>
              <Pie data={transformerPie} cx="50%" cy="50%" innerRadius={40} outerRadius={65} paddingAngle={3} dataKey="value">
                {transformerPie.map((e, idx) => <Cell key={idx} fill={e.color} />)}
              </Pie>
              <Tooltip contentStyle={tt} />
              <Legend wrapperStyle={{ fontSize: '11px' }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="grid grid-cols-3 gap-2 mt-2">
            {transformerPie.map(t => (
              <div key={t.name} className="text-center">
                <div className="text-lg font-bold" style={{ color: t.color }}>{t.value}</div>
                <div className="text-[10px] text-surface-500">{t.name}</div>
              </div>
            ))}
          </div>
        </ChartCard>
      </div>

      {/* Zone Load & Outages */}
      <div className="grid lg:grid-cols-2 gap-6">
        <ChartCard title="Zone Load Distribution" subtitle="% capacity used per zone" index={2}>
          <div className="space-y-3 pt-1">
            {zones.map((z, i) => (
              <motion.div key={z.id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.08 }}>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-sm font-medium text-surface-700 dark:text-surface-300">{z.name}</span>
                  <div className="flex items-center gap-2">
                    <Badge variant={z.status === 'normal' ? 'success' : 'warning'}>{z.status}</Badge>
                    <span className="text-sm font-bold text-surface-900 dark:text-white">{z.load}%</span>
                  </div>
                </div>
                <ProgressBar value={z.load} color="auto" size="sm" />
                <p className="text-xs text-surface-400 mt-1">{z.consumption}/{z.capacity} MW</p>
              </motion.div>
            ))}
          </div>
        </ChartCard>

        <ChartCard title="Active Power Outages" subtitle="Live outage tracking" index={3}>
          <div className="space-y-3">
            {outages.map((o, i) => (
              <motion.div key={o.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
                className="p-3 rounded-xl bg-red-50/60 dark:bg-red-900/10 border border-red-100 dark:border-red-900/20">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-semibold text-sm text-surface-900 dark:text-white">{o.area}</span>
                  <Badge variant={o.status === 'active' ? 'danger' : 'warning'}>{o.status}</Badge>
                </div>
                <p className="text-xs text-surface-500">Cause: {o.cause}</p>
                <div className="flex gap-4 mt-1.5 text-xs text-surface-400">
                  <span>Started: {o.startTime}</span>
                  <span>ETA: {o.estimatedRestore}</span>
                  <span className="text-red-500 font-medium">{o.affectedCustomers.toLocaleString()} customers</span>
                </div>
              </motion.div>
            ))}
          </div>
        </ChartCard>
      </div>

      {/* Solar Farms & Street Lights */}
      <div className="grid lg:grid-cols-2 gap-6">
        <ChartCard title="Solar Farms" subtitle="Renewable generation capacity" index={4}>
          <div className="space-y-3">
            {solarFarms.map((sf, i) => (
              <motion.div key={sf.id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.09 }}
                className="p-3 rounded-xl bg-amber-50/50 dark:bg-amber-900/10 border border-amber-100 dark:border-amber-900/20 space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Sun className="w-4 h-4 text-amber-500" />
                    <span className="font-semibold text-sm text-surface-900 dark:text-white">{sf.name}</span>
                  </div>
                  <span className="text-xs text-amber-600 dark:text-amber-400 font-semibold">{sf.efficiency}% efficiency</span>
                </div>
                <ProgressBar value={sf.efficiency} color="yellow" size="sm" label={`${sf.output}/${sf.capacity} MW`} showValue />
                <p className="text-xs text-surface-400">{sf.panels.toLocaleString()} panels installed</p>
              </motion.div>
            ))}
          </div>
        </ChartCard>

        <ChartCard title="Street Light Network" subtitle="Smart lighting coverage" index={5}>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: 'Total Lights', value: streetLights.total.toLocaleString(), color: 'text-blue-500' },
                { label: 'Active', value: streetLights.active.toLocaleString(), color: 'text-emerald-500' },
                { label: 'Faulty', value: streetLights.faulty.toLocaleString(), color: 'text-red-500' },
                { label: 'Smart-Enabled', value: streetLights.smartEnabled.toLocaleString(), color: 'text-purple-500' },
              ].map(item => (
                <div key={item.label} className="p-3 bg-surface-100 dark:bg-surface-800 rounded-xl text-center">
                  <div className={`text-xl font-bold ${item.color}`}>{item.value}</div>
                  <div className="text-xs text-surface-500 mt-0.5">{item.label}</div>
                </div>
              ))}
            </div>
            <ProgressBar value={Math.round((streetLights.active/streetLights.total)*100)} label="Operational Rate" showValue color="green" size="md" />
            <ProgressBar value={Math.round((streetLights.smartEnabled/streetLights.total)*100)} label="Smart Coverage" showValue color="purple" size="md" />
          </div>
        </ChartCard>
      </div>
    </div>
  );
}
