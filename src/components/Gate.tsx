import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useState } from 'react';
import { Heart, Sparkles as SparkIcon } from 'lucide-react';
import { wedding } from '../config/wedding';
import { Monogram } from './ui/Monogram';
import { Petals, Sparkles } from './ui/Petals';

interface Props {
  onEnter: () => void;
  onRevealed: () => void;
}

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

/** The grand entrance: hero copy on velvet curtains that part to reveal the site. */
export function Gate({ onEnter, onRevealed }: Props) {
  const reduce = useReducedMotion();
  const [opening, setOpening] = useState(false);

  const handleEnter = () => {
    if (opening) return;
    setOpening(true);
    onEnter();
  };

  const curtainTransition = { duration: reduce ? 0.4 : 1.8, ease: [0.76, 0, 0.24, 1] as [number, number, number, number], delay: reduce ? 0 : 0.35 };

  return (
    <div className="fixed inset-0 z-[60] overflow-hidden" role="dialog" aria-modal="true" aria-labelledby="gate-title">
      {/* Curtains */}
      <motion.div
        className="velvet absolute inset-y-0 left-0 w-1/2 origin-left border-r-4 border-gold-400/70 shadow-[20px_0_60px_rgba(0,0,0,.45)]"
        animate={opening ? (reduce ? { opacity: 0 } : { x: '-102%', skewY: 2, scaleX: 0.85 }) : { x: 0 }}
        transition={curtainTransition}
      />
      <motion.div
        className="velvet absolute inset-y-0 right-0 w-1/2 origin-right border-l-4 border-gold-400/70 shadow-[-20px_0_60px_rgba(0,0,0,.45)]"
        animate={opening ? (reduce ? { opacity: 0 } : { x: '102%', skewY: -2, scaleX: 0.85 }) : { x: 0 }}
        transition={curtainTransition}
        onAnimationComplete={() => opening && onRevealed()}
      />
      {/* Valance */}
      <motion.div
        className="velvet absolute inset-x-0 top-0 h-10 border-b-2 border-gold-400/80 sm:h-14"
        animate={opening ? { y: '-110%' } : { y: 0 }}
        transition={{ ...curtainTransition, delay: reduce ? 0 : 1.1 }}
      >
        <div className="absolute inset-x-0 -bottom-3 flex justify-around" aria-hidden="true">
          {Array.from({ length: 18 }).map((_, i) => (
            <span key={i} className="h-3 w-3 rounded-full bg-gold-400 shadow" />
          ))}
        </div>
      </motion.div>

      <AnimatePresence>
        {!opening && (
          <motion.div
            key="gate-content"
            className="absolute inset-0"
            exit={{ opacity: 0, scale: 1.04, filter: 'blur(6px)' }}
            transition={{ duration: 0.5 }}
          >
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(207,169,106,.22),transparent_60%)]" />
            <Sparkles count={24} />
            <Petals count={10} />

            <div className="relative z-10 flex h-full flex-col items-center overflow-y-auto overscroll-contain px-5 pb-[max(2.5rem,env(safe-area-inset-bottom))] pt-14 text-center sm:py-16 [&>*:first-child]:mt-auto [&>*:last-child]:mb-auto">
              <Monogram className="w-20 shrink-0 text-[11px] sm:w-32 sm:text-base" />

              <motion.p
                className="eyebrow mt-5 text-gold-300 sm:mt-6"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.8, ease }}
              >
                You are cordially invited
              </motion.p>

              <h1 id="gate-title" className="mt-4 max-w-3xl font-display text-[2.25rem] font-semibold leading-[1.05] sm:mt-5 text-ivory-100 sm:text-6xl md:text-7xl">
                {['Two Souls.', 'One Story.', 'Infinite Drama.'].map((line, i) => (
                  <motion.span
                    key={line}
                    className={i === 2 ? 'text-gold-foil block italic' : 'block'}
                    initial={{ opacity: 0, y: 40, rotateX: -50 }}
                    animate={{ opacity: 1, y: 0, rotateX: 0 }}
                    transition={{ delay: 0.8 + i * 0.25, duration: 1, ease }}
                  >
                    {line}
                  </motion.span>
                ))}
              </h1>

              <motion.p
                className="mt-4 max-w-[19rem] text-sm leading-relaxed text-ivory-200/80 sm:mt-6 sm:max-w-md sm:text-base"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.7, duration: 1 }}
              >
                Some love stories are written in the stars. This one was approved by both families.
              </motion.p>

              <motion.div
                className="mt-6 flex flex-wrap items-center justify-center gap-x-3 gap-y-0 font-script text-[2.3rem] leading-tight text-gold-200 sm:mt-8 sm:gap-x-4 sm:text-5xl"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 2, duration: 1, ease }}
              >
                <span>{wedding.bride.shortName}</span>
                <motion.span
                  animate={reduce ? undefined : { scale: [1, 1.25, 1] }}
                  transition={{ repeat: Infinity, duration: 1.4 }}
                  className="inline-flex"
                  aria-label="loves"
                >
                  <Heart className="h-6 w-6 fill-blush-300 text-blush-300 sm:h-7 sm:w-7" />
                </motion.span>
                <span>{wedding.groom.shortName}</span>
              </motion.div>

              <motion.p
                className="mt-2 text-[0.68rem] font-semibold uppercase tracking-[0.25em] text-ivory-200/80 sm:mt-3 sm:text-xs sm:tracking-luxe"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2.2 }}
              >
                {wedding.weddingDateLabel}
              </motion.p>

              <motion.button
                type="button"
                onClick={handleEnter}
                className="btn-gold mt-8 w-full max-w-[19rem] shrink-0 px-6 py-4 text-[0.68rem] sm:mt-10 sm:w-auto sm:max-w-none sm:px-8 sm:text-xs"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 2.5, duration: 0.8, ease }}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
              >
                <SparkIcon className="h-4 w-4" aria-hidden="true" />
                Enter the wedding experience
              </motion.button>
              {wedding.music && (
                <p className="mt-4 text-[0.65rem] uppercase tracking-[0.2em] text-ivory-200/50">Best with sound on 🎶</p>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
