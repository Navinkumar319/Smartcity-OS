import React from 'react';
import { motion } from 'framer-motion';
import { Wind, Thermometer, Droplets, Eye, Volume2, CloudRain, Sun, AlertTriangle } from 'lucide-react';
import {
  RadarChart, PolarGrid, PolarAngleAxis, Radar,
  BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Legend
} from 'recharts';
import { ModuleHeader } from '../../components/ui/ModuleHeader';
import { ChartCard } from '../../components/ui/ChartCard';
import { ProgressBar } from '../../components/ui/ProgressBar';
import { Badge } from '../../components/ui/Badge';
import envData from '../../data/environment.json';

const tt = { backgroundColor:'rgba(15,23,42,0.95)',border:'1px solid rgba(51,65,85,0.8)',borderRadius:'12px',color:'#f1f5f9',fontSize:'12px',padding:'8px 12px' };

function AqiGauge({ aqi }: { aqi: number }) {
  const pct = Math.min(aqi / 300, 1);
  const color = aqi <= 50 ? '#10b981' : aqi <= 100 ? '#84cc16' : aqi <= 150 ? '#f59e0b' : aqi <= 200 ? '#ef4444' : '#7c3aed';
  const label = aqi <= 50 ? 'Good' : aqi <= 100 ? 'Moderate' : aqi <= 150 ? 'Unhealthy (Sensitive)' : aqi <= 200 ? 'Unhealthy' : 'Very Unhealthy';
  return (
    <div className="flex flex-col items-center justify-center py-4">
      <div className="relative w-40 h-20 overflow-hidden mb-3">
        <div className="absolute inset-0 w-40 h-40 rounded-full border-8 border-surface-200 dark:border-surface-700" />
        <div className="absolute inset-0 w-40 h-40 rounded-full border-8"
          style={{ borderColor: color, clipPath: `polygon(0 50%, 100% 50%, 100% 0, 0 0)`, opacity: 0.8 }} />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 text-center">
          <div className="text-4xl font-black" style={{ color }}>{aqi}</div>
          <div className="text-xs font-semibold" style={{ color }}>{label}</div>
        </div>
      </div>
    </div>
  );
}

