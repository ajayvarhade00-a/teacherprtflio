import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { useProfile } from '../context/ProfileContext';
import { IMAGES } from '../data/professorData';
import PageHeader from '../components/PageHeader';
import SafeImage from '../components/SafeImage';

type FilterType = 'All' | 'Academic' | 'Leadership' | 'Advisory';

const FILTERS: FilterType[] = ['All', 'Academic', 'Leadership', 'Advisory'];

export default function ExperiencePage() {
  const { profile } = useProfile();
  const [filter, setFilter] = useState<FilterType>('All');
  const [expandedId, setExpandedId] = useState<string>(profile.experience[0]?.id ?? '');

  const items =
    filter === 'All'
      ? profile.experience
      : profile.experience.filter((item) => item.category === filter);

  return (
    <div>
      <PageHeader
        kicker="Experience"
        title="Career timeline, academic roles, and leadership"
        description="Explore institutional appointments, teaching assignments, committee stewardship, and advisory responsibilities."
      />

      <section className="py-14 md:py-20">
        <div className="max-w-6xl mx-auto px-6">
          {/* Segmented Interactive Filter Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-12">
            <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-slate-200/70 dark:bg-[#0A1326] border border-slate-200 dark:border-blue-500/15">
              {FILTERS.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap ${
                    filter === cat
                      ? 'bg-white dark:bg-blue-600 text-slate-900 dark:text-white shadow-sm'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
              Showing {items.length} {items.length === 1 ? 'appointment' : 'appointments'}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Interactive Expandable Timeline */}
            <div className="lg:col-span-8">
              <ol className="relative space-y-6 before:absolute before:left-[7px] before:top-4 before:bottom-4 before:w-px before:bg-slate-300 dark:before:bg-blue-500/25">
                {items.map((exp) => {
                  const isOpen = expandedId === exp.id;
                  return (
                    <li key={exp.id} className="relative pl-9">
                      <span
                        aria-hidden="true"
                        className={`absolute left-0 top-6 h-[15px] w-[15px] rounded-full border-2 transition-colors ${
                          isOpen
                            ? 'border-blue-600 bg-blue-600 dark:border-cyan-400 dark:bg-cyan-400'
                            : 'border-slate-400 dark:border-blue-400/50 bg-slate-50 dark:bg-[#03060E]'
                        }`}
                      />
                      <div className="rounded-2xl solid-surface overflow-hidden transition-colors hover:border-blue-500/35 dark:hover:border-cyan-400/30">
                        <button
                          type="button"
                          onClick={() => setExpandedId(isOpen ? '' : exp.id)}
                          aria-expanded={isOpen}
                          className="w-full text-left p-6 md:p-7 flex items-start justify-between gap-4"
                        >
                          <div>
                            <p className="text-xs text-slate-500 dark:text-slate-400 mb-2">
                              <span className="font-mono tabular-nums text-blue-700 dark:text-cyan-400">
                                {exp.period}
                              </span>
                              <span className="mx-2" aria-hidden="true">
                                ·
                              </span>
                              <span>{exp.category}</span>
                            </p>
                            <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
                              {exp.role}
                            </h2>
                            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                              {exp.institution} <span aria-hidden="true">·</span> {exp.department}
                            </p>
                          </div>
                          <ChevronDown
                            className={`h-5 w-5 shrink-0 mt-1 text-slate-400 transition-transform duration-200 ${
                              isOpen ? 'rotate-180 text-blue-600 dark:text-cyan-400' : ''
                            }`}
                          />
                        </button>

                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                              className="overflow-hidden"
                            >
                              <div className="px-6 md:px-7 pb-7 pt-2 border-t border-slate-200/70 dark:border-white/8 space-y-4">
                                <p className="text-xs text-slate-500 dark:text-slate-400">
                                  Location: {exp.location}
                                </p>
                                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                                  {exp.summary}
                                </p>
                                <div>
                                  <h3 className="text-xs font-semibold text-slate-800 dark:text-slate-200 mb-2.5">
                                    Teaching &amp; Leadership Responsibilities
                                  </h3>
                                  <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-300">
                                    {exp.responsibilities.map((resp, idx) => (
                                      <li key={idx} className="flex items-baseline gap-2.5">
                                        <span className="font-mono text-xs text-blue-600 dark:text-cyan-400">
                                          –
                                        </span>
                                        <span>{resp}</span>
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </div>

            {/* Institutional Context Column */}
            <aside className="lg:col-span-4 space-y-6">
              <div className="rounded-2xl overflow-hidden solid-surface">
                <div className="aspect-[4/3] bg-slate-200 dark:bg-[#081226]">
                  <SafeImage
                    src={IMAGES.symposium}
                    alt="Faculty seminar discussion around architectural plans"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 space-y-2">
                  <h3 className="text-base font-semibold text-slate-900 dark:text-white">
                    Service &amp; Institutional Context
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    Use this timeline to document verified appointments, visiting professorships,
                    committee leadership, and scholarly society roles.
                  </p>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
