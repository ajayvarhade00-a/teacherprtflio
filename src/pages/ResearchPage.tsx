import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, X } from 'lucide-react';
import { useProfile } from '../context/ProfileContext';
import { ResearchProject } from '../data/professorData';
import PageHeader from '../components/PageHeader';
import SafeImage from '../components/SafeImage';

export default function ResearchPage() {
  const { profile } = useProfile();
  const [activeDomain, setActiveDomain] = useState<string>('All');
  const [selectedProject, setSelectedProject] = useState<ResearchProject | null>(null);

  const domains = ['All', ...profile.researchDomains];
  const filteredProjects =
    activeDomain === 'All'
      ? profile.researchProjects
      : profile.researchProjects.filter((p) => p.domain === activeDomain);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleCardMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    e.currentTarget.style.transform = `perspective(900px) rotateX(${-y * 4}deg) rotateY(${x * 4}deg)`;
  };

  const handleCardLeave = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.currentTarget.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg)';
  };

  return (
    <div>
      <PageHeader
        kicker="Research"
        title="Domains, active projects, and collaborations"
        description="Select any research program below to inspect its methodology, collaborators, funding placeholder, and scholarly outcomes."
      />

      {/* Research Domains Overview */}
      <section className="py-12 md:py-16 border-b border-slate-200/80 dark:border-blue-500/12">
        <div className="max-w-6xl mx-auto px-6">
          <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-4">
            Filter by Research Domain
          </p>
          <div className="flex flex-wrap gap-2">
            {domains.map((domain) => (
              <button
                key={domain}
                type="button"
                onClick={() => setActiveDomain(domain)}
                className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
                  activeDomain === domain
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-200/70 dark:bg-[#0A1326] text-slate-700 dark:text-slate-300 hover:bg-slate-300/70 dark:hover:bg-[#112040]'
                }`}
              >
                {domain}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Research Project Cards */}
      <section className="py-14 md:py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredProjects.map((project) => (
              <button
                key={project.id}
                type="button"
                onClick={() => setSelectedProject(project)}
                onMouseMove={handleCardMove}
                onMouseLeave={handleCardLeave}
                style={{ transition: 'transform 0.18s ease-out, border-color 0.2s ease' }}
                className="group text-left rounded-2xl overflow-hidden solid-surface hover:border-blue-500/45 dark:hover:border-cyan-400/35 flex flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              >
                <div className="w-full aspect-[16/10] overflow-hidden bg-slate-200 dark:bg-[#081226]">
                  <SafeImage
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-6 md:p-7 flex-1 flex flex-col justify-between gap-5 w-full">
                  <div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mb-2">
                      {project.domain} <span aria-hidden="true">·</span> {project.period}{' '}
                      <span aria-hidden="true">·</span> {project.status}
                    </p>
                    <h2 className="text-xl font-semibold text-slate-900 dark:text-white group-hover:text-blue-700 dark:group-hover:text-cyan-300 transition-colors">
                      {project.title}
                    </h2>
                    <p className="mt-3 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {project.summary}
                    </p>
                  </div>
                  <div className="pt-4 border-t border-slate-200/70 dark:border-white/8 flex items-center justify-between text-xs font-medium">
                    <span className="text-slate-500 dark:text-slate-400">{project.role}</span>
                    <span className="inline-flex items-center gap-1.5 text-blue-700 dark:text-cyan-400">
                      Project details
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs"
            />
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 pointer-events-none">
              <motion.div
                role="dialog"
                aria-modal="true"
                aria-label={selectedProject.title}
                initial={{ opacity: 0, scale: 0.96, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97, y: 8 }}
                transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                className="pointer-events-auto w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white dark:bg-[#070E1D] border border-slate-200 dark:border-blue-500/25 shadow-2xl"
              >
                <div className="relative aspect-[16/8] w-full bg-slate-200 dark:bg-[#0A1326]">
                  <SafeImage
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    className="w-full h-full object-cover"
                  />
                  <button
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    aria-label="Close project details"
                    className="absolute top-4 right-4 h-9 w-9 rounded-lg bg-slate-950/75 text-white hover:bg-slate-950 inline-flex items-center justify-center transition-colors"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <div className="p-6 md:p-8 space-y-6">
                  <div>
                    <p className="text-xs text-blue-700 dark:text-cyan-400 font-medium mb-2">
                      {selectedProject.domain} <span aria-hidden="true">·</span>{' '}
                      {selectedProject.period} <span aria-hidden="true">·</span>{' '}
                      {selectedProject.status}
                    </p>
                    <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">
                      {selectedProject.title}
                    </h2>
                    <p className="mt-3 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {selectedProject.summary}
                    </p>
                  </div>

                  <dl className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-5 border-t border-slate-200 dark:border-white/10 text-sm">
                    <div>
                      <dt className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                        Role
                      </dt>
                      <dd className="mt-1 text-slate-800 dark:text-slate-200">
                        {selectedProject.role}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                        Funding
                      </dt>
                      <dd className="mt-1 text-slate-800 dark:text-slate-200">
                        {selectedProject.fundingSource}
                      </dd>
                    </div>
                    <div className="sm:col-span-2">
                      <dt className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                        Methodology
                      </dt>
                      <dd className="mt-1 text-slate-600 dark:text-slate-300 leading-relaxed">
                        {selectedProject.methodology}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                        Collaborators
                      </dt>
                      <dd className="mt-1 text-slate-600 dark:text-slate-300">
                        {selectedProject.collaborators}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                        Outcomes
                      </dt>
                      <dd className="mt-1 text-slate-600 dark:text-slate-300">
                        {selectedProject.outcomes}
                      </dd>
                    </div>
                  </dl>
                </div>
              </motion.div>
            </div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
