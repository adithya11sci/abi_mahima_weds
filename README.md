# Mahimaa ❤️ Abimanyu — Wedding Invitation Website

An interactive wedding invitation website built with React, TypeScript, Vite, Tailwind CSS and Framer Motion. Poll votes are stored in Supabase. (The RSVP form is turned off; to bring it back, add `<Rsvp />` in `src/App.tsx`.)

## Quick start

```bash
npm install
cp .env.example .env.local   # then fill in the Supabase keys
npm run dev                  # http://localhost:5173
npm run build                # production build in /dist
```

You need Node.js 18 or newer.

## Editing content: one file

All names, dates, venues, photos, payment details and copy are in **`src/config/wedding.ts`**.

| What | Where in `wedding.ts` | Behaviour when empty |
|---|---|---|
| Bride and groom photos | `bride.photo`, `groom.photo` | A gold initial crest is shown instead. No stand-in faces. |
| Hero couple photo | `heroPhoto` | The bride and groom portraits are shown instead |
| Engagement, Mehendi, Haldi | `events[]` → `start`, `venue`, `timeLabel` | The event stays hidden until it has both a date and a venue |
| Funny polaroids | `funnyPhotos[]` (photo + caption + sticker) | The "Caught on Camera" section is hidden |
| Funny polls | `polls[]` | The polls section is hidden |
| Background music | `music` | The music toggle is hidden |
| UPI QR | `gift.qrImage` | Step-by-step "pay to phone number" instructions are shown instead |
| UPI ID | `gift.upiId`, `gift.payeeName` | The "Pay via UPI" and "Copy UPI ID" buttons are hidden |

When you run `npm run dev`, the browser console lists everything that hasn't been provided yet.

**Photos from Google Drive:** share the photo (or its folder) as "Anyone with the link", copy the file ID (the long part of `drive.google.com/file/d/<ID>/view`), and use `drive('<ID>')`, e.g. `photo: drive('1jq0P3Cz…')`.

**Ghibli-style versions:** to use illustrated or Ghibli-style versions of the "Caught on Camera" photos, upload them to Drive, then swap the ID inside `drive(...)` for each `funnyPhotos` entry.

Or put images in `public/photos/` and reference them as `/photos/name.jpg`. Keep each one under about 400 KB (WebP or JPG, at most 2000 px on the long edge).

### Already filled in from the printed invitation
- Reception: Sunday 31 Jan 2027, 6:00 pm onwards, Sri Venkataachalapathy Palace A/c, Veppampattu, Chennai
- Wedding (Muhurtham): Monday 1 Feb 2027, 6:00–7:20 am, same venue
- Reception at Madurai: Saturday 6 Feb 2027, 5:00 pm onwards, IMA Hall, Panagal Road, Madurai (near Madurai Medical College)

Check that the map pins land on the right buildings. If one doesn't, change that venue's `mapsQuery`, or replace it with the place name exactly as Google Maps shows it.

## UPI gift: read before deploying
- The site **never** works out a UPI ID or QR from the phone number. Add the family's own QR image and verified UPI ID.
- The "Pay via UPI" button is a standard `upi://pay` link. It only shows on phones, because desktops can't open UPI apps.
- The site never shows "payment successful", because it has no way of knowing whether a payment happened.
- Before sharing the link, test it yourself: scan the QR, check that the payee name is right, and send ₹1.

## RSVP backend (Supabase)
1. Create a free project at supabase.com.
2. Open the SQL Editor and run [`supabase/schema.sql`](supabase/schema.sql).
3. Go to Project Settings → API and copy the URL and the anon key into `.env.local` (and into your hosting provider's environment variables).
4. Admin dashboard:
   - In Authentication → Users, add a user with an email and password.
   - Run `insert into rsvp_admins (email) values ('that@email');`
   - Open `/#/admin` and sign in. You can see all responses and the expected headcount, and export them as CSV.
   - Turn off public sign-ups in Authentication settings.

The same SQL file also creates the poll tables. Anyone can vote, and everyone sees only the totals (through the `poll_counts()` function), never individual votes. Each phone gets one vote per poll. If a vote doesn't save, the poll says so and lets the guest try again. If Supabase isn't set up, guests still get the funny reaction, but no percentages are shown.

Guests can only *insert* RSVPs. Only accounts listed as admins can read them, which is enforced by row-level security. If Supabase isn't configured, the form shows an error instead of a fake success message.

## Deploying on Vercel
1. Push this folder to a GitHub repo, then on vercel.com choose **Add New → Project** and import it. Vercel detects Vite automatically (build command `npm run build`, output folder `dist`).
2. Under **Settings → Environment Variables**, add the three variables below, then redeploy.
- Set `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY` and `VITE_SITE_URL`.
- The link preview (WhatsApp, Instagram) already uses the couple photo CDJ00080. To change it, edit `PREVIEW_IMAGE` in `vite.config.ts`.

## Features
- **Curtain entrance:** velvet curtains show the couple's names, then open by themselves after about 2 seconds. No tap is needed, but a tap opens them sooner. The couple photo, names and floating animated stickers appear as the curtains open. If music is added, it only plays when the guest taps the music button.
- **Indian touches, all animated in code:** a swaying marigold toran (flower garland) and flickering diyas (oil lamps). Double-tapping any photo sends a burst of hearts.
- **Built for phones first:** the bride and groom sit side by side, announcements and buttons are two to a row, and the events, funny photos and polls are cards you swipe sideways.
- **Couple section:** portraits with parallax, a clip-path reveal and names that animate letter by letter.
- **Announcements:** a "breaking news" ticker and announcement cards.
- **Events timeline:** a scroll-filled timeline. Each event has Google Maps directions and an "Add to Google Calendar" link.
- **Venues:** a tab for each venue, with an embedded map, directions (opens the Maps app on phones) and copy address.
- **Countdown:** flip-style digits. At zero it shows "THE CELEBRATION HAS BEGUN! 🎉".
- **Caught on Camera:** 8 tilted polaroids of the couple's own candid photos (in `public/photos/candid-*.jpg`) with handwritten joke captions. Swipe through them on phones.
- **The Great Wedding Poll:** six funny polls with live results, a progress bar, and a "Certified Wedding Gossip Expert" badge for answering all of them.
- **Gift box:** a wrapped surprise box that wobbles until tapped, then shakes, pops its lid and bursts confetti to reveal the family UPI QR, UPI ID, mobile number and an editable amount (default ₹500). **Closing section:** share button with native share and copy-link fallback.
- **Accessibility:** respects `prefers-reduced-motion`, uses semantic landmarks and labelled controls, and has 44 px touch targets.
