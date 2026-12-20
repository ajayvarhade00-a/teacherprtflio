import { useState } from 'react';
import { useProfile } from '../context/ProfileContext';
import { IMAGES } from '../data/professorData';
import PageHeader from '../components/PageHeader';
import SafeImage from '../components/SafeImage';

type AchievementFilter = 'All' | 'Award' | 'Certification' | 'Milestone';
const FILTERS: AchievementFilter[] = ['All', 'Award', 'Certification', 'Milestone'];

export default function AchievementsPage() {
  const { profile } = useProfile();
  const [filter, setFilter] = useState<AchievementFilter>('All');

  const items =
    filter === 'All'
      ? profile.achievements
      : profile.achievements.filter((a) => a.category === filter);

  return (
    <div>
      <PageHeader
        kicker="Achievements"
        title="Awards, certifications, and milestones"
        description="Structured recognition ledger for verified academic honors, teaching distinctions, credentials, and career milestones."
      />

      <section className="py-14 md:py-20">
        <div className="max-w-6xl mx-auto px-6 space-y-12">
          {/* Banner Visual */}
          <div className="relative rounded-2xl overflow-hidden aspect-[21/7] solid-surface">
            <SafeImage
              src={IMAGES.keynote}
              alt="Modern university auditorium prepared for academic symposium"
              className="w-full h-full object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#03060E]/85 via-[#03060E]/35 to-transparent"
            />
            <div className="absolute inset-x-0 bottom-0 p-6 md:p-8 text-white">
              <p className="text-xs text-cyan-300 font-medium mb-1">Archival Ledger</p>
              <p className="text-lg md:text-xl font-semibold">
                Every entry below is an editable placeholder awaiting verified citation details.
              </p>
            </div>
          </div>

          {/* Filter Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4">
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
              {items.length} {items.length === 1 ? 'record' : 'records'}
            </p>
          </div>

          {/* Hairline Ledger List */}
          <div className="divide-y divide-slate-200 dark:divide-blue-500/15 border-y border-slate-200 dark:border-blue-500/15">
            {items.map((item) => (
              <div
                key={item.id}
                className="py-7 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-baseline"
              >
                <div className="md:col-span-2 flex md:flex-col gap-2 md:gap-1">
                  <span className="font-mono text-sm font-medium tabular-nums text-blue-700 dark:text-cyan-400">
                    {item.year}
                  </span>
                  <span className="text-xs text-slate-500 dark:text-slate-400">
                    {item.category}
                  </span>
                </div>
                <div className="md:col-span-5 space-y-1">
                  <h2 className="text-lg md:text-xl font-semibold text-slate-900 dark:text-white">
                    {item.title}
                  </h2>
                  <p className="text-sm text-slate-600 dark:text-slate-300">{item.issuer}</p>
                </div>
                <div className="md:col-span-5 space-y-2">
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {item.description}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 font-mono">
                    Ref: {item.reference}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
