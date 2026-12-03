import { useMemo, type CSSProperties } from 'react';
import { useReducedMotion } from 'framer-motion';

const PETAL_COLORS = ['#E9B7B1', '#F4D6D2', '#C9798F', '#DEC08A', '#FBEDEA'];

interface Props {
  count?: number;
  className?: string;
}

/** Fewer particles on phones keeps scrolling buttery on low-end devices. */
function isSmallScreen() {
  return typeof window !== 'undefined' && window.innerWidth < 640;
}

/** Floating rose petals — pure CSS animation so it stays smooth on low-end phones. */
export function Petals({ count = 18, className }: Props) {
  const reduce = useReducedMotion();
  const petals = useMemo(
    () =>
      Array.from({ length: isSmallScreen() ? Math.ceil(count * 0.55) : count }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        size: 10 + Math.random() * 14,
        dur: 11 + Math.random() * 12,
        delay: -Math.random() * 20,
        drift: (Math.random() - 0.5) * 220,
        spin: (Math.random() > 0.5 ? 1 : -1) * (180 + Math.random() * 540),
        color: PETAL_COLORS[i % PETAL_COLORS.length],
      })),
    [count],
  );

  if (reduce) return null;

  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className ?? ''}`} aria-hidden="true">
      {petals.map((p) => (
        <span
          key={p.id}
          className="absolute top-0 block animate-fall will-change-transform"
          style={
            {
              left: `${p.left}%`,
              width: p.size,
              height: p.size * 0.8,
              '--dur': `${p.dur}s`,
              '--delay': `${p.delay}s`,
              '--drift': `${p.drift}px`,
              '--spin': `${p.spin}deg`,
            } as CSSProperties
          }
        >
          <svg viewBox="0 0 20 16" className="h-full w-full drop-shadow-sm">
            <path d="M10 15C3 12 0 7 2 3s7-3 8 1c1-4 6-5 8-1s-1 9-8 12z" fill={p.color} opacity="0.85" />
          </svg>
        </span>
      ))}
    </div>
  );
}

/** Twinkling golden sparkles. */
export function Sparkles({ count = 28, className }: Props) {
  const reduce = useReducedMotion();
  const dots = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        top: Math.random() * 100,
        size: 2 + Math.random() * 5,
        dur: 2.5 + Math.random() * 3,
        delay: -Math.random() * 5,
      })),
    [count],
  );

  if (reduce) return null;

  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className ?? ''}`} aria-hidden="true">
      {dots.map((d) => (
        <span
          key={d.id}
          className="absolute animate-twinkle"
          style={
            {
              left: `${d.left}%`,
              top: `${d.top}%`,
              width: d.size * 2,
              height: d.size * 2,
              '--dur': `${d.dur}s`,
              '--delay': `${d.delay}s`,
            } as CSSProperties
          }
        >
          <svg viewBox="0 0 10 10" className="h-full w-full">
            <path d="M5 0l1.1 3.9L10 5 6.1 6.1 5 10 3.9 6.1 0 5l3.9-1.1z" fill="#F6ECD9" />
          </svg>
        </span>
      ))}
    </div>
  );
}
