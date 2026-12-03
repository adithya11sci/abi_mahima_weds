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

        {/* Mobile: swipeable ticket cards */}
        <ol className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-[8vw] pb-4 md:hidden" aria-label="Events">
          {visibleEvents.map((ev, i) => {
            const Icon = ICONS[ev.kind];
            const { day, month } = formatDayMonth(ev.start);
            return (
              <motion.li
                key={ev.id}
                className="relative w-[84vw] max-w-[340px] shrink-0 snap-center overflow-hidden rounded-[1.5rem] bg-ivory-50 text-wine-900 shadow-luxe"
                initial={{ opacity: 0, y: 30, rotate: i % 2 ? 2 : -2 }}
                whileInView={{ opacity: 1, y: 0, rotate: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: i * 0.08, ease }}
              >
                {/* ticket header */}
                <div className="relative flex items-center gap-3 bg-gradient-to-r from-wine-700 to-wine-500 px-4 py-3 text-gold-100">
                  <div className="flex flex-col items-center leading-none">
                    <span className="font-display text-3xl font-semibold">{day}</span>
                    <span className="text-[0.55rem] font-bold tracking-[0.2em]">{month}</span>
                  </div>
                  <div className="h-9 w-px bg-gold-200/40" />
                  <div className="min-w-0 flex-1">
                    {ev.note && <p className="text-[0.55rem] font-bold uppercase tracking-[0.25em] text-gold-300">{ev.note}</p>}
                    <h3 className="truncate font-display text-xl font-semibold">{ev.title}</h3>
                  </div>
                  <motion.span
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/15"
                    animate={reduce ? undefined : { rotate: [0, -12, 12, 0] }}
                    transition={{ repeat: Infinity, duration: 2.4, delay: i * 0.3 }}
                    aria-hidden="true"
                  >
                    <Icon className="h-4 w-4" />
                  </motion.span>
                </div>
                {/* perforation */}
                <div className="relative h-0 border-t-2 border-dashed border-gold-300/60" aria-hidden="true">
                  <span className="absolute -left-2.5 -top-2.5 h-5 w-5 rounded-full bg-wine-800" />
                  <span className="absolute -right-2.5 -top-2.5 h-5 w-5 rounded-full bg-wine-800" />
                </div>
                <div className="space-y-1.5 px-4 pb-4 pt-3 text-[0.8rem] leading-snug text-wine-900/80">
                  <p className="flex items-start gap-1.5">
                    <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold-500" aria-hidden="true" />
                    <span>
                      {formatEventDate(ev.start).replace(/,? \d{4}$/, '')}
                      {ev.timeLabel && <> · <strong className="font-semibold">{ev.timeLabel}</strong></>}
                    </span>
                  </p>
                  <p className="flex items-start gap-1.5">
                    <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold-500" aria-hidden="true" />
                    <span>
                      <strong className="font-semibold text-wine-800">{ev.venue.name}</strong>, {ev.venue.addressLines.join(' ')}
                    </span>
                  </p>
                  <div className="grid grid-cols-2 gap-2 pt-2">
                    <a href={directionsUrl(ev.venue)} target="_blank" rel="noopener noreferrer" className="btn-wine !min-h-[40px] !gap-1.5 !px-2 !py-2 !text-[0.6rem] !tracking-[0.12em]">
                      <Navigation className="h-3 w-3" aria-hidden="true" /> Directions
                    </a>
                    <a
                      href={googleCalendarUrl({ title: ev.title, start: ev.start, end: ev.end, venue: ev.venue })}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-ghost !min-h-[40px] !gap-1.5 !px-2 !py-2 !text-[0.6rem] !tracking-[0.12em]"
                    >
                      <CalendarPlus className="h-3 w-3" aria-hidden="true" /> Calendar
                    </a>
                  </div>
                </div>
              </motion.li>
            );
          })}
        </ol>
        {visibleEvents.length > 1 && (
          <p className="mt-3 text-center text-[0.6rem] font-bold uppercase tracking-[0.25em] text-gold-200/60 md:hidden" aria-hidden="true">
            Swipe for all {visibleEvents.length} events →
          </p>
        )}

        {/* Tablet & desktop: animated vertical timeline */}
        <ol ref={listRef} className="relative mx-auto hidden max-w-5xl md:block">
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
