import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Check, Copy, Gift as GiftIcon, Pencil, Smartphone, Wallet } from 'lucide-react';
import { wedding } from '../config/wedding';
import { useCopy } from '../hooks/useCopy';
import { SectionHeading } from './ui/SectionHeading';
import { Sparkles } from './ui/Petals';

const { gift } = wedding;
const inr = new Intl.NumberFormat('en-IN');
const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

type Phase = 'closed' | 'shaking' | 'opening' | 'open';

/**
 * UPI deep link — only built from the family's VERIFIED UPI ID. We never derive
 * a VPA from a phone number. The guest's UPI app shows the payee before paying,
 * and we never show a "payment successful" state (we can't know that).
 */
function upiLink(upiId: string, amount: number) {
  const params = new URLSearchParams({ pa: upiId });
  if (gift.payeeName) params.set('pn', gift.payeeName);
  if (amount > 0) params.set('am', amount.toFixed(2));
  params.set('cu', 'INR');
  params.set('tn', `Wedding gift for ${wedding.bride.shortName} & ${wedding.groom.shortName}`);
  return `upi://pay?${params.toString()}`;
}

/** Live, cheeky reaction to whatever amount the guest types. */
function amountReaction(amount: number): { tier: string; text: string } {
  if (amount <= 0) return { tier: 'zero', text: 'Zero? Bold move. Your blessings have been noted… in pencil. ✏️😶' };
  if (amount < 500) return { tier: 'low', text: 'Budget-friendly blessings! The couple respects your financial discipline. 📉🙏' };
  if (amount < 1000) return { tier: 'classic', text: 'Classic choice! The perfect balance between love and your monthly EMI. 😌' };
  if (amount < 2000) return { tier: 'generous', text: 'Ooh, generous! You’ve been upgraded to the front row. 🪑✨' };
  if (amount < 5000) return { tier: 'vip', text: 'VIP alert! An extra sweet at the buffet is being reserved for you. 🍬👑' };
  if (amount < 10000) return { tier: 'legend', text: 'Legend status! The couple may name their Wi-Fi after you. 📶❤️' };
  return { tier: 'sponsor', text: 'Wait… are you the official sponsor? Please come on stage. 🎤🏆' };
}

function CopyButton({ value, label }: { value: string; label: string }) {
  const { status, copy } = useCopy();
  return (
    <button type="button" onClick={() => copy(value)} className="btn-ghost-light w-full !px-2 !text-[0.62rem] !tracking-[0.12em] sm:w-auto sm:!px-6 sm:!text-xs sm:!tracking-[0.2em]" aria-live="polite">
      {status === 'copied' ? <Check className="h-4 w-4" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}
      {status === 'copied' ? 'Copied!' : status === 'failed' ? 'Copy failed' : label}
    </button>
  );
}

/** Emoji + paper confetti that explodes out of the box once. */
function Confetti() {
  const pieces = useMemo(
    () =>
      Array.from({ length: 34 }).map((_, i) => {
        const angle = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 1.5;
        const dist = 140 + Math.random() * 180;
        return {
          i,
          x: Math.cos(angle) * dist,
          y: Math.sin(angle) * dist,
          rotate: Math.random() * 720 - 360,
          emoji: i % 3 === 0 ? ['🎉', '💸', '✨', '🎊', '💖', '🪙'][i % 6] : null,
          color: ['bg-gold-300', 'bg-wine-500', 'bg-blush-300', 'bg-ivory-50', 'bg-gold-500'][i % 5],
        };
      }),
    [],
  );
  return (
    <div className="pointer-events-none absolute left-1/2 top-[40%] z-20" aria-hidden="true">
      {pieces.map((p) => (
        <motion.span
          key={p.i}
          className={`absolute ${p.emoji ? 'text-2xl' : `h-3 w-1.5 rounded-sm ${p.color}`}`}
          initial={{ x: 0, y: 0, opacity: 1, scale: 0.3, rotate: 0 }}
          animate={{ x: p.x, y: [0, p.y, p.y + 220], opacity: [1, 1, 0], scale: 1, rotate: p.rotate }}
          transition={{ duration: 2.2, ease: 'easeOut', times: [0, 0.45, 1] }}
        >
          {p.emoji}
        </motion.span>
      ))}
    </div>
  );
}

