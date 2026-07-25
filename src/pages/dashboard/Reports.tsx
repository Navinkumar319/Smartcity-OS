import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FileText, Download, Calendar, Search, Filter, CheckCircle, Clock } from 'lucide-react';
import { ModuleHeader } from '../../components/ui/ModuleHeader';
import { ChartCard } from '../../components/ui/ChartCard';
import { Badge } from '../../components/ui/Badge';
import reportsData from '../../data/reports.json';

type ReportType = 'all' | 'daily' | 'weekly' | 'monthly' | 'annual';

const typeConfig: Record<string, { variant: 'info'|'success'|'purple'|'warning'; color: string }> = {
  daily:   { variant: 'info',    color: 'text-blue-500'   },
  weekly:  { variant: 'success', color: 'text-emerald-500'},
  monthly: { variant: 'purple',  color: 'text-purple-500' },
  annual:  { variant: 'warning', color: 'text-amber-500'  },
};

export function Reports() {
  const [filterType, setFilterType] = useState<ReportType>('all');
  const [searchQuery, setSearchQuery]  = useState('');
  const [generating, setGenerating] = useState<string | null>(null);
  const [generated, setGenerated]   = useState<string[]>([]);

  const filtered = reportsData.filter(r =>
    (filterType === 'all' || r.type === filterType) &&
    r.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleGenerate = async (type: string) => {
    setGenerating(type);
    await new Promise(res => setTimeout(res, 1800));
    setGenerating(null);
    setGenerated(prev => [...prev, type]);
    setTimeout(() => setGenerated(prev => prev.filter(t => t !== type)), 4000);
  };

  const handleDownload = (report: typeof reportsData[0]) => {
    const content = [
      `SMART CITY OS — ${report.title}`,
      `Period: ${report.period}`,
      `Generated: ${new Date(report.generatedAt).toLocaleString()}`,
      `Sections: ${report.sections.join(', ')}`,
      '',
      '─────────────────────────────────────────',
      'EXECUTIVE SUMMARY',
      '─────────────────────────────────────────',
      'City Operations: NORMAL',
      'Overall Smart City Score: 78/100',
      'Citizen Satisfaction: 82%',
      'Active Alerts: 8 (3 Critical)',
      '',
      '─────────────────────────────────────────',
      'KEY METRICS',
      '─────────────────────────────────────────',
      '• Air Quality Index: 142 (Moderate)',
      '• Water Reservoir: 68%',
      '• Grid Load: 94%',
      '• Traffic Congestion: 68%',
      '• Waste Collection: 91%',
      '• Emergency Response: 8.4 min avg',
      '',
      '[End of Report — Smart City OS v2.4.1]',
    ].join('\n');

    const blob = new Blob([content], { type: 'text/plain' });
    const url  = URL.createObjectURL(blob);
    const a    = document.createElement('a');
    a.href     = url;
    a.download = `${report.title.replace(/\s+/g, '_')}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const generateTypes: { type: ReportType; label: string; desc: string; icon: string }[] = [
    { type: 'daily',   label: 'Daily Report',   desc: 'Full operations summary for today',         icon: '📋' },
    { type: 'weekly',  label: 'Weekly Report',  desc: 'KPIs and performance for the week',         icon: '📊' },
    { type: 'monthly', label: 'Monthly Report', desc: 'Comprehensive monthly city analytics',      icon: '📈' },
    { type: 'annual',  label: 'Annual Report',  desc: 'Full year city development report',         icon: '📑' },
  ];

  return (
    <div className="space-y-6">
      <ModuleHeader title="Reports" subtitle="Generate, download & share city performance reports"
        icon={<FileText className="w-5 h-5" />} color="text-blue-500" lastUpdated="On demand" />

      {/* Generate Cards */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {generateTypes.map((g, i) => {
          const isGen  = generating === g.type;
          const isDone = generated.includes(g.type);
          return (
            <motion.div key={g.type} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              className="glass-card rounded-2xl p-5 shadow-card dark:shadow-card-dark space-y-3">
              <div className="text-2xl">{g.icon}</div>
              <div>
                <h3 className="font-bold text-surface-900 dark:text-white text-sm">{g.label}</h3>
                <p className="text-xs text-surface-500 dark:text-surface-400 mt-0.5">{g.desc}</p>
              </div>
              <motion.button
                whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                onClick={() => handleGenerate(g.type)}
                disabled={isGen}
                className={`w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                  isDone
                    ? 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400'
                    : 'bg-blue-600 hover:bg-blue-700 text-white shadow-glow'
                }`}>
                {isGen ? (
                  <>
                    <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                      className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full" />
                    Generating…
                  </>
                ) : isDone ? (
                  <><CheckCircle className="w-4 h-4" /> Generated!</>
                ) : (
                  <><FileText className="w-4 h-4" /> Generate</>
                )}
              </motion.button>
            </motion.div>
          );
        })}
      </div>

      {/* Report Library */}
      <ChartCard title="Report Library" subtitle="Previously generated reports"
        actions={
          <div className="flex items-center gap-2">
            <div className="flex bg-surface-100 dark:bg-surface-800 rounded-lg p-0.5">
              {(['all','daily','weekly','monthly','annual'] as ReportType[]).map(t => (
                <button key={t} onClick={() => setFilterType(t)}
                  className={`px-2.5 py-1 rounded-md text-xs font-semibold transition-all capitalize ${
                    filterType === t ? 'bg-white dark:bg-surface-700 shadow text-surface-900 dark:text-white' : 'text-surface-500'
                  }`}>{t}</button>
              ))}
            </div>
          </div>
        }
        index={0}>

        {/* Search */}
        <div className="relative mb-4">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-surface-400" />
          <input type="text" placeholder="Search reports…" value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="input-field pl-9 py-2.5 text-sm" />
        </div>

        <div className="space-y-3">
          {filtered.length === 0 && (
            <p className="text-center py-10 text-surface-400 text-sm">No reports match your filter.</p>
          )}
          {filtered.map((report, i) => {
            const cfg = typeConfig[report.type];
            return (
              <motion.div key={report.id}
                initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="flex items-start gap-4 p-4 rounded-xl bg-surface-50 dark:bg-surface-800/50 border border-surface-100 dark:border-surface-700 hover:border-surface-300 dark:hover:border-surface-600 transition-colors">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 bg-surface-100 dark:bg-surface-800`}>
                  <FileText className={`w-5 h-5 ${cfg.color}`} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap mb-1">
                    <span className="font-semibold text-sm text-surface-900 dark:text-white">{report.title}</span>
                    <Badge variant={cfg.variant}>{report.type}</Badge>
                  </div>
                  <p className="text-xs text-surface-500 dark:text-surface-400">Period: {report.period}</p>
                  <div className="flex gap-3 mt-1 text-xs text-surface-400 flex-wrap">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {new Date(report.generatedAt).toLocaleDateString()}
                    </span>
                    <span>{report.pages} pages</span>
                    <span>{report.size}</span>
                    <span>Sections: {report.sections.join(', ')}</span>
                  </div>
                </div>
                <motion.button
                  whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.94 }}
                  onClick={() => handleDownload(report)}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold transition-colors flex-shrink-0 shadow-glow">
                  <Download className="w-3.5 h-3.5" /> Download
                </motion.button>
              </motion.div>
            );
          })}
        </div>
      </ChartCard>
    </div>
  );
}
