import { motion } from 'framer-motion';
import { useProfile } from '../context/ProfileContext';
import { IMAGES } from '../data/professorData';
import PageHeader from '../components/PageHeader';
import SafeImage from '../components/SafeImage';

export default function AboutPage() {
  const { profile } = useProfile();

  return (
    <div>
      <PageHeader
        kicker="About"
        title="Biography, academic trajectory, and teaching ethos"
        description={`${profile.designation} in ${profile.department} at ${profile.institution}.`}
      />

      {/* Biography & Portrait Split */}
      <section className="py-16 md:py-20">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="aspect-[3/4] rounded-2xl overflow-hidden solid-surface">
              <SafeImage
                src={profile.portraitUrl}
                alt={`Official portrait of ${profile.fullName}`}
                className="w-full h-full object-cover object-top"
                fallbackTitle={profile.fullName}
              />
            </div>
            <p className="mt-4 text-xs text-slate-500 dark:text-slate-400">
              {profile.fullName} <span aria-hidden="true">·</span> {profile.institution}{' '}
              <span aria-hidden="true">·</span> {profile.location}
            </p>
          </motion.div>

          <div className="lg:col-span-7 space-y-6">
            <h2 className="text-2xl md:text-3xl font-semibold text-slate-900 dark:text-white tracking-tight">
              Professional Biography
            </h2>
            <div className="space-y-5 text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-[68ch]">
              {profile.biography.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <blockquote className="mt-8 rounded-2xl solid-surface p-6 md:p-8 text-lg font-medium text-slate-800 dark:text-slate-100 leading-relaxed">
              {profile.personalStatement}
              <footer className="mt-4 text-xs font-normal text-slate-500 dark:text-slate-400">
                Personal introduction statement <span aria-hidden="true">·</span> Editable in{' '}
                <code className="font-mono">src/data/professorData.ts</code>
              </footer>
            </blockquote>

            <div className="pt-6 border-t border-slate-200 dark:border-blue-500/15">
              <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-4">
                Academic Interests
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3 text-sm text-slate-600 dark:text-slate-300">
                {profile.academicInterests.map((interest, idx) => (
                  <li
                    key={idx}
                    className="py-2 border-b border-slate-200/70 dark:border-white/8 flex items-baseline gap-3"
                  >
                    <span className="font-mono text-xs tabular-nums text-blue-700 dark:text-cyan-400">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span>{interest}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Education Timeline */}
      <section className="py-16 md:py-20 border-t border-slate-200/80 dark:border-blue-500/12 bg-slate-100/50 dark:bg-[#050A16]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-4 space-y-6">
              <div>
                <p className="text-sm font-medium text-blue-700 dark:text-cyan-400 mb-2">
                  Education
                </p>
                <h2 className="text-3xl font-semibold text-slate-900 dark:text-white tracking-tight">
                  Academic formation
                </h2>
                <p className="mt-3 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  Replace each degree slot with verified institutional records, dates, and thesis
                  references.
                </p>
              </div>
              <div className="hidden lg:block aspect-[4/3] rounded-2xl overflow-hidden solid-surface">
                <SafeImage
                  src={IMAGES.campus}
                  alt="University science building facade at twilight"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-8">
              <ol className="relative space-y-8 before:absolute before:left-[7px] before:top-3 before:bottom-3 before:w-px before:bg-slate-300 dark:before:bg-blue-500/25">
                {profile.education.map((edu) => (
                  <li key={edu.id} className="relative pl-9">
                    <span
                      aria-hidden="true"
                      className="absolute left-0 top-2 h-[15px] w-[15px] rounded-full border-2 border-blue-600 dark:border-cyan-400 bg-slate-50 dark:bg-[#050A16]"
                    />
                    <div className="rounded-2xl solid-surface p-6 md:p-7">
                      <p className="text-xs font-mono tabular-nums text-blue-700 dark:text-cyan-400 mb-2">
                        {edu.period}
                      </p>
                      <h3 className="text-xl font-semibold text-slate-900 dark:text-white">
                        {edu.degree}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-slate-700 dark:text-slate-200">
                        {edu.field} <span aria-hidden="true">·</span> {edu.institution}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                        {edu.location}
                      </p>
                      <p className="mt-4 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                        {edu.thesisOrFocus}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* Teaching Philosophy */}
      <section className="py-16 md:py-20">
        <div className="max-w-6xl mx-auto px-6">
          <p className="text-sm font-medium text-blue-700 dark:text-cyan-400 mb-2">
            Pedagogy
          </p>
          <h2 className="text-3xl font-semibold text-slate-900 dark:text-white tracking-tight mb-10">
            Teaching philosophy
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {profile.teachingPhilosophy.map((pillar) => (
              <div key={pillar.id} className="rounded-2xl solid-surface p-7 flex flex-col gap-4">
                <span className="font-mono text-sm tabular-nums text-blue-700 dark:text-cyan-400">
                  {pillar.index}
                </span>
                <h3 className="text-xl font-semibold text-slate-900 dark:text-white">
                  {pillar.title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
