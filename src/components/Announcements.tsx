import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { Megaphone, RotateCcw } from 'lucide-react';
import { wedding } from '../config/wedding';
import { SectionHeading } from './ui/SectionHeading';
import { cn } from '../lib/utils';

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

function Ticker() {
  const items = wedding.announcements.map((a) => `${a.emoji} ${a.text}`);
  const row = [...items, ...items];
  return (
    <div className="relative mb-12 overflow-hidden sm:mb-16 border-y border-gold-400/40 bg-wine-800 py-3" aria-hidden="true">
      <div className="flex w-max animate-marquee gap-10 whitespace-nowrap">
        {row.map((t, i) => (
          <span key={i} className="flex items-center gap-10 text-xs font-bold uppercase tracking-[0.2em] text-gold-200">
            <span className="rounded bg-gold-400 px-2 py-0.5 text-wine-900">Live</span>
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}

const VERDICTS = [
  'Verdict: It’s a tie. Equally dramatic. Match made in heaven. 💅',
  'Verdict: The bride wins on expressions. The groom wins on excuses. 🎭',
  'Verdict: The meter broke. Too much drama detected. Please call the families. 📞',
  'Verdict: Both. Always both. That’s why they’re perfect together. 🫶',
];

function DramaMeter() {
  const reduce = useReducedMotion();
  const [phase, setPhase] = useState<'idle' | 'measuring' | 'done'>('idle');
  const [levels, setLevels] = useState({ bride: 0, groom: 0 });
  const [verdict, setVerdict] = useState(0);
  const timers = useRef<number[]>([]);

  useEffect(() => () => timers.current.forEach(window.clearTimeout), []);

  const run = () => {
    timers.current.forEach(window.clearTimeout);
    timers.current = [];
    setPhase('measuring');
    const steps = reduce ? 1 : 7;
    for (let i = 0; i < steps; i++) {
      timers.current.push(
        window.setTimeout(() => {
          setLevels({ bride: 25 + Math.random() * 70, groom: 25 + Math.random() * 70 });
        }, i * 280),
      );
    }
    timers.current.push(
      window.setTimeout(() => {
        setLevels({ bride: 100, groom: 100 });
        setVerdict((v) => (v + 1) % VERDICTS.length);
        setPhase('done');
      }, steps * 280 + 200),
    );
  };

  const bars = [
    { key: 'bride' as const, name: wedding.bride.shortName, emoji: '👸', color: 'from-blush-300 to-wine-500' },
    { key: 'groom' as const, name: wedding.groom.shortName, emoji: '🤴', color: 'from-gold-300 to-forest-500' },
  ];

  return (
    <div className="card-luxe p-5 sm:p-10">
      <p className="eyebrow text-center">Scientific experiment</p>
      <h3 className="mt-3 text-center font-display text-[1.75rem] font-semibold leading-tight text-wine-800 sm:text-4xl">The Official Drama-Meter™</h3>
      <div className="mt-5 grid grid-cols-2 items-end gap-4 sm:mt-8 sm:gap-10">
        {bars.map((b) => (
          <div key={b.key} className="flex flex-col items-center">
            <motion.div
              className="mb-2 text-3xl sm:mb-3 sm:text-6xl"
              animate={phase === 'measuring' && !reduce ? { rotate: [0, -12, 12, 0], y: [0, -8, 0] } : { rotate: 0 }}
              transition={{ repeat: phase === 'measuring' ? Infinity : 0, duration: 0.5 }}
              aria-hidden="true"
            >
              {b.emoji}
            </motion.div>
            <div
              className="relative h-28 w-12 overflow-hidden rounded-full border border-gold-300/60 bg-ivory-200 sm:h-48 sm:w-20"
              role="meter"
              aria-label={`${b.name} drama level`}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(levels[b.key])}
            >
              <motion.div
                className={cn('absolute inset-x-0 bottom-0 bg-gradient-to-t', b.color)}
                animate={{ height: `${levels[b.key]}%` }}
                transition={{ type: 'spring', stiffness: 120, damping: 14 }}
              />
              <span className="absolute inset-x-0 top-2 text-center text-xs font-bold text-wine-900/70">
                {Math.round(levels[b.key])}%
              </span>
            </div>
            <p className="mt-2 font-display text-lg italic text-wine-700 sm:mt-3 sm:text-2xl">{b.name}</p>
          </div>
        ))}
      </div>

      <div className="mt-5 min-h-[3rem] text-center sm:mt-8" aria-live="polite">
        <AnimatePresence mode="wait">
          {phase === 'done' && (
            <motion.p
              key={verdict}
              className="font-display text-base font-semibold italic text-wine-700 sm:text-2xl"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ type: 'spring', stiffness: 200, damping: 16 }}
            >
              {VERDICTS[verdict]}
            </motion.p>
          )}
          {phase === 'measuring' && (
            <motion.p key="m" className="text-sm font-semibold uppercase tracking-[0.2em] text-gold-500" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              Measuring drama levels…
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      <div className="mt-4 flex justify-center">
        <motion.button type="button" className="btn-wine" onClick={run} disabled={phase === 'measuring'} whileTap={{ scale: 0.95 }}>
          {phase === 'done' ? <RotateCcw className="h-4 w-4" aria-hidden="true" /> : '🎭'}
          {phase === 'done' ? 'Measure again' : 'Who is more dramatic?'}
        </motion.button>
      </div>
    </div>
  );
}

const READY_RESPONSES: Record<'yes' | 'born', { text: string; emojis: string[] }> = {
  yes: {
    text: 'Correct answer! Your plate of biryani has been mentally reserved. 🍛',
    emojis: ['🎉', '🍛', '✨', '💃', '🥳'],
  },
  born: {
    text: 'We sensed it. Stretch those legs — the dance floor has been warned. 🕺',
    emojis: ['🕺', '🔥', '💃', '🎶', '⚡'],
  },
};

function Burst({ emojis, id }: { emojis: string[]; id: number }) {
  const reduce = useReducedMotion();
  if (reduce) return null;
  return (
    <div className="pointer-events-none absolute inset-0 flex items-center justify-center" aria-hidden="true">
      {Array.from({ length: 22 }).map((_, i) => {
        const angle = (i / 22) * Math.PI * 2;
        const dist = 120 + Math.random() * 120;
        return (
          <motion.span
            key={`${id}-${i}`}
            className="absolute text-2xl"
            initial={{ x: 0, y: 0, opacity: 1, scale: 0.4 }}
            animate={{ x: Math.cos(angle) * dist, y: Math.sin(angle) * dist - 40, opacity: 0, scale: 1.2, rotate: Math.random() * 360 }}
            transition={{ duration: 1.4, ease: 'easeOut' }}
          >
            {emojis[i % emojis.length]}
          </motion.span>
        );
      })}
    </div>
  );
}

function ReadyCheck() {
  const [answer, setAnswer] = useState<'yes' | 'born' | null>(null);
  const [burstId, setBurstId] = useState(0);

  const pick = (a: 'yes' | 'born') => {
    setAnswer(a);
    setBurstId((n) => n + 1);
  };

  return (
    <div className="card-luxe relative overflow-hidden p-5 text-center sm:p-10">
      <p className="eyebrow">Vibe check</p>
      <h3 className="mt-3 font-display text-[1.75rem] font-semibold leading-tight text-wine-800 sm:text-4xl">Are you ready to celebrate?</h3>
      <div className="relative z-10 mt-5 grid grid-cols-2 gap-2 sm:mt-8 sm:flex sm:justify-center sm:gap-3">
        <motion.button type="button" className="btn-gold !px-3 !text-[0.62rem] sm:!px-6 sm:!text-xs" onClick={() => pick('yes')} whileHover={{ rotate: -2, scale: 1.04 }} whileTap={{ scale: 0.95 }}>
          Obviously YES!
        </motion.button>
        <motion.button type="button" className="btn-wine !px-3 !text-[0.62rem] sm:!px-6 sm:!text-xs" onClick={() => pick('born')} whileHover={{ rotate: 2, scale: 1.04 }} whileTap={{ scale: 0.95 }}>
          I was born ready!
        </motion.button>
      </div>
      <div className="mt-5 min-h-[3rem] sm:mt-8" aria-live="polite">
        <AnimatePresence mode="wait">
          {answer && (
            <motion.p
              key={`${answer}-${burstId}`}
              className="font-display text-base italic text-wine-700 sm:text-2xl"
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ type: 'spring', stiffness: 220, damping: 18 }}
            >
              {READY_RESPONSES[answer].text}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
      {answer && <Burst key={burstId} id={burstId} emojis={READY_RESPONSES[answer].emojis} />}
    </div>
  );
}

export function Announcements() {
  return (
    <section id="announcements" className="section overflow-hidden bg-blush-100/60 !px-0" aria-labelledby="ann-title">
      <Ticker />
      <div className="container-luxe px-4 sm:px-6">
        <SectionHeading
          id="ann-title"
          eyebrow="Press release"
          title={<>Important Announcements <span aria-hidden="true">😂</span></>}
          subtitle="Issued jointly by both families. No questions will be entertained."
        />

        <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
          {wedding.announcements.map((a, i) => (
            <motion.article
              key={a.text}
              className={cn(
                'card-luxe group cursor-default !rounded-2xl p-3.5 transition-shadow hover:shadow-glow sm:!rounded-[1.75rem] sm:p-7',
                i === 0 && 'col-span-2 lg:col-span-1',
              )}
              initial={{ opacity: 0, y: 50, rotate: i % 2 ? 2 : -2 }}
              whileInView={{ opacity: 1, y: 0, rotate: 0 }}
              whileHover={{ y: -6, rotate: i % 2 ? 1 : -1 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.8, delay: (i % 3) * 0.1, ease }}
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-wine-700 px-2 py-0.5 text-[0.5rem] font-bold uppercase tracking-[0.12em] text-gold-200 sm:gap-2 sm:px-3 sm:py-1 sm:text-[0.65rem] sm:tracking-[0.2em]">
                  <Megaphone className="hidden h-3.5 w-3.5 sm:block" aria-hidden="true" />
                  {a.tag}
                </span>
                <span className="text-xl transition-transform duration-500 group-hover:scale-125 group-hover:rotate-12 sm:text-3xl" aria-hidden="true">
                  {a.emoji}
                </span>
              </div>
              <p className="mt-2.5 font-display text-[1.02rem] font-medium leading-snug text-wine-800 sm:mt-5 sm:text-2xl">{a.text}</p>
            </motion.article>
          ))}
          <motion.div
            className="col-span-2 flex items-center justify-center rounded-2xl border-2 border-dashed border-gold-400/60 p-3 text-center sm:rounded-[1.75rem] sm:p-7 lg:col-span-1"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <p className="font-script text-2xl text-gold-500 sm:text-4xl">— Management</p>
          </motion.div>
        </div>

        <div className="mt-10 grid gap-5 sm:mt-16 sm:gap-6 lg:grid-cols-2">
          <DramaMeter />
          <ReadyCheck />
        </div>
      </div>
    </section>
  );
}
