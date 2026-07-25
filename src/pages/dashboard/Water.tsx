import React from 'react';
import { motion } from 'framer-motion';
import { Droplets, AlertTriangle, CheckCircle, Activity } from 'lucide-react';
import {
  BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Legend, RadialBarChart, RadialBar
} from 'recharts';
import { ModuleHeader } from '../../components/ui/ModuleHeader';
import { ChartCard } from '../../components/ui/ChartCard';
import { ProgressBar } from '../../components/ui/ProgressBar';
import { Badge } from '../../components/ui/Badge';
import waterData from '../../data/water.json';

const tt = { backgroundColor:'rgba(15,23,42,0.95)',border:'1px solid rgba(51,65,85,0.8)',borderRadius:'12px',color:'#f1f5f9',fontSize:'12px',padding:'8px 12px' };

export function Water() {
  const { overview, reservoirs, leaks, pumping_stations, dailyConsumption, rainwaterHarvesting } = waterData;

  const metricCards = [
    { label: 'Reservoir Level', value: `${overview.reservoirLevel}%`, sub: '3.06 B Litres stored', color: 'text-blue-500', bg: 'bg-blue-50 dark:bg-blue-900/20', icon: Droplets, alert: overview.reservoirLevel < 50 },
    { label: 'Water Quality', value: `${overview.quality}%`, sub: `pH ${overview.ph} · Turbidity ${overview.turbidity} NTU`, color: 'text-emerald-500', bg: 'bg-emerald-50 dark:bg-emerald-900/20', icon: CheckCircle, alert: false },
    { label: 'Active Leaks', value: leaks.length, sub: `${leaks.filter(l=>l.status==='active').length} active`, color: 'text-red-500', bg: 'bg-red-50 dark:bg-red-900/20', icon: AlertTriangle, alert: true },
    { label: 'Supply Pressure', value: `${overview.pressure} psi`, sub: `${overview.coverage}% city coverage`, color: 'text-purple-500', bg: 'bg-purple-50 dark:bg-purple-900/20', icon: Activity, alert: false },
  ];

  const radialData = reservoirs.map(r => ({ name: r.name, value: r.level, fill: r.level > 70 ? '#10b981' : r.level > 50 ? '#f59e0b' : '#ef4444' }));

  return (
    <div className="space-y-6">
      <ModuleHeader title="Water Management" subtitle="Reservoir, distribution & quality monitoring"
        icon={<Droplets className="w-5 h-5" />} color="text-blue-500" lastUpdated="2 min ago" />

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
            {c.alert && <span className="mt-2 inline-block w-2 h-2 bg-red-500 rounded-full animate-pulse" />}
          </motion.div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <ChartCard title="Daily Water Supply vs Consumption" subtitle="Million Litres per day · Weekly" index={0}>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={dailyConsumption}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(100,116,139,0.15)" />
              <XAxis dataKey="day" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={tt} />
              <Legend wrapperStyle={{ fontSize: '11px' }} />
              <Bar dataKey="supply" fill="#3b82f6" radius={[4,4,0,0]} name="Supply (ML)" />
              <Bar dataKey="consumption" fill="#06b6d4" radius={[4,4,0,0]} name="Consumption (ML)" />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Reservoir Levels" subtitle="Current fill percentage" index={1}>
          <div className="space-y-4 pt-2">
            {reservoirs.map((r, i) => (
              <motion.div key={r.id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }}>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-sm font-medium text-surface-700 dark:text-surface-300">{r.name}</span>
                  <div className="flex items-center gap-2">
                    <Badge variant={r.status === 'normal' ? 'success' : r.status === 'low' ? 'warning' : 'danger'}>{r.status}</Badge>
                    <span className="text-sm font-bold text-surface-900 dark:text-white">{r.level}%</span>
                  </div>
                </div>
                <ProgressBar value={r.level} color="auto" size="md" />
                <p className="text-xs text-surface-400 mt-1">Capacity: {r.capacity} MCM · Inspected: {r.lastInspected}</p>
              </motion.div>
            ))}
          </div>
        </ChartCard>
      </div>

      {/* Leaks & Pumping Stations */}
      <div className="grid lg:grid-cols-2 gap-6">
        <ChartCard title="Active Leak Detection" subtitle="Pipeline monitoring alerts" index={2}>
          <div className="space-y-3">
            {leaks.map((l, i) => (
              <motion.div key={l.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
                className="flex items-start gap-3 p-3 rounded-xl bg-red-50/50 dark:bg-red-900/10 border border-red-100 dark:border-red-900/30">
                <div className={`w-2.5 h-2.5 rounded-full mt-1.5 flex-shrink-0 ${l.status === 'active' ? 'bg-red-500 animate-pulse' : 'bg-amber-500'}`} />
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-sm text-surface-900 dark:text-white">{l.location}</p>
                  <p className="text-xs text-surface-500 mt-0.5">Flow loss: <span className="text-red-500 font-semibold">{l.flowLoss} kL/hr</span></p>
                  <p className="text-xs text-surface-400 mt-0.5">Reported: {l.reportedAt}</p>
                </div>
                <Badge variant={l.severity === 'major' ? 'danger' : l.severity === 'moderate' ? 'warning' : 'neutral'}>{l.severity}</Badge>
              </motion.div>
            ))}
          </div>
        </ChartCard>

        <ChartCard title="Pumping Stations" subtitle="Operational status & efficiency" index={3}>
          <div className="space-y-3">
            {pumping_stations.map((ps, i) => (
              <motion.div key={ps.id} initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.09 }}
                className="p-3 rounded-xl bg-surface-50 dark:bg-surface-800/50 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-sm text-surface-900 dark:text-white">{ps.name}</span>
                  <Badge variant={ps.status === 'active' ? 'success' : 'warning'}>{ps.status}</Badge>
                </div>
                {ps.status !== 'maintenance' && (
                  <ProgressBar value={ps.efficiency} label={`${ps.output}/${ps.capacity} ML/day`} showValue size="sm" color="blue" />
                )}
                {ps.status === 'maintenance' && <p className="text-xs text-amber-500">Under scheduled maintenance</p>}
              </motion.div>
            ))}
          </div>
        </ChartCard>
      </div>

      {/* Rainwater Harvesting */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
        className="glass-card rounded-2xl p-5 shadow-card dark:shadow-card-dark">
        <h3 className="font-semibold text-surface-900 dark:text-white mb-4">Rainwater Harvesting Initiative</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Total Systems', value: rainwaterHarvesting.totalSystems.toLocaleString(), color: 'text-blue-500' },
            { label: 'Active Systems', value: rainwaterHarvesting.activeSystems.toLocaleString(), color: 'text-emerald-500' },
            { label: 'Daily Collection', value: `${(rainwaterHarvesting.dailyCollection / 1e6).toFixed(1)} ML`, color: 'text-cyan-500' },
            { label: 'Annual Saving', value: `${rainwaterHarvesting.annualSaving}%`, color: 'text-purple-500' },
          ].map(item => (
            <div key={item.label} className="text-center p-3 bg-surface-100 dark:bg-surface-800 rounded-xl">
              <div className={`text-2xl font-black ${item.color}`}>{item.value}</div>
              <div className="text-xs text-surface-500 dark:text-surface-400 mt-1">{item.label}</div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
