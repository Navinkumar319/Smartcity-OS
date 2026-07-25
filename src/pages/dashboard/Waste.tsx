import React from 'react';
import { motion } from 'framer-motion';
import { Trash2, Truck, Recycle, AlertTriangle } from 'lucide-react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Legend, PieChart, Pie, Cell
} from 'recharts';
import { ModuleHeader } from '../../components/ui/ModuleHeader';
import { ChartCard } from '../../components/ui/ChartCard';
import { ProgressBar } from '../../components/ui/ProgressBar';
import { Badge } from '../../components/ui/Badge';
import wasteData from '../../data/waste.json';

const tt = { backgroundColor:'rgba(15,23,42,0.95)',border:'1px solid rgba(51,65,85,0.8)',borderRadius:'12px',color:'#f1f5f9',fontSize:'12px',padding:'8px 12px' };

export function Waste() {
  const { overview, zones, trucks, recycling, weeklyTrend } = wasteData;

  const recyclingColors = ['#3b82f6','#10b981','#06b6d4','#8b5cf6','#f59e0b','#ef4444'];

  return (
    <div className="space-y-6">
      <ModuleHeader title="Waste Management" subtitle="Smart bins, collection & recycling analytics"
        icon={<Trash2 className="w-5 h-5" />} color="text-emerald-500" lastUpdated="5 min ago" />

      {/* Summary Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Bins', value: overview.totalBins.toLocaleString(), sub: `${overview.fullBins.toLocaleString()} full`, icon: Trash2, color: 'text-emerald-500', bg: 'bg-emerald-50 dark:bg-emerald-900/20' },
          { label: 'Collection Rate', value: `${overview.collectionEfficiency}%`, sub: 'Target: 95%', icon: Truck, color: 'text-blue-500', bg: 'bg-blue-50 dark:bg-blue-900/20' },
          { label: 'Recycling Rate', value: `${overview.recyclingRate}%`, sub: 'City target: 50%', icon: Recycle, color: 'text-cyan-500', bg: 'bg-cyan-50 dark:bg-cyan-900/20' },
          { label: 'Overflow Alerts', value: overview.overflowAlerts, sub: 'Needs urgent attention', icon: AlertTriangle, color: 'text-red-500', bg: 'bg-red-50 dark:bg-red-900/20' },
        ].map((c, i) => (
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

      {/* Charts */}
      <div className="grid lg:grid-cols-2 gap-6">
        <ChartCard title="Weekly Collection Trend" subtitle="Tons collected & recycled" index={0}>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={weeklyTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(100,116,139,0.15)" />
              <XAxis dataKey="day" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={tt} />
              <Legend wrapperStyle={{ fontSize: '11px' }} />
              <Bar dataKey="collected" fill="#3b82f6" radius={[4,4,0,0]} name="Collected (T)" stackId="a" />
              <Bar dataKey="recycled" fill="#10b981" radius={[4,4,0,0]} name="Recycled (T)" stackId="b" />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Recycling by Category" subtitle="Monthly targets vs achievement" index={1}>
          <div className="space-y-3 pt-1">
            {recycling.map((r, i) => (
              <motion.div key={r.type} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.07 }}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm text-surface-700 dark:text-surface-300">{r.type}</span>
                  <span className="text-xs font-bold text-surface-900 dark:text-white">{r.collected}T / {r.target}T</span>
                </div>
                <ProgressBar value={r.percentage} color="auto" size="sm" showValue />
              </motion.div>
            ))}
          </div>
        </ChartCard>
      </div>

      {/* Zone Status */}
      <ChartCard title="Collection Zones" subtitle="Live zone status" index={2}>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {zones.map((z, i) => (
            <motion.div key={z.id} initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.07 }}
              className="p-4 rounded-xl bg-surface-50 dark:bg-surface-800/50 border border-surface-200 dark:border-surface-700 space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-semibold text-sm text-surface-900 dark:text-white">{z.name}</span>
                <Badge variant={z.status === 'good' ? 'success' : z.status === 'warning' ? 'warning' : 'neutral'}>{z.status}</Badge>
              </div>
              <div className="grid grid-cols-3 gap-2 text-center text-xs">
                <div className="bg-surface-100 dark:bg-surface-700 rounded-lg p-2">
                  <div className="font-bold text-surface-900 dark:text-white">{z.bins.toLocaleString()}</div>
                  <div className="text-surface-400">Bins</div>
                </div>
                <div className="bg-red-50 dark:bg-red-900/20 rounded-lg p-2">
                  <div className="font-bold text-red-600 dark:text-red-400">{z.full.toLocaleString()}</div>
                  <div className="text-surface-400">Full</div>
                </div>
                <div className="bg-surface-100 dark:bg-surface-700 rounded-lg p-2">
                  <div className="font-bold text-surface-900 dark:text-white">{z.truck}</div>
                  <div className="text-surface-400">Trucks</div>
                </div>
              </div>
              <ProgressBar value={Math.round((z.full/z.bins)*100)} color="auto" size="sm" label="Fill rate" showValue />
              <p className="text-xs text-surface-400">Next collection: <span className="font-medium text-surface-600 dark:text-surface-300">{z.nextCollection}</span></p>
            </motion.div>
          ))}
        </div>
      </ChartCard>

      {/* Truck Fleet */}
      <ChartCard title="Waste Truck Fleet" subtitle="Live GPS tracking" index={3}>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-surface-200 dark:border-surface-700">
                {['Unit', 'Driver', 'Zone', 'Status', 'Load', 'Last Stop'].map(h => (
                  <th key={h} className="text-left py-3 px-4 text-xs font-semibold uppercase tracking-wider text-surface-400">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-100 dark:divide-surface-800">
              {trucks.map((t, i) => (
                <motion.tr key={t.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.06 }}
                  className="hover:bg-surface-50 dark:hover:bg-surface-800/50 transition-colors">
                  <td className="py-3 px-4 font-mono font-semibold text-surface-900 dark:text-white">{t.number}</td>
                  <td className="py-3 px-4 text-surface-700 dark:text-surface-300">{t.driver}</td>
                  <td className="py-3 px-4 text-surface-500">{t.zone}</td>
                  <td className="py-3 px-4">
                    <Badge variant={t.status === 'collecting' ? 'info' : t.status === 'returning' ? 'success' : 'neutral'}>{t.status}</Badge>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      <span className="text-surface-700 dark:text-surface-300 font-medium">{t.collected}/{t.capacity}T</span>
                      <div className="w-16 bg-surface-200 dark:bg-surface-700 rounded-full h-1.5">
                        <div className="h-1.5 rounded-full bg-blue-500" style={{ width: `${(t.collected/t.capacity)*100}%` }} />
                      </div>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-surface-500">{t.lastStop}</td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </ChartCard>
    </div>
  );
}
