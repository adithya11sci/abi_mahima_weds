import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { Heart } from 'lucide-react';
import { wedding } from '../config/wedding';
import { Monogram } from './ui/Monogram';
import { Sparkles } from './ui/Petals';

interface Props {
  /** Curtains have started to part — start the page's entrance animations. */
  onOpen: () => void;
  /** Curtains are fully gone — unmount the gate. */
  onRevealed: () => void;
}

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];
const curtainEase: [number, number, number, number] = [0.76, 0, 0.24, 1];
/** How long the closed curtain + names are shown before opening by themselves. */
const AUTO_OPEN_MS = 2200;

/**
 * Grand entrance: velvet curtains with the couple's names that part automatically
 * (no tap required). Tapping anywhere simply opens them sooner.
 */
export function Gate({ onOpen, onRevealed }: Props) {
  // The entrance always plays (it is short and gentle), even with reduced-motion/battery-saver on.
  const reduce = false;
  const [opening, setOpening] = useState(false);
  const opened = useRef(false);

  const open = () => {
    if (opened.current) return;
    opened.current = true;
    setOpening(true);
    onOpen();
  };

  useEffect(() => {
    const id = window.setTimeout(open, reduce ? 600 : AUTO_OPEN_MS);
    return () => window.clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const curtain = { duration: reduce ? 0.4 : 1.6, ease: curtainEase, delay: reduce ? 0 : 0.25 };

  return (
    <MotionConfig reducedMotion="never">
    <div
      className="fixed inset-0 z-[60] cursor-pointer overflow-hidden"
      onClick={open}
      role="presentation"
      aria-hidden={opening}
    >
      {/* Curtains */}
      <motion.div
        className="velvet absolute inset-y-0 left-0 w-1/2 origin-left border-r-[3px] border-gold-400/70 shadow-[20px_0_60px_rgba(0,0,0,.45)]"
        animate={opening ? (reduce ? { opacity: 0 } : { x: '-102%', skewY: 2, scaleX: 0.85 }) : { x: 0 }}
        transition={curtain}
      />
      <motion.div
        className="velvet absolute inset-y-0 right-0 w-1/2 origin-right border-l-[3px] border-gold-400/70 shadow-[-20px_0_60px_rgba(0,0,0,.45)]"
        animate={opening ? (reduce ? { opacity: 0 } : { x: '102%', skewY: -2, scaleX: 0.85 }) : { x: 0 }}
        transition={curtain}
        onAnimationComplete={() => {
          if (opened.current) onRevealed();
        }}
      />
      {/* Valance with gold tassels */}
      <motion.div
        className="velvet absolute inset-x-0 top-0 h-9 border-b-2 border-gold-400/80 sm:h-14"
        animate={opening ? { y: '-120%' } : { y: 0 }}
        transition={{ ...curtain, delay: reduce ? 0 : 1 }}
      >
        <div className="absolute inset-x-0 -bottom-2.5 flex justify-around" aria-hidden="true">
          {Array.from({ length: 14 }).map((_, i) => (
            <span key={i} className="h-2.5 w-2.5 rounded-full bg-gold-400 shadow sm:h-3 sm:w-3" />
          ))}
        </div>
      </motion.div>

      <AnimatePresence>
        {!opening && (
          <motion.div
            key="gate-content"
            className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center"
            exit={{ opacity: 0, scale: 1.06, filter: 'blur(6px)' }}
            transition={{ duration: 0.45 }}
          >
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(207,169,106,.25),transparent_60%)]" />
            <Sparkles count={22} />

            <Monogram className="relative w-20 text-[11px] sm:w-28 sm:text-sm" />

            <motion.p
              className="relative mt-5 text-[0.6rem] font-bold uppercase tracking-[0.3em] text-gold-300 sm:text-xs"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.7, ease }}
            >
              Welcome to the wedding of
            </motion.p>

            <motion.h2
              className="relative mt-3 flex flex-wrap items-center justify-center gap-x-2 font-script text-[2.1rem] min-[380px]:text-[2.4rem] leading-tight text-gold-200 sm:gap-4 sm:text-6xl"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8, ease }}
            >
              {wedding.bride.shortName}
              <motion.span
                className="inline-flex"
                animate={reduce ? undefined : { scale: [1, 1.25, 1] }}
                transition={{ repeat: Infinity, duration: 1.2 }}
                aria-hidden="true"
              >
                <Heart className="h-6 w-6 fill-blush-300 text-blush-300 sm:h-8 sm:w-8" />
              </motion.span>
              {wedding.groom.shortName}
            </motion.h2>

            <motion.p
              className="relative mt-2 text-[0.62rem] font-semibold uppercase tracking-[0.25em] text-ivory-200/75 sm:text-xs"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9 }}
            >
              {wedding.weddingDateLabel}
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
    </MotionConfig>
  );
}
