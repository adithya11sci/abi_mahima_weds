import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { useRef } from 'react';
import { ChevronDown, MapPin } from 'lucide-react';
import { wedding } from '../config/wedding';
import { Petals, Sparkles } from './ui/Petals';
import { Portrait } from './ui/Portrait';
import { Ornament } from './ui/SectionHeading';

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function Hero({ entered }: { entered: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const stacked = typeof window !== 'undefined' && window.innerWidth < 1024;
  const textY = useTransform(scrollYProgress, [0, 1], reduce || stacked ? [0, 0] : [0, 160]);
  const fade = useTransform(scrollYProgress, [0, 0.7], stacked ? [1, 1] : [1, 0]);

  const show = entered ? 'show' : 'hidden';
  const item = {
    hidden: { opacity: 0, y: 40 },
    show: (i: number) => ({ opacity: 1, y: 0, transition: { delay: 0.2 + i * 0.15, duration: 1.1, ease } }),
  };

  return (
    <section
      ref={ref}
      id="home"
      className="grain relative flex min-h-[100svh] items-center overflow-hidden bg-gradient-to-b from-ivory-100 via-blush-100 to-ivory-100 px-5 pb-14 pt-14 sm:px-6 sm:pb-16 sm:pt-24"
      aria-label="Welcome"
    >
      <div className="jaali pointer-events-none absolute inset-0 opacity-60" />
      <Petals count={16} />
      <div className="pointer-events-none absolute inset-0 [mask-image:radial-gradient(circle,black,transparent_70%)]">
        <Sparkles count={14} />
      </div>

      <div className="container-luxe relative z-10 grid items-center gap-10 lg:gap-14 lg:grid-cols-[1.1fr_1fr]">
        <motion.div style={{ y: textY, opacity: fade }} className="text-center lg:text-left">
          <motion.p className="eyebrow" variants={item} custom={0} initial="hidden" animate={show}>
            The wedding celebration of
          </motion.p>
          <motion.div variants={item} custom={0.5} initial="hidden" animate={show}>
            <Ornament className="mx-auto my-5 lg:mx-0" />
          </motion.div>

          <h1 className="font-display font-semibold leading-[0.9] text-wine-800">
            <motion.span className="block text-[3.1rem] sm:text-7xl xl:text-8xl" variants={item} custom={1} initial="hidden" animate={show}>
              {wedding.bride.shortName}
            </motion.span>
            <motion.span
              className="my-1 block font-script text-[2.6rem] font-normal text-gold-500 sm:text-6xl"
              variants={item}
              custom={1.5}
              initial="hidden"
              animate={show}
            >
              weds
            </motion.span>
            <motion.span className="block text-[3.1rem] sm:text-7xl xl:text-8xl" variants={item} custom={2} initial="hidden" animate={show}>
              {wedding.groom.shortName}
            </motion.span>
          </h1>

          <motion.p
            className="mx-auto mt-6 max-w-md text-[0.95rem] leading-relaxed text-wine-900/70 sm:mt-8 sm:text-base lg:mx-0"
            variants={item}
            custom={3}
            initial="hidden"
            animate={show}
          >
            {wedding.invitationBlessing}
          </motion.p>

          <motion.div
            className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start"
            variants={item}
            custom={4}
            initial="hidden"
            animate={show}
          >
            <div className="rounded-full border border-gold-400/60 bg-white/60 px-5 py-2.5 text-xs font-bold uppercase tracking-[0.2em] text-wine-700 backdrop-blur">
              {wedding.weddingDateLabel}
            </div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-wine-700/70">
              <MapPin className="h-4 w-4 text-gold-500" aria-hidden="true" /> {wedding.weddingCity}
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          className="relative mx-auto h-[340px] w-full max-w-[320px] sm:h-[520px] sm:max-w-[480px]"
          initial={{ opacity: 0, scale: 0.92 }}
          animate={entered ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 1.4, ease, delay: 0.3 }}
        >
          {wedding.heroPhoto ? (
            <Portrait
              src={wedding.heroPhoto}
              alt={`${wedding.bride.shortName} and ${wedding.groom.shortName}`}
              initial="M&A"
              className="mx-auto h-full w-[78%]"
              priority
            />
          ) : (
            <>
              <Portrait
                src={wedding.bride.photo}
                alt={`${wedding.bride.fullName}, the bride`}
                initial={wedding.monogram.left}
                className="absolute left-0 top-0 h-[78%] w-[56%] -rotate-3"
                parallax={30}
                priority
              />
              <Portrait
                src={wedding.groom.photo}
                alt={`${wedding.groom.fullName}, the groom`}
                initial={wedding.monogram.right}
                className="absolute bottom-0 right-0 h-[78%] w-[56%] rotate-3"
                parallax={50}
                priority
              />
            </>
          )}
          {/* Over a single couple photo the seal sits on the arch's base so it never covers faces. */}
          <div
            className={
              wedding.heroPhoto
                ? 'absolute -bottom-7 left-1/2 z-10 -translate-x-1/2'
                : 'absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2'
            }
            aria-hidden="true"
          >
            <motion.div
              className="flex h-14 w-14 items-center justify-center rounded-full border border-gold-300 bg-ivory-50 font-script text-2xl sm:h-20 sm:w-20 sm:text-3xl text-wine-700 shadow-glow"
              animate={reduce ? undefined : { rotate: [0, 6, -6, 0] }}
              transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut' }}
            >
              &amp;
            </motion.div>
          </div>
        </motion.div>
      </div>

      <motion.a
        href="#couple"
        className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 sm:flex flex-col items-center gap-1 text-[0.65rem] font-bold uppercase tracking-luxe text-wine-700/70"
        initial={{ opacity: 0 }}
        animate={entered ? { opacity: 1 } : {}}
        transition={{ delay: 1.6 }}
      >
        Scroll the story
        <motion.span animate={reduce ? undefined : { y: [0, 6, 0] }} transition={{ repeat: Infinity, duration: 1.6 }}>
          <ChevronDown className="h-5 w-5 text-gold-500" />
        </motion.span>
      </motion.a>
    </section>
  );
}
