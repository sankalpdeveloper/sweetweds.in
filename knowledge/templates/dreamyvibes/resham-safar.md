# resham-safar

| | |
|---|---|
| Occasion | Wedding |
| Theme | Nilgiri toy train to Coonoor, tea estates |
| Opening | Still image + tap → film |
| Came from | Dreamy Vibes (`/dreamyvibes/templates/wedding/resham-safar`) |
| Build pattern | A · content.js + script.js + style.css + media/ |
| RSVP | API (rsvp-client) |
| Music | song file |
| On home page | no |
| URL | `/templates/dreamyvibes/resham-safar/` (old `/templates/resham-safar/` redirects here) |
| Folder | `public/templates/dreamyvibes/resham-safar/` |

## The guest's journey, step by step

1. Opening: still → tap → film (railway sound)
2. Invitation and families ("Come to the hills")
3. Save the date (destination + region)
4. The celebrations: drag the train or tap a stop
5. Album
6. Venue
7. RSVP (shared rsvp-client)
8. Thank you

**Notes:** Same skeleton as mogra-jhula; two audio files (song + railway).

---

## Extracted reference

_Generated from the template's files: page sections and their code comments in order, the content/config the family edits, and the media list._


- **Page title:** Tara & Vihaan · 12 December 2027
- **Description:** Come up to Coonoor for the wedding of Tara and Vihaan in the Nilgiri hills.
- **Build pattern:** A · content.js + script.js + style.css + media/ (editable content file)
- **Code size:** index.html 162 lines (inline JS ~0, inline CSS ~0); JS files: content.js, script.js
- **Fonts:** system/none found
- **Features detected:** Opening film (video intro), Tap-to-open gate, Scratch-to-reveal, Event schedule / timeline, Photo gallery / carousel, Love story / journey, Couple / family section, RSVP form, Map / directions, Background music + toggle, Personal guest name (?to= / ?guest=), Particles (petals/sparkles/diyas), Scroll-driven animation (pinned/scrub), Reveal-on-scroll, Smooth scroll (Lenis), Low-end device tiers (DV.lite/mid)

### What the family edits (content.js)

**Fields:** meta, title, description, image, couple, order, welcome, dateLong, invitation, blessing, heading, text, joined, families, bride, groom, saveDate, timeZone, celebrations, events, album, gallery, venue, note, maps, rsvp, eyebrow, accept, yes, endpoint, turnstileSiteKey, closing, film, music

