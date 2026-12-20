import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, SlidersHorizontal } from 'lucide-react';
import { useProfile } from '../context/ProfileContext';
import { useTheme } from '../context/ThemeContext';
import ResearchOrb3D from '../components/ResearchOrb3D';
import MagneticButton from '../components/MagneticButton';
import AnimatedCounter from '../components/AnimatedCounter';
import SafeImage from '../components/SafeImage';

export default function HomePage() {
  const { profile, setEditorOpen } = useProfile();
  const { theme } = useTheme();
  const navigate = useNavigate();
  const [phraseIndex, setPhraseIndex] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || profile.identityPhrases.length <= 1) return;

    const timer = window.setInterval(() => {
      setPhraseIndex((prev) => (prev + 1) % profile.identityPhrases.length);
    }, 3200);
    return () => clearInterval(timer);
  }, [profile.identityPhrases.length]);

  const currentPhrase = profile.identityPhrases[phraseIndex] || profile.designation;

  return (
    <div className="relative">
      {/* FULL-SCREEN INTERACTIVE HERO */}
      <section className="relative min-h-[calc(100vh-4rem)] pt-24 pb-12 md:pt-28 md:pb-16 flex flex-col justify-center overflow-hidden">
        {/* Subtle atmospheric background */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 ambient-grid opacity-70"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-40 right-[-10%] h-[580px] w-[580px] rounded-full bg-blue-600/12 dark:bg-blue-600/18 blur-[120px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-[-8%] h-[420px] w-[420px] rounded-full bg-cyan-500/8 dark:bg-cyan-500/10 blur-[110px]"
        />

        <div className="relative z-10 max-w-7xl mx-auto w-full px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left Column: Academic Identity & Primary CTA */}
            <div className="lg:col-span-6 flex flex-col justify-center py-4 lg:py-8">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs md:text-sm font-medium text-blue-700 dark:text-cyan-400 mb-5">
                <span>{profile.honorific}</span>
                <span aria-hidden="true">·</span>
                <span className="text-slate-600 dark:text-slate-300">{profile.department}</span>
              </div>

              <h1 className="text-[clamp(2.5rem,5vw,4.25rem)] font-semibold tracking-tight text-slate-900 dark:text-white leading-[1.05]">
                {profile.fullName}
              </h1>

              <p className="mt-4 text-lg md:text-xl font-medium text-slate-700 dark:text-slate-200">
                {profile.designation}
                <span className="text-slate-400 dark:text-slate-500 mx-2">/</span>
                <span className="text-slate-600 dark:text-slate-300">{profile.institution}</span>
              </p>

              {/* Animated Academic Identity Subtitle */}
              <div className="mt-5 h-7 relative overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={phraseIndex}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    className="font-mono text-xs md:text-sm text-blue-700 dark:text-cyan-300 tracking-wide"
                  >
                    {currentPhrase}
                  </motion.p>
                </AnimatePresence>
              </div>

              <p className="mt-6 text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl">
                {profile.heroSummary}
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <MagneticButton
                  onClick={() => navigate('/research')}
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl text-sm font-semibold bg-blue-600 hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500 text-white shadow-lg shadow-blue-600/20 transition-colors whitespace-nowrap"
                >
                  Explore Portfolio
                  <ArrowRight className="h-4 w-4" />
                </MagneticButton>

                <Link
                  to="/publications"
                  className="inline-flex items-center gap-1.5 px-4 py-3 text-sm font-medium text-slate-700 dark:text-slate-200 hover:text-blue-700 dark:hover:text-cyan-300 transition-colors whitespace-nowrap"
                >
                  View Publications
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            {/* Right Column: Large Professor Portrait + Interactive 3D Research Observatory */}
            <div className="lg:col-span-6 relative min-h-[420px] sm:min-h-[500px] lg:min-h-[560px] flex items-center justify-center">
              {/* Isolated Three.js WebGL orbital sculpture (desktop only, no backdrop-filter over it) */}
              <div className="hidden md:block absolute -inset-8 lg:-inset-12 z-0 pointer-events-none opacity-90">
                <ResearchOrb3D theme={theme} />
              </div>

              {/* Editorial Portrait Frame */}
              <motion.div
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                className="relative z-10 w-full max-w-[390px] sm:max-w-[420px] aspect-[3/4] rounded-2xl overflow-hidden solid-surface shadow-2xl shadow-slate-900/20 dark:shadow-blue-950/60"
              >
                <SafeImage
                  src={profile.portraitUrl}
                  alt={`Portrait of ${profile.fullName}`}
                  loading="eager"
                  fallbackTitle={profile.fullName}
                  className="w-full h-full object-cover object-top"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#03060E]/90 via-[#03060E]/45 to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 p-5 flex items-end justify-between gap-4 text-white">
                  <div>
                    <p className="text-sm font-medium leading-tight">{profile.location}</p>
                    <p className="text-xs text-slate-300 mt-1">{profile.office}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setEditorOpen(true)}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-cyan-300 hover:text-white transition-colors whitespace-nowrap"
                  >
                    <SlidersHorizontal className="h-3.5 w-3.5" />
                    Customize
                  </button>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Full-width Academic Statistics Row directly below hero split */}
          <div className="mt-14 md:mt-16 pt-8 border-t border-slate-200 dark:border-blue-500/15 grid grid-cols-2 lg:grid-cols-4 gap-8">
            {profile.stats.map((stat) => (
              <div key={stat.id}>
                <p className="text-3xl sm:text-4xl font-semibold text-slate-900 dark:text-white tracking-tight">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </p>
                <p className="mt-1.5 text-sm font-medium text-slate-700 dark:text-slate-200">
                  {stat.label}
                </p>
                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                  {stat.unit} · {stat.timeframe}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Subtle Marquee Research Divider */}
      <div
        aria-hidden="true"
        className="overflow-hidden border-y border-slate-200/80 dark:border-blue-500/12 bg-slate-100/70 dark:bg-[#060D1C] py-3.5"
      >
        <div className="marquee-track text-xs font-mono tracking-wider text-slate-500 dark:text-slate-400">
          {Array.from({ length: 2 }).map((_, loopIdx) => (
            <div key={loopIdx} className="flex items-center gap-8 pr-8 whitespace-nowrap">
              {profile.researchDomains.map((domain, idx) => (
                <span key={`${loopIdx}-${idx}`} className="flex items-center gap-8">
                  <span>{domain}</span>
                  <span className="text-blue-600/50 dark:text-cyan-400/50">·</span>
                </span>
              ))}
              <span>Peer-Reviewed Inquiry</span>
              <span className="text-blue-600/50 dark:text-cyan-400/50">·</span>
              <span>Graduate Mentorship</span>
              <span className="text-blue-600/50 dark:text-cyan-400/50">·</span>
            </div>
          ))}
        </div>
      </div>

      {/* Selected Research Preview */}
      <section className="py-20 md:py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-sm font-medium text-blue-700 dark:text-cyan-400 mb-3">
                Research Architecture
              </p>
              <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-slate-900 dark:text-white">
                Active inquiry and laboratory programs
              </h2>
            </div>
            <Link
              to="/research"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-700 dark:text-slate-200 hover:text-blue-700 dark:hover:text-cyan-300 transition-colors whitespace-nowrap"
            >
              View all research
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6">
            {profile.researchProjects.slice(0, 3).map((project, idx) => {
              const spanClass =
                idx === 0 ? 'lg:col-span-7' : idx === 1 ? 'lg:col-span-5' : 'lg:col-span-12';
              return (
                <Link
                  key={project.id}
                  to="/research"
                  className={`${spanClass} group rounded-2xl overflow-hidden solid-surface hover:border-blue-500/40 dark:hover:border-cyan-400/35 transition-colors flex flex-col`}
                >
                  <div
                    className={`w-full overflow-hidden bg-slate-200 dark:bg-[#081226] ${
                      idx === 2 ? 'aspect-[21/8]' : 'aspect-[16/10]'
                    }`}
                  >
                    <SafeImage
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-6 md:p-7 flex-1 flex flex-col justify-between gap-4">
                    <div>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mb-2">
                        {project.domain} <span aria-hidden="true">·</span> {project.period}
                      </p>
                      <h3 className="text-xl font-semibold text-slate-900 dark:text-white group-hover:text-blue-700 dark:group-hover:text-cyan-300 transition-colors">
                        {project.title}
                      </h3>
                      <p className="mt-2.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
                        {project.summary}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-700 dark:text-cyan-400">
                      Open project overview
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Achievements & Recognition */}
      <section className="py-20 md:py-24 border-t border-slate-200/80 dark:border-blue-500/12 bg-slate-100/50 dark:bg-[#050A16]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-sm font-medium text-blue-700 dark:text-cyan-400 mb-3">
                Featured Recognition
              </p>
              <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-slate-900 dark:text-white">
                Honors, milestones, and credentials
              </h2>
            </div>
            <Link
              to="/achievements"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-700 dark:text-slate-200 hover:text-blue-700 dark:hover:text-cyan-300 transition-colors whitespace-nowrap"
            >
              Full achievements archive
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="divide-y divide-slate-200 dark:divide-blue-500/15 border-y border-slate-200 dark:border-blue-500/15">
            {profile.achievements.slice(0, 3).map((item) => (
              <div
                key={item.id}
                className="py-6 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-baseline"
              >
                <div className="md:col-span-2 text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
                  {item.year}
                </div>
                <div className="md:col-span-5">
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                    {item.category} <span aria-hidden="true">·</span> {item.issuer}
                  </p>
                </div>
                <p className="md:col-span-5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom Collaboration Callout */}
      <section className="py-20 md:py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="rounded-2xl solid-surface p-8 md:p-14 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-blue-700 dark:text-cyan-400 mb-3">
                Academic Inquiries
              </p>
              <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-slate-900 dark:text-white">
                Open to research collaborations, invited talks, and doctoral advising
              </h2>
              <p className="mt-4 text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                Reach out directly through the contact portal to discuss interdisciplinary projects,
                speaking invitations, or prospective research supervision.
              </p>
            </div>
            <div className="shrink-0">
              <MagneticButton
                onClick={() => navigate('/contact')}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl text-sm font-semibold bg-blue-600 hover:bg-blue-700 text-white transition-colors whitespace-nowrap"
              >
                Start a Conversation
                <ArrowRight className="h-4 w-4" />
              </MagneticButton>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
