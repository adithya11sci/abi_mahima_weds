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