```js
// Resham Safar · demonstration content. Personalise the greeting with ?to=The%20Rao%20Family.
window.INVITE = {
  meta: {
    title: 'Tara & Vihaan · 12 December 2027',
    description: 'Come up to Coonoor for the wedding of Tara and Vihaan in the Nilgiri hills.',
    image: 'media/film-last.webp'
  },
  couple: { bride: 'Tara', groom: 'Vihaan' },
  order: ['bride', 'groom'],
  welcome: 'The wedding of',
  dateLong: '12 December 2027',
  invitation: {
    blessing: 'With the blessings of our families',
    heading: 'Come to the hills',
    text: 'The first time we took the little train to Coonoor, we missed our stop. This December, we’re going back to get married. We’d love you to come along.',
    joined: 'weds'
  },
  families: {
    bride: { relation: 'Daughter of', parents: 'Anita & Rohan Rao', place: 'Bengaluru' },
    groom: { relation: 'Son of', parents: 'Leela & Sanjay Kapoor', place: 'Mumbai' }
  },
  saveDate: { title: 'Save the Date', event: 'wedding', destination: 'Coonoor', region: 'The Nilgiris' },
  timeZone: 'Asia/Kolkata',
  celebrations: { heading: 'The Celebrations', text: 'Drag the train or tap a stop' },
  // Keep keys stable after the first replies come in.
  events: [
    { key: 'haldi', name: 'Haldi', start: '2027-12-11T10:00:00+05:30', place: 'The Rose Lawn',
      image: 'media/haldi.webp', alt: 'Tara dabs haldi on Vihaan’s cheek under strings of marigolds.',
      text: 'Wear a little yellow and stay for a long lunch in the garden.' },
    { key: 'mehndi', name: 'Mehndi', start: '2027-12-11T15:30:00+05:30', place: 'The Verandah',
      image: 'media/mehndi.webp', alt: 'Tara shows Vihaan her mehndi as the hill train passes behind the veranda.',
      text: 'Fresh henna, a pot of Nilgiri tea and songs from our grandmothers.' },
    { key: 'sangeet', name: 'Sangeet', start: '2027-12-11T19:00:00+05:30', place: 'The Glasshouse',
      image: 'media/sangeet.webp', alt: 'Vihaan raises their joined hands as Tara twirls on the lantern-lit terrace.',
      text: 'Bring a favourite song. Our families have been rehearsing for weeks.' },
    { key: 'wedding', name: 'Wedding', start: '2027-12-12T16:00:00+05:30', place: 'The Tea Terrace',
      image: 'media/wedding.webp', alt: 'Tara and Vihaan hold hands under a floral canopy overlooking the tea gardens at sunset.',
      text: 'Join us for the pheras in the afternoon sun and dinner as the hills turn blue.' }
  ],
  album: 'Along the Way',
  gallery: [
    { photo: 'media/tea.webp', alt: 'Tara and Vihaan walking among tea bushes', caption: 'A walk through the tea gardens' },
    { photo: 'media/window.webp', alt: 'Sharing a quiet moment on the hill train', caption: 'Two window seats' },
    { photo: 'media/laughter.webp', alt: 'The couple laughing together in the hills', caption: 'The way you make me laugh' }
  ],
  venue: {
    heading: 'The venue', name: 'The Tea Estate', address: 'Coonoor, Tamil Nadu',
    note: 'All four gatherings are here. Bring a shawl for the cool evenings.',
    maps: 'Coonoor, Tamil Nadu', image: 'media/estate.webp'
  },
  rsvp: {
    eyebrow: 'RSVP', title: 'Coming along?', maxGuests: 6,
    accept: 'Joyfully accept', decline: 'Regretfully decline',
    yes: 'We’ll see you in the hills!', no: 'We’ll miss you. Thank you for sending your love.',
    endpoint: '', // Empty keeps demo replies on this device.
    turnstileSiteKey: '0x4AAAAAAGC43kqgWQOCSh1z'
  },
  closing: { heading: 'Thank You', text: 'Every journey that brought us here had a little of you in it.', signOff: 'With love' },
  film: { openAt: 6.4, writeAt: 6.65, ambience: 'media/railway.mp3' },
  music: { src: 'media/titli.mp3', startAt: 0 }
};
```

### Page sequence (from index.html, in order)

- **&lt;main>**
  - **&lt;section> id="home" class="film" aria-label="Opening"**
  - **&lt;section> id="couple"**
  - **&lt;section> id="date"**
    - **&lt;aside>**
  - **&lt;section> id="celebrations"**
  - **&lt;section> id="album"**
  - **&lt;section> id="venue"**
  - **&lt;section> id="rsvp"**
  - **&lt;section> id="thank-you"**

**Buttons:** Open the wedding invitation · Skip · Scratch to reveal · Show next photo · Send my reply · Change my reply · Copy edit link · Play music

### Media files

media/birds.webp, media/cover.webp, media/engine.webp, media/estate.webp, media/farewell.webp, media/film-last.webp, media/film.mp4, media/film.webm, media/flower.webp, media/garland.webp, media/haldi.webp, media/laughter.webp, media/mehndi.webp, media/mobile.mp4, media/railway.mp3, media/sangeet.webp, media/tea.webp, media/titli.mp3, media/weave.webp, media/wedding.webp, media/window.webp

**Shared files used:** /shared/fonts/cormorant-garamond-italic-latin.woff2, /shared/fonts/cormorant-garamond-latin.woff2, /shared/fonts/manrope-latin.woff2, /shared/fonts/pinyon-script-latin.woff2, /shared/lib/dv.js, /shared/lib/rsvp-client.js, /shared/lib/vendor/lenis.min.js
