import { motion } from 'motion/react';
import { resumeData } from '../resumeData';

const StatCard = ({ label, value, subtext, delay }: { label: string; value: string; subtext?: string; delay: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay, duration: 0.5 }}
    className="glass p-6 rounded-2xl border border-slate-200 dark:border-slate-700"
  >
    <div className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-1">{label}</div>
    <div className="text-3xl font-bold text-slate-900 dark:text-white">{value}</div>
    {subtext && <div className="text-xs text-slate-400 dark:text-slate-500 mt-1">{subtext}</div>}
  </motion.div>
);

export default function KPIStrip() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12">
      <StatCard
        label="Workflows Automated"
        value={resumeData.kpi.workflowsAutomated.toString()}
        subtext="Python ETL scripts"
        delay={0.1}
      />
      <StatCard
        label="Time Saved"
        value={resumeData.kpi.hoursSaved}
        subtext="Weekly manual effort"
        delay={0.2}
      />
      <StatCard
        label="Web Pages Optimized"
        value={resumeData.kpi.pagesOptimized}
        subtext="SEO & KPI reporting"
        delay={0.3}
      />
      <StatCard
        label="R² Score"
        value={resumeData.kpi.r2Score}
        subtext="EstateAI ML model"
        delay={0.4}
      />
    </div>
  );
}
