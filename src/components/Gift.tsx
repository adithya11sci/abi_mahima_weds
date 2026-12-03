import { motion } from 'framer-motion';
import { Check, Copy, Gift as GiftIcon, Smartphone, Wallet } from 'lucide-react';
import { wedding } from '../config/wedding';
import { useCopy } from '../hooks/useCopy';
import { SectionHeading } from './ui/SectionHeading';
import { Sparkles } from './ui/Petals';

const { gift } = wedding;
const inr = new Intl.NumberFormat('en-IN');

/**
 * UPI deep link — only built from the family's VERIFIED UPI ID. We never derive
 * a VPA from a phone number. The guest's UPI app shows the payee before paying,
 * and we never show a "payment successful" state (we can't know that).
 */
function upiLink(upiId: string) {
  const params = new URLSearchParams({
    pa: upiId,
    am: gift.amount.toFixed(2),
    cu: 'INR',
    tn: `Wedding gift for ${wedding.bride.shortName} & ${wedding.groom.shortName}`,
  });
  if (gift.payeeName) params.set('pn', gift.payeeName);
  return `upi://pay?${params.toString()}`;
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

export function Gift() {
  return (
    <section id="gift" className="section relative overflow-hidden bg-forest-900 text-ivory-100" aria-labelledby="gift-title">
      <div className="jaali pointer-events-none absolute inset-0 opacity-30" />
      <Sparkles count={20} />
      <div className="container-luxe relative">
        <SectionHeading
          id="gift-title"
          eyebrow="The digital gift box"
          title={<>Your Blessings Are Priceless <span aria-hidden="true">❤️</span></>}
          subtitle="But if you insist on contributing, here’s our digital wedding gift box!"
          light
        />

        <motion.div
          className="mx-auto grid max-w-4xl items-center gap-8 rounded-[1.75rem] border border-gold-300/30 bg-white/[0.04] p-5 backdrop-blur sm:gap-10 sm:p-10 md:grid-cols-2"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="text-center md:text-left">
            <p className="eyebrow text-gold-300">Suggested shagun</p>
            <motion.p
              className="text-gold-foil mt-2 font-display text-[4.2rem] font-semibold leading-none sm:text-8xl"
              initial={{ scale: 0.7, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ type: 'spring', stiffness: 150, damping: 12, delay: 0.2 }}
            >
              ₹{inr.format(gift.amount)}
            </motion.p>
            <p className="mt-4 text-sm leading-relaxed text-ivory-200/80 sm:mt-6 sm:text-base">
              Your presence is the biggest gift. But if you’re feeling extra generous, we’ve made it easy!{' '}
              <span aria-hidden="true">😎</span>
            </p>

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
                <a href={upiLink(gift.upiId)} className="btn-gold col-span-2 w-full sm:w-auto md:hidden">
                  <GiftIcon className="h-4 w-4" aria-hidden="true" /> Pay ₹{gift.amount} via UPI
                </a>
              )}
              {gift.upiId && <CopyButton value={gift.upiId} label="Copy UPI ID" />}
              <CopyButton value={gift.mobile} label="Copy number" />
            </div>
            <p className="mt-3 text-[0.68rem] leading-relaxed text-ivory-200/50 sm:mt-4 sm:text-xs">
              Please verify the payee name in your UPI app before paying. Payments go directly to the family — this site
              never sees or confirms transactions.
            </p>
          </div>

          <div className="flex justify-center">
            {gift.qrImage ? (
              <motion.figure
                className="w-full max-w-[300px] rounded-[1.75rem] bg-ivory-50 p-5 text-center shadow-glow"
                initial={{ rotate: -6, opacity: 0 }}
                whileInView={{ rotate: 0, opacity: 1 }}
                whileHover={{ scale: 1.03 }}
                viewport={{ once: true }}
                transition={{ type: 'spring', stiffness: 120, damping: 14 }}
              >
                <img referrerPolicy="no-referrer" referrerPolicy="no-referrer"
                  src={gift.qrImage}
                  alt={`UPI QR code to send a wedding gift of ₹${gift.amount}`}
                  className="mx-auto aspect-square w-full rounded-xl object-contain"
                  loading="lazy"
                />
                <figcaption className="mt-3 text-xs font-bold uppercase tracking-[0.2em] text-wine-700">
                  Scan with any UPI app
                </figcaption>
                <p className="mt-1 text-[0.7rem] text-wine-900/60">GPay · PhonePe · Paytm · BHIM</p>
              </motion.figure>
            ) : (
              <div className="flex w-full max-w-[300px] items-center gap-3 rounded-2xl border border-gold-300/30 bg-black/10 p-4 text-left sm:block sm:rounded-[1.75rem] sm:p-8 sm:text-center">
                <GiftIcon className="h-8 w-8 shrink-0 animate-bob text-gold-300 sm:mx-auto sm:h-14 sm:w-14" aria-hidden="true" />
                <p className="font-display text-lg italic text-ivory-100 sm:mt-4 sm:text-2xl">Open any UPI app</p>
                <p className="mt-1 text-[0.78rem] leading-relaxed text-ivory-200/70 sm:mt-2 sm:text-sm">
                  Choose “Pay to phone number”, enter the number shown, and send ₹{gift.amount} with your blessings.
                </p>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
