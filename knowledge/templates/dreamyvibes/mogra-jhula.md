# mogra-jhula

| | |
|---|---|
| Occasion | Wedding |
| Theme | Jasmine swing by Lake Pichola, Udaipur |
| Opening | Still image + tap → film |
| Came from | Dreamy Vibes (`/dreamyvibes/templates/wedding/mogra-jhula`) |
| Build pattern | A · content.js + script.js + style.css + media/ |
| RSVP | API (rsvp-client) |
| Music | song file |
| On home page | no |
| URL | `/templates/dreamyvibes/mogra-jhula/` (old `/templates/mogra-jhula/` redirects here) |
| Folder | `public/templates/dreamyvibes/mogra-jhula/` |

## The guest's journey, step by step

1. Opening: a still, tap → the supplied film plays
2. Invitation and families
3. Save the date: "swipe the swing" to reveal the countdown
4. The celebrations: one illustrated scene per event
5. Photographs (album)
6. Venue
7. RSVP (shared rsvp-client)
8. Thank you

**Notes:** Shares one script skeleton with neel-kamal and resham-safar (newest, compact generation: meta/couple/order/invitation/families/saveDate/events in content.js).

---

## Extracted reference

_Generated from the template's files: page sections and their code comments in order, the content/config the family edits, and the media list._


- **Page title:** Meera & Arjun · 14 March 2027
- **Description:** Join us by Lake Pichola in Udaipur for the wedding of Meera and Arjun.
- **Build pattern:** A · content.js + script.js + style.css + media/ (editable content file)
- **Code size:** index.html 146 lines (inline JS ~0, inline CSS ~0); JS files: content.js, script.js
- **Fonts:** great-vibes.woff2, jost.woff2
- **Features detected:** Opening film (video intro), Tap-to-open gate, Countdown timer, Event schedule / timeline, Photo gallery / carousel, Couple / family section, RSVP form, Map / directions, Background music + toggle, Personal guest name (?to= / ?guest=), Reveal-on-scroll, Smooth scroll (Lenis), Low-end device tiers (DV.lite/mid)

### What the family edits (content.js)

**Fields:** meta, title, description, image, couple, order, welcome, dateLong, invitation, blessing, heading, text, joined, families, bride, groom, saveDate, hint, timeZone, celebrations, events, album, gallery, venue, note, maps, rsvp, eyebrow, accept, yes, no, endpoint, turnstileSiteKey, closing, film, music

