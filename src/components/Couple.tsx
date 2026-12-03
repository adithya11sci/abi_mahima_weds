import { motion, useReducedMotion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { wedding } from '../config/wedding';
import { LoveTap } from './ui/LoveTap';
import { Portrait } from './ui/Portrait';
import { SectionHeading } from './ui/SectionHeading';
import { Toran } from './ui/Toran';

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

function Person({
  person,
  initial,
  side,
}: {
  person: typeof wedding.bride;
  initial: string;
  side: 'left' | 'right';
}) {
  const letters = person.shortName.split('');
  return (
    <motion.article
      className={side === 'right' ? 'mt-10 sm:mt-24 md:mt-40' : ''}
      initial={{ opacity: 0, x: side === 'left' ? -30 : 30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.9, ease }}
    >
      <LoveTap>
        <Portrait
          src={person.photo}
          alt={`${person.fullName}, ${person.title.toLowerCase()}`}
          initial={initial}
          className="mx-auto aspect-[3/4] w-full max-w-[360px] p-1 transition-transform duration-700 hover:-translate-y-2 sm:p-2"
          parallax={30}
          priority
        />
      </LoveTap>
      <div className="mx-auto mt-4 max-w-[360px] text-center sm:mt-8">
        <p className="text-[0.55rem] font-bold uppercase tracking-[0.25em] text-gold-500 sm:text-[0.7rem] sm:tracking-luxe">
          {person.title}
        </p>
        <h3
          className="mt-1 font-display text-[1.7rem] font-semibold leading-none text-wine-800 sm:mt-3 sm:text-5xl md:text-6xl"
          aria-label={person.fullName}
        >
          {letters.map((ch, i) => (
            <motion.span
              key={i}
              className="inline-block"
              aria-hidden="true"
              initial={{ opacity: 0, y: '0.6em', rotate: 8 }}
              whileInView={{ opacity: 1, y: 0, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 + i * 0.05, duration: 0.7, ease }}
            >
              {ch}
            </motion.span>
          ))}
        </h3>
        <p className="mt-1 text-[0.55rem] font-bold uppercase tracking-[0.12em] text-wine-700/60 sm:text-xs sm:tracking-[0.25em]">
          {person.fullName} · {person.qualification}
        </p>
        <motion.blockquote
          className="relative mt-3 rounded-xl border border-gold-300/40 bg-white/70 px-2.5 py-2.5 font-display text-[0.85rem] italic leading-snug text-wine-700 sm:mt-6 sm:rounded-2xl sm:px-6 sm:py-5 sm:text-xl"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.8, ease }}
        >
          {person.quip}
        </motion.blockquote>
      </div>
    </motion.article>
  );
}

export function Couple() {
  const reduce = useReducedMotion();
  return (
    <section id="couple" className="section overflow-hidden !pt-24 sm:!pt-32" aria-labelledby="couple-title">
      <Toran />
      <div className="container-luxe relative z-10">
        <SectionHeading id="couple-title" eyebrow="Meet the main characters" title={<>The Couple</>} subtitle={wedding.coupleStory} />

        <div className="relative grid grid-cols-2 gap-3 sm:gap-8 md:gap-10">
          <Person person={wedding.bride} initial={wedding.monogram.left} side="left" />
          <Person person={wedding.groom} initial={wedding.monogram.right} side="right" />

          {/* Beating heart joining the two */}
          <div className="pointer-events-none absolute left-1/2 top-[22%] z-10 -translate-x-1/2 sm:top-[30%]" aria-hidden="true">
            <motion.div
              className="flex h-10 w-10 items-center justify-center rounded-full border border-gold-300 bg-ivory-50 shadow-glow sm:h-16 sm:w-16"
              animate={reduce ? undefined : { scale: [1, 1.18, 1, 1.12, 1] }}
              transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
            >
              <Heart className="h-5 w-5 fill-wine-500 text-wine-500 sm:h-7 sm:w-7" />
            </motion.div>
          </div>
        </div>

        <p className="mt-8 text-center text-[0.6rem] font-bold uppercase tracking-[0.25em] text-wine-700/50 sm:mt-12 sm:text-xs">
          Double-tap a photo to send love 💖
        </p>
      </div>
      <div
        className="pointer-events-none absolute -right-20 top-1/3 hidden select-none font-script text-[16rem] leading-none text-gold-200/40 lg:block"
        aria-hidden="true"
      >
        love
      </div>
    </section>
  );
}
