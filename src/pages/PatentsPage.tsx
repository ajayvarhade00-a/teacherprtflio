import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, X } from 'lucide-react';
import { useProfile } from '../context/ProfileContext';
import { PatentItem } from '../data/professorData';
import PageHeader from '../components/PageHeader';
import SafeImage from '../components/SafeImage';

type PatentFilter = 'All' | 'Patent' | 'Innovation Project';
const FILTERS: PatentFilter[] = ['All', 'Patent', 'Innovation Project'];

export default function PatentsPage() {
  const { profile } = useProfile();
  const [filter, setFilter] = useState<PatentFilter>('All');
  const [selected, setSelected] = useState<PatentItem | null>(null);

  const items =
    filter === 'All' ? profile.patents : profile.patents.filter((p) => p.category === filter);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <div>
      <PageHeader
        kicker="Patents & Innovation"
        title="Intellectual property and applied prototypes"
        description="A structured portfolio reserved for publicly disclosable patents, technology transfers, and laboratory innovation projects."
      />

      <section className="py-14 md:py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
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
            <p className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
              {items.length} {items.length === 1 ? 'entry' : 'entries'}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {items.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelected(item)}
                className="group text-left rounded-2xl overflow-hidden solid-surface hover:border-blue-500/40 dark:hover:border-cyan-400/35 transition-colors flex flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              >
                {item.image && (
                  <div className="w-full aspect-[16/10] overflow-hidden bg-slate-200 dark:bg-[#081226]">
                    <SafeImage
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                )}
                <div className="p-6 flex-1 flex flex-col justify-between gap-5 w-full">
                  <div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mb-2">
                      <span>{item.category}</span>
                      <span className="mx-2" aria-hidden="true">
                        ·
                      </span>
                      <span className="font-mono tabular-nums">{item.year}</span>
                    </p>
                    <h2 className="text-lg font-semibold text-slate-900 dark:text-white group-hover:text-blue-700 dark:group-hover:text-cyan-300 transition-colors leading-snug">
                      {item.title}
                    </h2>
                    <p className="mt-2 font-mono text-xs text-blue-700 dark:text-cyan-400">
                      {item.referenceNumber}
                    </p>
                    <p className="mt-3 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {item.summary}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-200/70 dark:border-white/8 flex items-center justify-between text-xs">
                    <span className="text-slate-500 dark:text-slate-400">{item.status}</span>
                    <span className="inline-flex items-center gap-1 text-blue-700 dark:text-cyan-400 font-medium">
                      Details
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Patent / Project Detail Modal */}
      <AnimatePresence>
        {selected && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelected(null)}
              className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs"
            />
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
              <motion.div
                role="dialog"
                aria-modal="true"
                aria-label={selected.title}
                initial={{ opacity: 0, scale: 0.96, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97, y: 8 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="pointer-events-auto w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white dark:bg-[#070E1D] border border-slate-200 dark:border-blue-500/25 shadow-2xl p-6 md:p-8 space-y-5"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs text-blue-700 dark:text-cyan-400 font-medium mb-2">
                      {selected.category} <span aria-hidden="true">·</span> {selected.year}{' '}
                      <span aria-hidden="true">·</span> {selected.status}
                    </p>
                    <h2 className="text-xl md:text-2xl font-semibold text-slate-900 dark:text-white leading-snug">
                      {selected.title}
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelected(null)}
                    aria-label="Close modal"
                    className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-white/5"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {selected.summary}
                </p>

                <dl className="space-y-4 pt-4 border-t border-slate-200 dark:border-white/10 text-sm">
                  <div>
                    <dt className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                      Reference Number
                    </dt>
                    <dd className="mt-1 font-mono text-slate-800 dark:text-cyan-200">
                      {selected.referenceNumber}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                      Inventors / Team
                    </dt>
                    <dd className="mt-1 text-slate-700 dark:text-slate-200">
                      {selected.inventors}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                      Technical Scope
                    </dt>
                    <dd className="mt-1 text-slate-600 dark:text-slate-300 leading-relaxed">
                      {selected.technicalScope}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                      Application Domain
                    </dt>
                    <dd className="mt-1 text-slate-600 dark:text-slate-300">
                      {selected.applicationDomain}
                    </dd>
                  </div>
                </dl>
              </motion.div>
            </div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
