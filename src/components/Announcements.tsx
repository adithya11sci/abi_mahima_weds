import { motion } from 'framer-motion';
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
      </div>
    </section>
  );
}
