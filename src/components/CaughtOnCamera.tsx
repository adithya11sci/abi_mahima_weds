import { motion } from 'framer-motion';
import { useState } from 'react';
import { wedding, type FunnyPhoto } from '../config/wedding';
import { LoveTap } from './ui/LoveTap';
import { SectionHeading } from './ui/SectionHeading';

const TILTS = [-4, 3, -2, 4, -3, 2];
const TAPE = ['bg-blush-300/70', 'bg-gold-300/70', 'bg-forest-500/40', 'bg-wine-300/60', 'bg-gold-200/80'];

function Polaroid({ photo, index }: { photo: FunnyPhoto; index: number }) {
  const [failed, setFailed] = useState(false);
  const tilt = TILTS[index % TILTS.length];
  if (failed) return null;

  return (
    <motion.figure
      className="relative w-[78vw] max-w-[300px] shrink-0 snap-center bg-white p-3 pb-4 shadow-luxe sm:w-auto sm:max-w-none"
      style={{ rotate: tilt }}
      initial={{ opacity: 0, y: 60, rotate: tilt * 3 }}
      whileInView={{ opacity: 1, y: 0, rotate: tilt }}
      whileHover={{ rotate: 0, scale: 1.04, zIndex: 10 }}
      whileTap={{ rotate: 0, scale: 1.02 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ type: 'spring', stiffness: 90, damping: 14, delay: (index % 3) * 0.08 }}
    >
      {/* washi tape */}
      <span
        className={`absolute -top-3 left-1/2 h-6 w-24 -translate-x-1/2 rotate-[-3deg] ${TAPE[index % TAPE.length]} shadow-sm`}
        aria-hidden="true"
      />
      <LoveTap>
      <div className="relative aspect-[4/5] overflow-hidden bg-ivory-200">
        <img
          referrerPolicy="no-referrer"
          src={photo.src}
          alt={photo.alt}
          loading="lazy"
          decoding="async"
          onError={() => setFailed(true)}
          style={{ objectPosition: photo.position ?? "50% 25%" }}
          className="h-full w-full object-cover"
        />
        <span
          className="absolute -bottom-1 -right-1 flex h-14 w-14 rotate-12 items-center justify-center rounded-full border-4 border-white bg-gold-200 text-3xl shadow-md"
          aria-hidden="true"
        >
          {photo.sticker}
        </span>
      </div>
      </LoveTap>
      <figcaption className="mt-3 whitespace-pre-line px-1 font-hand text-[1.35rem] leading-snug text-wine-800">
        {photo.caption}
      </figcaption>
    </motion.figure>
  );
}

export function CaughtOnCamera() {
  if (wedding.funnyPhotos.length === 0) return null;

  return (
    <section id="caught" className="section overflow-hidden bg-blush-100/70" aria-labelledby="caught-title">
      <div className="container-luxe">
        <SectionHeading
          id="caught-title"
          eyebrow="Unofficial behind the scenes"
          title={<>Caught on Camera <span aria-hidden="true">📸</span></>}
          subtitle="Real photos. Fake subtitles. 100% genuine drama."
        />
      </div>

      {/* Mobile: swipeable strip. Tablet/desktop: scattered grid. */}
      <div className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-6 overflow-x-auto px-[11vw] pb-8 pt-4 sm:mx-auto sm:grid sm:max-w-5xl sm:grid-cols-2 sm:gap-10 sm:overflow-visible sm:px-6 lg:grid-cols-3">
        {wedding.funnyPhotos.map((p, i) => (
          <Polaroid key={p.src} photo={p} index={i} />
        ))}
      </div>
      <p className="mt-2 text-center text-[0.65rem] font-bold uppercase tracking-[0.25em] text-wine-700/50 sm:hidden" aria-hidden="true">
        Swipe for more drama →
      </p>
    </section>
  );
}
