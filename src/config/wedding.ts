/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  SINGLE SOURCE OF TRUTH FOR ALL WEDDING CONTENT
 * ─────────────────────────────────────────────────────────────────────────────
 *  Every name, date, venue, photo, payment detail and line of copy shown on the
 *  site lives here. Edit this file only — components read from it.
 *
 *  Rules baked into the UI:
 *   • Any optional value left as `null` is simply NOT rendered (no "coming soon"
 *     placeholders leak into production).
 *   • An event without a `start` date AND a `venue` is hidden from the timeline.
 *   • The gallery section is hidden while `gallery` is empty.
 *   • The UPI "Pay" and "Copy UPI ID" buttons only appear once `gift.upiId`
 *     is filled in with the family's verified UPI ID.
 *   • The QR only appears once `gift.qrImage` points to the family's real QR.
 *
 *  Photos: put files in /public/photos and reference them as '/photos/xyz.jpg'.
 *  Use real photographs of the couple only.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export type EventKind = 'engagement' | 'mehendi' | 'haldi' | 'wedding' | 'reception';

export interface Venue {
  name: string;
  /** Full postal address, line by line. */
  addressLines: string[];
  /** Optional landmark shown under the address. */
  landmark: string | null;
  /** What Google Maps should search for. Keep it specific. */
  mapsQuery: string;
}

export interface WeddingEvent {
  id: string;
  kind: EventKind;
  title: string;
  /** ISO 8601 with IST offset, e.g. '2027-02-01T06:00:00+05:30'. `null` hides the event. */
  start: string | null;
  /** Optional end time (ISO). */
  end: string | null;
  /** Human-friendly time label, e.g. '6:00 pm onwards'. */
  timeLabel: string | null;
  venue: Venue | null;
  photo: string | null;
  note: string | null;
}

export interface GalleryPhoto {
  src: string;
  alt: string;
  category: 'Bride' | 'Groom' | 'Couple' | 'Pre-wedding' | 'Candid';
}

// ── Venues (taken verbatim from the printed invitation) ─────────────────────
const chennaiVenue: Venue = {
  name: 'Sri Venkataachalapathy Palace A/c',
  addressLines: ['No. 89, C.T.H. Road, Ramakrishna Nagar,', 'Veppampattu, Chennai – 602 024'],
  landmark: null,
  mapsQuery: 'Sri Venkataachalapathy Palace, 89 CTH Road, Ramakrishna Nagar, Veppampattu, Chennai 602024',
};

const maduraiVenue: Venue = {
  name: 'Indian Medical Association (IMA) Hall',
  addressLines: ['Goripalayam to Anna Bus Stand / Panagal Road,', 'Madurai – 625 020'],
  landmark: 'Near Madurai Medical College',
  mapsQuery: 'Indian Medical Association Hall, Panagal Road, Madurai 625020',
};

/**
 * Use a photo straight from Google Drive by its file ID.
 * The file (or its folder) must be shared as "Anyone with the link".
 * Example: drive('1jq0P3CzaJ2VOczpDKxD0a6lOK34KcOoB')
 * (the ID is the long part of https://drive.google.com/file/d/<ID>/view)
 */
export const drive = (id: string, width = 1600) => `https://lh3.googleusercontent.com/d/${id}=w${width}`;

