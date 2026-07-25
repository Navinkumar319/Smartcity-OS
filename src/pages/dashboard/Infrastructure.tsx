import React from 'react';
import { motion } from 'framer-motion';
import { Building2, Columns2, Trees, Hammer, TrendingUp, AlertTriangle } from 'lucide-react';
const Bridge = Columns2;
import {
  PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis,
  CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts';
import { ModuleHeader } from '../../components/ui/ModuleHeader';
import { ChartCard } from '../../components/ui/ChartCard';
import { ProgressBar } from '../../components/ui/ProgressBar';
import { Badge } from '../../components/ui/Badge';
import infraData from '../../data/infrastructure.json';

const tt = { backgroundColor:'rgba(15,23,42,0.95)',border:'1px solid rgba(51,65,85,0.8)',borderRadius:'12px',color:'#f1f5f9',fontSize:'12px',padding:'8px 12px' };

function conditionVariant(s: string): 'success' | 'info' | 'warning' | 'danger' | 'neutral' {
  if (s === 'good' || s === 'excellent') return 'success';
  if (s === 'fair') return 'warning';
  if (s === 'poor' || s === 'critical') return 'danger';
  return 'neutral';
}

export function Infrastructure() {
  const { overview, roads, bridges, projects, parks, conditionDistribution } = infraData;

  const metrics = [
    { label: 'Total Roads', value: `${overview.totalRoads.toLocaleString()} km`, sub: `${overview.roadsGoodCondition.toLocaleString()} good condition`, icon: Building2, color: 'text-blue-500', bg: 'bg-blue-50 dark:bg-blue-900/20' },
    { label: 'Bridges', value: overview.bridges, sub: `${overview.bridgesNeedRepair} need repair`, icon: Bridge, color: 'text-purple-500', bg: 'bg-purple-50 dark:bg-purple-900/20' },
    { label: 'Public Parks', value: overview.parks, sub: 'Active parks', icon: Trees, color: 'text-emerald-500', bg: 'bg-emerald-50 dark:bg-emerald-900/20' },
    { label: 'Active Projects', value: overview.activeProjects, sub: `₹${(overview.budget/1e9).toFixed(0)}B total budget`, icon: Hammer, color: 'text-amber-500', bg: 'bg-amber-50 dark:bg-amber-900/20' },
  ];

  return (
    <div className="space-y-6">
      <ModuleHeader title="Infrastructure" subtitle="Roads, bridges, parks & construction projects"
        icon={<Building2 className="w-5 h-5" />} color="text-purple-500" lastUpdated="1 hour ago" />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((c, i) => (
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

      {/* Condition Distribution + Active Projects */}
      <div className="grid lg:grid-cols-2 gap-6">
        <ChartCard title="Infrastructure Condition" subtitle="Overall health distribution" index={0}>
          <div className="flex gap-4 items-center">
            <ResponsiveContainer width="50%" height={180}>
              <PieChart>
                <Pie data={conditionDistribution} cx="50%" cy="50%" innerRadius={45} outerRadius={75} paddingAngle={3} dataKey="value">
                  {conditionDistribution.map((e, idx) => <Cell key={idx} fill={e.color} />)}
                </Pie>
                <Tooltip contentStyle={tt} formatter={v => [`${v}%`, 'Share']} />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex-1 space-y-2">
              {conditionDistribution.map(item => (
                <div key={item.name} className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: item.color }} />
                  <span className="text-sm text-surface-700 dark:text-surface-300 flex-1">{item.name}</span>
                  <span className="font-bold text-surface-900 dark:text-white text-sm">{item.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </ChartCard>

        <ChartCard title="Active Construction Projects" subtitle="Budget & progress" index={1}>
          <div className="space-y-4">
            {projects.filter(p => p.status === 'active').map((p, i) => (
              <motion.div key={p.id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.09 }}
                className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-sm text-surface-900 dark:text-white">{p.name}</span>
                  <span className="text-xs font-bold text-blue-500">{p.progress}%</span>
                </div>
                <ProgressBar value={p.progress} color="blue" size="sm" />
                <div className="flex gap-3 text-xs text-surface-400">
                  <span>Budget: ₹{(p.budget/1e9).toFixed(0)}B</span>
                  <span>Spent: ₹{(p.spent/1e9).toFixed(0)}B</span>
                  <span>Due: {p.endDate}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </ChartCard>
      </div>

      {/* Bridges + Roads */}
      <div className="grid lg:grid-cols-2 gap-6">
        <ChartCard title="Bridge Health Monitor" subtitle="Structural assessment" index={2}>
          <div className="space-y-4">
            {bridges.map((b, i) => (
              <motion.div key={b.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.09 }}
                className="p-4 rounded-xl bg-surface-50 dark:bg-surface-800/50 border border-surface-200 dark:border-surface-700 space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Bridge className="w-4 h-4 text-purple-500" />
                    <span className="font-semibold text-sm text-surface-900 dark:text-white">{b.name}</span>
                  </div>
                  <Badge variant={conditionVariant(b.status)}>{b.status}</Badge>
                </div>
                <ProgressBar value={b.condition} color="auto" size="sm" label={`Condition: ${b.condition}%`} showValue />
                <div className="grid grid-cols-3 gap-2 text-xs text-surface-400">
                  <span>Age: {b.age} yrs</span>
                  <span>Load: {b.load}T</span>
                  <span>Traffic: {b.traffic.toLocaleString()}/day</span>
                </div>
                <p className="text-xs text-surface-400">Next inspection: {b.nextInspection}</p>
              </motion.div>
            ))}
          </div>
        </ChartCard>

        <ChartCard title="Parks Network" subtitle="Recreational spaces status" index={3}>
          <div className="space-y-4">
            {parks.map((p, i) => (
              <motion.div key={p.id} initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.09 }}
                className="p-4 rounded-xl bg-emerald-50/30 dark:bg-emerald-900/10 border border-emerald-100 dark:border-emerald-900/20 space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Trees className="w-4 h-4 text-emerald-500" />
                    <span className="font-semibold text-sm text-surface-900 dark:text-white">{p.name}</span>
                  </div>
                  <Badge variant={p.condition === 'excellent' ? 'success' : 'info'}>{p.condition}</Badge>
                </div>
                <div className="flex gap-3 text-xs text-surface-500">
                  <span>Size: {p.size} ha</span>
                  <span>Visitors: {p.visitors.toLocaleString()}/day</span>
                  <span>Staff: {p.staff}</span>
                </div>
                <div className="flex gap-2 flex-wrap">
                  {p.facilities.map(f => (
                    <span key={f} className="px-2 py-0.5 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 text-xs rounded-full">{f}</span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </ChartCard>
      </div>
    </div>
  );
}
