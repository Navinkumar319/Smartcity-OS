import React, { useState, useCallback } from 'react';
import { motion, Reorder, useDragControls } from 'framer-motion';
import { GripVertical, Eye, EyeOff, RotateCcw, Save, CheckCircle, LayoutDashboard, Zap, Droplets, Wind, Car, Trash2 } from 'lucide-react';
import {
  AreaChart, Area, BarChart, Bar, LineChart, Line,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts';
import { ModuleHeader } from '../../components/ui/ModuleHeader';
import analyticsData from '../../data/analytics.json';
import environmentData from '../../data/environment.json';
import powerData from '../../data/power.json';
import trafficData from '../../data/traffic.json';
import waterData from '../../data/water.json';

const tt = {
  backgroundColor: 'rgba(15,23,42,0.95)', border: '1px solid rgba(51,65,85,0.8)',
  borderRadius: '12px', color: '#f1f5f9', fontSize: '12px', padding: '8px 12px',
};

interface Widget {
  id: string;
  title: string;
  type: string;
  visible: boolean;
  size: 'half' | 'full';
  icon: React.ReactNode;
  color: string;
}

const defaultWidgets: Widget[] = [
  { id: 'w-budget',  title: 'Budget vs Expenditure', type: 'budget',  visible: true,  size: 'half', icon: <LayoutDashboard className="w-4 h-4" />, color: 'text-blue-500'    },
  { id: 'w-power',   title: 'Hourly Power Load',     type: 'power',   visible: true,  size: 'half', icon: <Zap             className="w-4 h-4" />, color: 'text-yellow-500'  },
  { id: 'w-traffic', title: 'Traffic Volume',         type: 'traffic', visible: true,  size: 'half', icon: <Car             className="w-4 h-4" />, color: 'text-purple-500'  },
  { id: 'w-water',   title: 'Water Supply',           type: 'water',   visible: true,  size: 'half', icon: <Droplets        className="w-4 h-4" />, color: 'text-cyan-500'    },
  { id: 'w-aqi',     title: 'AQI Trend',              type: 'aqi',     visible: false, size: 'half', icon: <Wind            className="w-4 h-4" />, color: 'text-emerald-500' },
  { id: 'w-waste',   title: 'Waste Collection',       type: 'waste',   visible: false, size: 'full', icon: <Trash2          className="w-4 h-4" />, color: 'text-orange-500'  },
];

function WidgetChart({ type }: { type: string }) {
  switch (type) {
    case 'budget':
      return (
        <ResponsiveContainer width="100%" height={180}>
          <AreaChart data={analyticsData.monthly.filter(m => m.spent > 0)}>
            <defs>
              <linearGradient id="cBudG" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%"  stopColor="#3b82f6" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(100,116,139,0.15)" />
            <XAxis dataKey="month" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
            <Tooltip contentStyle={tt} />
            <Area type="monotone" dataKey="spent" stroke="#3b82f6" strokeWidth={2} fill="url(#cBudG)" name="Spent (Cr)" />
          </AreaChart>
        </ResponsiveContainer>
      );
    case 'power':
      return (
        <ResponsiveContainer width="100%" height={180}>
          <LineChart data={powerData.hourlyLoad}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(100,116,139,0.15)" />
            <XAxis dataKey="hour" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
            <Tooltip contentStyle={tt} />
            <Line type="monotone" dataKey="load" stroke="#f59e0b" strokeWidth={2.5} dot={false} name="Load (MW)" />
            <Line type="monotone" dataKey="solar" stroke="#10b981" strokeWidth={2} dot={false} name="Solar (MW)" />
          </LineChart>
        </ResponsiveContainer>
      );
    case 'traffic':
      return (
        <ResponsiveContainer width="100%" height={180}>
          <BarChart data={trafficData.hourlyTraffic}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(100,116,139,0.15)" />
            <XAxis dataKey="hour" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={v => `${(v/1000).toFixed(0)}k`} />
            <Tooltip contentStyle={tt} />
            <Bar dataKey="volume" fill="#8b5cf6" radius={[3,3,0,0]} name="Vehicles" />
          </BarChart>
        </ResponsiveContainer>
      );
    case 'water':
      return (
        <ResponsiveContainer width="100%" height={180}>
          <BarChart data={waterData.dailyConsumption}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(100,116,139,0.15)" />
            <XAxis dataKey="day" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
            <Tooltip contentStyle={tt} />
            <Bar dataKey="supply"      fill="#06b6d4" radius={[3,3,0,0]} name="Supply (ML)" />
            <Bar dataKey="consumption" fill="#3b82f6" radius={[3,3,0,0]} name="Consumption (ML)" />
          </BarChart>
        </ResponsiveContainer>
      );
    case 'aqi':
      return (
        <ResponsiveContainer width="100%" height={180}>
          <LineChart data={environmentData.weekly}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(100,116,139,0.15)" />
            <XAxis dataKey="day" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
            <Tooltip contentStyle={tt} />
            <Line type="monotone" dataKey="aqi" stroke="#10b981" strokeWidth={2.5} dot={{ r: 3 }} name="AQI" />
          </LineChart>
        </ResponsiveContainer>
      );
    default:
      return (
        <div className="h-44 flex items-center justify-center text-surface-400 text-sm">
          Chart coming soon
        </div>
      );
  }
}

function DraggableWidget({
  widget, onToggle,
}: { widget: Widget; onToggle: (id: string) => void }) {
  const controls = useDragControls();
  return (
    <Reorder.Item
      value={widget}
      dragListener={false}
      dragControls={controls}
      className={widget.size === 'full' ? 'col-span-2' : 'col-span-2 lg:col-span-1'}
    >
      <motion.div layout
        className={`glass-card rounded-2xl shadow-card dark:shadow-card-dark overflow-hidden ${!widget.visible ? 'opacity-50' : ''}`}>
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-surface-200 dark:border-surface-700">
          <div className="flex items-center gap-2">
            <div className={`p-1.5 rounded-lg bg-surface-100 dark:bg-surface-800 ${widget.color}`}>
              {widget.icon}
            </div>
            <span className="font-semibold text-sm text-surface-900 dark:text-white">{widget.title}</span>
          </div>
          <div className="flex items-center gap-1">
            <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
              onClick={() => onToggle(widget.id)}
              className="p-1.5 rounded-lg hover:bg-surface-100 dark:hover:bg-surface-800 text-surface-400 hover:text-surface-700 dark:hover:text-surface-300 transition-colors">
              {widget.visible ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
            </motion.button>
            <div
              onPointerDown={e => controls.start(e)}
              className="p-1.5 rounded-lg hover:bg-surface-100 dark:hover:bg-surface-800 text-surface-400 cursor-grab active:cursor-grabbing transition-colors">
              <GripVertical className="w-4 h-4" />
            </div>
          </div>
        </div>
        {widget.visible && (
          <div className="p-4">
            <WidgetChart type={widget.type} />
          </div>
        )}
      </motion.div>
    </Reorder.Item>
  );
}

export function CustomDashboard() {
  const [widgets, setWidgets]   = useState<Widget[]>(defaultWidgets);
  const [saved, setSaved]       = useState(false);

  const toggleVisible = useCallback((id: string) => {
    setWidgets(prev => prev.map(w => w.id === id ? { ...w, visible: !w.visible } : w));
  }, []);

  const handleSave = async () => {
    setSaved(true);
    localStorage.setItem('smartcity-custom-widgets', JSON.stringify(widgets));
    setTimeout(() => setSaved(false), 2500);
  };

  const handleReset = () => {
    setWidgets(defaultWidgets);
    localStorage.removeItem('smartcity-custom-widgets');
  };

  return (
    <div className="space-y-6">
      <ModuleHeader title="Custom Dashboard" subtitle="Drag to reorder widgets, toggle visibility, save your layout"
        icon={<LayoutDashboard className="w-5 h-5" />} color="text-blue-500"
        actions={
          <div className="flex items-center gap-2">
            <motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}
              onClick={handleReset}
              className="btn-secondary text-sm gap-1.5 py-2">
              <RotateCcw className="w-4 h-4" /> Reset
            </motion.button>
            <motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}
              onClick={handleSave}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
                saved ? 'bg-emerald-600 text-white' : 'btn-primary'
              }`}>
              {saved ? <><CheckCircle className="w-4 h-4" /> Saved!</> : <><Save className="w-4 h-4" /> Save Layout</>}
            </motion.button>
          </div>
        }
      />

      {/* Visibility Toggles */}
      <div className="glass-card rounded-2xl p-4 shadow-card dark:shadow-card-dark">
        <p className="text-sm font-semibold text-surface-700 dark:text-surface-300 mb-3">Widget Visibility</p>
        <div className="flex flex-wrap gap-2">
          {widgets.map(w => (
            <button key={w.id} onClick={() => toggleVisible(w.id)}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                w.visible
                  ? 'bg-blue-600 border-blue-600 text-white'
                  : 'bg-surface-100 dark:bg-surface-800 border-surface-200 dark:border-surface-700 text-surface-500'
              }`}>
              {w.visible ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
              {w.title}
            </button>
          ))}
        </div>
      </div>

      {/* Reorderable Widgets */}
      <Reorder.Group
        axis="y"
        values={widgets}
        onReorder={setWidgets}
        className="grid grid-cols-2 gap-6"
        as="div"
      >
        {widgets.map(widget => (
          <DraggableWidget key={widget.id} widget={widget} onToggle={toggleVisible} />
        ))}
      </Reorder.Group>

      <p className="text-center text-xs text-surface-400 dark:text-surface-600">
        💡 Drag the grip handle <span className="font-mono">⠿</span> to reorder widgets · Click the eye icon to show/hide
      </p>
    </div>
  );
}
