import type { CSSProperties } from 'react';
import { cn } from '../../lib/utils';

const ORANGE = ['#F97316', '#F59E0B', '#FBBF24'];

function Marigold({ cy, color }: { cy: number; color: string }) {
  return (
    <g>
      <circle cx="10" cy={cy} r="6.5" fill={color} />
      <circle cx="10" cy={cy} r="6.5" fill="none" stroke="#C2410C" strokeWidth="1.6" strokeDasharray="2 1.6" opacity="0.7" />
      <circle cx="10" cy={cy} r="2.4" fill="#FDE68A" />
    </g>
  );
}

/** One hanging strand of marigolds ending in a mango leaf, gently swaying. */
function Strand({ flowers, delay, offset }: { flowers: number; delay: number; offset: number }) {
  const height = flowers * 13 + 22;
  return (
    <svg
      viewBox={`0 0 20 ${height}`}
      width="20"
      height={height}
      className="origin-top animate-sway"
      style={{ '--delay': `${delay}s` } as CSSProperties}
    >
      <line x1="10" y1="0" x2="10" y2={height - 18} stroke="#B45309" strokeWidth="1" />
      {Array.from({ length: flowers }).map((_, i) => (
        <Marigold key={i} cy={8 + i * 13} color={ORANGE[(i + offset) % ORANGE.length]} />
      ))}
      <path d={`M10 ${height - 18} q7 8 0 18 q-7 -10 0 -18z`} fill="#3F7D4E" />
    </svg>
  );
}

/** Traditional marigold toran (door garland) — animated, pure SVG/CSS. */
export function Toran({ className, strands = 11 }: { className?: string; strands?: number }) {
  return (
    <div className={cn('pointer-events-none absolute inset-x-0 top-0 z-20 overflow-hidden', className)} aria-hidden="true">
      <div className="h-2 w-full bg-gradient-to-r from-orange-500 via-amber-400 to-orange-500 shadow" />
      <div className="flex justify-between px-1">
        {Array.from({ length: strands }).map((_, i) => {
          const fromCenter = Math.abs(i - (strands - 1) / 2);
          const flowers = Math.max(2, 5 - Math.round(fromCenter / 1.6));
          return (
            <div key={i} className={i % 2 && strands > 7 ? 'hidden sm:block' : ''}>
              <Strand flowers={flowers} delay={-i * 0.37} offset={i} />
            </div>
          );
        })}
      </div>
    </div>
  );
}
