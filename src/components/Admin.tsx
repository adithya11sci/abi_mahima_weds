import { useCallback, useEffect, useMemo, useState, type FormEvent } from 'react';
import type { Session } from '@supabase/supabase-js';
import { Download, Loader2, LogOut, RefreshCw } from 'lucide-react';
import { isSupabaseConfigured, supabase, type RsvpRow } from '../lib/supabase';
import { wedding } from '../config/wedding';

function toCsv(rows: RsvpRow[]) {
  const esc = (v: unknown) => `"${String(v ?? '').replace(/"/g, '""')}"`;
  const header = ['Submitted', 'Name', 'Attending', 'Attendees', 'Message'];
  const body = rows.map((r) =>
    [new Date(r.created_at).toLocaleString('en-IN'), r.guest_name, r.attending ? 'Yes' : 'No', r.attendees, r.message].map(esc).join(','),
  );
  return [header.map(esc).join(','), ...body].join('\n');
}

/** Private guest list at /#/admin — requires a Supabase user listed in `rsvp_admins`. */
export function Admin() {
  const [session, setSession] = useState<Session | null>(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rows, setRows] = useState<RsvpRow[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    document.title = 'RSVP Dashboard';
    if (!supabase) return;
    supabase.auth.getSession().then(({ data }) => setSession(data.session));
    const { data } = supabase.auth.onAuthStateChange((_e, s) => setSession(s));
    return () => data.subscription.unsubscribe();
  }, []);

  const load = useCallback(async () => {
    if (!supabase) return;
    setLoading(true);
    setError(null);
    const { data, error: err } = await supabase.from('rsvps').select('*').order('created_at', { ascending: false });
    if (err) setError('Could not load RSVPs. Is this account listed in rsvp_admins?');
    else setRows((data ?? []) as RsvpRow[]);
    setLoading(false);
  }, []);

  useEffect(() => {
    if (session) load();
  }, [session, load]);

  const stats = useMemo(() => {
    const yes = rows.filter((r) => r.attending);
    return {
      responses: rows.length,
      attending: yes.length,
      declined: rows.length - yes.length,
      headcount: yes.reduce((s, r) => s + r.attendees, 0),
    };
  }, [rows]);

  const signIn = async (e: FormEvent) => {
    e.preventDefault();
    if (!supabase) return;
    setLoading(true);
    setError(null);
    const { error: err } = await supabase.auth.signInWithPassword({ email, password });
    if (err) setError(err.message);
    setLoading(false);
  };

  const download = () => {
    const blob = new Blob([toCsv(rows)], { type: 'text/csv;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'rsvps.csv';
    a.click();
    URL.revokeObjectURL(a.href);
  };

  return (
    <main className="min-h-screen bg-ivory-100 px-4 py-10 sm:px-8">
      <div className="mx-auto max-w-5xl">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="eyebrow">Private</p>
            <h1 className="font-display text-4xl font-semibold text-wine-800">
              RSVP Dashboard · {wedding.bride.shortName} &amp; {wedding.groom.shortName}
            </h1>
          </div>
          <a href="#/" className="btn-ghost">Back to invitation</a>
        </header>

        {!isSupabaseConfigured && (
          <p className="mt-10 rounded-2xl bg-wine-50 p-6 text-wine-700" role="alert">
            Supabase isn’t configured. Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY (see README).
          </p>
        )}

        {isSupabaseConfigured && !session && (
          <form onSubmit={signIn} className="card-luxe mx-auto mt-12 max-w-md space-y-4 p-8">
            <h2 className="font-display text-2xl font-semibold text-wine-800">Sign in</h2>
            <label className="block">
              <span className="mb-1 block text-xs font-bold uppercase tracking-[0.2em] text-wine-700">Email</span>
              <input type="email" className="input-luxe" value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="username" />
            </label>
            <label className="block">
              <span className="mb-1 block text-xs font-bold uppercase tracking-[0.2em] text-wine-700">Password</span>
              <input type="password" className="input-luxe" value={password} onChange={(e) => setPassword(e.target.value)} required autoComplete="current-password" />
            </label>
            {error && <p className="text-sm text-wine-500" role="alert">{error}</p>}
            <button type="submit" className="btn-wine w-full" disabled={loading}>
              {loading && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />} Sign in
            </button>
          </form>
        )}

        {session && (
          <>
            <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
              {[
                ['Responses', stats.responses],
                ['Attending', stats.attending],
                ['Declined', stats.declined],
                ['Expected headcount', stats.headcount],
              ].map(([label, value]) => (
                <div key={label} className="card-luxe p-5">
                  <p className="text-[0.65rem] font-bold uppercase tracking-[0.2em] text-gold-500">{label}</p>
                  <p className="mt-1 font-display text-4xl font-semibold text-wine-800">{value}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <button type="button" className="btn-wine" onClick={load} disabled={loading}>
                <RefreshCw className={loading ? 'h-4 w-4 animate-spin' : 'h-4 w-4'} aria-hidden="true" /> Refresh
              </button>
              <button type="button" className="btn-ghost" onClick={download} disabled={!rows.length}>
                <Download className="h-4 w-4" aria-hidden="true" /> Export CSV
              </button>
              <button type="button" className="btn-ghost" onClick={() => supabase?.auth.signOut()}>
                <LogOut className="h-4 w-4" aria-hidden="true" /> Sign out
              </button>
            </div>
            {error && <p className="mt-4 text-sm text-wine-500" role="alert">{error}</p>}

            <div className="mt-6 overflow-x-auto rounded-2xl border border-gold-300/50 bg-white">
              <table className="w-full min-w-[640px] text-left text-sm">
                <thead className="bg-ivory-200 text-[0.65rem] uppercase tracking-[0.2em] text-wine-700">
                  <tr>
                    <th className="px-4 py-3">Name</th>
                    <th className="px-4 py-3">Attending</th>
                    <th className="px-4 py-3">Guests</th>
                    <th className="px-4 py-3">Message</th>
                    <th className="px-4 py-3">Submitted</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r) => (
                    <tr key={r.id} className="border-t border-gold-200/60 align-top">
                      <td className="px-4 py-3 font-semibold text-wine-800">{r.guest_name}</td>
                      <td className="px-4 py-3">{r.attending ? '✅ Yes' : '❌ No'}</td>
                      <td className="px-4 py-3">{r.attendees}</td>
                      <td className="max-w-xs whitespace-pre-wrap px-4 py-3 text-wine-900/75">{r.message}</td>
                      <td className="whitespace-nowrap px-4 py-3 text-wine-900/60">{new Date(r.created_at).toLocaleString('en-IN')}</td>
                    </tr>
                  ))}
                  {!rows.length && !loading && (
                    <tr>
                      <td colSpan={5} className="px-4 py-10 text-center text-wine-900/50">
                        No RSVPs yet.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>
    </main>
  );
}
