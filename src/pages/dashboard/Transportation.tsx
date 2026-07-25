import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Car, Bus, Train, MapPin, ParkingCircle, AlertTriangle, TrendingUp, Clock } from 'lucide-react';
import {
  AreaChart, Area, BarChart, Bar, LineChart, Line,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts';
import { ModuleHeader } from '../../components/ui/ModuleHeader';
import { ChartCard } from '../../components/ui/ChartCard';
import { Badge } from '../../components/ui/Badge';
import { ProgressBar } from '../../components/ui/ProgressBar';
import trafficData from '../../data/traffic.json';

const tooltipStyle = {
  backgroundColor: 'rgba(15,23,42,0.95)', border: '1px solid rgba(51,65,85,0.8)',
  borderRadius: '12px', color: '#f1f5f9', fontSize: '12px', padding: '8px 12px',
};

const statusVariant = (s: string) =>
  s === 'clear' ? 'success' : s === 'moderate' ? 'warning' : s === 'heavy' ? 'danger' : 'danger';

export function Transportation() {
  const [activeTab, setActiveTab] = useState<'roads' | 'metro' | 'buses' | 'parking'>('roads');
  const { overview, roads, metro, buses, parking, hourlyTraffic, accidents } = trafficData;

  const summaryCards = [
    { label: 'Total Vehicles', value: overview.totalVehicles.toLocaleString(), icon: Car, color: 'text-blue-500', bg: 'bg-blue-50 dark:bg-blue-900/20' },
    { label: 'Avg Speed', value: `${overview.averageSpeed} km/h`, icon: TrendingUp, color: 'text-emerald-500', bg: 'bg-emerald-50 dark:bg-emerald-900/20' },
    { label: 'Congestion Index', value: `${overview.congestionIndex}%`, icon: AlertTriangle, color: 'text-amber-500', bg: 'bg-amber-50 dark:bg-amber-900/20' },
    { label: 'Signal Efficiency', value: `${overview.signalEfficiency}%`, icon: Clock, color: 'text-purple-500', bg: 'bg-purple-50 dark:bg-purple-900/20' },
  ];

  const tabs = ['roads', 'metro', 'buses', 'parking'] as const;

  return (
    <div className="space-y-6">
      <ModuleHeader title="Transportation" subtitle="Real-time traffic, transit & mobility intelligence"
        icon={<Car className="w-5 h-5" />} color="text-blue-500" lastUpdated="30 sec ago" />

      {/* Summary Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {summaryCards.map((c, i) => (
          <motion.div key={c.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            className="glass-card rounded-2xl p-5 shadow-card dark:shadow-card-dark">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${c.bg}`}>
              <c.icon className={`w-5 h-5 ${c.color}`} />
            </div>
            <div className="text-2xl font-bold text-surface-900 dark:text-white">{c.value}</div>
            <div className="text-xs text-surface-500 dark:text-surface-400 mt-0.5">{c.label}</div>
          </motion.div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid lg:grid-cols-2 gap-6">
        <ChartCard title="Hourly Traffic Volume" subtitle="Vehicles per hour across city" index={0}>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={hourlyTraffic}>
              <defs>
                <linearGradient id="trafficGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(100,116,139,0.15)" />
              <XAxis dataKey="hour" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={v => `${(v/1000).toFixed(0)}k`} />
              <Tooltip contentStyle={tooltipStyle} />
              <Area type="monotone" dataKey="volume" stroke="#3b82f6" strokeWidth={2.5} fill="url(#trafficGrad)" name="Volume" />
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Active Accidents" subtitle="Current incidents on city roads" index={1}>
          <div className="space-y-3">
            {accidents.map((a, i) => (
              <motion.div key={a.id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="flex items-center gap-3 p-3 rounded-xl bg-surface-50 dark:bg-surface-800/50 border border-surface-100 dark:border-surface-700">
                <div className={`w-2.5 h-2.5 rounded-full flex-shrink-0 ${a.severity === 'major' ? 'bg-red-500 animate-pulse' : 'bg-amber-500'}`} />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-surface-900 dark:text-white">{a.location}</p>
                  <p className="text-xs text-surface-500 dark:text-surface-400">{a.vehicles} vehicles · {a.time}</p>
                </div>
                <Badge variant={a.status === 'active' ? 'danger' : a.status === 'clearance' ? 'warning' : 'success'}>
                  {a.status}
                </Badge>
              </motion.div>
            ))}
            {accidents.length === 0 && <p className="text-center text-surface-400 py-8">No active incidents</p>}
          </div>
        </ChartCard>
      </div>

      {/* Tabs */}
      <div className="glass-card rounded-2xl shadow-card dark:shadow-card-dark overflow-hidden">
        <div className="flex border-b border-surface-200 dark:border-surface-700 overflow-x-auto scrollbar-hide">
          {tabs.map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)}
              className={`px-6 py-4 text-sm font-semibold capitalize whitespace-nowrap transition-colors border-b-2 ${
                activeTab === tab
                  ? 'border-blue-500 text-blue-600 dark:text-blue-400 bg-blue-50/50 dark:bg-blue-900/10'
                  : 'border-transparent text-surface-500 hover:text-surface-700 dark:hover:text-surface-300'
              }`}>{tab === 'roads' ? '🛣️ Roads' : tab === 'metro' ? '🚇 Metro' : tab === 'buses' ? '🚌 Buses' : '🅿️ Parking'}
            </button>
          ))}
        </div>

        <div className="p-5">
          {activeTab === 'roads' && (
            <div className="space-y-3">
              {roads.map((road, i) => (
                <motion.div key={road.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
                  className="flex items-center gap-4 p-4 rounded-xl bg-surface-50 dark:bg-surface-800/50 hover:bg-surface-100 dark:hover:bg-surface-800 transition-colors">
                  <MapPin className="w-4 h-4 text-surface-400 flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                      <span className="font-semibold text-sm text-surface-900 dark:text-white">{road.name}</span>
                      <Badge variant={statusVariant(road.status)}>{road.status}</Badge>
                    </div>
                    <ProgressBar value={road.density} color="auto" size="sm" />
                    <div className="flex gap-4 mt-1.5 text-xs text-surface-500 dark:text-surface-400">
                      <span>Density: {road.density}%</span>
                      <span>Speed: {road.speed} km/h</span>
                      <span>{road.length} km · {road.lanes} lanes</span>
                    </div>
                  </div>
                  <span className="text-xs text-surface-400 whitespace-nowrap">{road.lastUpdated}</span>
                </motion.div>
              ))}
            </div>
          )}

          {activeTab === 'metro' && (
            <div className="grid sm:grid-cols-2 gap-4">
              {metro.map((line, i) => (
                <motion.div key={line.id} initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.08 }}
                  className="p-4 rounded-xl border border-surface-200 dark:border-surface-700 space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Train className="w-4 h-4 text-blue-500" />
                      <span className="font-semibold text-sm text-surface-900 dark:text-white">{line.line}</span>
                    </div>
                    <Badge variant={line.status === 'operational' ? 'success' : 'warning'}>{line.status}</Badge>
                  </div>
                  <div className="grid grid-cols-3 gap-3 text-center">
                    <div className="bg-surface-100 dark:bg-surface-800 rounded-lg p-2">
                      <div className="text-lg font-bold text-surface-900 dark:text-white">{line.trains}</div>
                      <div className="text-xs text-surface-500">Trains</div>
                    </div>
                    <div className="bg-surface-100 dark:bg-surface-800 rounded-lg p-2">
                      <div className="text-lg font-bold text-surface-900 dark:text-white">{line.frequency}</div>
                      <div className="text-xs text-surface-500">Frequency</div>
                    </div>
                    <div className="bg-surface-100 dark:bg-surface-800 rounded-lg p-2">
                      <div className="text-lg font-bold text-surface-900 dark:text-white">{line.delays}</div>
                      <div className="text-xs text-surface-500">Delays</div>
                    </div>
                  </div>
                  <div className="text-xs text-surface-500 dark:text-surface-400">
                    Passengers today: <span className="font-semibold text-surface-700 dark:text-surface-300">{line.passengers.toLocaleString()}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          )}

          {activeTab === 'buses' && (
            <div className="space-y-3">
              {buses.map((b, i) => (
                <motion.div key={b.id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.07 }}
                  className="flex items-center gap-4 p-4 rounded-xl bg-surface-50 dark:bg-surface-800/50">
                  <Bus className="w-4 h-4 text-blue-500 flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1.5">
                      <span className="font-semibold text-sm text-surface-900 dark:text-white">{b.route}</span>
                      <Badge variant="info">{b.active}/{b.total} active</Badge>
                    </div>
                    <ProgressBar value={b.onTime} label="On-time" showValue size="sm" color="green" />
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-bold text-surface-900 dark:text-white">{b.passengers.toLocaleString()}</div>
                    <div className="text-xs text-surface-400">passengers</div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}

          {activeTab === 'parking' && (
            <div className="grid sm:grid-cols-2 gap-4">
              {parking.map((p, i) => (
                <motion.div key={p.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
                  className="p-4 rounded-xl border border-surface-200 dark:border-surface-700 space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <ParkingCircle className="w-4 h-4 text-purple-500" />
                      <span className="font-semibold text-sm text-surface-900 dark:text-white">{p.name}</span>
                    </div>
                    <Badge variant={p.status === 'full' ? 'danger' : p.status === 'busy' ? 'warning' : 'success'}>{p.status}</Badge>
                  </div>
                  <ProgressBar value={p.occupancy} color="auto" size="md" showValue label={`${p.available} / ${p.total} available`} />
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
