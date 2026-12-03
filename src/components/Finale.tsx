import { motion } from 'framer-motion';
import { useState } from 'react';
import { Check, Share2 } from 'lucide-react';
import { wedding } from '../config/wedding';
import { copyText } from '../lib/utils';
import { DiyaRow } from './ui/Diya';
import { Monogram } from './ui/Monogram';
import { Toran } from './ui/Toran';
import { Petals, Sparkles } from './ui/Petals';

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function Finale() {
  const [shareState, setShareState] = useState<'idle' | 'copied' | 'failed'>('idle');

  const share = async () => {
    const url = window.location.href.split('#')[0];
    const data = {
      title: `${wedding.bride.shortName} ❤️ ${wedding.groom.shortName} — Wedding Invitation`,
      text: `You're invited to ${wedding.bride.shortName} & ${wedding.groom.shortName}'s wedding on ${wedding.weddingDateLabel}!`,
      url,
    };
    if (navigator.share) {
      try {
        await navigator.share(data);
        return;
      } catch (err) {
        if ((err as DOMException)?.name === 'AbortError') return; // user closed the sheet
      }
    }
    const ok = await copyText(url);
    setShareState(ok ? 'copied' : 'failed');
    window.setTimeout(() => setShareState('idle'), 2500);
  };

  const lines = ['Two Families.', 'One Celebration.', 'A Lifetime of Memories.'];

  return (
    <section id="finale" className="velvet relative overflow-hidden px-5 pb-10 pt-28 text-center sm:px-6 sm:pb-28 sm:pt-36 md:pb-40" aria-labelledby="finale-title">
      <Toran />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(207,169,106,.25),transparent_65%)]" />
      <Sparkles count={30} />
      <Petals count={12} />

      <div className="relative mx-auto max-w-4xl">
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
          <Monogram className="mx-auto w-20 text-[11px] sm:w-28 sm:text-[13px]" />
        </motion.div>

        <h2 id="finale-title" className="mt-8 font-display text-[2.2rem] font-semibold leading-tight text-ivory-100 sm:mt-10 sm:text-6xl md:text-7xl">
          {lines.map((l, i) => (
            <motion.span
              key={l}
              className={i === 2 ? 'text-gold-foil block italic' : 'block'}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.25, duration: 1, ease }}
            >
              {l}
            </motion.span>
          ))}
        </h2>

        <motion.p
          className="mx-auto mt-6 max-w-lg text-base text-ivory-200/80 sm:mt-8 sm:text-lg"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.9 }}
        >
          Your presence will make our celebration complete.
        </motion.p>

        <DiyaRow className="mt-8 sm:mt-10" />

        <motion.div
          className="mt-6 sm:mt-10"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 1.1, duration: 0.8, ease }}
        >
          <p className="font-script text-[2.6rem] leading-tight text-gold-200 sm:text-6xl">
            {wedding.bride.shortName} <span className="text-blush-300">&amp;</span> {wedding.groom.shortName}
          </p>
          <p className="mt-3 text-xs font-bold uppercase tracking-luxe text-ivory-200/70">{wedding.weddingDateLabel}</p>
        </motion.div>

        <motion.button
          type="button"
          onClick={share}
          className="btn-gold mt-10 w-full max-w-xs px-8 py-4 sm:mt-12 sm:w-auto sm:max-w-none"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.96 }}
          aria-live="polite"
        >
          {shareState === 'copied' ? <Check className="h-4 w-4" aria-hidden="true" /> : <Share2 className="h-4 w-4" aria-hidden="true" />}
          {shareState === 'copied' ? 'Link copied!' : shareState === 'failed' ? 'Copy failed — share the URL' : 'Share this invitation'}
        </motion.button>
      </div>

      <footer className="relative mt-16 text-[0.65rem] sm:mt-24 sm:text-[0.7rem] uppercase tracking-[0.25em] text-ivory-200/40">
        Made with love, chai &amp; a little drama <span aria-hidden="true">✨</span>
      </footer>
    </section>
  );
}
