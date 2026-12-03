import { motion } from 'framer-motion';
import type { ReactNode } from 'react';
import { cn } from '../../lib/utils';

interface Props {
  eyebrow: string;
  title: ReactNode;
  subtitle?: ReactNode;
  light?: boolean;
  id?: string;
}

export function SectionHeading({ eyebrow, title, subtitle, light, id }: Props) {
  return (
    <motion.header
      className="mx-auto mb-10 max-w-3xl text-center sm:mb-14 md:mb-20"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
    >
      <p className="eyebrow">{eyebrow}</p>
      <Ornament className="mx-auto my-3 !w-28 sm:my-5 sm:!w-40" />
      <h2
        id={id}
        className={cn(
          'font-display text-[2.1rem] font-semibold leading-[1.08] sm:text-5xl md:text-6xl',
          light ? 'text-ivory-100' : 'text-wine-800',
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p className={cn('mx-auto mt-4 max-w-xl text-[0.95rem] leading-relaxed sm:mt-5 sm:text-base md:text-lg', light ? 'text-ivory-200/80' : 'text-wine-900/70')}>
          {subtitle}
        </p>
      )}
    </motion.header>
  );
}

export function Ornament({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 160 16" className={cn('h-4 w-40 text-gold-400', className)} aria-hidden="true">
      <path d="M0 8h62M98 8h62" stroke="currentColor" strokeWidth="1" />
      <path d="M80 1l7 7-7 7-7-7z" fill="none" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="80" cy="8" r="2" fill="currentColor" />
      <circle cx="66" cy="8" r="1.4" fill="currentColor" />
      <circle cx="94" cy="8" r="1.4" fill="currentColor" />
    </svg>
  );
}
