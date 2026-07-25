import React from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, Flame, Shield, Users, CloudRain, Phone } from 'lucide-react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts';
import { ModuleHeader } from '../../components/ui/ModuleHeader';
import { ChartCard } from '../../components/ui/ChartCard';
import { ProgressBar } from '../../components/ui/ProgressBar';
import { Badge } from '../../components/ui/Badge';
import emergencyData from '../../data/emergency.json';

const tt = { backgroundColor:'rgba(15,23,42,0.95)',border:'1px solid rgba(51,65,85,0.8)',borderRadius:'12px',color:'#f1f5f9',fontSize:'12px',padding:'8px 12px' };

export function Emergency() {
  const { overview, fireUnits, policeUnits, activeCalls, disasterAlerts, stations, floodData, weeklyIncidents } = emergencyData;

  const metrics = [
    { label: 'Fire Stations', value: overview.fireStations, icon: Flame, color: 'text-red-500', bg: 'bg-red-50 dark:bg-red-900/20' },
    { label: 'Police Stations', value: overview.policeStations, icon: Shield, color: 'text-blue-500', bg: 'bg-blue-50 dark:bg-blue-900/20' },
    { label: 'Active Calls', value: overview.activeCalls, icon: Phone, color: 'text-amber-500', bg: 'bg-amber-50 dark:bg-amber-900/20' },
    { label: 'Rescue Teams', value: overview.rescueTeams, icon: Users, color: 'text-emerald-500', bg: 'bg-emerald-50 dark:bg-emerald-900/20' },
    { label: 'Disaster Alerts', value: overview.disasterAlerts, icon: AlertTriangle, color: 'text-orange-500', bg: 'bg-orange-50 dark:bg-orange-900/20' },
    { label: 'Avg Response', value: `${overview.responseTime}m`, icon: AlertTriangle, color: 'text-purple-500', bg: 'bg-purple-50 dark:bg-purple-900/20' },
  ];

  const callPriorityColor = (p: string) => p === 'high' ? 'danger' : p === 'medium' ? 'warning' : 'neutral';
  const callTypeIcon = (t: string) => t === 'Fire' ? '🔥' : t === 'Medical' ? '🚑' : t === 'Police' ? '🚔' : t === 'Flood' ? '🌊' : '🚗';

  return (
    <div className="space-y-6">
      <ModuleHeader title="Emergency Response" subtitle="Fire, police, disaster & rescue coordination"
        icon={<AlertTriangle className="w-5 h-5" />} color="text-red-500" lastUpdated="30 sec ago" />

      {/* Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {metrics.map((c, i) => (
          <motion.div key={c.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}
            className="glass-card rounded-2xl p-4 shadow-card dark:shadow-card-dark">
            <div className={`w-9 h-9 rounded-xl flex items-center justify-center mb-3 ${c.bg}`}>
              <c.icon className={`w-4 h-4 ${c.color}`} />
            </div>
            <div className="text-xl font-bold text-surface-900 dark:text-white">{String(c.value)}</div>
            <div className="text-xs text-surface-500 dark:text-surface-400 mt-0.5">{c.label}</div>
          </motion.div>
        ))}
      </div>

      {/* Unit Status */}
      <div className="grid lg:grid-cols-2 gap-6">
        <ChartCard title="Fire Department Units" subtitle="Fleet availability" index={0}>
          <div className="space-y-3">
            {[
              { label: 'Active Units', value: fireUnits.active, total: fireUnits.total, color: 'text-red-500 bg-red-50 dark:bg-red-900/20', bar: 'red' as const },
              { label: 'Standby', value: fireUnits.standby, total: fireUnits.total, color: 'text-emerald-500 bg-emerald-50 dark:bg-emerald-900/20', bar: 'green' as const },
              { label: 'Maintenance', value: fireUnits.maintenance, total: fireUnits.total, color: 'text-amber-500 bg-amber-50 dark:bg-amber-900/20', bar: 'yellow' as const },
            ].map(u => (
              <div key={u.label} className="flex items-center gap-4">
                <div className={`w-20 text-xs font-semibold rounded-lg px-2 py-1 text-center ${u.color}`}>{u.label}</div>
                <div className="flex-1">
                  <ProgressBar value={Math.round((u.value/u.total)*100)} color={u.bar} size="sm" />
                </div>
                <span className="text-sm font-bold text-surface-900 dark:text-white w-8 text-right">{u.value}</span>
              </div>
            ))}
          </div>
          <div className="mt-4 grid grid-cols-3 gap-2 text-center text-xs">
            {[['Active', fireUnits.active, 'text-red-500'], ['Standby', fireUnits.standby, 'text-emerald-500'], ['Total', fireUnits.total, 'text-blue-500']].map(([l,v,c]) => (
              <div key={String(l)} className="bg-surface-100 dark:bg-surface-800 rounded-lg p-2">
                <div className={`text-xl font-bold ${c}`}>{v}</div>
                <div className="text-surface-400">{l}</div>
              </div>
            ))}
          </div>
        </ChartCard>

        <ChartCard title="Police Department Units" subtitle="Personnel & patrol status" index={1}>
          <div className="space-y-3">
            {[
              { label: 'On Patrol', value: policeUnits.active, total: policeUnits.total, color: 'text-blue-500 bg-blue-50 dark:bg-blue-900/20', bar: 'blue' as const },
              { label: 'Standby', value: policeUnits.standby, total: policeUnits.total, color: 'text-emerald-500 bg-emerald-50 dark:bg-emerald-900/20', bar: 'green' as const },
              { label: 'Maintenance', value: policeUnits.maintenance, total: policeUnits.total, color: 'text-amber-500 bg-amber-50 dark:bg-amber-900/20', bar: 'yellow' as const },
            ].map(u => (
              <div key={u.label} className="flex items-center gap-4">
                <div className={`w-20 text-xs font-semibold rounded-lg px-2 py-1 text-center ${u.color}`}>{u.label}</div>
                <div className="flex-1">
                  <ProgressBar value={Math.round((u.value/u.total)*100)} color={u.bar} size="sm" />
                </div>
                <span className="text-sm font-bold text-surface-900 dark:text-white w-8 text-right">{u.value}</span>
              </div>
            ))}
          </div>
          <div className="mt-4 grid grid-cols-3 gap-2 text-center text-xs">
            {[['On Duty', policeUnits.active, 'text-blue-500'], ['Standby', policeUnits.standby, 'text-emerald-500'], ['Total', policeUnits.total, 'text-purple-500']].map(([l,v,c]) => (
              <div key={String(l)} className="bg-surface-100 dark:bg-surface-800 rounded-lg p-2">
                <div className={`text-xl font-bold ${c}`}>{v}</div>
                <div className="text-surface-400">{l}</div>
              </div>
            ))}
          </div>
        </ChartCard>
      </div>

      {/* Active Calls + Disaster Alerts */}
      <div className="grid lg:grid-cols-2 gap-6">
        <ChartCard title="Active Emergency Calls" subtitle="Live dispatch board" index={2}>
          <div className="space-y-3">
            {activeCalls.map((c, i) => (
              <motion.div key={c.id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.08 }}
                className="flex items-start gap-3 p-3 rounded-xl border border-surface-200 dark:border-surface-700 bg-surface-50 dark:bg-surface-800/50">
                <span className="text-xl">{callTypeIcon(c.type)}</span>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-semibold text-sm text-surface-900 dark:text-white">{c.type} Emergency</span>
                    <Badge variant={callPriorityColor(c.priority) as 'danger'|'warning'|'neutral'}>{c.priority}</Badge>
                  </div>
                  <p className="text-xs text-surface-500 mt-0.5">📍 {c.location}</p>
                  <p className="text-xs text-surface-400 mt-0.5">{c.units} unit(s) · {c.time}</p>
                </div>
                <Badge variant={c.status === 'active' ? 'danger' : c.status === 'responding' ? 'warning' : 'success'}>{c.status}</Badge>
              </motion.div>
            ))}
          </div>
        </ChartCard>

        <ChartCard title="Disaster Alerts & Flood Risk" subtitle="Active warnings" index={3}>
          <div className="space-y-4">
            {disasterAlerts.map((d, i) => (
              <motion.div key={d.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
                className="p-4 rounded-xl bg-amber-50/50 dark:bg-amber-900/10 border border-amber-200 dark:border-amber-900/30">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-bold text-sm text-surface-900 dark:text-white">{d.type}</span>
                  <Badge variant={d.severity === 'high' ? 'danger' : d.severity === 'medium' ? 'warning' : 'neutral'}>{d.severity}</Badge>
                </div>
                <p className="text-xs text-surface-600 dark:text-surface-400">📍 {d.area}</p>
                <p className="text-xs text-surface-500 mt-1">👥 {d.affected.toLocaleString()} people affected</p>
                <p className="text-xs text-surface-400 mt-1">Issued: {d.issued} · Expires: {d.expires}</p>
              </motion.div>
            ))}
            <div className="mt-4">
              <h4 className="text-sm font-semibold text-surface-700 dark:text-surface-300 mb-3">Flood Risk by Area</h4>
              {floodData.map((f, i) => (
                <div key={f.area} className="mb-3">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm text-surface-700 dark:text-surface-300">{f.area}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-surface-500">Water: {f.waterLevel}m</span>
                      <Badge variant={f.status === 'warning' ? 'danger' : f.status === 'watch' ? 'warning' : f.status === 'advisory' ? 'info' : 'success'}>{f.status}</Badge>
                    </div>
                  </div>
                  <ProgressBar value={f.riskLevel} color="auto" size="sm" />
                </div>
              ))}
            </div>
          </div>
        </ChartCard>
      </div>

      {/* Weekly Incidents Chart */}
      <ChartCard title="Weekly Incident Log" subtitle="By type · Last 7 days" index={4}>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={weeklyIncidents}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(100,116,139,0.15)" />
            <XAxis dataKey="day" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
            <Tooltip contentStyle={tt} />
            <Legend wrapperStyle={{ fontSize: '11px' }} />
            <Bar dataKey="fire" fill="#ef4444" radius={[4,4,0,0]} name="Fire" />
            <Bar dataKey="police" fill="#3b82f6" radius={[4,4,0,0]} name="Police" />
            <Bar dataKey="medical" fill="#10b981" radius={[4,4,0,0]} name="Medical" />
            <Bar dataKey="flood" fill="#06b6d4" radius={[4,4,0,0]} name="Flood" />
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>
    </div>
  );
}
