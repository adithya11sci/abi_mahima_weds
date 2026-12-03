import { AnimatePresence, motion } from 'framer-motion';
import { useState } from 'react';
import { Check, Copy, Landmark, MapPin, Navigation } from 'lucide-react';
import { wedding } from '../config/wedding';
import { useCopy } from '../hooks/useCopy';
import { cn, directionsUrl, mapEmbedUrl, venueAddress } from '../lib/utils';
import { SectionHeading } from './ui/SectionHeading';

export function Location() {
  const [active, setActive] = useState(0);
  const { status, copy } = useCopy();
  const loc = wedding.locations[active];
  const venue = loc.venue;

  return (
    <section id="location" className="section bg-ivory-100" aria-labelledby="loc-title">
      <div className="container-luxe">
        <SectionHeading
          id="loc-title"
          eyebrow="Navigation mode: ON"
          title={<>Don’t Get Lost. The Wedding Is This Way! <span aria-hidden="true">📍</span></>}
          subtitle="Google Maps knows the way. Your uncle who ‘knows a shortcut’ does not."
        />

        {wedding.locations.length > 1 && (
          <div className="mx-auto mb-8 flex w-full max-w-xl rounded-full border border-gold-300/60 bg-white/70 p-1" role="tablist" aria-label="Venues">
            {wedding.locations.map((l, i) => (
              <button
                key={l.label}
                type="button"
                role="tab"
                aria-selected={active === i}
                aria-controls="venue-panel"
                onClick={() => setActive(i)}
                className={cn(
                  'relative flex-1 rounded-full px-3 py-3 text-[0.65rem] font-bold uppercase tracking-[0.15em] transition sm:text-xs',
                  active === i ? 'text-ivory-100' : 'text-wine-700 hover:text-wine-500',
                )}
              >
                {active === i && (
                  <motion.span layoutId="venue-pill" className="absolute inset-0 rounded-full bg-wine-700" transition={{ type: 'spring', stiffness: 300, damping: 30 }} />
                )}
                <span className="relative sm:hidden">{l.short}</span><span className="relative hidden sm:inline">{l.label}</span>
              </button>
            ))}
          </div>
        )}

        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            id="venue-panel"
            role="tabpanel"
            className="grid overflow-hidden rounded-[1.5rem] sm:rounded-[2rem] border border-gold-300/50 bg-white shadow-luxe lg:grid-cols-[1.4fr_1fr]"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.45 }}
          >
            <div className="relative h-[280px] bg-ivory-200 sm:h-[420px] lg:h-full lg:min-h-[460px]">
              <iframe
                title={`Map showing ${venue.name}`}
                src={mapEmbedUrl(venue)}
                className="absolute inset-0 h-full w-full border-0 grayscale-[30%] sepia-[15%]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>

            <div className="flex flex-col justify-center p-5 sm:p-10">
              <p className="eyebrow">{loc.label}</p>
              <h3 className="mt-3 font-display text-3xl font-semibold leading-tight text-wine-800 sm:text-4xl">{venue.name}</h3>
              <address className="mt-3 flex gap-2 text-sm not-italic leading-relaxed text-wine-900/75 sm:mt-4 sm:gap-3 sm:text-base">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-gold-500" aria-hidden="true" />
                <span>
                  {venue.addressLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </span>
              </address>
              {venue.landmark && (
                <p className="mt-3 flex gap-3 text-sm text-wine-900/70">
                  <Landmark className="mt-0.5 h-4 w-4 shrink-0 text-gold-500 sm:h-5 sm:w-5" aria-hidden="true" />
                  <span>
                    <span className="font-semibold text-wine-800">Landmark:</span> {venue.landmark}
                  </span>
                </p>
              )}

              <div className="mt-5 grid grid-cols-2 gap-2 sm:mt-8 sm:flex sm:gap-3 lg:flex-col xl:flex-row">
                <a href={directionsUrl(venue)} target="_blank" rel="noopener noreferrer" className="btn-wine flex-1 !px-2 !text-[0.62rem] !tracking-[0.12em] sm:!px-6 sm:!text-xs sm:!tracking-[0.2em]">
                  <Navigation className="h-4 w-4" aria-hidden="true" /> Get directions
                </a>
                <button type="button" onClick={() => copy(venueAddress(venue))} className="btn-ghost flex-1 !px-2 !text-[0.62rem] !tracking-[0.12em] sm:!px-6 sm:!text-xs sm:!tracking-[0.2em]" aria-live="polite">
                  {status === 'copied' ? <Check className="h-4 w-4" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}
                  {status === 'copied' ? 'Address copied!' : status === 'failed' ? 'Copy failed' : 'Copy address'}
                </button>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