export function Environment() {
  const { current, forecast, monitoringStations, weekly, pollutants } = envData;

  const weatherCards = [
    { label: 'Temperature', value: `${current.temperature}°C`, sub: `Feels like ${current.feelsLike}°C`, icon: Thermometer, color: 'text-red-500', bg: 'bg-red-50 dark:bg-red-900/20' },
    { label: 'Humidity', value: `${current.humidity}%`, sub: `Dew point ${current.dewPoint}°C`, icon: Droplets, color: 'text-blue-500', bg: 'bg-blue-50 dark:bg-blue-900/20' },
    { label: 'Wind Speed', value: `${current.windSpeed} km/h`, sub: `Direction: ${current.windDirection}`, icon: Wind, color: 'text-cyan-500', bg: 'bg-cyan-50 dark:bg-cyan-900/20' },
    { label: 'UV Index', value: current.uvIndex, sub: `Visibility: ${current.visibility} km`, icon: Sun, color: 'text-amber-500', bg: 'bg-amber-50 dark:bg-amber-900/20' },
    { label: 'Noise Level', value: `${current.noisePollution} dB`, sub: 'Urban average', icon: Volume2, color: 'text-purple-500', bg: 'bg-purple-50 dark:bg-purple-900/20' },
    { label: 'CO₂ Level', value: `${current.co2} ppm`, sub: 'Pre-industrial: 280ppm', icon: CloudRain, color: 'text-emerald-500', bg: 'bg-emerald-50 dark:bg-emerald-900/20' },
  ];

  return (
    <div className="space-y-6">
      <ModuleHeader title="Environment" subtitle="Air quality, weather & pollution monitoring"
        icon={<Wind className="w-5 h-5" />} color="text-emerald-500" lastUpdated="10 min ago" />

      {/* AQI + Weather Cards */}
      <div className="grid lg:grid-cols-4 gap-6">
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
          className="glass-card rounded-2xl p-5 shadow-card dark:shadow-card-dark lg:col-span-1 flex flex-col items-center">
          <div className="font-semibold text-surface-700 dark:text-surface-300 mb-1">Air Quality Index</div>
          <AqiGauge aqi={current.aqi} />
          <Badge variant={current.aqi <= 100 ? 'success' : current.aqi <= 150 ? 'warning' : 'danger'} className="mt-2">
            {current.weatherCondition}
          </Badge>
        </motion.div>

        <div className="lg:col-span-3 grid grid-cols-2 md:grid-cols-3 gap-4">
          {weatherCards.map((c, i) => (
            <motion.div key={c.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}
              className="glass-card rounded-2xl p-4 shadow-card dark:shadow-card-dark">
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center mb-2 ${c.bg}`}>
                <c.icon className={`w-4 h-4 ${c.color}`} />
              </div>
              <div className="text-xl font-bold text-surface-900 dark:text-white">{String(c.value)}</div>
              <div className="text-xs text-surface-500 dark:text-surface-400">{c.label}</div>
              <div className="text-xs text-surface-400 mt-0.5">{c.sub}</div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Weekly trend + Pollutants */}
      <div className="grid lg:grid-cols-2 gap-6">
        <ChartCard title="Weekly AQI & Temperature Trend" subtitle="7-day history" index={0}>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={weekly}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(100,116,139,0.15)" />
              <XAxis dataKey="day" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis yAxisId="left" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={tt} />
              <Legend wrapperStyle={{ fontSize: '11px' }} />
              <Line yAxisId="left" type="monotone" dataKey="aqi" stroke="#f59e0b" strokeWidth={2.5} dot={{ r: 3 }} name="AQI" />
              <Line yAxisId="right" type="monotone" dataKey="temp" stroke="#3b82f6" strokeWidth={2.5} dot={{ r: 3 }} name="Temp °C" />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Pollutant Levels" subtitle="vs. WHO safe limits" index={1}>
          <div className="space-y-3 pt-1">
            {pollutants.map((p, i) => (
              <motion.div key={p.name} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.07 }}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-medium text-surface-700 dark:text-surface-300">{p.name}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-surface-500">{p.value}/{p.limit} {p.unit}</span>
                    <Badge variant={p.status === 'good' ? 'success' : p.status === 'moderate' ? 'warning' : 'danger'}>{p.status}</Badge>
                  </div>
                </div>
                <ProgressBar value={Math.round((p.value/p.limit)*100)} color="auto" size="sm" />
              </motion.div>
            ))}
          </div>
        </ChartCard>
      </div>

      {/* Monitoring Stations + 5-day forecast */}
      <div className="grid lg:grid-cols-2 gap-6">
        <ChartCard title="Monitoring Stations" subtitle="AQI by station location" index={2}>
          <div className="space-y-3">
            {monitoringStations.map((s, i) => (
              <motion.div key={s.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
                className="flex items-center gap-3 p-3 rounded-xl bg-surface-50 dark:bg-surface-800/50">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-sm font-black flex-shrink-0 ${
                  s.aqi <= 100 ? 'bg-emerald-100 dark:bg-emerald-900/20 text-emerald-600' :
                  s.aqi <= 150 ? 'bg-amber-100 dark:bg-amber-900/20 text-amber-600' : 'bg-red-100 dark:bg-red-900/20 text-red-600'
                }`}>{s.aqi}</div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-sm text-surface-900 dark:text-white">{s.name}</p>
                  <p className="text-xs text-surface-500">PM2.5: {s.pm25} · NO₂: {s.no2}</p>
                </div>
                <Badge variant={s.status === 'good' ? 'success' : s.status === 'moderate' ? 'warning' : 'danger'}>{s.status}</Badge>
              </motion.div>
            ))}
          </div>
        </ChartCard>

        <ChartCard title="5-Day Weather Forecast" subtitle="Predicted conditions" index={3}>
          <div className="space-y-3">
            {forecast.map((f, i) => (
              <motion.div key={f.day} initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.08 }}
                className="flex items-center gap-3 p-3 rounded-xl bg-surface-50 dark:bg-surface-800/50">
                <span className="w-20 text-sm font-semibold text-surface-700 dark:text-surface-300">{f.day}</span>
                <span className="text-xl">{f.condition.includes('Rain') ? '🌧️' : f.condition === 'Sunny' ? '☀️' : '⛅'}</span>
                <div className="flex-1">
                  <div className="flex justify-between text-xs text-surface-500 mb-1">
                    <span>{f.condition}</span>
                    <span className="text-blue-500">{f.rain}% rain</span>
                  </div>
                  <div className="flex gap-2 text-xs">
                    <span className="text-red-400">H: {f.high}°</span>
                    <span className="text-blue-400">L: {f.low}°</span>
                  </div>
                </div>
                <div className={`text-xs font-bold px-2 py-1 rounded-lg ${f.aqi <= 100 ? 'bg-emerald-100 dark:bg-emerald-900/20 text-emerald-600' : 'bg-amber-100 dark:bg-amber-900/20 text-amber-600'}`}>
                  AQI {f.aqi}
                </div>
              </motion.div>
            ))}
          </div>
        </ChartCard>
      </div>
    </div>
  );
}
