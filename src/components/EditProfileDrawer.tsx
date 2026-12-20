import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, RotateCcw, X } from 'lucide-react';
import { useProfile } from '../context/ProfileContext';

export default function EditProfileDrawer() {
  const { profile, updateProfile, updateStatValue, resetProfile, editorOpen, setEditorOpen } =
    useProfile();
  const [exported, setExported] = useState(false);

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(profile, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'professor-portfolio-data.json';
    a.click();
    URL.revokeObjectURL(url);
    setExported(true);
    window.setTimeout(() => setExported(false), 2000);
  };

  return (
    <AnimatePresence>
      {editorOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setEditorOpen(false)}
            className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs"
          />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Edit Professor Profile"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            className="fixed right-0 top-0 bottom-0 z-50 w-full max-w-md bg-white dark:bg-[#070E1D] border-l border-slate-200 dark:border-blue-500/20 shadow-2xl flex flex-col"
          >
            <div className="flex items-center justify-between px-6 py-5 border-b border-slate-200 dark:border-blue-500/15">
              <div>
                <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
                  Edit Profile Details
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Changes save locally in your browser
                </p>
              </div>
              <button
                type="button"
                onClick={() => setEditorOpen(false)}
                aria-label="Close editor"
                className="p-2 rounded-lg text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/5 transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-6 space-y-5">
              <div className="space-y-4">
                <label className="block">
                  <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
                    Header Wordmark
                  </span>
                  <input
                    type="text"
                    value={profile.wordmark}
                    onChange={(e) => updateProfile({ wordmark: e.target.value })}
                    className="mt-1.5 w-full rounded-lg border border-slate-300 dark:border-blue-500/25 bg-slate-50 dark:bg-[#0B152B] px-3.5 py-2.5 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </label>

                <label className="block">
                  <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
                    Full Name
                  </span>
                  <input
                    type="text"
                    value={profile.fullName}
                    onChange={(e) => updateProfile({ fullName: e.target.value })}
                    className="mt-1.5 w-full rounded-lg border border-slate-300 dark:border-blue-500/25 bg-slate-50 dark:bg-[#0B152B] px-3.5 py-2.5 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </label>

                <label className="block">
                  <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
                    Designation / Title
                  </span>
                  <input
                    type="text"
                    value={profile.designation}
                    onChange={(e) => updateProfile({ designation: e.target.value })}
                    className="mt-1.5 w-full rounded-lg border border-slate-300 dark:border-blue-500/25 bg-slate-50 dark:bg-[#0B152B] px-3.5 py-2.5 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </label>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="block">
                    <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
                      Department
                    </span>
                    <input
                      type="text"
                      value={profile.department}
                      onChange={(e) => updateProfile({ department: e.target.value })}
                      className="mt-1.5 w-full rounded-lg border border-slate-300 dark:border-blue-500/25 bg-slate-50 dark:bg-[#0B152B] px-3.5 py-2.5 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </label>
                  <label className="block">
                    <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
                      Institution
                    </span>
                    <input
                      type="text"
                      value={profile.institution}
                      onChange={(e) => updateProfile({ institution: e.target.value })}
                      className="mt-1.5 w-full rounded-lg border border-slate-300 dark:border-blue-500/25 bg-slate-50 dark:bg-[#0B152B] px-3.5 py-2.5 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </label>
                </div>

                <label className="block">
                  <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
                    Institutional Email
                  </span>
                  <input
                    type="email"
                    value={profile.email}
                    onChange={(e) => updateProfile({ email: e.target.value })}
                    className="mt-1.5 w-full rounded-lg border border-slate-300 dark:border-blue-500/25 bg-slate-50 dark:bg-[#0B152B] px-3.5 py-2.5 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </label>

                <label className="block">
                  <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
                    Hero Summary
                  </span>
                  <textarea
                    rows={3}
                    value={profile.heroSummary}
                    onChange={(e) => updateProfile({ heroSummary: e.target.value })}
                    className="mt-1.5 w-full rounded-lg border border-slate-300 dark:border-blue-500/25 bg-slate-50 dark:bg-[#0B152B] px-3.5 py-2.5 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </label>
              </div>

              <div className="pt-4 border-t border-slate-200 dark:border-blue-500/15">
                <h3 className="text-xs font-semibold text-slate-800 dark:text-slate-200 mb-3">
                  Verified Statistics
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  {profile.stats.map((stat) => (
                    <label key={stat.id} className="block">
                      <span className="text-xs text-slate-500 dark:text-slate-400">{stat.label}</span>
                      <input
                        type="number"
                        min={0}
                        value={stat.value}
                        onChange={(e) => updateStatValue(stat.id, Number(e.target.value))}
                        className="mt-1 w-full rounded-lg border border-slate-300 dark:border-blue-500/25 bg-slate-50 dark:bg-[#0B152B] px-3 py-2 text-sm font-mono tabular-nums text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </label>
                  ))}
                </div>
              </div>

              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed pt-2">
                To edit publications, patents, timeline entries, or gallery items in code, modify{' '}
                <code className="font-mono text-slate-700 dark:text-cyan-300">
                  src/data/professorData.ts
                </code>{' '}
                before deploying to Vercel.
              </p>
            </div>

            <div className="px-6 py-4 border-t border-slate-200 dark:border-blue-500/15 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={resetProfile}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/5 transition-colors whitespace-nowrap"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset Defaults
              </button>
              <button
                type="button"
                onClick={handleExportJson}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-medium bg-blue-600 hover:bg-blue-700 text-white transition-colors whitespace-nowrap"
              >
                <Download className="h-3.5 w-3.5" />
                {exported ? 'JSON Exported' : 'Export JSON'}
              </button>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
