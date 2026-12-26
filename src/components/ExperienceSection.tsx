import { Briefcase, MapPin, Calendar, Award } from 'lucide-react';
import { resumeData } from '../resumeData';

const ExperienceCard = ({ exp }: { exp: typeof resumeData.experience[0] }) => (
  <div className="relative pl-8 md:pl-0">
    {/* Timeline line for desktop */}
    <div className="hidden md:block absolute left-[195px] top-0 bottom-0 w-px bg-slate-200 dark:bg-slate-700" />
    
    <div className="md:grid md:grid-cols-[200px_1fr] md:gap-8">
      {/* Timeline marker */}
      <div className="hidden md:flex absolute left-[187px] top-6 w-4 h-4 rounded-full bg-indigo-600 border-4 border-white dark:border-slate-900 shadow-sm z-10" />
      
      {/* Date/Location */}
      <div className="md:sticky md:top-24 space-y-4 mb-6 md:mb-0">
        <div className="flex items-center gap-2 text-sm font-medium text-slate-500 dark:text-slate-400">
          <Calendar className="w-4 h-4" />
          <span>{exp.dates}</span>
        </div>
        <div className="flex items-center gap-2 text-sm font-medium text-slate-500 dark:text-slate-400">
          <MapPin className="w-4 h-4" />
          <span>{exp.location}</span>
        </div>
      </div>
      
      {/* Content */}
      <div className="glass p-6 rounded-2xl border border-slate-200 dark:border-slate-700 hover:border-indigo-500/50 dark:hover:border-indigo-400/50 transition-colors">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">{exp.role}</h3>
            <p className="text-indigo-600 dark:text-indigo-400 font-medium">{exp.company}</p>
          </div>
          <Briefcase className="w-5 h-5 text-slate-400" />
        </div>
        
        {/* Impact metrics */}
        <div className="flex flex-wrap gap-2 mb-4">
          {exp.impact.metrics.map((metric, i) => (
            <span key={i} className="px-3 py-1 rounded-lg bg-indigo-50 dark:bg-indigo-500/10 text-xs font-bold text-indigo-700 dark:text-indigo-300">
              {metric}
            </span>
          ))}
        </div>
        
        <p className="text-sm text-slate-600 dark:text-slate-300 mb-4 italic">
          "{exp.impact.recognition}"
        </p>
        
        <ul className="space-y-2">
          {exp.bullets.map((bullet, i) => (
            <li key={i} className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-300">
              <div className="w-1.5 h-1.5 rounded-full bg-indigo-500 mt-2 flex-shrink-0" />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>
        
        <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-700 flex flex-wrap gap-2">
          {exp.tags.map((tag, i) => (
            <span key={i} className="px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-xs font-medium text-slate-600 dark:text-slate-400">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  </div>
);

export default function ExperienceSection() {
  return (
    <section id="experience" className="py-20 scroll-mt-32">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-widest mb-2">Professional Journey</h2>
          <h3 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white">Experience</h3>
        </div>

        <div className="space-y-12">
          {resumeData.experience.map((exp) => (
            <ExperienceCard key={exp.id} exp={exp} />
          ))}
        </div>
      </div>
    </section>
  );
}
