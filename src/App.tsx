import { motion, AnimatePresence, useScroll, useSpring } from 'motion/react';
import { useState, useEffect } from 'react';
import {
  Briefcase,
  GraduationCap,
  Code2,
  Mail,
  Phone,
  MapPin,
  Download,
  ChevronRight,
  ExternalLink,
  Award,
  Linkedin,
  Github,
  FolderGit2,
  BadgeCheck,
} from 'lucide-react';
import { resumeData } from './resumeData';
import Splash from './components/Splash';
import AnimatedBackground from './components/AnimatedBackground';

type SectionId = 'hero' | 'experience' | 'projects' | 'skills' | 'education' | 'certifications';

const NAV_ITEMS: SectionId[] = ['hero', 'experience', 'projects', 'skills', 'education', 'certifications'];

const CERT_COLORS: Record<string, string> = {
  blue: 'blue',
  purple: 'purple',
  pink: 'pink',
  green: 'emerald',
};

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });
  const [activeSection, setActiveSection] = useState<SectionId>('hero');

  const handleDownloadCV = () => {
    const link = document.createElement('a');
    link.href = '/Aashima_Sadana_CV.txt';
    link.download = 'Aashima_Sadana_CV.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id as SectionId);
        });
      },
      { threshold: 0.3 }
    );
    document.querySelectorAll('section').forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [showSplash]);

  return (
    <div className="relative min-h-screen font-sans selection:bg-brand/30">
      <AnimatePresence>
        {showSplash && <Splash onComplete={() => setShowSplash(false)} />}
      </AnimatePresence>

      {!showSplash && (
        <>
          <AnimatedBackground />

          {/* Progress Bar */}
          <motion.div
            style={{ scaleX }}
            className="fixed top-0 left-0 right-0 h-1 bg-brand z-50 origin-left glow"
          />

          {/* Navigation */}
          <nav className="fixed top-0 left-0 right-0 z-40 bg-white/5 backdrop-blur-xl border-b border-white/10 py-6">
            <div className="container mx-auto px-10 flex justify-between items-center">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex items-center gap-3"
              >
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center font-bold text-xl border border-white/20 shadow-lg shadow-blue-500/20 text-white">
                  AS
                </div>
                <span className="text-lg font-medium tracking-tight text-white">
                  AASHIMA <span className="text-blue-400">SADANA</span>
                </span>
              </motion.div>

              <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-400">
                {NAV_ITEMS.map((id) => (
                  <button
                    key={id}
                    onClick={() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })}
                    className={`transition-colors hover:text-white capitalize ${
                      activeSection === id ? 'text-white border-b border-blue-500 pb-1' : ''
                    }`}
                  >
                    {id}
                  </button>
                ))}
              </div>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleDownloadCV}
                className="px-5 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-md text-white hover:bg-white/10 transition-all text-sm font-medium"
              >
                Download CV
              </motion.button>
            </div>
          </nav>

          <main className="relative pt-32 px-10 max-w-7xl mx-auto space-y-40 mb-32">

            {/* HERO */}
            <section id="hero" className="min-h-[85vh] flex flex-col justify-center relative border-b border-white/5 pb-20">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1 }}
                className="max-w-4xl"
              >
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-bold uppercase tracking-widest mb-8">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                  </span>
                  {resumeData.basics.availability}
                </div>

                <h1 className="text-7xl md:text-8xl font-display font-extrabold leading-[1.1] tracking-tighter text-white mb-4">
                  {resumeData.basics.name.split(' ')[0]} <br />
                  <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400">
                    {resumeData.basics.name.split(' ').slice(1).join(' ')}
                  </span>
                </h1>

                <p className="text-xl text-blue-300 font-semibold mb-4 tracking-wide">
                  {resumeData.basics.title} &nbsp;·&nbsp; {resumeData.basics.headline}
                </p>

                <p className="text-lg text-slate-400 font-light leading-relaxed mb-12 max-w-2xl">
                  {resumeData.basics.summary}
                </p>

                <div className="flex flex-wrap gap-4">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' })}
                    className="px-8 py-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-lg shadow-xl shadow-blue-600/30 transition-all flex items-center gap-2"
                  >
                    <span>View Experience</span>
                    <ChevronRight className="w-5 h-5" />
                  </motion.button>

                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleDownloadCV}
                    className="px-8 py-4 rounded-xl bg-white/5 border border-white/10 backdrop-blur-xl text-white font-bold text-lg hover:bg-white/10 transition-all flex items-center gap-2"
                  >
                    <Download className="w-5 h-5" />
                    <span>Download CV</span>
                  </motion.button>
                </div>
              </motion.div>

              <div className="mt-16 pt-8 flex flex-wrap gap-x-10 gap-y-5">
                <div className="flex items-center space-x-3">
                  <Mail className="w-4 h-4 text-brand" />
                  <a href={`mailto:${resumeData.basics.email}`} className="text-xs font-mono text-slate-500 uppercase tracking-wider hover:text-blue-400 transition-colors">
                    {resumeData.basics.email}
                  </a>
                </div>
                <div className="flex items-center space-x-3">
                  <Phone className="w-4 h-4 text-brand" />
                  <span className="text-xs font-mono text-slate-500 uppercase tracking-wider">{resumeData.basics.phone}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <MapPin className="w-4 h-4 text-brand" />
                  <span className="text-xs font-mono text-slate-500 uppercase tracking-wider">{resumeData.basics.location}</span>
                </div>
                <a href={resumeData.basics.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center space-x-3 group">
                  <Linkedin className="w-4 h-4 text-brand" />
                  <span className="text-xs font-mono text-slate-500 uppercase tracking-wider group-hover:text-blue-400 transition-colors">LinkedIn</span>
                </a>
                <a href={resumeData.basics.github} target="_blank" rel="noopener noreferrer" className="flex items-center space-x-3 group">
                  <Github className="w-4 h-4 text-brand" />
                  <span className="text-xs font-mono text-slate-500 uppercase tracking-wider group-hover:text-blue-400 transition-colors">GitHub</span>
                </a>
              </div>
            </section>

            {/* EXPERIENCE */}
            <section id="experience" className="scroll-mt-32">
              <div className="flex items-end justify-between mb-20">
                <div>
                  <h2 className="text-xs font-bold uppercase tracking-[0.5em] text-blue-400 mb-2">Work History</h2>
                  <h3 className="text-5xl md:text-6xl font-display font-extrabold text-white tracking-tighter">Experience</h3>
                </div>
              </div>

              <div className="space-y-12">
                {resumeData.experience.map((exp, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="relative"
                  >
                    <div className="grid md:grid-cols-[240px_1fr] gap-8 group">
                      <div className="pt-2">
                        <div className="flex items-center gap-3 mb-2">
                          <div className="w-3 h-3 rounded-full bg-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.5)]" />
                          <span className="text-sm font-bold text-blue-400 uppercase tracking-widest">{exp.dates}</span>
                        </div>
                        <div className="text-xs text-slate-500 uppercase tracking-widest font-medium">{exp.location}</div>
                      </div>

                      <div className="glass p-10 rounded-3xl group-hover:bg-white/[0.08] transition-all duration-500 relative overflow-hidden backdrop-blur-3xl shadow-2xl">
                        <h4 className="text-3xl font-display font-extrabold text-white mb-2">{exp.role}</h4>
                        <div className="text-purple-400 font-bold text-sm uppercase tracking-widest mb-8">{exp.company}</div>

                        <ul className="space-y-5">
                          {exp.bullets.map((bullet, i) => (
                            <li key={i} className="flex space-x-4 items-start text-slate-300 leading-relaxed font-normal">
                              <div className="w-2 h-2 rounded-full bg-blue-500 mt-2 flex-shrink-0" />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>

                        <div className="mt-10 pt-8 border-t border-white/5 flex flex-wrap gap-3">
                          {exp.tags.map((tag, i) => (
                            <span key={i} className="px-4 py-2 rounded-xl bg-blue-500/10 border border-blue-500/20 text-xs font-bold text-blue-300">
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </section>

            {/* PROJECTS */}
            <section id="projects" className="scroll-mt-32">
              <div className="mb-20">
                <h2 className="text-xs font-bold uppercase tracking-[0.5em] text-emerald-400 mb-2">End-to-End Builds</h2>
                <h3 className="text-5xl md:text-6xl font-display font-extrabold text-white tracking-tighter">Projects</h3>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                {resumeData.projects.map((proj, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="glass p-10 rounded-3xl flex flex-col gap-6 hover:bg-white/[0.08] transition-all duration-500 group"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="p-3 bg-emerald-500/10 rounded-xl border border-emerald-500/20">
                        <FolderGit2 className="w-6 h-6 text-emerald-400" />
                      </div>
                      <a
                        href={proj.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-xs font-bold text-slate-500 hover:text-emerald-400 transition-colors uppercase tracking-widest"
                      >
                        <Github className="w-4 h-4" />
                        GitHub
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>

                    <div>
                      <h4 className="text-2xl font-display font-extrabold text-white mb-3">{proj.title}</h4>
                      <p className="text-slate-400 text-sm leading-relaxed">{proj.summary}</p>
                    </div>

                    <ul className="space-y-3">
                      {proj.bullets.map((b, i) => (
                        <li key={i} className="flex space-x-3 items-start text-slate-300 text-sm leading-relaxed">
                          <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-2 flex-shrink-0" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="pt-4 border-t border-white/5 flex flex-wrap gap-2">
                      {proj.stack.map((s, i) => (
                        <span key={i} className="px-3 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-xs font-bold text-emerald-300">
                          {s}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            </section>

            {/* SKILLS */}
            <section id="skills" className="scroll-mt-32">
              <div className="mb-16">
                <h2 className="text-xs font-bold uppercase tracking-[0.5em] text-blue-400/60 mb-2">Core Competencies</h2>
                <h3 className="text-5xl md:text-6xl font-display font-extrabold text-white tracking-tighter">Skills</h3>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                {resumeData.skills.map((skillGroup, idx) => (
                  <div key={idx} className="space-y-4">
                    <div className="flex items-center space-x-3">
                      <div className="p-2 bg-blue-500/10 rounded-lg">
                        <Code2 className="w-4 h-4 text-blue-400" />
                      </div>
                      <h4 className="text-sm font-display font-bold text-white uppercase tracking-wider">{skillGroup.category}</h4>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {skillGroup.items.map((skill, i) => (
                        <motion.div
                          key={i}
                          whileHover={{ scale: 1.05, y: -2 }}
                          className="px-4 py-2 glass rounded-xl text-xs font-bold text-slate-300 uppercase tracking-widest border border-white/5 hover:border-blue-500/40 hover:text-blue-400 transition-all flex items-center space-x-2"
                        >
                          <div className="w-1.5 h-1.5 rounded-full bg-blue-400" />
                          <span>{skill}</span>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* EDUCATION */}
            <section id="education" className="scroll-mt-32">
              <div className="mb-16">
                <h2 className="text-xs font-bold uppercase tracking-[0.5em] text-pink-400/60 mb-2">Learning Path</h2>
                <h3 className="text-5xl md:text-6xl font-display font-extrabold text-white tracking-tighter">Education</h3>
              </div>

              <div className="space-y-6">
                {resumeData.education.map((edu, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, scale: 0.98 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="glass p-10 rounded-3xl flex flex-col md:flex-row md:items-center justify-between gap-8 hover:bg-white/[0.08] transition-colors"
                  >
                    <div className="flex items-center space-x-6">
                      <div className="w-16 h-16 rounded-2xl bg-pink-500/10 flex items-center justify-center border border-pink-500/20 shadow-lg shadow-pink-500/10">
                        <GraduationCap className="w-8 h-8 text-pink-400" />
                      </div>
                      <div>
                        <h4 className="text-2xl font-display font-extrabold text-white">{edu.institution}</h4>
                        <p className="text-sm font-bold text-slate-400 mt-1">{edu.degree}</p>
                        <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mt-1">{edu.dates} · {edu.location}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </section>

            {/* CERTIFICATIONS */}
            <section id="certifications" className="scroll-mt-32">
              <div className="mb-16">
                <h2 className="text-xs font-bold uppercase tracking-[0.5em] text-yellow-400/60 mb-2">Credentials</h2>
                <h3 className="text-5xl md:text-6xl font-display font-extrabold text-white tracking-tighter">Certifications</h3>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                {resumeData.certifications.map((group, idx) => {
                  const c = CERT_COLORS[group.color] ?? 'blue';
                  return (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      className="glass p-8 rounded-3xl hover:bg-white/[0.08] transition-all duration-500"
                    >
                      <div className="flex items-center gap-3 mb-6">
                        <div className={`p-2 bg-${c}-500/10 rounded-lg border border-${c}-500/20`}>
                          <Award className={`w-5 h-5 text-${c}-400`} />
                        </div>
                        <h4 className={`text-sm font-bold text-${c}-400 uppercase tracking-widest`}>{group.category}</h4>
                      </div>
                      <ul className="space-y-4">
                        {group.items.map((cert, i) => (
                          <li key={i} className="flex items-start gap-3">
                            <BadgeCheck className={`w-4 h-4 text-${c}-400 mt-0.5 flex-shrink-0`} />
                            <div>
                              <span className="text-sm text-slate-200 font-medium">{cert.name}</span>
                              <span className="text-xs text-slate-500 ml-2">{cert.issuer}{cert.date ? ` · ${cert.date}` : ''}</span>
                            </div>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  );
                })}
              </div>
            </section>

          </main>

          {/* Footer */}
          <footer className="py-24 border-t border-white/10 bg-black/40 backdrop-blur-3xl relative z-10 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-t from-blue-500/5 to-transparent pointer-events-none" />
            <div className="container mx-auto px-10 max-w-7xl">
              <div className="grid md:grid-cols-2 gap-20 items-center">
                <div>
                  <h2 className="text-4xl md:text-5xl font-display font-extrabold text-white mb-6 tracking-tighter">
                    Let's turn data into <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400">decisions</span>.
                  </h2>
                  <p className="text-slate-400 font-light text-lg mb-10 max-w-md">
                    Open to Data Analyst, BI, and Data Engineering internships and roles — Delhi NCR (on-site / hybrid) or remote.
                  </p>
                  <div className="flex space-x-4">
                    <a href={`mailto:${resumeData.basics.email}`} className="p-4 rounded-full bg-white/5 border border-white/10 text-slate-300 hover:text-blue-400 hover:border-blue-500/50 transition-all">
                      <Mail className="w-6 h-6" />
                    </a>
                    <a href={resumeData.basics.linkedin} target="_blank" rel="noopener noreferrer" className="p-4 rounded-full bg-white/5 border border-white/10 text-slate-300 hover:text-blue-400 hover:border-blue-500/50 transition-all">
                      <Linkedin className="w-6 h-6" />
                    </a>
                    <a href={resumeData.basics.github} target="_blank" rel="noopener noreferrer" className="p-4 rounded-full bg-white/5 border border-white/10 text-slate-300 hover:text-blue-400 hover:border-blue-500/50 transition-all">
                      <Github className="w-6 h-6" />
                    </a>
                  </div>
                </div>

                <div className="glass p-10 rounded-[32px] text-center shadow-2xl relative">
                  <div className="text-xs font-bold text-blue-500 mb-6 uppercase tracking-[0.5em]">Official Portfolio Access</div>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleDownloadCV}
                    className="w-full bg-blue-600 hover:bg-blue-500 text-white font-extrabold py-6 rounded-2xl flex items-center justify-center space-x-3 group transition-all shadow-xl shadow-blue-600/30"
                  >
                    <Download className="w-6 h-6" />
                    <span className="text-xl tracking-tight">Download Full CV</span>
                  </motion.button>
                  <div className="mt-6 text-[10px] text-slate-500 uppercase tracking-widest font-bold">Latest Version // 2026</div>
                </div>
              </div>

              <div className="mt-32 pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
                <div className="text-sm font-medium text-slate-600 uppercase tracking-widest">© 2026 Aashima Sadana. Portfolio.</div>
                <div className="flex items-center gap-8">
                  {['React', 'Framer Motion', 'Tailwind CSS'].map((tech, i) => (
                    <div key={i} className="text-xs font-bold text-slate-600 uppercase tracking-widest flex items-center gap-2">
                      <div className={`w-1.5 h-1.5 rounded-full ${i === 0 ? 'bg-blue-500' : i === 1 ? 'bg-purple-500' : 'bg-pink-500'}`} />
                      {tech}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </footer>
        </>
      )}
    </div>
  );
}
