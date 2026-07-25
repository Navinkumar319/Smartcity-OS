import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { Brain, AlertTriangle, CheckCircle, Info, TrendingUp, Zap, Droplets, Wind, Car } from 'lucide-react';
import {
  RadarChart, PolarGrid, PolarAngleAxis, Radar,
  ResponsiveContainer, Tooltip
} from 'recharts';
import { ModuleHeader } from '../../components/ui/ModuleHeader';
import { ChartCard } from '../../components/ui/ChartCard';
import { Badge } from '../../components/ui/Badge';
import { ProgressBar } from '../../components/ui/ProgressBar';
import envData from '../../data/environment.json';
import powerData from '../../data/power.json';
import waterData from '../../data/water.json';
import trafficData from '../../data/traffic.json';
import analyticsData from '../../data/analytics.json';

const tt = { backgroundColor:'rgba(15,23,42,0.95)',border:'1px solid rgba(51,65,85,0.8)',borderRadius:'12px',color:'#f1f5f9',fontSize:'12px',padding:'8px 12px' };

interface Insight {
  id: string;
  severity: 'critical' | 'warning' | 'info' | 'success';
  category: string;
  title: string;
  description: string;
  recommendation: string;
  confidence: number;
  metric: string;
  value: number;
  threshold: number;
  icon: React.ReactNode;
}

