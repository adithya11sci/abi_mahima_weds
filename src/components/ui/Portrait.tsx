import { motion, useInView, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { cn } from '../../lib/utils';

interface Props {
  src: string | null;
  alt: string;
  /** Initial shown in the designed fallback when no photo has been provided yet. */
  initial: string;
  className?: string;
  parallax?: number;
  priority?: boolean;
}

/**
 * Arched editorial portrait with parallax + clip-path reveal.
 * If the real photo isn't supplied (or fails to load) we render a designed crest
 * rather than a stock/AI face — never fake the couple's identity.
 */
export function Portrait({ src, alt, initial, className, parallax = 60, priority }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [failed, setFailed] = useState(false);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [-parallax, parallax]);

  const showPhoto = src && !failed;

  // Clip-path reveal. IntersectionObserver can miss fully clipped elements on some mobile
  // browsers, so we also check the position on scroll/resize — the photo must always appear.
  const seen = useInView(ref, { once: true, amount: 0.1 });
  const [revealed, setRevealed] = useState(false);
  useEffect(() => {
    if (revealed) return;
    if (seen) {
      setRevealed(true);
      return;
    }
    const check = () => {
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      if (r.top < window.innerHeight * 0.95 && r.bottom > 0) setRevealed(true);
    };
    check();
    window.addEventListener('scroll', check, { passive: true });
    window.addEventListener('resize', check);
    const t = window.setTimeout(check, 400);
    return () => {
      window.removeEventListener('scroll', check);
      window.removeEventListener('resize', check);
      window.clearTimeout(t);
    };
  }, [seen, revealed]);

  return (
    <motion.div
      ref={ref}
      className={cn(
        'group relative overflow-hidden rounded-t-full border border-gold-300/60 bg-wine-800 p-2 shadow-luxe',
        className,
      )}
      initial={{ clipPath: 'inset(100% 0% 0% 0% round 999px 999px 0 0)' }}
      animate={{ clipPath: revealed ? 'inset(0% 0% 0% 0% round 999px 999px 0 0)' : 'inset(100% 0% 0% 0% round 999px 999px 0 0)' }}
      transition={{ duration: 1.4, ease: [0.76, 0, 0.24, 1] }}
    >
      <div className="relative h-full w-full overflow-hidden rounded-t-full border border-gold-300/40">
        {showPhoto ? (
          <motion.img referrerPolicy="no-referrer"
            src={src}
            alt={alt}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            onError={() => setFailed(true)}
            style={{ y, scale: 1.18 }}
            className="h-full w-full object-cover object-[50%_22%] transition-[filter] duration-700 group-hover:saturate-[1.15]"
          />
        ) : (
          <motion.div
            style={{ y }}
            className="jaali absolute -top-[10%] left-0 flex h-[120%] w-full items-center justify-center bg-gradient-to-b from-wine-700 via-wine-800 to-wine-900"
            role="img"
            aria-label={alt}
          >
            <span className="font-display text-[7rem] italic leading-none text-gold-300/90 drop-shadow md:text-[9rem]">
              {initial}
            </span>
          </motion.div>
        )}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-wine-900/50 via-transparent to-transparent opacity-70 transition-opacity duration-700 group-hover:opacity-30" />
      </div>
    </motion.div>
  );
}
