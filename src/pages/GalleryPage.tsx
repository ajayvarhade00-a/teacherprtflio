import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useProfile } from '../context/ProfileContext';
import { GalleryItem } from '../data/professorData';
import PageHeader from '../components/PageHeader';
import SafeImage from '../components/SafeImage';

type GalleryCategory = 'All' | GalleryItem['category'];
const CATEGORIES: GalleryCategory[] = ['All', 'Laboratory', 'Conferences', 'Campus', 'Lectures'];

export default function GalleryPage() {
  const { profile } = useProfile();
  const [category, setCategory] = useState<GalleryCategory>('All');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const items =
    category === 'All'
      ? profile.gallery
      : profile.gallery.filter((item) => item.category === category);

  useEffect(() => {
    setActiveIndex(null);
  }, [category]);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight') setActiveIndex((prev) => (prev === null ? null : (prev + 1) % items.length));
      if (e.key === 'ArrowLeft')
        setActiveIndex((prev) => (prev === null ? null : (prev - 1 + items.length) % items.length));
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, items.length]);

  const activeItem = activeIndex !== null ? items[activeIndex] : null;

  return (
    <div>
      <PageHeader
        kicker="Gallery"
        title="Visual archive of research and campus life"
        description="Filter photography placeholders by category and select any frame to launch the full-screen viewer."
      />

      <section className="py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
            <div className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-slate-200/70 dark:bg-[#0A1326] border border-slate-200 dark:border-blue-500/15">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap ${
                    category === cat
                      ? 'bg-white dark:bg-blue-600 text-slate-900 dark:text-white shadow-sm'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <p className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
              {items.length} {items.length === 1 ? 'photograph' : 'photographs'}
            </p>
          </div>

          {/* Responsive Masonry Columns */}
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
            {items.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className="group break-inside-avoid block w-full text-left rounded-2xl overflow-hidden solid-surface hover:border-blue-500/45 dark:hover:border-cyan-400/35 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              >
                <div
                  className={`w-full overflow-hidden bg-slate-200 dark:bg-[#081226] ${
                    item.aspect === 'portrait'
                      ? 'aspect-[3/4]'
                      : item.aspect === 'wide'
                        ? 'aspect-[16/9]'
                        : 'aspect-[4/3]'
                  }`}
                >
                  <SafeImage
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-5">
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {item.category} <span aria-hidden="true">·</span> {item.date}
                  </p>
                  <h2 className="mt-1.5 text-base font-semibold text-slate-900 dark:text-white group-hover:text-blue-700 dark:group-hover:text-cyan-300 transition-colors">
                    {item.title}
                  </h2>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Full-Screen Lightbox Viewer */}
      <AnimatePresence>
        {activeItem && activeIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#02050B]/95 flex flex-col justify-between p-4 sm:p-8"
          >
            <div className="flex items-center justify-between gap-4 text-white">
              <p className="text-xs font-mono tabular-nums text-slate-400">
                {activeIndex + 1} / {items.length} <span className="mx-2">·</span>{' '}
                {activeItem.category}
              </p>
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label="Close image viewer"
                className="h-10 w-10 rounded-lg bg-white/10 hover:bg-white/20 text-white inline-flex items-center justify-center transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative flex-1 flex items-center justify-center my-4 min-h-0">
              {items.length > 1 && (
                <button
                  type="button"
                  onClick={() => setActiveIndex((activeIndex - 1 + items.length) % items.length)}
                  aria-label="Previous image"
                  className="absolute left-0 sm:left-2 z-10 h-11 w-11 rounded-full bg-white/10 hover:bg-white/20 text-white inline-flex items-center justify-center transition-colors"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
              )}

              <motion.div
                key={activeItem.id}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="max-h-full max-w-5xl w-full flex items-center justify-center"
              >
                <SafeImage
                  src={activeItem.image}
                  alt={activeItem.title}
                  loading="eager"
                  className="max-h-[68vh] w-auto rounded-xl object-contain shadow-2xl"
                />
              </motion.div>

              {items.length > 1 && (
                <button
                  type="button"
                  onClick={() => setActiveIndex((activeIndex + 1) % items.length)}
                  aria-label="Next image"
                  className="absolute right-0 sm:right-2 z-10 h-11 w-11 rounded-full bg-white/10 hover:bg-white/20 text-white inline-flex items-center justify-center transition-colors"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              )}
            </div>

            <div className="max-w-3xl mx-auto text-center text-white space-y-1.5">
              <h3 className="text-lg font-semibold">{activeItem.title}</h3>
              <p className="text-sm text-slate-300 leading-relaxed">{activeItem.caption}</p>
              <p className="text-xs text-slate-400">
                {activeItem.location} <span aria-hidden="true">·</span> {activeItem.date}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
