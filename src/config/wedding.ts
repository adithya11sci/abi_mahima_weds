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
  /** Grid-sized image (keep it light for mobile). */
  src: string;
  /** Optional high-resolution version for the full-screen viewer. */
  full?: string;
  alt: string;
  category: 'Bride' | 'Groom' | 'Couple' | 'Engagement' | 'Pre-wedding' | 'Candid';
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

/** Gallery entry from a Drive file ID: light image for the grid, sharp one for the viewer. */
const shot = (id: string, alt: string, category: GalleryPhoto['category']): GalleryPhoto => ({
  src: drive(id, 800),
  full: drive(id, 2000),
  alt,
  category,
});

// Photos from the engagement shoot (Drive folder "Sabarees"), referenced by file name → ID.
const PHOTOS = {
  CDJ00005: '156aDqmw0ANSNO2CWwJo1GIf-_diT-vAA',
  CDJ00015: '1vevbgv2W8mGxwkm44DtIQwoXtvtgdoIY',
  CDJ00020: '1e7PF3dPjILGsWb3T1nWmVDsRamOQEL3P',
  CDJ00030: '1m698-JHAQvrJrPyEwVGWtcsQF4RCwToI',
  CDJ00035: '1vxQ-6mkiTxzEMkIwJZ1xF6iXgqp7nL8v',
  CDJ00040: '1ZKCMgGejYaTeEgjxpUXRn25SVr310IuT',
  CDJ00050: '1hmYAcVBW4j69J1HrRSXjEdH2IvnlNnFY',
  CDJ00060: '1YzSHD9-aIMSQbV87FIcb_FpbfxLNMfI6',
  CDJ00065: '1IIcdLn_H5I6RhZ_oWlx3m9XHjlT7dyum',
  CDJ00070: '1rvZ_6Dh79XrVA8QdMML5o-sLgvcGsVL0',
  CDJ00075: '1wOsHcd5YsWgQ0BCjCXeILmSKVqEvsgpd',
  CDJ00080: '1u-s_AM5b6RNDrNiyX3oyKB_yyocaWNit',
  CDJ00085: '1-hnSDbDNtr4vW3unfnlZUaywmXH0HEW8',
  CDJ00090: '1cPw3lx6EDXnSM3rZQaBHeF3aDjQqAJhZ',
  CDJ00095: '1CnSDD453VsCbqVXUY5WPeQPMcO1LF4TT',
  CDJ00100: '11LDU94I3CjIvAi21U5Gzm07zW5Y2d-9W',
  CDJ00105: '1LStUPLH9cfIjV4vivhPZnRGnIL2qsN8N',
  CDJ00110: '1YiTftJjYdVszlmJ8O3GM-noPfSDUpHV5',
  CDJ09705: '1egdzygV-kWaQ5LftJ8RkCAkn8ptNzmZm',
  CDJ09725: '1-1r6kgWeHgOjCeHX23GpjxK9vIJaDTx1',
  CDJ09735: '15jV3YLTAWRixBIOHQhZDlaTN1XrrV56g',
  CDJ09745: '1_wsWMciLGqzBAmStUXcKO6zsMNpwP-1n',
};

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
    /** Drive photo or a local path such as '/photos/groom.jpg' */
    photo: drive(PHOTOS.CDJ00060) as string | null,
    title: 'The Groom',
    quip: 'Officially promoted from Single to Husband. No resignation policy.',
  },

  bride: {
    shortName: 'Mahimaa',
    fullName: 'M.B. Mahimaa',
    qualification: 'B.E.',
    /** Drive photo or a local path such as '/photos/bride.jpg' */
    photo: drive(PHOTOS.CDJ00015) as string | null,
    title: 'The Bride',
    quip: 'Beautiful, talented, and now officially in charge of the remote.',
  },

  /** Optional hero couple photo, e.g. '/photos/couple-hero.jpg'. */
  heroPhoto: drive(PHOTOS.CDJ00080) as string | null,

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

  /** Real photos only. The gallery section stays hidden while this is empty. */
  gallery: [
    shot(PHOTOS.CDJ00085, 'Mahimaa and Abimanyu sharing a quiet moment', 'Couple'),
    shot(PHOTOS.CDJ00005, 'Mahimaa in a pink and orange silk saree', 'Bride'),
    shot(PHOTOS.CDJ00105, 'Mahimaa and Abimanyu laughing together', 'Couple'),
    shot(PHOTOS.CDJ00065, 'Abimanyu smiling in a cream kurta', 'Groom'),
    shot(PHOTOS.CDJ00110, 'The couple showing their engagement rings', 'Engagement'),
    shot(PHOTOS.CDJ00040, 'Mahimaa, bridal portrait', 'Bride'),
    shot(PHOTOS.CDJ00090, 'Abimanyu and Mahimaa, candid', 'Couple'),
    shot(PHOTOS.CDJ09725, 'Mahimaa and Abimanyu greeting guests at the engagement', 'Engagement'),
    shot(PHOTOS.CDJ00020, 'Mahimaa adjusting her earrings', 'Bride'),
    shot(PHOTOS.CDJ00100, 'Abimanyu and Mahimaa looking at each other', 'Couple'),
    shot(PHOTOS.CDJ00070, 'Abimanyu, full-length portrait', 'Groom'),
    shot(PHOTOS.CDJ09735, 'Exchange of garlands at the engagement', 'Engagement'),
    shot(PHOTOS.CDJ00035, 'Bridal jewellery details', 'Bride'),
    shot(PHOTOS.CDJ00075, 'Mahimaa and Abimanyu, couple portrait', 'Couple'),
    shot(PHOTOS.CDJ09705, 'The engagement rings', 'Engagement'),
    shot(PHOTOS.CDJ00050, 'Mahimaa, profile portrait', 'Bride'),
    shot(PHOTOS.CDJ00095, 'The couple sharing a smile', 'Couple'),
    shot(PHOTOS.CDJ09745, 'Mahimaa and Abimanyu after exchanging garlands', 'Engagement'),
    shot(PHOTOS.CDJ00030, 'Mahimaa, smiling portrait', 'Bride'),
  ] as GalleryPhoto[],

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