export const wedding = {
  site: {
    title: 'Mahimaa & Abimanyu · 1 February 2027',
    description:
      'Two Souls. One Story. Infinite Drama. Join us as Mahimaa and Abimanyu tie the knot on 1st February 2027 in Chennai.',
  },

  groom: {
    shortName: 'Abimanyu',
    fullName: 'E. Abimanyu',
    qualification: 'B.E.',
    /** e.g. '/photos/groom.jpg' */
    photo: null as string | null,
    title: 'The Groom',
    quip: 'Officially promoted from Single to Husband. No resignation policy.',
  },

  bride: {
    shortName: 'Mahimaa',
    fullName: 'M.B. Mahimaa',
    qualification: 'B.E.',
    /** e.g. '/photos/bride.jpg' */
    photo: null as string | null,
    title: 'The Bride',
    quip: 'Beautiful, talented, and now officially in charge of the remote.',
  },

  /** Optional hero couple photo, e.g. '/photos/couple-hero.jpg'. */
  heroPhoto: null as string | null,

  coupleStory:
    'Two different personalities, one beautiful journey, and countless memories waiting to happen.',

  /** The moment the countdown counts towards (Muhurtham start). */
  weddingStart: '2027-02-01T06:00:00+05:30',
  weddingDateLabel: 'Monday, 1st February 2027',
  weddingCity: 'Chennai',

  /** Monogram letters shown in the crest. */
  monogram: { left: 'M', right: 'A' },

  /** Background music. Drop an mp3 in /public/audio and set e.g. '/audio/theme.mp3'.
   *  The music toggle is only shown when this is set. Playback starts only after the
   *  guest taps "Enter". */
  music: null as string | null,

  invitationBlessing:
    'With the blessings of the Almighty and our beloved family members, we cordially invite you to grace the auspicious occasion of our wedding celebration.',

  events: [
    {
      id: 'engagement',
      kind: 'engagement',
      title: 'Engagement',
      start: null,
      end: null,
      timeLabel: null,
      venue: null,
      photo: null,
      note: null,
    },
    {
      id: 'mehendi',
      kind: 'mehendi',
      title: 'Mehendi',
      start: null,
      end: null,
      timeLabel: null,
      venue: null,
      photo: null,
      note: null,
    },
    {
      id: 'haldi',
      kind: 'haldi',
      title: 'Haldi',
      start: null,
      end: null,
      timeLabel: null,
      venue: null,
      photo: null,
      note: null,
    },
    {
      id: 'reception-chennai',
      kind: 'reception',
      title: 'Reception',
      start: '2027-01-31T18:00:00+05:30',
      end: null,
      timeLabel: '6:00 pm onwards',
      venue: chennaiVenue,
      photo: null,
      note: null,
    },
    {
      id: 'wedding',
      kind: 'wedding',
      title: 'Wedding Ceremony',
      start: '2027-02-01T06:00:00+05:30',
      end: '2027-02-01T07:20:00+05:30',
      timeLabel: '6:00 am – 7:20 am',
      venue: chennaiVenue,
      photo: null,
      note: 'Muhurtham',
    },
    {
      id: 'reception-madurai',
      kind: 'reception',
      title: 'Reception at Madurai',
      start: '2027-02-06T17:00:00+05:30',
      end: null,
      timeLabel: '5:00 pm onwards',
      venue: maduraiVenue,
      photo: null,
      note: null,
    },
  ] satisfies WeddingEvent[] as WeddingEvent[],

  /** Venues listed in the "Don't Get Lost" section (first = default tab). */
  locations: [
    { label: 'Chennai · Wedding & Reception', short: 'Chennai', venue: chennaiVenue },
    { label: 'Madurai · Reception', short: 'Madurai', venue: maduraiVenue },
  ],

  gift: {
    amount: 400,
    /** Payment mobile number supplied by the family. */
    mobile: '8122810462',
    /** Verified UPI ID (VPA) from the family, e.g. 'name@okhdfcbank'. Do NOT guess it. */
    upiId: null as string | null,
    /** Payee name exactly as registered on the UPI account (used in the UPI link). */
    payeeName: null as string | null,
    /** Path to the family's real UPI QR image, e.g. '/payments/upi-qr.png'. */
    qrImage: null as string | null,
  },

  /** Add real photos here. The gallery section stays hidden while this is empty. */
  gallery: [] as GalleryPhoto[],

  announcements: [
    { emoji: '📺', tag: 'Breaking News', text: 'Two people have decided to share one Netflix account forever.' },
    { emoji: '🤫', tag: 'Public Notice', text: 'The groom has officially lost his freedom. Please maintain silence.' },
    { emoji: '🏆', tag: 'Achievement Unlocked', text: 'The bride has successfully unlocked Husband Premium.' },
    { emoji: '📸', tag: 'Dress Code', text: 'Come looking fabulous. The photographers are watching.' },
    {
      emoji: '💃',
      tag: 'Mandatory',
      text: 'Your presence is mandatory. Your dance performance is optional. But highly encouraged.',
    },
  ],
};

export type WeddingConfig = typeof wedding;

/** Events that have enough real information to be shown, sorted by date. */
export const visibleEvents = wedding.events
  .filter((e): e is WeddingEvent & { start: string; venue: Venue } => Boolean(e.start && e.venue))
  .sort((a, b) => new Date(a.start).getTime() - new Date(b.start).getTime());

/** Dev-only sanity warnings so missing content is noticed before deploying. */
export function warnAboutMissingContent() {
  if (!import.meta.env.DEV) return;
  const missing: string[] = [];
  if (!wedding.bride.photo) missing.push('bride.photo');
  if (!wedding.groom.photo) missing.push('groom.photo');
  if (!wedding.gift.qrImage) missing.push('gift.qrImage (family UPI QR)');
  if (!wedding.gift.upiId) missing.push('gift.upiId (verified UPI ID)');
  if (wedding.gallery.length === 0) missing.push('gallery (section hidden)');
  if (!wedding.music) missing.push('music (toggle hidden)');
  wedding.events.filter((e) => !e.start || !e.venue).forEach((e) => missing.push(`events.${e.id} (hidden)`));
  if (missing.length) {
    // eslint-disable-next-line no-console
    console.info('%c[wedding config] Not yet provided:', 'color:#B88F4E;font-weight:bold', missing);
  }
}
