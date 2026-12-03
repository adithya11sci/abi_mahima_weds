import type { CSSProperties } from 'react';
import { cn } from '../../lib/utils';

/** A clay diya with a flickering flame and soft glow. */
export function Diya({ className, delay = 0 }: { className?: string; delay?: number }) {
  return (
    <div className={cn('relative h-14 w-16', className)} aria-hidden="true">
      <div
        className="absolute left-1/2 top-0 h-12 w-12 -translate-x-1/2 animate-glow rounded-full bg-amber-300/50 blur-xl"
        style={{ '--delay': `${delay}s` } as CSSProperties}
      />
      <svg viewBox="0 0 64 56" className="relative h-full w-full">
        <g
          className="animate-flicker"
          style={{ '--delay': `${delay}s`, transformBox: 'fill-box', transformOrigin: '50% 100%' } as CSSProperties}
        >
          <path d="M32 4 C40 16 40 24 32 30 C24 24 24 16 32 4z" fill="#F59E0B" />
          <path d="M32 12 C36 19 36 24 32 28 C28 24 28 19 32 12z" fill="#FEF3C7" />
        </g>
        <path d="M6 32 Q32 30 58 32 Q54 50 32 52 Q10 50 6 32z" fill="#9A3412" />
        <path d="M6 32 Q32 36 58 32" fill="none" stroke="#FDBA74" strokeWidth="2" />
        <path d="M14 40 Q32 46 50 40" fill="none" stroke="#FBBF24" strokeWidth="1.5" strokeDasharray="3 3" />
      </svg>
    </div>
  );
}

export function DiyaRow({ count = 3, className }: { count?: number; className?: string }) {
  return (
    <div className={cn('flex items-end justify-center gap-4 sm:gap-8', className)}>
      {Array.from({ length: count }).map((_, i) => (
        <Diya key={i} delay={-i * 0.45} className={i === Math.floor(count / 2) ? 'scale-110' : 'scale-90'} />
      ))}
    </div>
  );
}
