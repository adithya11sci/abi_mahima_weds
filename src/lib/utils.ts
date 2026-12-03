import type { Venue } from '../config/wedding';

const IST = 'Asia/Kolkata';

export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(' ');
}

export function formatEventDate(iso: string) {
  return new Intl.DateTimeFormat('en-IN', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: IST,
  }).format(new Date(iso));
}

export function formatDayMonth(iso: string) {
  const d = new Date(iso);
  return {
    day: new Intl.DateTimeFormat('en-IN', { day: '2-digit', timeZone: IST }).format(d),
    month: new Intl.DateTimeFormat('en-IN', { month: 'short', timeZone: IST }).format(d).toUpperCase(),
  };
}

export function venueAddress(v: Venue) {
  return [v.name, ...v.addressLines].join(', ').replace(/,\s*,/g, ',');
}

/** Opens Google Maps directions — on mobile this hands off to the Maps app. */
export function directionsUrl(v: Venue) {
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(v.mapsQuery)}`;
}

/** Key-less embeddable map. */
export function mapEmbedUrl(v: Venue) {
  return `https://maps.google.com/maps?q=${encodeURIComponent(v.mapsQuery)}&z=16&output=embed`;
}

function toGCalStamp(iso: string) {
  return new Date(iso).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
}

export function googleCalendarUrl(opts: {
  title: string;
  start: string;
  end: string | null;
  venue: Venue;
  details?: string;
}) {
  const start = new Date(opts.start);
  const end = opts.end ? new Date(opts.end) : new Date(start.getTime() + 3 * 60 * 60 * 1000);
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: opts.title,
    dates: `${toGCalStamp(start.toISOString())}/${toGCalStamp(end.toISOString())}`,
    location: venueAddress(opts.venue),
    details: opts.details ?? '',
    ctz: IST,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    /* fall through to legacy path */
  }
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(ta);
    return ok;
  } catch {
    return false;
  }
}
