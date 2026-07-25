import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Users, MessageSquare, FileText, CheckCircle, Clock, XCircle } from 'lucide-react';
import {
  PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis,
  CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts';
import { ModuleHeader } from '../../components/ui/ModuleHeader';
import { ChartCard } from '../../components/ui/ChartCard';
import { ProgressBar } from '../../components/ui/ProgressBar';
import { Badge } from '../../components/ui/Badge';
import citizenData from '../../data/citizens.json';

const tt = { backgroundColor:'rgba(15,23,42,0.95)',border:'1px solid rgba(51,65,85,0.8)',borderRadius:'12px',color:'#f1f5f9',fontSize:'12px',padding:'8px 12px' };

type StatusKey = 'all' | 'pending' | 'in_progress' | 'resolved';

export function Citizens() {
  const [activeFilter, setActiveFilter] = useState<StatusKey>('all');
  const { overview, complaints, services, bills } = citizenData;

  const statusPie = [
    { name: 'Pending', value: overview.pendingComplaints, color: '#f59e0b' },
    { name: 'Resolved', value: overview.resolvedComplaints, color: '#10b981' },
    { name: 'In Progress', value: overview.totalComplaints - overview.pendingComplaints - overview.resolvedComplaints, color: '#3b82f6' },
  ];

  const statusVariant = (s: string): 'warning' | 'info' | 'success' | 'danger' => {
    if (s === 'pending') return 'warning';
    if (s === 'in_progress') return 'info';
    if (s === 'resolved') return 'success';
    return 'danger';
  };

  const filteredComplaints = activeFilter === 'all' ? complaints : complaints.filter(c => c.status === activeFilter);
  const filters: { key: StatusKey; label: string }[] = [
    { key: 'all', label: 'All' },
    { key: 'pending', label: 'Pending' },
    { key: 'in_progress', label: 'In Progress' },
    { key: 'resolved', label: 'Resolved' },
  ];

  return (
    <div className="space-y-6">
      <ModuleHeader title="Citizen Services" subtitle="Complaints, online services & bill management"
        icon={<Users className="w-5 h-5" />} color="text-blue-500" lastUpdated="5 min ago" />

      {/* Summary */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Complaints', value: overview.totalComplaints.toLocaleString(), icon: MessageSquare, color: 'text-blue-500', bg: 'bg-blue-50 dark:bg-blue-900/20' },
          { label: 'Pending', value: overview.pendingComplaints.toLocaleString(), icon: Clock, color: 'text-amber-500', bg: 'bg-amber-50 dark:bg-amber-900/20' },
          { label: 'Resolved', value: overview.resolvedComplaints.toLocaleString(), icon: CheckCircle, color: 'text-emerald-500', bg: 'bg-emerald-50 dark:bg-emerald-900/20' },
          { label: 'Satisfaction', value: `${overview.satisfactionScore}%`, icon: Users, color: 'text-purple-500', bg: 'bg-purple-50 dark:bg-purple-900/20' },
        ].map((c, i) => (
          <motion.div key={c.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
            className="glass-card rounded-2xl p-5 shadow-card dark:shadow-card-dark">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${c.bg}`}>
              <c.icon className={`w-5 h-5 ${c.color}`} />
            </div>
            <div className="text-2xl font-bold text-surface-900 dark:text-white">{c.value}</div>
            <div className="text-xs text-surface-500 dark:text-surface-400 mt-0.5">{c.label}</div>
          </motion.div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid lg:grid-cols-2 gap-6">
        <ChartCard title="Complaint Status Distribution" subtitle="All time" index={0}>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={statusPie} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={4} dataKey="value">
                {statusPie.map((e, i) => <Cell key={i} fill={e.color} />)}
              </Pie>
              <Tooltip contentStyle={tt} />
              <Legend wrapperStyle={{ fontSize: '11px' }} />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Online Services Performance" subtitle="Processed vs pending" index={1}>
          <div className="space-y-3 pt-1">
            {services.slice(0, 5).map((s, i) => (
              <motion.div key={s.id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.07 }}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm text-surface-700 dark:text-surface-300">{s.name}</span>
                  <span className="text-xs text-surface-500">{s.pending} pending · ~{s.avgDays}d avg</span>
                </div>
                <ProgressBar value={Math.round((s.processed/s.applications)*100)} color="auto" size="sm" showValue />
              </motion.div>
            ))}
          </div>
        </ChartCard>
      </div>

      {/* Complaints Table */}
      <ChartCard title="Citizen Complaints" subtitle="Recent submissions"
        actions={
          <div className="flex gap-2 flex-wrap">
            {filters.map(f => (
              <button key={f.key} onClick={() => setActiveFilter(f.key)}
                className={`px-3 py-1 rounded-lg text-xs font-semibold transition-colors ${
                  activeFilter === f.key
                    ? 'bg-blue-600 text-white'
                    : 'bg-surface-100 dark:bg-surface-800 text-surface-600 dark:text-surface-400 hover:bg-surface-200 dark:hover:bg-surface-700'
                }`}>{f.label}</button>
            ))}
          </div>
        }
        index={2}>
        <div className="space-y-3 mt-2">
          {filteredComplaints.map((c, i) => (
            <motion.div key={c.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}
              className="flex items-start gap-3 p-4 rounded-xl bg-surface-50 dark:bg-surface-800/50 border border-surface-100 dark:border-surface-700">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap mb-1">
                  <span className="font-semibold text-sm text-surface-900 dark:text-white">{c.citizen}</span>
                  <Badge variant="neutral">{c.type}</Badge>
                  <Badge variant={c.priority === 'high' ? 'danger' : c.priority === 'medium' ? 'warning' : 'neutral'}>{c.priority}</Badge>
                  <Badge variant={statusVariant(c.status)}>{c.status.replace('_',' ')}</Badge>
                </div>
                <p className="text-sm text-surface-600 dark:text-surface-400">{c.description}</p>
                <div className="flex gap-4 mt-1.5 text-xs text-surface-400">
                  <span>📍 {c.ward}</span>
                  <span>📅 {new Date(c.submittedAt).toLocaleDateString()}</span>
                  {c.resolvedAt && <span className="text-emerald-500">✅ Resolved {new Date(c.resolvedAt).toLocaleDateString()}</span>}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </ChartCard>

      {/* Bill Collection */}
      <ChartCard title="Revenue & Bill Collection" subtitle="Collection rates by service" index={3}>
        <div className="grid md:grid-cols-3 gap-4">
          {[
            { name: 'Water Bills', data: bills.water, color: 'text-blue-500' },
            { name: 'Electricity Bills', data: bills.electricity, color: 'text-yellow-500' },
            { name: 'Property Tax', data: bills.property, color: 'text-purple-500' },
          ].map((b, i) => (
            <motion.div key={b.name} initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.1 }}
              className="p-4 rounded-xl border border-surface-200 dark:border-surface-700 space-y-3">
              <h4 className={`font-semibold text-sm ${b.color}`}>{b.name}</h4>
              <div className="space-y-1 text-xs text-surface-500">
                <div className="flex justify-between"><span>Total Issued</span><span className="font-semibold text-surface-900 dark:text-white">{b.data.totalIssued.toLocaleString()}</span></div>
                <div className="flex justify-between"><span>Collected</span><span className="font-semibold text-emerald-600">{b.data.totalCollected.toLocaleString()}</span></div>
                <div className="flex justify-between"><span>Collection Rate</span><span className="font-bold">{b.data.collectionRate}%</span></div>
              </div>
              <ProgressBar value={b.data.collectionRate} color="auto" size="sm" showValue />
            </motion.div>
          ))}
        </div>
      </ChartCard>
    </div>
  );
}
