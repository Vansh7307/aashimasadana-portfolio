import { useState } from 'react';
import { X, Github, Linkedin, ExternalLink, Code2, Database, BarChart3, Pipeline, BrainCircuit, LayoutDashboard, Cpu } from 'lucide-react';
import { resumeData } from '../resumeData';

const skillIcons: Record<string, React.ElementType> = {
  "Data Analysis & BI": BarChart3,
  "SQL & Excel": Database,
  "Data Engineering & ETL": Pipeline,
  Visualization: LayoutDashboard,
  "Machine Learning": BrainCircuit,
  "Tools & Cloud": Cpu,
  Programming: Code2,
};

const SkillCard = ({ skill, category }: { skill: string; category: string }) => {
  const Icon = skillIcons[category] || Code2;
  return (
    <div className="glass p-4 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-indigo-500/50 dark:hover:border-indigo-400/50 transition-colors group">
      <div className="flex items-start gap-3">
        <div className="p-2 bg-indigo-50 dark:bg-indigo-500/10 rounded-lg text-indigo-600 dark:text-indigo-400 group-hover:scale-110 transition-transform">
          <Icon className="w-4 h-4" />
        </div>
        <span className="text-sm font-medium text-slate-700 dark:text-slate-300">{skill}</span>
      </div>
    </div>
  );
};

const CategoryTabs = ({ activeCategory, setActiveCategory }: { activeCategory: string; setActiveCategory: (c: string) => void }) => {
  const categories = ['All', ...resumeData.skills.map(s => s.category)];
  
  return (
    <div className="flex flex-wrap gap-2 mb-8">
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => setActiveCategory(cat)}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
            activeCategory === cat
              ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20'
              : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
          }`}
        >
          {cat}
        </button>
      ))}
    </div>
  );
};

export default function SkillsMatrix() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredSkills = activeCategory === 'All'
    ? resumeData.skills.flatMap(s => s.skills.map(skill => ({ skill, category: s.category })))
    : resumeData.skills
        .find(s => s.category === activeCategory)?.skills.map(skill => ({ skill, category: activeCategory })) || [];

  return (
    <div className="space-y-6">
      <CategoryTabs activeCategory={activeCategory} setActiveCategory={setActiveCategory} />
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
        {filteredSkills.map(({ skill, category }, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.03 }}
          >
            <SkillCard skill={skill} category={category} />
          </motion.div>
        ))}
      </div>
    </div>
  );
}
