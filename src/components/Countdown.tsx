import { AnimatePresence, motion } from 'framer-motion';
import { wedding } from '../config/wedding';
import { useCountdown } from '../hooks/useCountdown';
import { DiyaRow } from './ui/Diya';
import { Petals } from './ui/Petals';
import { Ornament } from './ui/SectionHeading';

function Digit({ value, label }: { value: number; label: string }) {
  const text = String(value).padStart(2, '0');
  return (
    <div className="flex flex-col items-center">
      <div className="relative flex h-20 w-[4.1rem] items-center justify-center overflow-hidden rounded-xl sm:rounded-2xl border border-gold-300/50 bg-wine-800 shadow-glow sm:h-32 sm:w-28 md:h-40 md:w-36">
        <div className="absolute inset-x-0 top-1/2 h-px bg-black/30" aria-hidden="true" />
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={text}
            className="font-display text-[2.6rem] font-semibold tabular-nums text-gold-200 sm:text-6xl md:text-7xl"
            initial={{ y: '-100%', opacity: 0, rotateX: 60 }}
            animate={{ y: 0, opacity: 1, rotateX: 0 }}
            exit={{ y: '100%', opacity: 0, rotateX: -60 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            {text}
          </motion.span>
        </AnimatePresence>
      </div>
      <span className="mt-2 text-[0.58rem] font-bold uppercase tracking-[0.2em] text-wine-700 sm:mt-3 sm:text-xs sm:tracking-luxe">{label}</span>
    </div>
  );
}

export function Countdown() {
  const t = useCountdown(wedding.weddingStart);

  return (
    <section id="countdown" className="section grain overflow-hidden bg-gradient-to-b from-ivory-100 to-blush-200/60" aria-labelledby="cd-title">
      <Petals count={10} />
      <div className="container-luxe relative text-center">
        <p className="eyebrow">The countdown is on</p>
        <Ornament className="mx-auto my-4 sm:my-5" />
        <h2 id="cd-title" className="font-display text-[2.1rem] font-semibold leading-tight text-wine-800 sm:text-5xl md:text-6xl">
          {t.done ? 'It’s Happening!' : 'Until We Say “I Do”'}
        </h2>
        <p className="mt-3 text-wine-900/70">{wedding.weddingDateLabel} · Muhurtham at 6:00 am</p>

        <div className="mt-8 sm:mt-12" aria-live="off">
          {t.done ? (
            <motion.p
              className="text-gold-foil font-display text-[2rem] font-bold leading-tight sm:text-6xl"
              initial={{ scale: 0.6, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 160, damping: 12 }}
            >
              THE CELEBRATION HAS BEGUN! <span aria-hidden="true">🎉</span>
            </motion.p>
          ) : (
            <div
              className="flex items-start justify-center gap-2 sm:gap-5"
              role="timer"
              aria-label={`${t.days} days, ${t.hours} hours, ${t.minutes} minutes until the wedding`}
            >
              <Digit value={t.days} label="Days" />
              <Digit value={t.hours} label="Hours" />
              <Digit value={t.minutes} label="Minutes" />
              <Digit value={t.seconds} label="Seconds" />
            </div>
          )}
        </div>
        <DiyaRow count={5} className="mt-8 sm:mt-12" />
      </div>
    </section>
  );
}