```js
// Mogra Jhula · demonstration invitation. Personalise a link with ?to=The%20Shah%20Family.
// Keep event keys stable after guests begin replying. Dates include the local time offset.
window.INVITE = {
  meta: {
    title: 'Meera & Arjun · 14 March 2027',
    description: 'Join us by Lake Pichola in Udaipur for the wedding of Meera and Arjun.',
    image: 'media/closing.webp'
  },
  couple: { bride: 'Meera', groom: 'Arjun' },
  order: ['bride', 'groom'],
  welcome: 'The wedding of',
  dateLong: '14 March 2027',
  invitation: {
    blessing: 'With the blessings of our elders',
    heading: "You’re Invited",
    text: 'We would love to have you with us as we exchange vows by the lake and celebrate with our families.',
    joined: 'weds'
  },
  families: {
    bride: { relation: 'Daughter of', parents: 'Nandini & Vivek Shah', place: 'Ahmedabad' },
    groom: { relation: 'Son of', parents: 'Kavita & Dev Mehta', place: 'Udaipur' }
  },
  saveDate: {
    title: 'Save the Date', event: 'wedding', onDay: 'Our wedding day', after: 'Just married',
    hint: 'Swipe the swing', tapHint: 'Tap the swing', reward: 'to reveal the countdown'
  },
  timeZone: 'Asia/Kolkata',
  celebrations: { heading: 'The Celebrations', text: 'Three days together in Udaipur' },
  events: [
    { key: 'haldi', name: 'Haldi', start: '2027-03-12T10:00:00+05:30', place: 'The Courtyard',
      image: 'media/scene-haldi.webp', alt: 'The bride playfully dabs turmeric on the groom’s cheek.',
      text: 'Come in yellow and stay for a family lunch.' },
    { key: 'mehndi', name: 'Mehndi', start: '2027-03-12T16:00:00+05:30', place: 'The Rose Garden',
      image: 'media/scene-mehndi.webp', alt: 'The bride shows her henna while the groom plays the dholak.',
      text: 'Henna, cups of chai and songs from home.' },
    { key: 'sangeet', name: 'Sangeet', start: '2027-03-13T19:00:00+05:30', place: 'The Garden Terrace',
      image: 'media/scene-sangeet.webp', alt: 'The couple dance together beneath strings of lights.',
      text: 'Our families have been rehearsing. Bring your dancing shoes!' },
    { key: 'wedding', name: 'The Wedding', start: '2027-03-14T17:00:00+05:30', place: 'The Lakeside Mandap',
      image: 'media/scene-wedding.webp', alt: 'The couple exchange smiles beside the sacred fire.',
      text: 'Join us for the pheras at sunset, followed by dinner under the stars.' }
  ],
  album: 'Our Moments',
  gallery: [
    { photo: 'media/couple-1-together.webp', alt: 'The couple standing arm in arm' },
    { photo: 'media/couple-2-laughter.webp', alt: 'The couple sharing a laugh' },
    { photo: 'media/couple-3-foreheads.webp', alt: 'The couple touching foreheads' }
  ],
  venue: {
    heading: 'The Venue', name: 'Lake Pichola', address: 'Udaipur, Rajasthan',
    note: 'All four celebrations take place by the lake.', image: 'media/venue.webp',
    maps: '' // Add a maps link to override the place search.
  },
  rsvp: {
    eyebrow: 'RSVP', title: 'Will you join us?', maxGuests: 6,
    accept: 'Joyfully accept', decline: 'Regretfully decline',
    yes: 'We look forward to celebrating with you in Udaipur.',
    no: 'We’ll miss you. Thank you for sending your love.',
    endpoint: '', // Leave blank to keep demo replies on this device.
    turnstileSiteKey: '0x4AAAAAAGC43kqgWQOCSh1z'
  },
  closing: { heading: 'Thank You', text: 'Of all the memories we’ll make, sharing this day with you will be our favourite.', signOff: 'With love' },
  // Seconds from the start of the edited film. Ring and text positions are fractions of the full image.
  film: { openAt: 3.45, writeAt: 3.8, ringX: 0.505, ringY: 0.563, ringSize: 0.323, textY: 0.37 },
  // Aarzu starts at 0:51 in the source. The cut and 3-second fades are in the MP3.
  music: { src: 'media/music.mp3', startAt: 0 }
};
```

### Page sequence (from index.html, in order)

- **&lt;main>**
  - **&lt;section> id="home" class="film" aria-label="Opening"**
  - **&lt;section> id="couple" class="arch" aria-label="Invitation and families"**
  - **&lt;section> id="date" aria-label="Wedding date"**
  - **&lt;section> id="celebrations"**
    - **&lt;header> class="reveal"**
  - **&lt;section> id="album" aria-label="Photographs"**
  - **&lt;section> id="venue"**
  - **&lt;section> id="rsvp"**
  - **&lt;section> id="thank-you"**

**Buttons:** Open the wedding invitation · Skip · Previous photo · Next photo · Send my reply · Change my reply · Copy edit link · Play music

### Media files

media/arch.webp, media/ceremony-frame.webp, media/closing.webp, media/couple-1-together.webp, media/couple-2-laughter.webp, media/couple-3-foreheads.webp, media/film-first.webp, media/film-last.webp, media/film.mp4, media/film.webm, media/hand.webp, media/jhula-chain.webp, media/jhula.webp, media/medallion.webp, media/music.mp3, media/paper.webp, media/scene-haldi.webp, media/scene-mehndi.webp, media/scene-sangeet.webp, media/scene-wedding.webp, media/scroll.webp, media/venue.webp

**Shared files used:** /shared/fonts/cormorant-garamond-italic-latin.woff2, /shared/fonts/cormorant-garamond-latin.woff2, /shared/lib/dv.js, /shared/lib/rsvp-client.js, /shared/lib/vendor/lenis.min.js
