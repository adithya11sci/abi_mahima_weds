import { AnimatePresence, motion, type PanInfo } from 'framer-motion';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { wedding, type GalleryPhoto } from '../config/wedding';
import { cn } from '../lib/utils';
import { SectionHeading } from './ui/SectionHeading';

function Lightbox({
  photos,
  index,
  onClose,
  onIndex,
}: {
  photos: GalleryPhoto[];
  index: number;
  onClose: () => void;
  onIndex: (i: number) => void;
}) {
  const [dir, setDir] = useState(0);
  const go = useCallback(
    (delta: number) => {
      setDir(delta);
      onIndex((index + delta + photos.length) % photos.length);
    },
    [index, onIndex, photos.length],
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
    };
    window.addEventListener('keydown', onKey);
    document.body.classList.add('locked');
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.classList.remove('locked');
    };
  }, [go, onClose]);

  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -60 || info.velocity.x < -400) go(1);
    else if (info.offset.x > 60 || info.velocity.x > 400) go(-1);
  };

  const photo = photos[index];

  return (
    <motion.div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-wine-900/95 backdrop-blur"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      role="dialog"
      aria-modal="true"
      aria-label="Photo viewer"
      onClick={onClose}
    >
      <AnimatePresence initial={false} custom={dir} mode="popLayout">
        <motion.img referrerPolicy="no-referrer"
          key={photo.full ?? photo.src}
          src={photo.full ?? photo.src}
          alt={photo.alt}
          custom={dir}
          className="max-h-[85svh] max-w-[92vw] cursor-grab touch-pan-y select-none rounded-xl object-contain shadow-2xl active:cursor-grabbing"
          initial={{ opacity: 0, x: dir * 120 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: dir * -120 }}
          transition={{ duration: 0.35 }}
          drag={photos.length > 1 ? 'x' : false}
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.6}
          onDragEnd={onDragEnd}
          onClick={(e) => e.stopPropagation()}
          draggable={false}
        />
      </AnimatePresence>

      <button
        type="button"
        onClick={onClose}
        className="absolute right-4 top-4 inline-flex h-11 w-11 items-center justify-center rounded-full border border-gold-300/40 text-gold-100"
        aria-label="Close photo viewer"
      >
        <X className="h-6 w-6" />
      </button>
      {photos.length > 1 && (
        <>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              go(-1);
            }}
            className="absolute left-3 top-1/2 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-gold-300/40 text-gold-100 sm:inline-flex"
            aria-label="Previous photo"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              go(1);
            }}
            className="absolute right-3 top-1/2 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-gold-300/40 text-gold-100 sm:inline-flex"
            aria-label="Next photo"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </>
      )}
      <p className="absolute bottom-5 left-0 right-0 text-center text-xs font-bold uppercase tracking-[0.2em] text-gold-200/80">
        {photo.category} · {index + 1} / {photos.length}
      </p>
    </motion.div>
  );
}

export function Gallery() {
  const categories = useMemo(() => ['All', ...Array.from(new Set(wedding.gallery.map((p) => p.category)))], []);
  const [filter, setFilter] = useState('All');
  const [open, setOpen] = useState<number | null>(null);
  const photos = filter === 'All' ? wedding.gallery : wedding.gallery.filter((p) => p.category === filter);

  if (wedding.gallery.length === 0) return null;

  return (
    <section id="gallery" className="section bg-blush-100/50" aria-labelledby="gallery-title">
      <div className="container-luxe">
        <SectionHeading id="gallery-title" eyebrow="Frames & feelings" title={<>The Gallery</>} subtitle="Proof that the camera loves them almost as much as they love each other." />

        {categories.length > 2 && (
          <div className="no-scrollbar -mx-4 mb-10 flex gap-2 overflow-x-auto px-4 sm:justify-center">
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setFilter(c)}
                aria-pressed={filter === c}
                className={cn(
                  'shrink-0 rounded-full border px-5 py-2 text-[0.7rem] font-bold uppercase tracking-[0.18em] transition',
                  filter === c ? 'border-wine-700 bg-wine-700 text-ivory-100' : 'border-gold-300/60 text-wine-700 hover:bg-white',
                )}
              >
                {c}
              </button>
            ))}
          </div>
        )}

        <motion.ul layout className="columns-2 gap-3 sm:gap-4 md:columns-3">
          <AnimatePresence>
            {photos.map((p, i) => (
              <motion.li
                layout
                key={p.src}
                className="mb-3 break-inside-avoid sm:mb-4"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.6, delay: (i % 3) * 0.08 }}
              >
                <button
                  type="button"
                  onClick={() => setOpen(i)}
                  className="group relative block w-full overflow-hidden rounded-2xl border border-gold-300/40 bg-ivory-200"
                  aria-label={`Open photo: ${p.alt}`}
                >
                  <img referrerPolicy="no-referrer" referrerPolicy="no-referrer"
                    src={p.src}
                    alt={p.alt}
                    loading="lazy"
                    decoding="async"
                    className="w-full transition duration-700 ease-out group-hover:scale-110"
                  />
                  <span className="absolute inset-0 bg-gradient-to-t from-wine-900/60 to-transparent opacity-0 transition duration-500 group-hover:opacity-100" />
                  <span className="absolute bottom-3 left-3 text-[0.65rem] font-bold uppercase tracking-[0.2em] text-ivory-100 opacity-0 transition duration-500 group-hover:opacity-100">
                    {p.category}
                  </span>
                </button>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      </div>

      <AnimatePresence>
        {open !== null && photos[open] && (
          <Lightbox photos={photos} index={open} onClose={() => setOpen(null)} onIndex={setOpen} />
        )}
      </AnimatePresence>
    </section>
  );
}
