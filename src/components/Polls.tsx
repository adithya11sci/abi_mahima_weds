import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { Check } from 'lucide-react';
import { wedding, type Poll } from '../config/wedding';
import { castVote, fetchPollCounts, type PollCounts } from '../lib/supabase';
import { cn } from '../lib/utils';
import { SectionHeading } from './ui/SectionHeading';

const THEMES: Record<Poll['theme'], { card: string; option: string; fill: string; dark: boolean }> = {
  wine: {
    card: 'bg-gradient-to-br from-wine-500 via-wine-700 to-wine-900 text-ivory-100',
    option: 'border-white/25 bg-white/10 hover:bg-white/20',
    fill: 'bg-gold-300/40',
    dark: true,
  },
  forest: {
    card: 'bg-gradient-to-br from-forest-500 via-forest-700 to-forest-900 text-ivory-100',
    option: 'border-white/25 bg-white/10 hover:bg-white/20',
    fill: 'bg-gold-300/35',
    dark: true,
  },
  gold: {
    card: 'bg-gradient-to-br from-gold-200 via-gold-300 to-gold-500 text-wine-900',
    option: 'border-wine-900/15 bg-white/45 hover:bg-white/70',
    fill: 'bg-wine-500/25',
    dark: false,
  },
  blush: {
    card: 'bg-gradient-to-br from-blush-100 via-blush-200 to-blush-300 text-wine-900',
    option: 'border-wine-900/15 bg-white/55 hover:bg-white/80',
    fill: 'bg-wine-500/20',
    dark: false,
  },
};

const STORAGE_KEY = 'wedding-poll-votes';

function loadMyVotes(): Record<string, string> {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '{}') as Record<string, string>;
  } catch {
    return {};
  }
}

function saveMyVotes(votes: Record<string, string>) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(votes));
  } catch {
    /* private mode — votes still count on the server */
  }
}

