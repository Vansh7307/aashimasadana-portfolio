import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Github, ExternalLink, Code2, Database, BarChart3, Pipeline, BrainCircuit, LayoutDashboard, Cpu, FileText, TrendingUp, Activity, Layers, CheckCircle } from 'lucide-react';
import { resumeData } from '../resumeData';

const projectIcons: Record<string, React.ElementType> = {
  "Data Analysis & BI": BarChart3,
  "SQL & Excel": Database,
  "Data Engineering & ETL": Pipeline,
  Visualization: LayoutDashboard,
  "Machine Learning": BrainCircuit,
  "Tools & Cloud": Cpu,
  Programming: Code2,
};

const ProjectCard = ({ project, onClick }: { project: typeof resumeData.projects[0]; onClick: () => void }) => {
  const Icon = projectIcons[project.techStack[0]] || Code2;
  
  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="glass p-6 rounded-2xl border border-slate-200 dark:border-slate-700 hover:border-indigo-500/50 dark:hover:border-indigo-400/50 transition-all cursor-pointer group"
      onClick={onClick}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="p-3 bg-indigo-50 dark:bg-indigo-500/10 rounded-xl group-hover:bg-indigo-100 dark:group-hover:bg-indigo-500/20 transition-colors">
          <Icon className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
        </div>
        <div className="flex gap-2">
          <a href={project.github} target="_blank" rel="noopener noreferrer" className="p-2 bg-slate-100 dark:bg-slate-800 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors">
            <Github className="w-4 h-4 text-slate-600 dark:text-slate-400" />
          </a>
        </div>
      </div>
      
      <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
        {project.title}
      </h3>
      <p className="text-sm text-slate-500 dark:text-slate-400 mb-4 line-clamp-2">{project.subtitle}</p>
      
      <div className="flex flex-wrap gap-2">
        {project.techStack.slice(0, 4).map((tech, i) => (
          <span key={i} className="px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-xs font-medium text-slate-600 dark:text-slate-300">
            {tech}
          </span>
        ))}
        {project.techStack.length > 4 && (
          <span className="px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-xs font-medium text-slate-600 dark:text-slate-300">
            +{project.techStack.length - 4}
          </span>
        )}
      </div>
    </motion.div>
  );
};

const ProjectModal = ({ project, onClose }: { project: typeof resumeData.projects[0]; onClose: () => void }) => {
  if (!project) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        className="glass max-w-4xl w-full max-h-[90vh] overflow-y-auto rounded-2xl border border-slate-200 dark:border-slate-700"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 bg-white/90 dark:bg-slate-900/90 backdrop-blur border-b border-slate-200 dark:border-slate-700 p-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">{project.title}</h2>
          <button onClick={onClose} className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors">
            <X className="w-6 h-6 text-slate-500" />
          </button>
        </div>

        <div className="p-6 space-y-8">
          <div>
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">Overview</h3>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">{project.summary}</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400">
                <Activity className="w-5 h-5" />
                <h4 className="font-semibold">Business Problem</h4>
              </div>
              <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">{project.businessProblem}</p>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400">
                <Database className="w-5 h-5" />
                <h4 className="font-semibold">Data & ETL Pipeline</h4>
              </div>
              <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">{project.dataPipeline}</p>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-2 text-purple-600 dark:text-purple-400">
                <BrainCircuit className="w-5 h-5" />
                <h4 className="font-semibold">Modeling & Evaluation</h4>
              </div>
              <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">{project.modeling}</p>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400">
                <CheckCircle className="w-5 h-5" />
                <h4 className="font-semibold">Key Results</h4>
              </div>
              <ul className="space-y-2">
                {project.results.map((result, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-300">
                    <CheckCircle className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                    <span>{result}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="pt-6 border-t border-slate-200 dark:border-slate-700">
            <h4 className="font-semibold text-slate-900 dark:text-white mb-3">Tech Stack</h4>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech, i) => (
                <span key={i} className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-sm font-medium text-slate-700 dark:text-slate-300">
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="flex gap-4 pt-4">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-medium transition-colors"
            >
              <Github className="w-5 h-5" />
              View on GitHub
            </a>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<typeof resumeData.projects[0] | null>(null);

  return (
    <section id="projects" className="py-20 scroll-mt-32">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-widest mb-2">Case Studies</h2>
          <h3 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-4">Featured Projects</h3>
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            End-to-end data analytics and machine learning projects demonstrating technical depth and business impact
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {resumeData.projects.map((project) => (
            <ProjectCard key={project.id} project={project} onClick={() => setSelectedProject(project)} />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedProject && (
          <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
        )}
      </AnimatePresence>
    </section>
  );
}
