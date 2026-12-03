import { motion, useScroll, useSpring, useReducedMotion } from 'framer-motion';
import { useRef } from 'react';
import { CalendarPlus, Clock, Flower2, Gem, Heart, MapPin, Navigation, PartyPopper, Sun } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { visibleEvents, type EventKind } from '../config/wedding';
import { cn, directionsUrl, formatDayMonth, formatEventDate, googleCalendarUrl } from '../lib/utils';
import { SectionHeading } from './ui/SectionHeading';

const ICONS: Record<EventKind, LucideIcon> = {
  engagement: Gem,
  mehendi: Flower2,
  haldi: Sun,
  wedding: Heart,
  reception: PartyPopper,
};

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function Events() {
  const listRef = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: listRef, offset: ['start 70%', 'end 60%'] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  if (visibleEvents.length === 0) return null;

  return (
    <section id="events" className="section velvet overflow-hidden" aria-labelledby="events-title">
      <div className="jaali pointer-events-none absolute inset-0 opacity-40" />
      <div className="container-luxe relative">
        <SectionHeading
          id="events-title"
          eyebrow="Mark your calendars"
          title={<>The Celebrations</>}
          subtitle="Clear your schedule, charge your phone, and practise your best smile."
          light
        />

        <ol ref={listRef} className="relative mx-auto max-w-5xl">
          {/* Track + animated fill */}
          <div className="absolute bottom-0 left-5 top-0 w-px bg-gold-300/25 md:left-[calc(50%-0.5px)]" aria-hidden="true" />
          <motion.div
            className="absolute bottom-0 left-5 top-0 w-px origin-top bg-gradient-to-b from-gold-200 via-gold-400 to-gold-200 md:left-[calc(50%-0.5px)]"
            style={{ scaleY: reduce ? 1 : progress }}
            aria-hidden="true"
          />

          {visibleEvents.map((ev, i) => {
            const Icon = ICONS[ev.kind];
            const { day, month } = formatDayMonth(ev.start);
            const right = i % 2 === 1;
            return (
              <li key={ev.id} className="relative mb-10 pl-14 last:mb-0 sm:mb-14 sm:pl-20 md:grid md:grid-cols-2 md:gap-16 md:pl-0">
                {/* Node */}
                <div className="absolute left-5 top-5 z-10 -translate-x-1/2 sm:top-6 md:left-1/2" aria-hidden="true">
                  <motion.div
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-gold-300 bg-wine-800 sm:h-12 sm:w-12 text-gold-200 shadow-glow"
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true, margin: '-80px' }}
                    transition={{ type: 'spring', stiffness: 220, damping: 15 }}
                  >
                    <Icon className="h-5 w-5" />
                  </motion.div>
                </div>

                <motion.article
                  className={cn(
                    'overflow-hidden rounded-[1.75rem] border border-gold-300/40 bg-ivory-50 text-wine-900 shadow-luxe',
                    right ? 'md:col-start-2' : 'md:col-start-1 md:text-right',
                  )}
                  initial={{ opacity: 0, x: reduce ? 0 : right ? 40 : -40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{ duration: 0.9, ease }}
                >
                  {ev.photo && (
                    <img referrerPolicy="no-referrer" src={ev.photo} alt={`${ev.title}`} loading="lazy" decoding="async" className="h-48 w-full object-cover" />
                  )}
                  <div className="p-5 sm:p-8">
                    <div className={cn('flex items-start gap-3 sm:gap-4', !right && 'md:flex-row-reverse')}>
                      <div className="flex shrink-0 flex-col items-center rounded-2xl bg-wine-700 px-3 py-2 text-gold-200">
                        <span className="font-display text-3xl font-semibold leading-none">{day}</span>
                        <span className="text-[0.6rem] font-bold tracking-[0.2em]">{month}</span>
                      </div>
                      <div>
                        {ev.note && <p className="eyebrow">{ev.note}</p>}
                        <h3 className="font-display text-[1.65rem] font-semibold leading-tight text-wine-800 sm:text-3xl">{ev.title}</h3>
                      </div>
                    </div>

                    <dl className="mt-5 space-y-2 text-sm text-wine-900/80">
                      <div className={cn('flex items-start gap-2', !right && 'md:flex-row-reverse')}>
                        <dt className="sr-only">Date and time</dt>
                        <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold-500" aria-hidden="true" />
                        <dd>
                          {formatEventDate(ev.start)}
                          {ev.timeLabel && <> · <strong className="font-semibold">{ev.timeLabel}</strong></>}
                        </dd>
                      </div>
                      <div className={cn('flex items-start gap-2', !right && 'md:flex-row-reverse')}>
                        <dt className="sr-only">Venue</dt>
                        <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-500" aria-hidden="true" />
                        <dd>
                          <strong className="font-semibold text-wine-800">{ev.venue.name}</strong>
                          <br />
                          {ev.venue.addressLines.join(' ')}
                          {ev.venue.landmark && <span className="block italic text-wine-900/60">{ev.venue.landmark}</span>}
                        </dd>
                      </div>
                    </dl>

                    <div className={cn('mt-6 flex flex-wrap gap-2', !right && 'md:justify-end')}>
                      <a href={directionsUrl(ev.venue)} target="_blank" rel="noopener noreferrer" className="btn-wine !px-4 !py-2.5 !text-[0.65rem]">
                        <Navigation className="h-3.5 w-3.5" aria-hidden="true" /> Directions
                      </a>
                      <a
                        href={googleCalendarUrl({ title: ev.title, start: ev.start, end: ev.end, venue: ev.venue })}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-ghost !px-4 !py-2.5 !text-[0.65rem]"
                      >
                        <CalendarPlus className="h-3.5 w-3.5" aria-hidden="true" /> Add to calendar
                      </a>
                    </div>
                  </div>
                </motion.article>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
