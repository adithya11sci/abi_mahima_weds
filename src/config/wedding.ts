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
 *   • "Caught on Camera" and the polls hide themselves when their lists are empty.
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

/** A polaroid in the "Caught on Camera" section. Swap `src` for a Ghibli-style version any time. */
export interface FunnyPhoto {
  src: string;
  alt: string;
  caption: string;
  sticker: string;
  /** Optional CSS object-position to keep faces in frame, e.g. '50% 70%'. Default '50% 25%'. */
  position?: string;
}

export interface Poll {
  /** Stable ID — votes are stored against it, so don't rename after launch. */
  id: string;
  emoji: string;
  question: string;
  options: { id: string; label: string; reaction: string }[];
  /** Card colour theme. */
  theme: 'wine' | 'forest' | 'gold' | 'blush';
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

// Photos from the engagement shoot (Drive folder "Sabarees"), referenced by file name → ID.
const PHOTOS = {
  CDJ00015: '1vevbgv2W8mGxwkm44DtIQwoXtvtgdoIY',
  CDJ00020: '1e7PF3dPjILGsWb3T1nWmVDsRamOQEL3P',
  CDJ00060: '1YzSHD9-aIMSQbV87FIcb_FpbfxLNMfI6',
  CDJ00065: '1IIcdLn_H5I6RhZ_oWlx3m9XHjlT7dyum',
  CDJ00080: '1u-s_AM5b6RNDrNiyX3oyKB_yyocaWNit',
  CDJ00095: '1CnSDD453VsCbqVXUY5WPeQPMcO1LF4TT',
  CDJ00105: '1LStUPLH9cfIjV4vivhPZnRGnIL2qsN8N',
  CDJ00110: '1YiTftJjYdVszlmJ8O3GM-noPfSDUpHV5',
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

  /**
   * "Caught on Camera" polaroids with funny captions.
   * Made Ghibli-style versions of these photos? Upload them to Drive (shared as "Anyone with the link")
   * and swap the ID inside drive(...) — nothing else needs to change.
   */
  funnyPhotos: [
    {
      src: '/photos/candid-05.jpg',
      alt: 'Mahimaa and Abimanyu smiling on stage under the Mahi & Abi rings banner',
      caption: 'Officially engaged.\nOfficially smiling till the cheeks hurt. 😁',
      sticker: '💍',
      position: '50% 40%',
    },
    {
      src: '/photos/candid-07.jpg',
      alt: 'Abimanyu giving Mahimaa a forehead kiss',
      caption: 'Him: *forehead kiss*\nHer: *pretending to be shy*',
      sticker: '🙈',
      position: '50% 72%',
    },
    {
      src: '/photos/candid-09.jpg',
      alt: 'Mahimaa and Abimanyu smiling at a restaurant table',
      caption: 'The secret behind this relationship? Food dates. Many, many food dates.',
      sticker: '🍕',
      position: '50% 30%',
    },
    {
      src: '/photos/candid-03.jpg',
      alt: 'Abimanyu and Mahimaa in a selfie with a heart filter',
      caption: 'Snapchat filters: a founding member of this relationship.',
      sticker: '🖤',
    },
    {
      src: '/photos/candid-10.jpg',
      alt: 'Mahimaa and Abimanyu posing together at night',
      caption: 'Him: “Just one photo.”\n47 photos later… still not the one.',
      sticker: '📸',
    },
    {
      src: '/photos/candid-02.jpg',
      alt: 'Abimanyu looking at Mahimaa in her silk saree',
      caption: 'Him looking at her like she’s the last piece of chicken 65.',
      sticker: '😍',
      position: '50% 20%',
    },
    {
      src: '/photos/candid-06.jpg',
      alt: 'Mahimaa and Abimanyu sitting together outdoors in casual clothes',
      caption: 'Before wedding planning began. Look how relaxed they were.',
      sticker: '😌',
    },
    {
      src: '/photos/candid-08.jpg',
      alt: 'Mahimaa and Abimanyu in a selfie wearing ID lanyards',
      caption: 'ID cards on. Love mode on.\nHR has not been informed.',
      sticker: '🪪',
    },
    {
      src: '/photos/candid-11.jpg',
      alt: 'Abimanyu and Mahimaa standing on a garden walkway',
      caption: 'Walking into their biggest meeting yet: Marriage, 2027.',
      sticker: '💼',
      position: '50% 75%',
    },
    {
      src: '/photos/candid-04.jpg',
      alt: 'Abimanyu and Mahimaa standing side by side in a corridor',
      caption: 'Standing like they’ve just been called to the principal’s office.',
      sticker: '🏫',
      position: '50% 35%',
    },
    {
      src: '/photos/candid-01.jpg',
      alt: 'Mahimaa and Abimanyu on stage with a little girl beside them',
      caption: 'The little one stole the show. The couple were just the supporting cast.',
      sticker: '👑',
      position: '50% 60%',
    },
  ] as FunnyPhoto[],

  /** Funny polls. Votes are saved in Supabase (see supabase/schema.sql) and shown live to everyone. */
  polls: [
    {
      id: 'cry-first',
      emoji: '😭',
      theme: 'wine',
      question: 'Who will cry first at the wedding?',
      options: [
        { id: 'bride', label: 'Mahimaa', reaction: 'Happy tears allowed. Tissues are the groom’s responsibility.' },
        { id: 'groom', label: 'Abimanyu', reaction: 'Real men cry at the muhurtham. It’s science.' },
        { id: 'photographer', label: 'The photographer', reaction: 'After the 300th “one more pose, please”, anyone would.' },
        { id: 'me', label: 'Me, obviously', reaction: 'Bring waterproof makeup. And a hanky.' },
      ],
    },
    {
      id: 'late-muhurtham',
      emoji: '⏰',
      theme: 'forest',
      question: 'Who’ll be late for the 6 AM muhurtham?',
      options: [
        { id: 'groom', label: 'The groom', reaction: 'Alarms set: 47. Alarms snoozed: 46.' },
        { id: 'friends', label: 'Groom’s friends', reaction: 'They’ll arrive just in time for breakfast.' },
        { id: 'bride', label: 'The bride', reaction: 'Bridal makeup waits for no clock.' },
        { id: 'nobody', label: 'Nobody. The priest is scary.', reaction: 'Respect. The priest runs on IST — Indian STRICT Time.' },
      ],
    },
    {
      id: 'remote',
      emoji: '📺',
      theme: 'gold',
      question: 'Who controls the TV remote after marriage?',
      options: [
        { id: 'bride', label: 'Mahimaa', reaction: 'Correct. It was in the official announcement.' },
        { id: 'groom', label: 'Abimanyu', reaction: 'Bless your optimistic heart. 🫶' },
        { id: 'netflix', label: 'Netflix autoplay', reaction: '“Are you still watching?” Yes. Always. Together.' },
        { id: 'sofa', label: 'Nobody. It’s lost in the sofa.', reaction: 'Married life, explained in one sentence.' },
      ],
    },
    {
      id: 'coming-for',
      emoji: '🍛',
      theme: 'blush',
      question: 'Be honest. What are you coming for?',
      options: [
        { id: 'couple', label: 'The couple, obviously', reaction: 'Awww. (We know it’s the biryani.)' },
        { id: 'food', label: 'Food. Just food.', reaction: 'Honesty rewarded. Extra payasam for you.' },
        { id: 'dance', label: 'The dance floor', reaction: 'Stretch now. Thank us later. 💃' },
        { id: 'insta', label: 'Photos for Instagram', reaction: 'Lighting is confirmed. Outfit check?' },
      ],
    },
    {
      id: 'wins-arguments',
      emoji: '🥊',
      theme: 'wine',
      question: 'Who will win the arguments after marriage?',
      options: [
        { id: 'bride-1', label: 'Mahimaa', reaction: 'Obviously.' },
        { id: 'bride-2', label: 'Mahimaa (again)', reaction: 'Obviously, again.' },
        { id: 'bride-3', label: 'Definitely Mahimaa', reaction: 'The people have spoken.' },
        { id: 'groom', label: 'Abimanyu', reaction: 'Brave vote. Very brave. 🫡' },
      ],
    },
    {
      id: 'i-love-you',
      emoji: '💌',
      theme: 'forest',
      question: 'Who said “I love you” first?',
      options: [
        { id: 'bride', label: 'Mahimaa', reaction: 'Bold. Confident. Iconic.' },
        { id: 'groom', label: 'Abimanyu', reaction: 'He rehearsed it 200 times in the mirror.' },
        { id: 'stars', label: 'The horoscopes did', reaction: 'Matched by the stars, approved by the aunties.' },
        { id: 'unknown', label: 'Still under investigation', reaction: 'Our detectives are on it. 🕵️' },
      ],
    },
  ] as Poll[],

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
  if (!wedding.music) missing.push('music (toggle hidden)');
  wedding.events.filter((e) => !e.start || !e.venue).forEach((e) => missing.push(`events.${e.id} (hidden)`));
  if (missing.length) {
    // eslint-disable-next-line no-console
    console.info('%c[wedding config] Not yet provided:', 'color:#B88F4E;font-weight:bold', missing);
  }
}
