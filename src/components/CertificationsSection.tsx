import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Award, ChevronDown, ChevronUp, FileText } from 'lucide-react';
import { resumeData } from '../resumeData';

const CertificationCard = ({ cert }: { cert: typeof resumeData.certifications[0]['items'][0] }) => (
  <div className={`flex items-start gap-3 p-4 rounded-xl border ${cert.highlight ? 'bg-indigo-50 dark:bg-indigo-500/10 border-indigo-200 dark:border-indigo-500/30' : 'bg-slate-50 dark:bg-slate-800/50 border-slate-200 dark:border-slate-700'}`}>
    <div className={`p-2 rounded-lg ${cert.highlight ? 'bg-indigo-100 dark:bg-indigo-500/20 text-indigo-600 dark:text-indigo-400' : 'bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400'}`}>
      <Award className="w-4 h-4" />
    </div>
    <div>
      <div className="flex items-center gap-2">
        <span className="font-medium text-slate-900 dark:text-white">{cert.name}</span>
        {cert.highlight && (
          <span className="px-2 py-0.5 rounded-full bg-indigo-600 text-white text-[10px] font-bold uppercase tracking-wider">Top Credential</span>
        )}
      </div>
      <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">
        {cert.issuer}{cert.date && ` • ${cert.date}`}
      </div>
    </div>
  </div>
);

const CertificationGroup = ({ group }: { group: typeof resumeData.certifications[0] }) => {
  const [isOpen, setIsOpen] = useState(group.color === 'indigo');

  return (
    <div className="glass p-6 rounded-2xl border border-slate-200 dark:border-slate-700">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-between w-full mb-4"
      >
        <div className="flex items-center gap-3">
          <div className={`p-2 rounded-lg bg-${group.color}-50 dark:bg-${group.color}-500/10 text-${group.color}-600 dark:text-${group.color}-400`}>
            <FileText className="w-5 h-5" />
          </div>
          <span className="font-semibold text-slate-900 dark:text-white">{group.category}</span>
        </div>
        {group.items.length > 3 && (
          <span className={`text-${group.color}-600 dark:text-${group.color}-400`}>
            {isOpen ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
          </span>
        )}
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="space-y-3"
          >
            {group.items.map((cert, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <CertificationCard cert={cert} />
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default function CertificationsSection() {
  return (
    <section id="certifications" className="py-20 scroll-mt-32">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-widest mb-2">Credentials</h2>
          <h3 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white">Certifications & Simulations</h3>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {resumeData.certifications.map((group, idx) => (
            <CertificationGroup key={idx} group={group} />
          ))}
        </div>
      </div>
    </section>
  );
}