export function AIInsights() {
  const insights = useMemo<Insight[]>(() => {
    const results: Insight[] = [];

    if (envData.current.aqi > 150) {
      results.push({
        id: 'aqi-critical', severity: 'critical', category: 'Environment',
        title: '🚨 High Pollution Alert — Immediate Action Required',
        description: `AQI is at ${envData.current.aqi} in the Industrial Zone, classified as Unhealthy. PM2.5 at ${envData.current.pm25} μg/m³ and NO₂ at ${envData.current.no2} μg/m³ exceed safe levels.`,
        recommendation: 'Activate pollution emergency protocol. Restrict heavy vehicle movement 8AM–8PM. Issue health advisory for sensitive groups. Increase green zone watering cycles.',
        confidence: 96, metric: 'AQI', value: envData.current.aqi, threshold: 150,
        icon: <Wind className="w-5 h-5" />,
      });
    } else if (envData.current.aqi > 100) {
      results.push({
        id: 'aqi-warning', severity: 'warning', category: 'Environment',
        title: '⚠️ Moderate Air Quality — Monitor Closely',
        description: `AQI at ${envData.current.aqi} is in the moderate range. Trending upward over the last 48 hours.`,
        recommendation: 'Increase monitoring frequency. Advisory for outdoor exercise activities. Review industrial emission permits.',
        confidence: 88, metric: 'AQI', value: envData.current.aqi, threshold: 100,
        icon: <Wind className="w-5 h-5" />,
      });
    }

    if (waterData.overview.reservoirLevel < 50) {
      results.push({
        id: 'water-critical', severity: 'critical', category: 'Water',
        title: '🚨 Critical Water Reserve Warning',
        description: `Reservoir at ${waterData.overview.reservoirLevel}% capacity with ${(waterData.overview.currentVolume / 1e9).toFixed(2)}B litres remaining. At current consumption, reserves will last ${Math.round(waterData.overview.currentVolume / waterData.overview.dailyConsumption)} days.`,
        recommendation: 'Implement Level 2 water rationing. Expedite Modak Sagar fill operations. Deploy emergency water tankers to affected zones immediately.',
        confidence: 99, metric: 'Reservoir', value: waterData.overview.reservoirLevel, threshold: 50,
        icon: <Droplets className="w-5 h-5" />,
      });
    } else if (waterData.overview.reservoirLevel < 70) {
      results.push({
        id: 'water-warning', severity: 'warning', category: 'Water',
        title: '⚠️ Water Reserve Below Optimal Level',
        description: `Reservoir at ${waterData.overview.reservoirLevel}% — below the 70% safe threshold. Leak rate at ${waterData.overview.leakRate}% is contributing to losses.`,
        recommendation: 'Prioritize leak repair in Andheri Zone 3. Activate rainwater harvesting boost program. Review commercial water usage permits.',
        confidence: 91, metric: 'Reservoir', value: waterData.overview.reservoirLevel, threshold: 70,
        icon: <Droplets className="w-5 h-5" />,
      });
    }

    if (powerData.overview.loadDistribution > 95) {
      results.push({
        id: 'power-critical', severity: 'critical', category: 'Electricity',
        title: '🚨 Power Overload — Grid at Risk',
        description: `Grid load at ${powerData.overview.loadDistribution}% of capacity with ${powerData.overview.totalConsumption} MW consumed. 3 active outages affecting ${powerData.outages.reduce((s,o)=>s+o.affectedCustomers,0).toLocaleString()} customers.`,
        recommendation: 'Activate demand response program. Request grid support from neighboring substations. Defer non-critical maintenance. Issue rolling outage schedule if load exceeds 98%.',
        confidence: 97, metric: 'Grid Load', value: powerData.overview.loadDistribution, threshold: 95,
        icon: <Zap className="w-5 h-5" />,
      });
    } else if (powerData.overview.loadDistribution > 85) {
      results.push({
        id: 'power-warning', severity: 'warning', category: 'Electricity',
        title: '⚠️ High Power Demand Detected',
        description: `Grid load at ${powerData.overview.loadDistribution}%. Residential North zone at 91% capacity — risk of localized overload during evening peak.`,
        recommendation: 'Deploy smart grid demand balancing. Maximize solar farm output. Notify large consumers to reduce consumption during 6–9 PM peak window.',
        confidence: 85, metric: 'Grid Load', value: powerData.overview.loadDistribution, threshold: 85,
        icon: <Zap className="w-5 h-5" />,
      });
    }

    if (trafficData.overview.congestionIndex > 70) {
      results.push({
        id: 'traffic-warning', severity: 'warning', category: 'Transportation',
        title: '🚦 Heavy Traffic Congestion Alert',
        description: `City-wide congestion index at ${trafficData.overview.congestionIndex}%. Link Road is blocked (92% density). ${trafficData.accidents.filter(a => a.status === 'active').length} active accidents impacting major corridors.`,
        recommendation: 'Activate dynamic traffic signal optimization on Western Express Highway. Recommend alternate routes via NH-48 Bypass. Deploy traffic marshals to Link Road junction.',
        confidence: 93, metric: 'Congestion', value: trafficData.overview.congestionIndex, threshold: 70,
        icon: <Car className="w-5 h-5" />,
      });
    }

    if (analyticsData.kpis.smartScore > 70) {
      results.push({
        id: 'smartscore-good', severity: 'success', category: 'City Intelligence',
        title: '✅ Smart City Score Above Target',
        description: `Smart City Index at ${analyticsData.kpis.smartScore}/100. Emergency response (94%) and power (88%) departments are exceeding targets. Citizen satisfaction at ${analyticsData.kpis.citizenSatisfaction}%.`,
        recommendation: 'Focus improvement on Environment (68%) and Digital Adoption (68%) to push overall score above 80. Initiate inter-department knowledge sharing on Emergency Response best practices.',
        confidence: 94, metric: 'Smart Score', value: analyticsData.kpis.smartScore, threshold: 70,
        icon: <TrendingUp className="w-5 h-5" />,
      });
    }

    return results;
  }, []);

  const severityConfig = {
    critical: { bg: 'bg-red-50 dark:bg-red-900/10', border: 'border-red-200 dark:border-red-900/30', badge: 'danger' as const, icon: <AlertTriangle className="w-4 h-4 text-red-500" /> },
    warning: { bg: 'bg-amber-50 dark:bg-amber-900/10', border: 'border-amber-200 dark:border-amber-900/30', badge: 'warning' as const, icon: <AlertTriangle className="w-4 h-4 text-amber-500" /> },
    info: { bg: 'bg-blue-50 dark:bg-blue-900/10', border: 'border-blue-200 dark:border-blue-900/30', badge: 'info' as const, icon: <Info className="w-4 h-4 text-blue-500" /> },
    success: { bg: 'bg-emerald-50 dark:bg-emerald-900/10', border: 'border-emerald-200 dark:border-emerald-900/30', badge: 'success' as const, icon: <CheckCircle className="w-4 h-4 text-emerald-500" /> },
  };

  const kpis = [
    { name: 'Smart Score', value: analyticsData.kpis.smartScore },
    { name: 'Sustainability', value: analyticsData.kpis.sustainabilityIndex },
    { name: 'Satisfaction', value: analyticsData.kpis.citizenSatisfaction },
    { name: 'Digital Adoption', value: analyticsData.kpis.digitalAdoption },
    { name: 'Energy Efficiency', value: analyticsData.kpis.energyEfficiency },
    { name: 'Water Conservation', value: analyticsData.kpis.waterConservation },
  ];

  return (
    <div className="space-y-6">
      <ModuleHeader title="AI Insights" subtitle="Intelligent city analytics & recommendations powered by pattern analysis"
        icon={<Brain className="w-5 h-5" />} color="text-purple-500" lastUpdated="Real-time" />

      {/* AI Status Banner */}
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
        className="flex items-center gap-3 p-4 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 text-white">
        <motion.div animate={{ rotate: [0, 15, -15, 0] }} transition={{ duration: 3, repeat: Infinity }}>
          <Brain className="w-6 h-6" />
        </motion.div>
        <div>
          <div className="font-bold text-sm">AI Analysis Engine Active</div>
          <div className="text-xs text-purple-200">Continuously monitoring {Object.keys(analyticsData).length * 4}+ data streams · Last scan: {new Date().toLocaleTimeString()}</div>
        </div>
        <div className="ml-auto flex items-center gap-2 text-xs">
          <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
          Online
        </div>
      </motion.div>

      {/* KPI Scores */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {kpis.map((k, i) => (
          <motion.div key={k.name} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}
            className="glass-card rounded-2xl p-4 text-center shadow-card dark:shadow-card-dark">
            <div className={`text-3xl font-black mb-1 ${k.value >= 80 ? 'text-emerald-500' : k.value >= 65 ? 'text-amber-500' : 'text-red-500'}`}>{k.value}</div>
            <div className="text-xs text-surface-500 dark:text-surface-400">{k.name}</div>
            <div className="mt-2">
              <ProgressBar value={k.value} color="auto" size="sm" />
            </div>
          </motion.div>
        ))}
      </div>

      {/* Insights List */}
      <div className="space-y-4">
        <h3 className="font-bold text-surface-900 dark:text-white text-lg">
          Active Insights
          <span className="ml-2 text-sm font-normal text-surface-500">({insights.length} generated)</span>
        </h3>
        {insights.map((insight, i) => {
          const config = severityConfig[insight.severity];
          return (
            <motion.div key={insight.id} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className={`rounded-2xl p-5 border ${config.bg} ${config.border}`}>
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 mt-0.5">{config.icon}</div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap mb-2">
                    <h4 className="font-bold text-surface-900 dark:text-white">{insight.title}</h4>
                    <Badge variant={config.badge}>{insight.category}</Badge>
                    <span className="text-xs text-surface-400">Confidence: {insight.confidence}%</span>
                  </div>
                  <p className="text-sm text-surface-600 dark:text-surface-400 mb-3">{insight.description}</p>

                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-xs font-semibold text-surface-600 dark:text-surface-400 uppercase tracking-wide">Current:</span>
                    <span className="font-bold text-surface-900 dark:text-white">{insight.value}</span>
                    <span className="text-xs text-surface-400">threshold: {insight.threshold}</span>
                    <div className="flex-1">
                      <ProgressBar value={Math.min((insight.value / (insight.threshold * 1.5)) * 100, 100)} color="auto" size="sm" />
                    </div>
                  </div>

                  <div className="bg-white/60 dark:bg-surface-900/60 rounded-xl p-3 border border-surface-200/50 dark:border-surface-700/50">
                    <div className="flex items-start gap-2">
                      <TrendingUp className="w-3.5 h-3.5 text-blue-500 mt-0.5 flex-shrink-0" />
                      <div>
                        <span className="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-wide">AI Recommendation</span>
                        <p className="text-sm text-surface-700 dark:text-surface-300 mt-1">{insight.recommendation}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Radar chart */}
      <ChartCard title="City Performance Radar" subtitle="Actual vs Target · All departments" index={insights.length}>
        <ResponsiveContainer width="100%" height={320}>
          <RadarChart data={analyticsData.radar}>
            <PolarGrid stroke="rgba(100,116,139,0.2)" />
            <PolarAngleAxis dataKey="subject" tick={{ fontSize: 11, fill: '#94a3b8' }} />
            <Radar name="Actual" dataKey="A" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.3} strokeWidth={2} />
            <Radar name="Target" dataKey="B" stroke="#10b981" fill="#10b981" fillOpacity={0.1} strokeWidth={2} strokeDasharray="5 5" />
            <Tooltip contentStyle={tt} />
          </RadarChart>
        </ResponsiveContainer>
      </ChartCard>
    </div>
  );
}
