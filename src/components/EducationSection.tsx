import { GraduationCap } from 'lucide-react';
import { resumeData } from '../resumeData';

const EducationCard = ({ edu }: { edu: typeof resumeData.education[0] }) => (
  <div className="glass p-6 rounded-2xl border border-slate-200 dark:border-slate-700 hover:border-indigo-500/50 dark:hover:border-indigo-400/50 transition-colors">
    <div className="flex items-start gap-4">
      <div className="p-3 bg-indigo-50 dark:bg-indigo-500/10 rounded-xl">
        <GraduationCap className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
      </div>
      <div className="flex-1">
        <h3 className="text-xl font-bold text-slate-900 dark:text-white">{edu.institution}</h3>
        <p className="text-indigo-600 dark:text-indigo-400 font-medium mt-1">{edu.degree}</p>
        <div className="flex flex-wrap gap-4 mt-3 text-sm text-slate-500 dark:text-slate-400">
          <span>{edu.dates}</span>
          <span>•</span>
          <span>{edu.location}</span>
        </div>
        <p className="text-sm text-slate-600 dark:text-slate-300 mt-3">{edu.details}</p>
      </div>
    </div>
  </div>
);

export default function EducationSection() {
  return (
    <section id="education" className="py-20 scroll-mt-32">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-widest mb-2">Academic Background</h2>
          <h3 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white">Education</h3>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {resumeData.education.map((edu) => (
            <EducationCard key={edu.id} edu={edu} />
          ))}
        </div>
      </div>
    </section>
  );
}
