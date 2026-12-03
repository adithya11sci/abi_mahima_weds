import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { useRef, type CSSProperties } from 'react';
import { CalendarHeart, ChevronDown, Heart, MapPin } from 'lucide-react';
import { wedding } from '../config/wedding';
import { LoveTap } from './ui/LoveTap';
import { Monogram } from './ui/Monogram';
import { Petals, Sparkles } from './ui/Petals';
import { Portrait } from './ui/Portrait';

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

/** Little animated stickers floating around the hero photo. */
const FLOATERS = [
  { emoji: '💍', className: 'left-0 top-6 text-2xl sm:-left-4 sm:text-4xl', delay: 0 },
  { emoji: '🌸', className: 'right-1 top-0 text-xl sm:-right-2 sm:text-3xl', delay: -0.8 },
  { emoji: '✨', className: '-left-1 bottom-16 text-lg sm:text-2xl', delay: -1.6 },
  { emoji: '💐', className: 'right-0 bottom-10 text-2xl sm:-right-6 sm:text-4xl', delay: -2.2 },
  { emoji: '🪔', className: 'left-1/2 -top-4 text-lg sm:text-2xl', delay: -1.1 },
];

/** `play` turns on the entrance animations (held back while the curtains are closed). */
export function Hero({ play = true }: { play?: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const stacked = typeof window !== 'undefined' && window.innerWidth < 1024;
  const textY = useTransform(scrollYProgress, [0, 1], reduce || stacked ? [0, 0] : [0, 160]);

  const rise = (i: number) => ({
    initial: { opacity: 0, y: 30 },
    animate: play ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 },
    transition: { delay: 0.35 + i * 0.12, duration: 0.9, ease },
  });

  return (
    <section
      ref={ref}
      id="home"
      className="grain relative flex min-h-[100svh] items-center overflow-hidden bg-gradient-to-b from-ivory-100 via-blush-100 to-ivory-100 px-5 pb-12 pt-10 sm:px-6 sm:pb-16 sm:pt-20"
      aria-label="Welcome"
    >
      <div className="jaali pointer-events-none absolute inset-0 opacity-60" />
      <Petals count={16} />
      <div className="pointer-events-none absolute inset-0 [mask-image:radial-gradient(circle,black,transparent_70%)]">
        <Sparkles count={14} />
      </div>

      <div className="container-luxe relative z-10 grid items-center gap-7 sm:gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
        {/* Photo — first on mobile */}
        <motion.div
          className="relative mx-auto h-[300px] w-[240px] sm:h-[480px] sm:w-[380px] lg:order-2"
          initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
          animate={play ? { opacity: 1, scale: 1, rotate: 0 } : { opacity: 0, scale: 0.9, rotate: -2 }}
          transition={{ duration: 1.2, ease, delay: 0.2 }}
        >
          <LoveTap className="h-full">
            {wedding.heroPhoto ? (
              <Portrait
                src={wedding.heroPhoto}
                alt={`${wedding.bride.shortName} and ${wedding.groom.shortName}`}
                initial="M&A"
                className="mx-auto h-full w-full"
                parallax={25}
                priority
              />
            ) : (
              <div className="flex h-full items-center justify-center">
                <Monogram className="w-48 text-xl" light={false} />
              </div>
            )}
          </LoveTap>

          {!reduce &&
            FLOATERS.map((f) => (
              <span
                key={f.emoji}
                className={`pointer-events-none absolute z-10 animate-bob drop-shadow ${f.className}`}
                style={{ '--delay': `${f.delay}s` } as CSSProperties}
                aria-hidden="true"
              >
                {f.emoji}
              </span>
            ))}

          <div className="absolute -bottom-5 left-1/2 z-10 -translate-x-1/2" aria-hidden="true">
            <motion.div
              className="flex h-11 w-11 items-center justify-center rounded-full border border-gold-300 bg-ivory-50 shadow-glow sm:h-16 sm:w-16"
              animate={reduce ? undefined : { scale: [1, 1.15, 1, 1.1, 1] }}
              transition={{ repeat: Infinity, duration: 1.6 }}
            >
              <Heart className="h-5 w-5 fill-wine-500 text-wine-500 sm:h-7 sm:w-7" />
            </motion.div>
          </div>
        </motion.div>

        {/* Words */}
        <motion.div style={{ y: textY }} className="text-center lg:order-1 lg:text-left">
          <motion.p className="eyebrow !text-[0.6rem] sm:!text-[0.7rem]" {...rise(0)}>
            Two Souls · One Story · Infinite Drama
          </motion.p>

          <h1 className="mt-3 font-display font-semibold leading-[0.95] text-wine-800 sm:mt-5">
            <motion.span className="block text-[2.35rem] sm:text-6xl lg:hidden" {...rise(1)}>
              {wedding.bride.shortName}
              <span className="mx-2 font-script text-[2rem] font-normal text-gold-500 sm:text-5xl">&amp;</span>
              {wedding.groom.shortName}
            </motion.span>
            <span className="hidden lg:block">
              <motion.span className="block text-7xl xl:text-8xl" {...rise(1)}>
                {wedding.bride.shortName}
              </motion.span>
              <motion.span className="my-1 block font-script text-6xl font-normal text-gold-500" {...rise(1.5)}>
                weds
              </motion.span>
              <motion.span className="block text-7xl xl:text-8xl" {...rise(2)}>
                {wedding.groom.shortName}
              </motion.span>
            </span>
          </h1>

          <motion.p className="mx-auto mt-3 max-w-[20rem] text-[0.88rem] leading-relaxed text-wine-900/70 sm:mt-5 sm:max-w-md sm:text-base lg:mx-0" {...rise(2.5)}>
            Some love stories are written in the stars. This one was approved by both families.
          </motion.p>

          <motion.p className="mx-auto mt-4 hidden max-w-md text-sm leading-relaxed text-wine-900/60 sm:block lg:mx-0" {...rise(3)}>
            {wedding.invitationBlessing}
          </motion.p>

          <motion.div className="mt-5 flex flex-wrap items-center justify-center gap-2 sm:mt-8 sm:gap-3 lg:justify-start" {...rise(3.5)}>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-gold-400/60 bg-white/70 px-3.5 py-2 text-[0.65rem] font-bold uppercase tracking-[0.14em] text-wine-700 backdrop-blur sm:px-5 sm:text-xs sm:tracking-[0.2em]">
              <CalendarHeart className="h-3.5 w-3.5 text-gold-500" aria-hidden="true" />
              {wedding.weddingDateLabel}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-wine-700 px-3.5 py-2 text-[0.65rem] font-bold uppercase tracking-[0.14em] text-gold-100 sm:px-5 sm:text-xs">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" /> {wedding.weddingCity}
            </span>
          </motion.div>
        </motion.div>
      </div>

      <motion.a
        href="#couple"
        className="absolute bottom-3 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center text-[0.55rem] font-bold uppercase tracking-[0.25em] text-wine-700/60 sm:bottom-6 sm:text-[0.65rem]"
        initial={{ opacity: 0 }}
        animate={{ opacity: play ? 1 : 0 }}
        transition={{ delay: 1.6 }}
      >
        Scroll
        <motion.span animate={reduce ? undefined : { y: [0, 5, 0] }} transition={{ repeat: Infinity, duration: 1.6 }}>
          <ChevronDown className="h-4 w-4 text-gold-500 sm:h-5 sm:w-5" />
        </motion.span>
      </motion.a>
    </section>
  );
}
