import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useState } from 'react';
import { Megaphone } from 'lucide-react';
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

        <div className="mx-auto mt-10 max-w-2xl sm:mt-16">
          <ReadyCheck />
        </div>
      </div>
    </section>
  );
}