/** A wrapped gift box drawn in CSS. Wobbles to tempt a tap, shakes, then the lid flies off. */
function GiftBox({ phase, onOpen }: { phase: Phase; onOpen: () => void }) {
  const lidOff = phase === 'opening' || phase === 'open';
  return (
    <motion.button
      type="button"
      onClick={onOpen}
      disabled={phase !== 'closed'}
      aria-label="Open the gift box to reveal the shagun details"
      className="relative mx-auto flex cursor-pointer flex-col items-center rounded-3xl p-4 outline-none focus-visible:ring-2 focus-visible:ring-gold-300"
      animate={
        phase === 'shaking'
          ? { rotate: [0, -9, 9, -11, 11, -7, 7, 0], scale: [1, 1.04, 1.04, 1.08, 1.08, 1.1, 1.1, 1.12] }
          : phase === 'closed'
            ? { rotate: [0, 0, -4, 4, -3, 3, 0], y: [0, -8, 0, 0, 0, 0, 0] }
            : { rotate: 0, scale: 1.12 }
      }
      transition={
        phase === 'shaking' ? { duration: 0.85 } : phase === 'closed' ? { duration: 2.2, repeat: Infinity, repeatDelay: 0.8 } : { duration: 0.3 }
      }
      whileHover={phase === 'closed' ? { scale: 1.06 } : undefined}
      whileTap={phase === 'closed' ? { scale: 0.96 } : undefined}
    >
      {/* glow */}
      <span className="pointer-events-none absolute inset-0 -z-0 animate-glow rounded-full bg-gold-400/25 blur-3xl" aria-hidden="true" />

      {/* lid + bow */}
      <motion.span
        className="relative z-10 block h-10 w-[12.5rem] rounded-lg bg-gradient-to-b from-wine-500 to-wine-700 shadow-[0_6px_14px_rgba(0,0,0,.35)] sm:h-12 sm:w-[15.5rem]"
        animate={lidOff ? { y: -190, x: 40, rotate: 28, opacity: 0 } : { y: 0, x: 0, rotate: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease }}
        aria-hidden="true"
      >
        <span className="absolute inset-y-0 left-1/2 w-8 -translate-x-1/2 bg-gradient-to-r from-gold-500 via-gold-200 to-gold-500 sm:w-10" />
        <span className="absolute -top-9 left-1/2 h-10 w-14 -translate-x-[95%] rotate-[-25deg] rounded-[50%] border-[7px] border-gold-300 sm:-top-10 sm:h-11 sm:w-16" />
        <span className="absolute -top-9 left-1/2 h-10 w-14 -translate-x-[5%] rotate-[25deg] rounded-[50%] border-[7px] border-gold-300 sm:-top-10 sm:h-11 sm:w-16" />
        <span className="absolute -top-3 left-1/2 h-6 w-6 -translate-x-1/2 rounded-full bg-gold-300 shadow" />
      </motion.span>

      {/* body */}
      <span
        className="relative -mt-1 block h-36 w-[11rem] overflow-hidden rounded-b-xl bg-gradient-to-b from-wine-600 to-wine-800 shadow-[0_20px_40px_rgba(0,0,0,.45)] sm:h-44 sm:w-[14rem]"
        aria-hidden="true"
      >
        <span className="absolute inset-0 opacity-30 [background-image:radial-gradient(circle,#DEC08A_1.5px,transparent_2px)] [background-size:18px_18px]" />
        <span className="absolute inset-y-0 left-1/2 w-8 -translate-x-1/2 bg-gradient-to-r from-gold-500 via-gold-200 to-gold-500 sm:w-10" />
        {lidOff && (
          <motion.span
            className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-gold-200/90 to-transparent"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          />
        )}
      </span>

      {/* gift tag */}
      <span
        className="absolute -right-3 top-[46%] z-10 rotate-12 rounded-md border border-gold-400 bg-ivory-50 px-2 py-1 font-hand text-base leading-none text-wine-700 shadow-md sm:-right-6 sm:text-lg"
        aria-hidden="true"
      >
        For you 💌
      </span>
    </motion.button>
  );
}

