import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { wedding } from '../config/wedding';
import { cn } from '../lib/utils';

const LINKS = [
  { href: '#couple', label: 'Couple' },
  { href: '#events', label: 'Events' },
  { href: '#location', label: 'Venue' },
  ...(wedding.gallery.length ? [{ href: '#gallery', label: 'Gallery' }] : []),
  { href: '#gift', label: 'Gift' },
  { href: '#rsvp', label: 'RSVP' },
];

export function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle('locked', open);
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <>
      <motion.nav
        className="fixed inset-x-0 top-0 z-40 flex justify-center px-3 pt-3"
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        aria-label="Main"
      >
        <div
          className={cn(
            'flex w-full max-w-5xl items-center justify-between rounded-full border px-4 py-2 transition-all duration-500 sm:px-6',
            scrolled ? 'border-gold-300/50 bg-ivory-50/85 shadow-luxe backdrop-blur-md' : 'border-transparent bg-transparent',
          )}
        >
          <a href="#home" className="font-display text-2xl font-semibold italic text-wine-700" aria-label="Back to top">
            {wedding.monogram.left}
            <span className="mx-0.5 font-script text-xl not-italic text-gold-500">&amp;</span>
            {wedding.monogram.right}
          </a>
          <ul className="hidden items-center gap-7 md:flex">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="relative text-[0.7rem] font-bold uppercase tracking-[0.22em] text-wine-800/80 transition hover:text-wine-600 after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-gold-400 after:transition-all hover:after:w-full"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full text-wine-700 md:hidden"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            aria-expanded={open}
          >
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {open && (
          <motion.div
            className="velvet fixed inset-0 z-50 flex flex-col items-center justify-center md:hidden"
            initial={{ clipPath: 'circle(0% at 90% 5%)' }}
            animate={{ clipPath: 'circle(150% at 90% 5%)' }}
            exit={{ clipPath: 'circle(0% at 90% 5%)' }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
          >
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="absolute right-5 top-5 inline-flex h-11 w-11 items-center justify-center rounded-full border border-gold-300/40 text-gold-200"
              aria-label="Close menu"
            >
              <X className="h-6 w-6" />
            </button>
            <ul className="space-y-6 text-center">
              {LINKS.map((l, i) => (
                <motion.li
                  key={l.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 + i * 0.06 }}
                >
                  <a href={l.href} onClick={() => setOpen(false)} className="font-display text-4xl italic text-ivory-100">
                    {l.label}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