function PollCard({
  poll,
  index,
  total,
  myVote,
  counts,
  error,
  onVote,
}: {
  poll: Poll;
  index: number;
  total: number;
  myVote: string | undefined;
  counts: Record<string, number> | undefined;
  error: boolean;
  onVote: (optionId: string) => void;
}) {
  const t = THEMES[poll.theme];
  const voted = Boolean(myVote);
  const totalVotes = counts ? Object.values(counts).reduce((a, b) => a + b, 0) : 0;
  const showResults = voted && counts && totalVotes > 0;
  const reaction = poll.options.find((o) => o.id === myVote)?.reaction;

  return (
    <motion.article
      className={cn(
        'relative flex w-[84vw] max-w-[360px] shrink-0 snap-center flex-col overflow-hidden rounded-[2rem] p-6 shadow-luxe sm:w-auto sm:max-w-none',
        t.card,
      )}
      initial={{ opacity: 0, y: 40, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.7, delay: (index % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
      aria-labelledby={`poll-${poll.id}`}
    >
      <span className="pointer-events-none absolute -right-6 -top-8 select-none text-[8rem] leading-none opacity-15" aria-hidden="true">
        {poll.emoji}
      </span>

      <div className="flex items-center justify-between">
        <span className={cn('rounded-full px-3 py-1 text-[0.6rem] font-extrabold uppercase tracking-[0.25em]', t.dark ? 'bg-white/15' : 'bg-wine-900/10')}>
          Poll {index + 1}/{total}
        </span>
        <span className="text-3xl" aria-hidden="true">
          {poll.emoji}
        </span>
      </div>

      <h3 id={`poll-${poll.id}`} className="relative mt-4 font-display text-[1.7rem] font-semibold leading-tight sm:text-3xl">
        {poll.question}
      </h3>

      <ul className="relative mt-5 space-y-2.5">
        {poll.options.map((o) => {
          const n = counts?.[o.id] ?? 0;
          const pct = showResults ? Math.round((n / totalVotes) * 100) : 0;
          const mine = myVote === o.id;
          return (
            <li key={o.id}>
              <motion.button
                type="button"
                disabled={voted}
                onClick={() => onVote(o.id)}
                whileTap={voted ? undefined : { scale: 0.97 }}
                className={cn(
                  'relative flex min-h-[48px] w-full items-center justify-between gap-3 overflow-hidden rounded-2xl border px-4 py-3 text-left text-[0.95rem] font-semibold transition disabled:cursor-default',
                  t.option,
                  mine && (t.dark ? 'ring-2 ring-gold-300' : 'ring-2 ring-wine-700'),
                )}
                aria-pressed={mine}
              >
                {showResults && (
                  <motion.span
                    className={cn('absolute inset-y-0 left-0', t.fill)}
                    initial={{ width: 0 }}
                    animate={{ width: `${pct}%` }}
                    transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                    aria-hidden="true"
                  />
                )}
                <span className="relative flex items-center gap-2">
                  {mine && <Check className="h-4 w-4 shrink-0" aria-hidden="true" />}
                  {o.label}
                </span>
                {showResults && <span className="relative shrink-0 tabular-nums">{pct}%</span>}
              </motion.button>
            </li>
          );
        })}
      </ul>

      <div className="relative mt-auto pt-5" aria-live="polite">
        <AnimatePresence mode="wait">
          {error ? (
            <motion.p key="err" className="text-sm font-semibold" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              Your vote didn’t go through. Check your connection and tap again.
            </motion.p>
          ) : reaction ? (
            <motion.div
              key="reaction"
              initial={{ opacity: 0, y: 14, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ type: 'spring', stiffness: 220, damping: 16 }}
            >
              <p className="font-hand text-[1.45rem] leading-snug">{reaction}</p>
              {showResults && (
                <p className="mt-1 text-[0.65rem] font-bold uppercase tracking-[0.2em] opacity-70">
                  {totalVotes} {totalVotes === 1 ? 'vote' : 'votes'} so far
                </p>
              )}
            </motion.div>
          ) : (
            <motion.p key="hint" className="text-[0.65rem] font-bold uppercase tracking-[0.2em] opacity-60" exit={{ opacity: 0 }}>
              Tap to vote · No take-backs
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </motion.article>
  );
}

export function Polls() {
  const polls = wedding.polls;
  const [counts, setCounts] = useState<PollCounts | null>(null);
  const [myVotes, setMyVotes] = useState<Record<string, string>>(loadMyVotes);
  const [errors, setErrors] = useState<Record<string, boolean>>({});

  useEffect(() => {
    let alive = true;
    fetchPollCounts().then((c) => alive && setCounts(c));
    return () => {
      alive = false;
    };
  }, []);

  const vote = async (pollId: string, optionId: string) => {
    if (myVotes[pollId]) return;
    const nextVotes = { ...myVotes, [pollId]: optionId };
    setMyVotes(nextVotes);
    setErrors((e) => ({ ...e, [pollId]: false }));
    // Only show percentages when we have the real totals from the server.
    setCounts((c) => {
      if (!c) return c;
      const poll = { ...(c[pollId] ?? {}) };
      poll[optionId] = (poll[optionId] ?? 0) + 1;
      return { ...c, [pollId]: poll };
    });
    try {
      await castVote(pollId, optionId);
      saveMyVotes(nextVotes);
    } catch {
      // Roll back so the guest can try again — never pretend a vote was saved.
      setMyVotes((v) => {
        const copy = { ...v };
        delete copy[pollId];
        return copy;
      });
      setCounts((c) => {
        if (!c?.[pollId]) return c;
        const poll = { ...c[pollId], [optionId]: Math.max(0, (c[pollId][optionId] ?? 1) - 1) };
        return { ...c, [pollId]: poll };
      });
      setErrors((e) => ({ ...e, [pollId]: true }));
    }
  };

  if (polls.length === 0) return null;

  const done = polls.filter((p) => myVotes[p.id]).length;
  const allDone = done === polls.length;

  return (
    <section id="polls" className="section overflow-hidden bg-ivory-100" aria-labelledby="polls-title">
      <div className="container-luxe">
        <SectionHeading
          id="polls-title"
          eyebrow="Democracy, but make it wedding"
          title={<>The Great Wedding Poll <span aria-hidden="true">🗳️</span></>}
          subtitle="Vote honestly. The couple will see the results. Choose wisely."
        />

        {/* Progress */}
        <div className="mx-auto mb-8 max-w-md text-center sm:mb-12">
          <div className="h-2 overflow-hidden rounded-full bg-gold-200/60">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-wine-500 to-gold-400"
              animate={{ width: `${(done / polls.length) * 100}%` }}
              transition={{ type: 'spring', stiffness: 80, damping: 18 }}
            />
          </div>
          <AnimatePresence mode="wait">
            {allDone ? (
              <motion.p
                key="badge"
                className="mt-4 inline-flex items-center gap-2 rounded-full bg-wine-700 px-5 py-2 text-xs font-bold uppercase tracking-[0.18em] text-gold-200 shadow-glow"
                initial={{ scale: 0, rotate: -10 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: 'spring', stiffness: 260, damping: 14 }}
              >
                🏅 Certified Wedding Gossip Expert
              </motion.p>
            ) : (
              <motion.p key="count" className="mt-3 text-xs font-bold uppercase tracking-[0.2em] text-wine-700/70" exit={{ opacity: 0 }}>
                {done} of {polls.length} polls answered
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </div>

      <div className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-[8vw] pb-6 sm:mx-auto sm:grid sm:max-w-6xl sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:px-6 lg:grid-cols-3">
        {polls.map((p, i) => (
          <PollCard
            key={p.id}
            poll={p}
            index={i}
            total={polls.length}
            myVote={myVotes[p.id]}
            counts={counts?.[p.id]}
            error={Boolean(errors[p.id])}
            onVote={(o) => vote(p.id, o)}
          />
        ))}
      </div>
      <p className="mt-2 text-center text-[0.65rem] font-bold uppercase tracking-[0.25em] text-wine-700/50 sm:hidden" aria-hidden="true">
        Swipe for more polls →
      </p>
    </section>
  );
}
