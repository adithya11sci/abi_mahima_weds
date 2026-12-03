import { createClient, type SupabaseClient } from '@supabase/supabase-js';

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

export const isSupabaseConfigured = Boolean(url && anonKey);

export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(url!, anonKey!, { auth: { persistSession: true } })
  : null;

export interface RsvpInput {
  guest_name: string;
  attendees: number;
  attending: boolean;
  message: string | null;
}

export interface RsvpRow extends RsvpInput {
  id: string;
  created_at: string;
}

export class RsvpError extends Error {}

/** pollId → optionId → vote count */
export type PollCounts = Record<string, Record<string, number>>;

/** Live vote totals for every poll (via the `poll_counts` SQL function). Null when unavailable. */
export async function fetchPollCounts(): Promise<PollCounts | null> {
  if (!supabase) return null;
  const { data, error } = await supabase.rpc('poll_counts');
  if (error || !Array.isArray(data)) return null;
  const counts: PollCounts = {};
  for (const row of data as { poll_id: string; option_id: string; votes: number | string }[]) {
    (counts[row.poll_id] ??= {})[row.option_id] = Number(row.votes);
  }
  return counts;
}

/** Saves one vote. Throws if it could not be stored. */
export async function castVote(pollId: string, optionId: string) {
  if (!supabase) return;
  const { error } = await supabase.from('poll_votes').insert({ poll_id: pollId, option_id: optionId });
  if (error) throw new Error('vote failed');
}

export async function submitRsvp(input: RsvpInput) {
  if (!supabase) {
    throw new RsvpError(
      'RSVPs are not connected yet. Please let the family know directly — and sorry for the drama!',
    );
  }
  const { error } = await supabase.from('rsvps').insert(input);
  if (error) {
    throw new RsvpError('We could not save your RSVP. Please check your connection and try again.');
  }
}
