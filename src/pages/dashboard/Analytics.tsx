import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { BarChart3, TrendingUp, TrendingDown, Minus } from 'lucide-react';
import {
  AreaChart, Area, BarChart, Bar, LineChart, Line,
  RadarChart, Radar, PolarGrid, PolarAngleAxis,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
  PieChart, Pie, Cell, ScatterChart, Scatter
} from 'recharts';
import { ModuleHeader } from '../../components/ui/ModuleHeader';
import { ChartCard } from '../../components/ui/ChartCard';
import { Badge } from '../../components/ui/Badge';
import { ProgressBar } from '../../components/ui/ProgressBar';
import analyticsData from '../../data/analytics.json';

const tt = {
  backgroundColor: 'rgba(15,23,42,0.95)', border: '1px solid rgba(51,65,85,0.8)',
  borderRadius: '12px', color: '#f1f5f9', fontSize: '12px', padding: '8px 12px',
};

type Period = 'monthly' | 'quarterly';

export function Analytics() {
  const [period, setPeriod] = useState<Period>('monthly');
  const { monthly, departmentPerformance, radar, budgetAllocation, kpis } = analyticsData;

  const validMonthly = monthly.filter(m => m.spent > 0);

  const quarterly = [
    { quarter: 'Q1', budget: validMonthly.slice(0,3).reduce((s,m)=>s+m.budget,0), spent: validMonthly.slice(0,3).reduce((s,m)=>s+m.spent,0), satisfaction: Math.round(validMonthly.slice(0,3).reduce((s,m)=>s+m.satisfaction,0)/3), incidents: validMonthly.slice(0,3).reduce((s,m)=>s+m.incidents,0) },
    { quarter: 'Q2', budget: validMonthly.slice(3,6).reduce((s,m)=>s+m.budget,0), spent: validMonthly.slice(3,6).reduce((s,m)=>s+m.spent,0), satisfaction: Math.round(validMonthly.slice(3,6).reduce((s,m)=>s+m.satisfaction,0)/3), incidents: validMonthly.slice(3,6).reduce((s,m)=>s+m.incidents,0) },
    { quarter: 'Q3', budget: validMonthly.slice(6,9).reduce((s,m)=>s+m.budget,0), spent: validMonthly.slice(6,9).reduce((s,m)=>s+m.spent,0), satisfaction: Math.round(validMonthly.slice(6,9).reduce((s,m)=>s+m.satisfaction,0)/3), incidents: validMonthly.slice(6,9).reduce((s,m)=>s+m.incidents,0) },
    { quarter: 'Q4', budget: validMonthly.slice(9,12).reduce((s,m)=>s+m.budget,0), spent: validMonthly.slice(9,12).reduce((s,m)=>s+m.spent,0), satisfaction: Math.round(validMonthly.slice(9,12).reduce((s,m)=>s+m.satisfaction,0)/3) || 0, incidents: validMonthly.slice(9,12).reduce((s,m)=>s+m.incidents,0) },
  ];

  const chartData = period === 'monthly' ? validMonthly.map(m => ({ name: m.month, ...m })) : quarterly.map(q => ({ name: q.quarter, ...q }));

  const kpiCards = [
    { label: 'Smart City Score', value: kpis.smartScore, change: 3, up: true },
    { label: 'Sustainability',   value: kpis.sustainabilityIndex, change: 5, up: true },
    { label: 'Citizen Satisfaction', value: kpis.citizenSatisfaction, change: 2, up: true },
    { label: 'Digital Adoption',  value: kpis.digitalAdoption, change: 8, up: true },
    { label: 'Energy Efficiency', value: kpis.energyEfficiency, change: 1, up: false },
    { label: 'Water Conservation', value: kpis.waterConservation, change: 4, up: true },
  ];

  return (
    <div className="space-y-6">
      <ModuleHeader title="Analytics" subtitle="City-wide performance metrics & trend analysis"
        icon={<BarChart3 className="w-5 h-5" />} color="text-purple-500" lastUpdated="1 hour ago" />

      {/* KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {kpiCards.map((k, i) => (
          <motion.div key={k.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.07 }}
            className="glass-card rounded-2xl p-4 shadow-card dark:shadow-card-dark text-center">
            <div className={`text-3xl font-black mb-1 ${k.value >= 80 ? 'text-emerald-500' : k.value >= 65 ? 'text-amber-500' : 'text-red-500'}`}>
              {k.value}
            </div>
            <div className="text-[11px] text-surface-500 dark:text-surface-400 mb-2">{k.label}</div>
            <div className={`inline-flex items-center gap-1 text-xs font-semibold ${k.up ? 'text-emerald-500' : 'text-red-500'}`}>
              {k.up ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
              {k.change}%
            </div>
          </motion.div>
        ))}
      </div>

      {/* Period Toggle + Budget Chart */}
      <ChartCard title="Budget vs Expenditure"
        subtitle="City financial performance"
        actions={
          <div className="flex bg-surface-100 dark:bg-surface-800 rounded-lg p-0.5">
            {(['monthly', 'quarterly'] as Period[]).map(p => (
              <button key={p} onClick={() => setPeriod(p)}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-all capitalize ${
                  period === p ? 'bg-white dark:bg-surface-700 shadow text-surface-900 dark:text-white' : 'text-surface-500'
                }`}>{p}</button>
            ))}
          </div>
        }
        index={0}>
        <ResponsiveContainer width="100%" height={240}>
          <AreaChart data={chartData}>
            <defs>
              <linearGradient id="budG" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%"  stopColor="#3b82f6" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="spenG" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%"  stopColor="#10b981" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(100,116,139,0.15)" />
            <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
            <Tooltip contentStyle={tt} />
            <Legend wrapperStyle={{ fontSize: '11px' }} />
            <Area type="monotone" dataKey="budget" stroke="#3b82f6" strokeWidth={2.5} fill="url(#budG)" name="Budget (Cr)" />
            <Area type="monotone" dataKey="spent"  stroke="#10b981" strokeWidth={2.5} fill="url(#spenG)" name="Spent (Cr)" />
          </AreaChart>
        </ResponsiveContainer>
      </ChartCard>

      {/* Radar + Budget Allocation */}
      <div className="grid lg:grid-cols-2 gap-6">
        <ChartCard title="Department Performance Radar" subtitle="Actual vs Target" index={1}>
          <ResponsiveContainer width="100%" height={280}>
            <RadarChart data={radar}>
              <PolarGrid stroke="rgba(100,116,139,0.2)" />
              <PolarAngleAxis dataKey="subject" tick={{ fontSize: 11, fill: '#94a3b8' }} />
              <Radar name="Actual" dataKey="A" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.3} strokeWidth={2} />
              <Radar name="Target" dataKey="B" stroke="#10b981" fill="#10b981" fillOpacity={0.1} strokeWidth={2} strokeDasharray="5 5" />
              <Tooltip contentStyle={tt} />
              <Legend wrapperStyle={{ fontSize: '11px' }} />
            </RadarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Budget Allocation by Department" subtitle="Percentage share" index={2}>
          <div className="flex flex-col gap-4">
            <ResponsiveContainer width="100%" height={180}>
              <PieChart>
                <Pie data={budgetAllocation} cx="50%" cy="50%" outerRadius={75}
                  paddingAngle={3} dataKey="value" nameKey="name">
                  {budgetAllocation.map((e, i) => <Cell key={i} fill={e.color} />)}
                </Pie>
                <Tooltip contentStyle={tt} formatter={v => [`${v}%`, 'Allocation']} />
              </PieChart>
            </ResponsiveContainer>
            <div className="grid grid-cols-2 gap-2">
              {budgetAllocation.map(b => (
                <div key={b.name} className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: b.color }} />
                  <span className="text-xs text-surface-600 dark:text-surface-400 flex-1 truncate">{b.name}</span>
                  <span className="text-xs font-bold text-surface-900 dark:text-white">{b.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </ChartCard>
      </div>

      {/* Satisfaction Trend + Incidents */}
      <div className="grid lg:grid-cols-2 gap-6">
        <ChartCard title="Citizen Satisfaction Trend" subtitle="Monthly score (0–100)" index={3}>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={validMonthly}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(100,116,139,0.15)" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis domain={[60, 100]} tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={tt} />
              <Line type="monotone" dataKey="satisfaction" stroke="#10b981" strokeWidth={2.5}
                dot={{ r: 4, fill: '#10b981' }} name="Satisfaction %" />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Incident Trend" subtitle="Monthly city incidents count" index={4}>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={validMonthly}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(100,116,139,0.15)" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={tt} />
              <Bar dataKey="incidents" fill="#f59e0b" radius={[4,4,0,0]} name="Incidents" />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {/* Dept Performance Table */}
      <ChartCard title="Department Performance Scorecard" subtitle="Current vs target" index={5}>
        <div className="space-y-3">
          {departmentPerformance.map((d, i) => (
            <motion.div key={d.dept} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.07 }}
              className="flex items-center gap-4 p-3 rounded-xl bg-surface-50 dark:bg-surface-800/50">
              <span className="w-24 font-semibold text-sm text-surface-700 dark:text-surface-300">{d.dept}</span>
              <div className="flex-1">
                <ProgressBar value={d.score} color="auto" size="sm" />
              </div>
              <span className="text-sm font-bold text-surface-900 dark:text-white w-8 text-right">{d.score}</span>
              <span className="text-xs text-surface-400 w-16 text-right">target {d.target}</span>
              <div className={`flex items-center gap-1 text-xs font-semibold w-16 ${
                d.trend === 'up' ? 'text-emerald-500' : d.trend === 'down' ? 'text-red-500' : 'text-surface-400'
              }`}>
                {d.trend === 'up' ? <TrendingUp className="w-3 h-3" /> : d.trend === 'down' ? <TrendingDown className="w-3 h-3" /> : <Minus className="w-3 h-3" />}
                {d.trend}
              </div>
            </motion.div>
          ))}
        </div>
      </ChartCard>
    </div>
  );
}
