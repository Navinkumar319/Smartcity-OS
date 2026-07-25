import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Bed, Truck, UserCheck, AlertCircle, Pill } from 'lucide-react';
import {
  BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Legend
} from 'recharts';
import { ModuleHeader } from '../../components/ui/ModuleHeader';
import { ChartCard } from '../../components/ui/ChartCard';
import { ProgressBar } from '../../components/ui/ProgressBar';
import { Badge } from '../../components/ui/Badge';
import healthData from '../../data/healthcare.json';

const tt = { backgroundColor:'rgba(15,23,42,0.95)',border:'1px solid rgba(51,65,85,0.8)',borderRadius:'12px',color:'#f1f5f9',fontSize:'12px',padding:'8px 12px' };

export function Healthcare() {
  const { overview, hospitals, ambulances, emergencyTrend, medicine } = healthData;

  const metricCards = [
    { label: 'Hospitals', value: overview.totalHospitals, sub: 'All operational', icon: Heart, color: 'text-red-500', bg: 'bg-red-50 dark:bg-red-900/20' },
    { label: 'Beds Available', value: overview.availableBeds.toLocaleString(), sub: `${overview.totalBeds.toLocaleString()} total`, icon: Bed, color: 'text-blue-500', bg: 'bg-blue-50 dark:bg-blue-900/20' },
    { label: 'Active Ambulances', value: overview.ambulances.active, sub: `${overview.ambulances.total} fleet`, icon: Truck, color: 'text-amber-500', bg: 'bg-amber-50 dark:bg-amber-900/20' },
    { label: 'Emergency Cases', value: overview.emergencyCases, sub: 'Active today', icon: AlertCircle, color: 'text-orange-500', bg: 'bg-orange-50 dark:bg-orange-900/20' },
    { label: 'ICU Available', value: overview.icuBeds.available, sub: `${overview.icuBeds.total} total ICU beds`, icon: Bed, color: 'text-purple-500', bg: 'bg-purple-50 dark:bg-purple-900/20' },
    { label: 'Medical Staff', value: `${(overview.doctors + overview.nurses).toLocaleString()}`, sub: `${overview.doctors} doctors · ${overview.nurses} nurses`, icon: UserCheck, color: 'text-emerald-500', bg: 'bg-emerald-50 dark:bg-emerald-900/20' },
  ];

  return (
    <div className="space-y-6">
      <ModuleHeader title="Healthcare" subtitle="Hospitals, emergency care & medical resource management"
        icon={<Heart className="w-5 h-5" />} color="text-red-500" lastUpdated="3 min ago" />

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {metricCards.map((c, i) => (
          <motion.div key={c.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}
            className="glass-card rounded-2xl p-4 shadow-card dark:shadow-card-dark">
            <div className={`w-9 h-9 rounded-xl flex items-center justify-center mb-3 ${c.bg}`}>
              <c.icon className={`w-4 h-4 ${c.color}`} />
            </div>
            <div className="text-xl font-bold text-surface-900 dark:text-white">{String(c.value)}</div>
            <div className="text-xs text-surface-500 dark:text-surface-400 mt-0.5">{c.label}</div>
            <div className="text-[11px] text-surface-400 mt-0.5">{c.sub}</div>
          </motion.div>
        ))}
      </div>

      {/* Emergency Trend + Hospital Table */}
      <div className="grid lg:grid-cols-2 gap-6">
        <ChartCard title="Emergency Cases Trend" subtitle="Daily cases vs resolved" index={0}>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={emergencyTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(100,116,139,0.15)" />
              <XAxis dataKey="day" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={tt} />
              <Legend wrapperStyle={{ fontSize: '11px' }} />
              <Bar dataKey="cases" fill="#ef4444" radius={[4,4,0,0]} name="Cases" />
              <Bar dataKey="resolved" fill="#10b981" radius={[4,4,0,0]} name="Resolved" />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Ambulance Fleet" subtitle="Real-time dispatch status" index={1}>
          <div className="space-y-3">
            {ambulances.map((a, i) => (
              <motion.div key={a.id} initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.08 }}
                className="flex items-center gap-3 p-3 rounded-xl bg-surface-50 dark:bg-surface-800/50">
                <div className={`w-2.5 h-2.5 rounded-full flex-shrink-0 ${
                  a.status === 'active' ? 'bg-red-500 animate-pulse' : a.status === 'returning' ? 'bg-amber-500' : 'bg-emerald-500'
                }`} />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-bold text-sm text-surface-900 dark:text-white">{a.unit}</span>
                    <Badge variant={a.status === 'active' ? 'danger' : a.status === 'returning' ? 'warning' : 'success'}>{a.status}</Badge>
                  </div>
                  <p className="text-xs text-surface-500 mt-0.5">📍 {a.location}{a.case !== '–' ? ` · ${a.case}` : ''}</p>
                </div>
                {a.eta !== '–' && (
                  <span className="text-xs font-semibold text-red-500 whitespace-nowrap">ETA {a.eta}</span>
                )}
              </motion.div>
            ))}
          </div>
        </ChartCard>
      </div>

      {/* Hospitals Table */}
      <ChartCard title="Hospital Network" subtitle="Bed availability & operational status" index={2}>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-surface-200 dark:border-surface-700">
                {['Hospital', 'Type', 'Beds Available', 'Occupancy', 'ICU', 'Emergency', 'Status'].map(h => (
                  <th key={h} className="text-left py-3 px-4 text-xs font-semibold uppercase tracking-wider text-surface-400">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-100 dark:divide-surface-800">
              {hospitals.map((h, i) => (
                <motion.tr key={h.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.06 }}
                  className="hover:bg-surface-50 dark:hover:bg-surface-800/50 transition-colors">
                  <td className="py-3 px-4 font-semibold text-surface-900 dark:text-white">{h.name}</td>
                  <td className="py-3 px-4"><Badge variant={h.type === 'Government' ? 'info' : 'purple'}>{h.type}</Badge></td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-surface-900 dark:text-white">{h.beds.available}</span>
                      <span className="text-surface-400">/{h.beds.total}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4 w-32">
                    <ProgressBar value={h.occupancy} size="sm" color="auto" showValue />
                  </td>
                  <td className="py-3 px-4 text-surface-700 dark:text-surface-300">{h.icu}</td>
                  <td className="py-3 px-4">
                    {h.emergency ? <Badge variant="success">Yes</Badge> : <Badge variant="neutral">No</Badge>}
                  </td>
                  <td className="py-3 px-4">
                    <Badge variant={h.status === 'operational' ? 'success' : 'warning'}>{h.status.replace('_',' ')}</Badge>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </ChartCard>

      {/* Medicine Supply */}
      <ChartCard title="Medicine & Supply Inventory" subtitle="Current stock vs threshold" index={3}>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {medicine.map((m, i) => (
            <motion.div key={m.id} initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.08 }}
              className={`p-4 rounded-xl border space-y-2 ${
                m.status === 'low' ? 'border-red-200 dark:border-red-900/30 bg-red-50/50 dark:bg-red-900/10'
                : 'border-surface-200 dark:border-surface-700 bg-surface-50 dark:bg-surface-800/50'
              }`}>
              <div className="flex items-center gap-2">
                <Pill className={`w-4 h-4 ${m.status === 'low' ? 'text-red-500' : 'text-blue-500'}`} />
                <span className="font-semibold text-sm text-surface-900 dark:text-white">{m.name}</span>
              </div>
              <ProgressBar value={Math.round((m.available/Math.max(m.available,m.threshold*2))*100)} color={m.status === 'low' ? 'red' : 'green'} size="sm"
                label={`${m.available.toLocaleString()} units`} showValue />
              {m.status === 'low' && (
                <p className="text-xs text-red-500 font-medium flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" /> Below threshold ({m.threshold.toLocaleString()} min)
                </p>
              )}
            </motion.div>
          ))}
        </div>
      </ChartCard>
    </div>
  );
}
