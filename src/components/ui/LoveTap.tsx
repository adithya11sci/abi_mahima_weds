import { AnimatePresence, motion } from 'framer-motion';
import { useRef, useState, type PointerEvent, type ReactNode } from 'react';
import { Heart } from 'lucide-react';
import { cn } from '../../lib/utils';

interface Burst {
  id: number;
  x: number;
  y: number;
}

/** Instagram-style "double-tap for love" heart burst over any photo. */
export function LoveTap({ children, className }: { children: ReactNode; className?: string }) {
  const [bursts, setBursts] = useState<Burst[]>([]);
  const lastTap = useRef(0);
  const nextId = useRef(0);

  const onPointerUp = (e: PointerEvent<HTMLDivElement>) => {
    const now = Date.now();
    if (now - lastTap.current < 320) {
      const r = e.currentTarget.getBoundingClientRect();
      const id = nextId.current++;
      setBursts((b) => [...b, { id, x: e.clientX - r.left, y: e.clientY - r.top }]);
      window.setTimeout(() => setBursts((b) => b.filter((x) => x.id !== id)), 1100);
      lastTap.current = 0;
    } else {
      lastTap.current = now;
    }
  };

  return (
    <div className={cn('relative select-none', className)} onPointerUp={onPointerUp}>
      {children}
      <AnimatePresence>
        {bursts.map((b) => (
          <div key={b.id} className="pointer-events-none absolute z-20" style={{ left: b.x, top: b.y }} aria-hidden="true">
            <motion.div
              className="-translate-x-1/2 -translate-y-1/2"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: [0, 1.3, 1], opacity: [0, 1, 1] }}
              exit={{ scale: 1.6, opacity: 0, y: -40 }}
              transition={{ duration: 0.5 }}
            >
              <Heart className="h-16 w-16 fill-white text-white drop-shadow-[0_4px_12px_rgba(122,29,58,.6)]" />
            </motion.div>
            {Array.from({ length: 7 }).map((_, i) => {
              const a = (i / 7) * Math.PI * 2;
              return (
                <motion.span
                  key={i}
                  className="absolute left-0 top-0 text-base"
                  initial={{ x: 0, y: 0, opacity: 1, scale: 0.5 }}
                  animate={{ x: Math.cos(a) * 70, y: Math.sin(a) * 70 - 20, opacity: 0, scale: 1.1 }}
                  transition={{ duration: 0.9, ease: 'easeOut' }}
                >
                  {i % 2 ? '💖' : '✨'}
                </motion.span>
              );
            })}
          </div>
        ))}
      </AnimatePresence>
    </div>
  );
}
