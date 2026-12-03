import { AnimatePresence, motion } from 'framer-motion';
import { useState, type FormEvent } from 'react';
import { AlertCircle, Loader2, Minus, PartyPopper, Plus, Send } from 'lucide-react';
import { wedding } from '../config/wedding';
import { RsvpError, submitRsvp } from '../lib/supabase';
import { cn } from '../lib/utils';
import { SectionHeading } from './ui/SectionHeading';

type Status = { state: 'idle' } | { state: 'sending' } | { state: 'error'; message: string } | { state: 'done'; attending: boolean; name: string };

const MAX_GUESTS = 10;

export function Rsvp() {
  const [name, setName] = useState('');
  const [attendees, setAttendees] = useState(1);
  const [attending, setAttending] = useState<boolean | null>(null);
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [touched, setTouched] = useState(false);
  const [status, setStatus] = useState<Status>({ state: 'idle' });

  const nameError = touched && name.trim().length < 2 ? 'Please tell us your name.' : null;
  const attendError = touched && attending === null ? 'Please let us know if you can make it.' : null;

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setTouched(true);
    if (name.trim().length < 2 || attending === null) return;
    if (honeypot) return; // bot
    setStatus({ state: 'sending' });
    try {
      await submitRsvp({
        guest_name: name.trim().slice(0, 120),
        attendees: attending ? attendees : 0,
        attending,
        message: message.trim() ? message.trim().slice(0, 1000) : null,
      });
      setStatus({ state: 'done', attending, name: name.trim().split(' ')[0] });
    } catch (err) {
      setStatus({
        state: 'error',
        message: err instanceof RsvpError ? err.message : 'Something went wrong. Please try again.',
      });
    }
  };

  return (
    <section id="rsvp" className="section overflow-hidden bg-ivory-100" aria-labelledby="rsvp-title">
      <div className="container-luxe">
        <SectionHeading
          id="rsvp-title"
          eyebrow="Répondez s’il vous plaît"
          title={<>We Saved You a Seat!</>}
          subtitle="Let us know you’re coming so we can plan the food (and the dance floor) accordingly."
        />

        <div className="mx-auto max-w-2xl">
          <AnimatePresence mode="wait">
            {status.state === 'done' ? (
              <motion.div
                key="done"
                className="card-luxe overflow-hidden p-7 text-center sm:p-10"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ type: 'spring', stiffness: 160, damping: 16 }}
                role="status"
              >
                <motion.div
                  className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-wine-700 text-gold-200 shadow-glow"
                  initial={{ rotate: -90, scale: 0 }}
                  animate={{ rotate: 0, scale: 1 }}
                  transition={{ type: 'spring', delay: 0.2 }}
                >
                  <PartyPopper className="h-9 w-9" aria-hidden="true" />
                </motion.div>
                <h3 className="mt-6 font-display text-3xl font-semibold text-wine-800 sm:text-4xl">
                  {status.attending ? `See you there, ${status.name}!` : `We’ll miss you, ${status.name}!`}
                </h3>
                <p className="mx-auto mt-3 max-w-md text-wine-900/70">
                  {status.attending
                    ? 'Your RSVP is saved. Your seat is officially reserved — and so is your spot on the dance floor. 💃'
                    : 'Your RSVP is saved. Thank you for letting us know — your blessings mean the world to us. ❤️'}
                </p>
                <p className="mt-6 font-script text-3xl text-gold-500">
                  {wedding.bride.shortName} &amp; {wedding.groom.shortName}
                </p>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                onSubmit={onSubmit}
                noValidate
                className="card-luxe space-y-6 p-5 sm:p-10"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
              >
                {/* Honeypot (hidden from humans) */}
                <div className="absolute -left-[9999px]" aria-hidden="true">
                  <label>
                    Leave empty
                    <input tabIndex={-1} autoComplete="off" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} />
                  </label>
                </div>

                <div>
                  <label htmlFor="rsvp-name" className="mb-2 block text-xs font-bold uppercase tracking-[0.2em] text-wine-700">
                    Your name
                  </label>
                  <input
                    id="rsvp-name"
                    className="input-luxe"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    autoComplete="name"
                    maxLength={120}
                    placeholder="Your full name"
                    aria-invalid={Boolean(nameError)}
                    aria-describedby={nameError ? 'rsvp-name-err' : undefined}
                    required
                  />
                  {nameError && (
                    <p id="rsvp-name-err" className="mt-1.5 text-sm text-wine-500">
                      {nameError}
                    </p>
                  )}
                </div>

                <fieldset>
                  <legend className="mb-2 block text-xs font-bold uppercase tracking-[0.2em] text-wine-700">Will you be there?</legend>
                  <div className="grid grid-cols-2 gap-2 sm:gap-3">
                    {[
                      { v: true, label: 'Count me in! 🎉' },
                      { v: false, label: 'Sadly, can’t make it 😢' },
                    ].map((opt) => (
                      <label
                        key={String(opt.v)}
                        className={cn(
                          'flex min-h-[52px] cursor-pointer items-center justify-center rounded-2xl border px-2 py-3 text-center text-[0.78rem] font-semibold leading-tight transition sm:px-4 sm:text-sm',
                          attending === opt.v
                            ? 'border-wine-700 bg-wine-700 text-ivory-100 shadow-luxe'
                            : 'border-gold-300/60 bg-white/70 text-wine-800 hover:border-gold-500',
                        )}
                      >
                        <input
                          type="radio"
                          name="attending"
                          className="sr-only"
                          checked={attending === opt.v}
                          onChange={() => setAttending(opt.v)}
                        />
                        {opt.label}
                      </label>
                    ))}
                  </div>
                  {attendError && <p className="mt-1.5 text-sm text-wine-500">{attendError}</p>}
                </fieldset>

                <AnimatePresence initial={false}>
                  {attending && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                      <span id="rsvp-count-label" className="mb-2 block text-xs font-bold uppercase tracking-[0.2em] text-wine-700">
                        Number of attendees (including you)
                      </span>
                      <div className="flex items-center gap-4" role="group" aria-labelledby="rsvp-count-label">
                        <button
                          type="button"
                          className="flex h-12 w-12 items-center justify-center rounded-full border border-gold-300 text-wine-700 disabled:opacity-40"
                          onClick={() => setAttendees((n) => Math.max(1, n - 1))}
                          disabled={attendees <= 1}
                          aria-label="Fewer attendees"
                        >
                          <Minus className="h-5 w-5" />
                        </button>
                        <output className="w-12 text-center font-display text-4xl font-semibold text-wine-800" aria-live="polite">
                          {attendees}
                        </output>
                        <button
                          type="button"
                          className="flex h-12 w-12 items-center justify-center rounded-full border border-gold-300 text-wine-700 disabled:opacity-40"
                          onClick={() => setAttendees((n) => Math.min(MAX_GUESTS, n + 1))}
                          disabled={attendees >= MAX_GUESTS}
                          aria-label="More attendees"
                        >
                          <Plus className="h-5 w-5" />
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div>
                  <label htmlFor="rsvp-msg" className="mb-2 block text-xs font-bold uppercase tracking-[0.2em] text-wine-700">
                    A message for the couple <span className="font-normal normal-case tracking-normal text-wine-900/50">(optional)</span>
                  </label>
                  <textarea
                    id="rsvp-msg"
                    className="input-luxe min-h-[110px] resize-y"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    maxLength={1000}
                    placeholder="Blessings, wishes, or your best marriage advice…"
                  />
                </div>

                {status.state === 'error' && (
                  <p className="flex items-start gap-2 rounded-2xl bg-wine-50 p-4 text-sm text-wine-700" role="alert">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    {status.message}
                  </p>
                )}

                <button type="submit" className="btn-gold w-full" disabled={status.state === 'sending'}>
                  {status.state === 'sending' ? (
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  ) : (
                    <Send className="h-4 w-4" aria-hidden="true" />
                  )}
                  {status.state === 'sending' ? 'Sending…' : 'Send my RSVP'}
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
