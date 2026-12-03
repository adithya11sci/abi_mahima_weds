import { motion } from 'framer-motion';
import { wedding } from '../config/wedding';
import { Portrait } from './ui/Portrait';
import { SectionHeading } from './ui/SectionHeading';

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

function Person({
  person,
  initial,
  align,
}: {
  person: typeof wedding.bride;
  initial: string;
  align: 'left' | 'right';
}) {
  const letters = person.shortName.split('');
  return (
    <article className={align === 'right' ? 'md:mt-40' : ''}>
      <Portrait
        src={person.photo}
        alt={`${person.fullName}, ${person.title.toLowerCase()}`}
        initial={initial}
        className="mx-auto aspect-[3/4] w-[82%] max-w-[360px] sm:w-full transition-transform duration-700 hover:-translate-y-2"
      />
      <div className="mx-auto mt-8 max-w-[360px] text-center">
        <motion.p
          className="eyebrow"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          {person.title}
        </motion.p>
        <h3 className="mt-3 font-display text-[2.8rem] font-semibold leading-none text-wine-800 sm:text-6xl" aria-label={person.fullName}>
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
        <p className="mt-1 text-xs font-bold uppercase tracking-[0.25em] text-gold-500">
          {person.fullName} · {person.qualification}
        </p>
        <motion.blockquote
          className="relative mt-6 rounded-2xl border border-gold-300/40 bg-white/60 px-5 py-5 font-display text-lg italic sm:px-6 sm:text-xl leading-snug text-wine-700"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.8, ease }}
        >
          <span className="absolute -top-5 left-4 font-display text-6xl text-gold-300" aria-hidden="true">
            “
          </span>
          {person.quip}
        </motion.blockquote>
      </div>
    </article>
  );
}

export function Couple() {
  return (
    <section id="couple" className="section overflow-hidden" aria-labelledby="couple-title">
      <div className="container-luxe relative z-10">
        <SectionHeading id="couple-title" eyebrow="Meet the main characters" title={<>The Couple</>} subtitle={wedding.coupleStory} />
        <div className="grid gap-14 md:grid-cols-2 md:gap-10">
          <Person person={wedding.bride} initial={wedding.monogram.left} align="left" />
          <Person person={wedding.groom} initial={wedding.monogram.right} align="right" />
        </div>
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
