import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Copy, Download, ExternalLink, Quote, Search, X } from 'lucide-react';
import { useProfile } from '../context/ProfileContext';
import { PublicationItem, PublicationType } from '../data/professorData';
import PageHeader from '../components/PageHeader';

const TYPES: Array<'All' | PublicationType> = [
  'All',
  'Journal',
  'Conference',
  'Book Chapter',
  'Preprint',
];

function buildBibtex(pub: PublicationItem): string {
  const entryType =
    pub.type === 'Journal'
      ? 'article'
      : pub.type === 'Conference'
      ? 'inproceedings'
      : pub.type === 'Book Chapter'
      ? 'incollection'
      : 'misc';
  return `@${entryType}{${pub.citationKey},
  title   = {${pub.title}},
  author  = {${pub.authors}},
  year    = {${pub.year}},
  venue   = {${pub.venue}},
  doi     = {${pub.doi}}
}`;
}

export default function PublicationsPage() {
  const { profile } = useProfile();
  const [query, setQuery] = useState('');
  const [selectedYear, setSelectedYear] = useState<string>('All');
  const [selectedType, setSelectedType] = useState<'All' | PublicationType>('All');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [citationPub, setCitationPub] = useState<PublicationItem | null>(null);
  const [bibtexCopied, setBibtexCopied] = useState(false);

  const years = useMemo(() => {
    const unique = Array.from(new Set(profile.publications.map((p) => p.year))).sort((a, b) => b - a);
    return ['All', ...unique.map(String)];
  }, [profile.publications]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return profile.publications
      .filter((pub) => {
        if (selectedYear !== 'All' && String(pub.year) !== selectedYear) return false;
        if (selectedType !== 'All' && pub.type !== selectedType) return false;
        if (!q) return true;
        return (
          pub.title.toLowerCase().includes(q) ||
          pub.authors.toLowerCase().includes(q) ||
          pub.venue.toLowerCase().includes(q) ||
          pub.doi.toLowerCase().includes(q)
        );
      })
      .sort((a, b) => b.year - a.year);
  }, [profile.publications, query, selectedYear, selectedType]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setCitationPub(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleCopyDoi = async (pub: PublicationItem) => {
    try {
      await navigator.clipboard.writeText(pub.doi);
      setCopiedId(pub.id);
      window.setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // Fallback if clipboard blocked
    }
  };

  const handleCopyBibtex = async (pub: PublicationItem) => {
    try {
      await navigator.clipboard.writeText(buildBibtex(pub));
      setBibtexCopied(true);
      window.setTimeout(() => setBibtexCopied(false), 1800);
    } catch {
      // Ignore
    }
  };

  const handleExportCsv = () => {
    const headers = ['Year', 'Type', 'Title', 'Authors', 'Venue', 'DOI', 'URL'];
    const escape = (val: string | number) => `"${String(val).replace(/"/g, '""')}"`;
    const rows = filtered.map((p) =>
      [p.year, p.type, p.title, p.authors, p.venue, p.doi, p.url].map(escape).join(',')
    );
    const csv = [headers.join(','), ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'publications-list.csv';
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div>
      <PageHeader
        kicker="Publications"
        title="Searchable research publication database"
        description="Filter scholarly works by year, type, author, venue, or DOI. All entries below are editable placeholder records."
      />

      <section className="py-12 md:py-16">
        <div className="max-w-6xl mx-auto px-6">
          {/* Controls Toolbar */}
          <div className="rounded-2xl solid-surface p-5 md:p-6 mb-10 space-y-5">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search title, authors, venue, or DOI..."
                  aria-label="Search publications"
                  className="w-full rounded-lg border border-slate-300 dark:border-blue-500/25 bg-slate-50 dark:bg-[#0B152B] pl-10 pr-4 py-2.5 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <select
                value={selectedYear}
                onChange={(e) => setSelectedYear(e.target.value)}
                aria-label="Filter by year"
                className="rounded-lg border border-slate-300 dark:border-blue-500/25 bg-slate-50 dark:bg-[#0B152B] px-3.5 py-2.5 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {years.map((y) => (
                  <option key={y} value={y}>
                    {y === 'All' ? 'All years' : y}
                  </option>
                ))}
              </select>

              <button
                type="button"
                onClick={handleExportCsv}
                disabled={filtered.length === 0}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-xs font-semibold border border-slate-300 dark:border-blue-500/25 text-slate-700 dark:text-slate-200 hover:border-blue-500 hover:text-blue-700 dark:hover:text-cyan-300 disabled:opacity-50 transition-colors whitespace-nowrap"
              >
                <Download className="h-3.5 w-3.5" />
                Export CSV
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-slate-200/70 dark:border-white/8">
              <div className="flex flex-wrap gap-1.5">
                {TYPES.map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setSelectedType(type)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
                      selectedType === type
                        ? 'bg-blue-600 text-white'
                        : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-white/5'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
              <p className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
                {filtered.length} {filtered.length === 1 ? 'record' : 'records'}
              </p>
            </div>
          </div>

          {/* Publication Rows */}
          {filtered.length === 0 ? (
            <div className="rounded-2xl solid-surface py-16 px-6 text-center space-y-3">
              <p className="text-base font-medium text-slate-900 dark:text-white">
                No publications match your current filter
              </p>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Try clearing your search query or choosing a different year and publication type.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setSelectedYear('All');
                  setSelectedType('All');
                }}
                className="mt-2 inline-flex px-4 py-2 rounded-lg text-xs font-semibold bg-blue-600 text-white hover:bg-blue-700 transition-colors"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="divide-y divide-slate-200 dark:divide-blue-500/15 border-y border-slate-200 dark:border-blue-500/15">
              {filtered.map((pub) => (
                <article
                  key={pub.id}
                  className="py-7 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-start"
                >
                  <div className="lg:col-span-2 flex lg:flex-col items-baseline gap-2 lg:gap-1">
                    <span className="font-mono text-sm font-medium tabular-nums text-blue-700 dark:text-cyan-400">
                      {pub.year}
                    </span>
                    <span className="text-xs text-slate-500 dark:text-slate-400">{pub.type}</span>
                  </div>

                  <div className="lg:col-span-7 space-y-2">
                    <h2 className="text-lg md:text-xl font-semibold text-slate-900 dark:text-white leading-snug">
                      {pub.title}
                    </h2>
                    <p className="text-sm text-slate-600 dark:text-slate-300">{pub.authors}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {pub.venue} <span aria-hidden="true">·</span>{' '}
                      <span className="font-mono">DOI: {pub.doi}</span>
                    </p>
                    <p className="pt-1 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                      {pub.abstract}
                    </p>
                  </div>

                  <div className="lg:col-span-3 flex flex-wrap lg:justify-end items-center gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => handleCopyDoi(pub)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border border-slate-300 dark:border-blue-500/25 text-slate-700 dark:text-slate-200 hover:border-blue-500 transition-colors whitespace-nowrap"
                    >
                      {copiedId === pub.id ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-500" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          Copy DOI
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setBibtexCopied(false);
                        setCitationPub(pub);
                      }}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border border-slate-300 dark:border-blue-500/25 text-slate-700 dark:text-slate-200 hover:border-blue-500 transition-colors whitespace-nowrap"
                    >
                      <Quote className="h-3.5 w-3.5" />
                      Cite
                    </button>

                    <a
                      href={pub.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-blue-700 dark:text-cyan-400 hover:underline whitespace-nowrap"
                    >
                      Link
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* BibTeX Citation Modal */}
      <AnimatePresence>
        {citationPub && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setCitationPub(null)}
              className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs"
            />
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
              <motion.div
                role="dialog"
                aria-modal="true"
                aria-label="BibTeX Citation"
                initial={{ opacity: 0, scale: 0.96, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97, y: 8 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="pointer-events-auto w-full max-w-xl rounded-2xl bg-white dark:bg-[#070E1D] border border-slate-200 dark:border-blue-500/25 shadow-2xl p-6 md:p-7 space-y-5"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
                      BibTeX Citation
                    </h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                      {citationPub.title}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setCitationPub(null)}
                    aria-label="Close citation dialog"
                    className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-white/5"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <pre className="rounded-xl bg-slate-100 dark:bg-[#040914] border border-slate-200 dark:border-blue-500/15 p-4 text-xs font-mono text-slate-800 dark:text-cyan-100 overflow-x-auto leading-relaxed">
                  {buildBibtex(citationPub)}
                </pre>

                <div className="flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setCitationPub(null)}
                    className="px-4 py-2 rounded-lg text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/5"
                  >
                    Close
                  </button>
                  <button
                    type="button"
                    onClick={() => handleCopyBibtex(citationPub)}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold bg-blue-600 hover:bg-blue-700 text-white transition-colors"
                  >
                    {bibtexCopied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                    {bibtexCopied ? 'Copied' : 'Copy BibTeX'}
                  </button>
                </div>
              </motion.div>
            </div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
