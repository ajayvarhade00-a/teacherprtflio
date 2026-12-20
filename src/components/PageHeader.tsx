import { motion } from 'framer-motion';

interface PageHeaderProps {
  kicker: string;
  title: string;
  description: string;
}

export default function PageHeader({ kicker, title, description }: PageHeaderProps) {
  return (
    <motion.header
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className="pt-28 pb-12 md:pt-36 md:pb-16 border-b border-slate-200/80 dark:border-blue-500/15"
    >
      <div className="max-w-6xl mx-auto px-6">
        <p className="text-sm font-medium text-blue-700 dark:text-cyan-400 mb-4 tracking-wide">
          {kicker}
        </p>
        <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold tracking-tight text-slate-900 dark:text-white leading-[1.08] max-w-3xl">
          {title}
        </h1>
        <p className="mt-5 text-base md:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
          {description}
        </p>
      </div>
    </motion.header>
  );
}