export function Gift() {
  const [phase, setPhase] = useState<Phase>('closed');
  const [amountText, setAmountText] = useState(String(gift.amount));
  const amount = Number.parseInt(amountText, 10) || 0;
  const timers = useRef<number[]>([]);
  useEffect(() => () => timers.current.forEach((t) => window.clearTimeout(t)), []);

  const open = () => {
    if (phase !== 'closed') return;
    setPhase('shaking');
    timers.current.push(
      window.setTimeout(() => setPhase('opening'), 850),
      window.setTimeout(() => setPhase('open'), 1650),
    );
  };

  return (
    <section id="gift" className="section relative overflow-hidden bg-forest-900 text-ivory-100" aria-labelledby="gift-title">
      <div className="jaali pointer-events-none absolute inset-0 opacity-30" />
      <Sparkles count={20} />
      <div className="container-luxe relative">
        <SectionHeading
          id="gift-title"
          eyebrow="The digital gift box"
          title={<>Your Blessings Are Priceless <span aria-hidden="true">❤️</span></>}
          subtitle="Psst… we hid a little surprise for you below. Go on, open it! 🎁"
          light
        />

        <div className="relative mx-auto min-h-[22rem] max-w-4xl">
          {(phase === 'opening' || phase === 'open') && <Confetti />}

          <AnimatePresence mode="wait">
            {phase !== 'open' ? (
              <motion.div
                key="box"
                className="flex flex-col items-center pt-10 text-center"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                exit={{ opacity: 0, scale: 0.6, filter: 'blur(4px)' }}
                transition={{ duration: 0.5, ease }}
              >
                <GiftBox phase={phase} onOpen={open} />
                <motion.p
                  className="mt-8 font-display text-2xl italic text-gold-200 sm:text-3xl"
                  animate={phase === 'closed' ? { opacity: [0.6, 1, 0.6] } : { opacity: 0 }}
                  transition={{ duration: 1.8, repeat: phase === 'closed' ? Infinity : 0 }}
                >
                  {phase === 'closed' ? 'Tap the box to open your surprise' : 'Opening…'}
                </motion.p>
                <p className="mt-2 max-w-xs text-[0.75rem] text-ivory-200/60 sm:text-sm">
                  Warning: contains zero chocolates. 🍫❌ Fragile — handle with blessings.
                </p>
              </motion.div>
            ) : (
              <motion.div
                key="details"
                initial={{ opacity: 0, scale: 0.7, y: 40 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ type: 'spring', stiffness: 140, damping: 16 }}
              >
                <motion.p
                  className="mb-5 text-center font-display text-3xl font-semibold text-gold-200 sm:mb-8 sm:text-5xl"
                  initial={{ opacity: 0, y: -10, scale: 0.8 }}
                  animate={{ opacity: 1, y: 0, scale: [0.8, 1.15, 1] }}
                  transition={{ duration: 0.7, delay: 0.15 }}
                >
                  Surprise! <span aria-hidden="true">🎉</span>
                </motion.p>

                <div className="grid items-center gap-8 rounded-[1.75rem] border border-gold-300/30 bg-white/[0.04] p-5 backdrop-blur sm:gap-10 sm:p-10 md:grid-cols-2">
                  <div className="text-center md:text-left">
                    <p className="eyebrow text-gold-300">You’ve unlocked the blessing box</p>
                    <p className="mt-3 text-sm leading-relaxed text-ivory-200/80 sm:mt-4 sm:text-base">
                      Your presence is the biggest gift. But if you’re feeling extra generous, we’ve made it easy!{' '}
                      <span aria-hidden="true">😎</span>
                    </p>

                    <label className="mt-5 block text-left sm:mt-6">
                      <span className="flex items-center gap-2 text-[0.65rem] font-bold uppercase tracking-[0.2em] text-gold-300">
                        <Pencil className="h-3.5 w-3.5" aria-hidden="true" /> Amount · edit as you like
                      </span>
                      <span className="mt-2 flex items-center rounded-2xl border border-gold-300/40 bg-black/20 px-4 transition-colors focus-within:border-gold-200 focus-within:bg-black/30">
                        <span className="font-display text-3xl text-gold-200" aria-hidden="true">₹</span>
                        <input
                          type="text"
                          inputMode="numeric"
                          autoComplete="off"
                          value={amountText}
                          onChange={(e) => setAmountText(e.target.value.replace(/\D/g, '').slice(0, 7))}
                          aria-label="Gift amount in rupees"
                          className="w-full bg-transparent py-3 pl-2 font-display text-3xl text-ivory-100 outline-none placeholder:text-ivory-200/30"
                          placeholder={String(gift.amount)}
                        />
                      </span>
                    </label>
                    <div className="mt-2 min-h-[2.75rem] text-left" aria-live="polite">
                      <AnimatePresence mode="wait">
                        <motion.p
                          key={amountReaction(amount).tier}
                          className="font-hand text-[1.25rem] leading-snug text-gold-200 sm:text-[1.4rem]"
                          initial={{ opacity: 0, y: 8, rotate: -1 }}
                          animate={{ opacity: 1, y: 0, rotate: 0 }}
                          exit={{ opacity: 0, y: -6 }}
                          transition={{ duration: 0.3 }}
                        >
                          {amountReaction(amount).text}
                        </motion.p>
                      </AnimatePresence>
                    </div>

                    <div className="mt-4 rounded-2xl border border-gold-300/25 bg-black/10 p-3 text-left sm:mt-6 sm:p-4">
                      <p className="flex items-center gap-2 text-[0.65rem] font-bold uppercase tracking-[0.2em] text-gold-300">
                        <Smartphone className="h-3.5 w-3.5" aria-hidden="true" /> UPI mobile number
                      </p>
                      <p className="mt-1 font-display text-[1.9rem] tracking-wider text-ivory-100 sm:text-3xl">
                        {gift.mobile.replace(/(\d{5})(\d{5})/, '$1 $2')}
                      </p>
                      {gift.upiId && (
                        <>
                          <p className="mt-4 flex items-center gap-2 text-[0.65rem] font-bold uppercase tracking-[0.2em] text-gold-300">
                            <Wallet className="h-4 w-4" aria-hidden="true" /> UPI ID
                          </p>
                          <p className="mt-1 break-all font-mono text-lg text-ivory-100">{gift.upiId}</p>
                        </>
                      )}
                    </div>

                    <div className="mt-4 grid grid-cols-2 gap-2 sm:mt-6 sm:flex sm:flex-wrap sm:gap-3">
                      {gift.upiId && (
                        <a href={upiLink(gift.upiId, amount)} className="btn-gold col-span-2 w-full sm:w-auto md:hidden">
                          <GiftIcon className="h-4 w-4" aria-hidden="true" /> {amount > 0 ? `Pay ₹${inr.format(amount)} via UPI` : 'Pay via UPI'}
                        </a>
                      )}
                      {gift.upiId && <CopyButton value={gift.upiId} label="Copy UPI ID" />}
                      <div className={gift.upiId ? '' : 'col-span-2'}>
                        <CopyButton value={gift.mobile} label="Copy number" />
                      </div>
                    </div>
                    <p className="mt-4 font-hand text-[1.15rem] leading-snug text-ivory-200/80 sm:text-xl">
                      P.S. No pressure… but the groom is checking his phone every 5 minutes. 👀📱
                    </p>
                    <p className="mt-3 text-[0.68rem] leading-relaxed text-ivory-200/50 sm:mt-4 sm:text-xs">
                      Please verify the payee name in your UPI app before paying. Payments go directly to the family — this
                      site never sees or confirms transactions.
                    </p>
                  </div>

                  <div className="flex justify-center">
                    {gift.qrImage ? (
                      <motion.figure
                        className="relative w-full max-w-[300px] rounded-[1.75rem] bg-ivory-50 p-5 text-center shadow-glow"
                        initial={{ rotate: -6, opacity: 0 }}
                        animate={{ rotate: 0, opacity: 1 }}
                        transition={{ type: 'spring', stiffness: 120, damping: 14, delay: 0.4 }}
                      >
                        <img
                          referrerPolicy="no-referrer"
                          src={gift.qrImage}
                          alt={`UPI QR code for ${gift.payeeName ?? 'the family'}${gift.upiId ? ` (${gift.upiId})` : ''}`}
                          className="mx-auto w-full rounded-xl object-contain"
                        />
                        <figcaption className="mt-2 text-[0.7rem] font-semibold text-wine-900/60">GPay · PhonePe · Paytm · BHIM</figcaption>
                        <p className="mt-1 font-hand text-lg leading-snug text-wine-700">
                          Side effects of scanning: instant good karma &amp; a happy couple. ✨
                        </p>
                        <span className="absolute -right-3 -top-4 rotate-12 sm:-right-5" aria-hidden="true">
                          <span className="block animate-bob rounded-full border-2 border-white bg-wine-600 px-3 py-1.5 font-hand text-base leading-none text-gold-100 shadow-lg">
                            Shagun HQ 🏦
                          </span>
                        </span>
                      </motion.figure>
                    ) : (
                      <motion.div
                        className="flex w-full max-w-[300px] items-center gap-3 rounded-2xl border border-gold-300/30 bg-black/10 p-4 text-left sm:block sm:rounded-[1.75rem] sm:p-8 sm:text-center"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5, duration: 0.6, ease }}
                      >
                        <GiftIcon className="h-8 w-8 shrink-0 animate-bob text-gold-300 sm:mx-auto sm:h-14 sm:w-14" aria-hidden="true" />
                        <div>
                          <p className="font-display text-lg italic text-ivory-100 sm:mt-4 sm:text-2xl">Open any UPI app</p>
                          <p className="mt-1 text-[0.78rem] leading-relaxed text-ivory-200/70 sm:mt-2 sm:text-sm">
                            Choose “Pay to phone number”, enter the number shown, and send your blessings.
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
