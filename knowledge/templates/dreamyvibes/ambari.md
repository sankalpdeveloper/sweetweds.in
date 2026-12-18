# ambari

| | |
|---|---|
| Occasion | Wedding |
| Theme | South Indian temple wedding: palace doors, temple elephant, Chettinad courtyard |
| Opening | Film: palace doors open |
| Came from | Dreamy Vibes (`/dreamyvibes/templates/wedding/ambari`) |
| Build pattern | A · content.js + script.js + style.css + media/ |
| RSVP | API (rsvp-client) |
| Music | song file |
| On home page | no |
| URL | `/templates/dreamyvibes/ambari/` (old `/templates/ambari/` redirects here) |
| Folder | `public/templates/dreamyvibes/ambari/` |

## The guest's journey, step by step

1. Gate: the film's first frame (closed palace doors) with a glowing "tap" ring and a Skip button
2. Film plays: the doors open on the couple riding a temple elephant; music fades in; the names are written onto the last frame
3. Couple, traditional blessing, formal invitation and both families, together inside one temple arch (patra frame)
4. Save the date + live countdown + Add to calendar (.ics), set on painted countdown art
5. Celebrations intro, written into the open half of a temple tank
6. Ceremonies: one card per event, in date order
7. Venue above a pair of golden annapakshi swans (Get directions button), then the couple's photographs
8. RSVP on a cream South Indian board (shared rsvp-client)
9. Thank you: evening sky over a Chettinad courtyard with an oonjal swing, brass lamps and a kolam

**Notes:** A parchment backdrop is fixed to the screen and panned by scroll; a gold ripple appears wherever the page is tapped.

---

## Extracted reference

_Generated from the template's files: page sections and their code comments in order, the content/config the family edits, and the media list._


- **Page title:** Karthik & Meenakshi · 28 January 2027
- **Description:** You are invited to the wedding of Karthik and Meenakshi, Sri Kapaleeshwarar Kalyana Mandapam, Chennai.
- **Build pattern:** A · content.js + script.js + style.css + media/ (editable content file)
- **Code size:** index.html 279 lines (inline JS ~0, inline CSS ~0); JS files: content.js, script.js
- **Fonts:** Cormorant+Garamond, Great+Vibes, Jost, Marcellus, Noto+Serif+Tamil
- **Features detected:** Opening film (video intro), Tap-to-open gate, Doors / curtain opening, Countdown timer, Event schedule / timeline, Photo gallery / carousel, Couple / family section, RSVP form, Add to calendar (.ics), Map / directions, Background music + toggle, Personal guest name (?to= / ?guest=), Particles (petals/sparkles/diyas), Scroll-driven animation (pinned/scrub), Reveal-on-scroll, Smooth scroll (Lenis), Low-end device tiers (DV.lite/mid), Language: Hindi/Devanagari, Language: Telugu/Tamil

### What the family edits (content.js)

**Fields:** couple, groom, bride, hashtag, order, blessing, invocation, invitation, saveTheDate, line, done, celebrations, heading, text, weddingStart, weddingEnd, dateLong, dateShort, muhurtham, panchang, place, city, film, mp4, webm, first, last, focusX, startAt, writeAt, Track, music, src, volume, fadeIn, relation, families, events, vignette, key, day, start, venue, swatches, photo, gallery, name, address, mapsQuery, notes, closing, rsvp, deadline, maxGuests, endpoint, turnstileSiteKey

```js
/*
  Ambari – the couple's details.
  ------------------------------
  The golden palace doors open on film onto the couple riding a decorated temple elephant
  (the "ambari" is the golden howdah on its back). The film stops on its last frame and the
  names are written into the empty cream sky above them. Then the page scrolls on, in the
  same cream, through the invitation in order: the couple, the blessings, the families, save
  the date, the celebrations, photographs, the schedule, guest information, RSVP and thank you.

  Edit the text between the quotes. Keep the commas and brackets as they are.
  Anything left as '' (or a list left as []) is simply left out of the invitation.
  Dates use ISO format with the time zone, e.g. 2027-01-28T09:15:00+05:30.
  Paths are relative to this folder.

  Greet a guest by name with a link such as:  index.html?to=The%20Iyer%20Family
*/
window.INVITE = {
  couple: {
    groom: 'Karthik',
    bride: 'Meenakshi',
    hashtag: '#KarthikWedsMeenakshi'
  },

  /* names are shown in this order on the page */
  order: ['groom', 'bride'],

  /* the line above the names, in the family's own script (Tamil here; change it freely,
     e.g. Telugu 'శుభ వివాహం', Kannada 'ಶುಭ ವಿವಾಹ', Malayalam 'ശുഭ വിവാഹം', Sanskrit '॥ शुभ विवाह ॥') */
  blessing: 'Shubha Muhurtham',
  /* a small invocation above the formal invitation; '' leaves it out */
  invocation: 'With the blessings of Lord Venkateswara and our elders',
  /* the formal invitation message */
  invitation: 'With the blessings of our elders and the love of our families, we cordially invite you and your family to celebrate the auspicious occasion of our wedding.',

  /* save the date: the line under the date, and what replaces the countdown once the day has come */
  saveTheDate: {
    line: 'Counting down to our forever.',
    done: 'The muhurtham is here. Thank you for celebrating with us.'
  },

  /* the introduction before the individual ceremonies */
  celebrations: {
    heading: 'The Wedding Celebrations',
    text: 'Three days of rituals, music and feasting. We would love you to be with us for every one of them.'
  },

  /* the muhurtham itself: drives the countdown and the "add to calendar" button */
  weddingStart: '2027-01-28T09:15:00+05:30',
  weddingEnd: '2027-01-28T12:00:00+05:30',
  dateLong: 'Thursday, 28 January 2027',
  dateShort: '28 · 01 · 2027',
  muhurtham: '9:15 AM to 10:30 AM',
  /* the Hindu calendar date – check it with your family priest; '' hides it */
  panchang: 'Thai 14 · Uthiradam Nakshatram',
  place: 'Sri Kapaleeshwarar Kalyana Mandapam, Chennai',
  city: 'Chennai',

  /* the opening film: tap the doors, they open, the names are written in as it ends, and it stays on its last frame */
  film: {
    mp4: 'media/film.mp4',
    webm: 'media/film.webm',
    first: 'media/film-first.webp', // the closed doors, shown before the tap
    last: 'media/film-last.webp',   // the last frame, where the details are written
    /* where the couple and elephant are across the frame (0 = left, 0.5 = middle, 1 = right):
       on phones the sides are cropped, and this point is kept in view */
    focusX: 0.52,
    startAt: 0.6,                   // seconds skipped at the start (the doors standing still); keep #t= in index.html the same
    writeAt: 1.7,                   // the names start writing this many seconds before the film ends
    line: 'request the honour of your presence'
  },

  /*
    Background song (optional): it fades in once the doors have opened and loops; a small round
    button at the bottom right pauses it or plays it again. Leave src empty for no song.
    Track: "Inkem Inkem" (Geetha Govindam, sung by Sid Sriram). This is a commercially released
    song: make sure it may be used before publishing.
  */
  music: {
    src: 'media/music-inkem.mp3',
    startAt: 4,      // seconds skipped at the start: the song's quiet intro, so it is heard as the doors open
    volume: 0.6,
    fadeIn: 0.8      // seconds it takes to rise to full volume
  },

  /* shown in the `order` above. name: the full name (the first name above is used if left out).
     relation: 'son' or 'daughter' gives "Beloved son of". Leave a family out to hide it. */
  families: {
    groom: { parents: 'Smt. Lakshmi & Shri. Ramanathan Iyer', relation: 'son', place: 'Mylapore, Chennai' },
    bride: { parents: 'Smt. Vasanthi & Shri. Sundaram Pillai', relation: 'daughter', place: 'Madurai' }
  },

  /*
    The ceremonies (also used by `npm run invite` for the RSVP). They are shown in date order
    from `start`, each in its golden arch on a lotus.
    key: short id, lowercase letters only. The end time comes from `end`.
    vignette: the small picture that floats beside the ceremony's card (optional).
    Optional: description, address and mapsQuery (else the main venue's), instructions, host.
    icon, swatches and photo were used by the old design and are kept for the new one.
  */
  events: [
    {
      vignette: 'media/vignette-thamboolam.webp',
      key: 'nichayathartham', name: 'Nichayathartham', tagline: 'The engagement, and the exchange of thamboolam',
      day: 'Tuesday', date: '26 January', time: '6:00 PM', icon: 'kalash',
      start: '2027-01-26T18:00:00+05:30', end: '2027-01-26T21:00:00+05:30',
      venue: 'The Jasmine Hall', dress: 'Silk sarees and veshtis',
      swatches: ['#8C1D2C', '#D9A441', '#F3E6CF'],
      photo: 'media/event-wedding.webp', alt: 'The couple in garlands seated under a flower-draped mandap'
    },
    {
      vignette: 'media/vignette-nalangu.webp',
      key: 'mehendi', name: 'Mehendi & Nalangu', tagline: 'Henna, folk songs and playful games',
      day: 'Wednesday', date: '27 January', time: '11:00 AM', icon: 'leaf',
      start: '2027-01-27T11:00:00+05:30', end: '2027-01-27T15:00:00+05:30',
      venue: 'The Banana Grove Courtyard', dress: 'Greens and turmeric yellows',
      swatches: ['#4F6B3A', '#E8B23D', '#F6EBD7'],
      photo: 'media/event-mehendi.webp', alt: 'The bride having mehndi applied, surrounded by laughing friends'
    },
    {
      vignette: 'media/vignette-veena.webp',
      key: 'sangeet', name: 'Sangeet', tagline: 'Carnatic, film songs and both families on stage',
      day: 'Wednesday', date: '27 January', time: '7:00 PM', icon: 'drum',
      start: '2027-01-27T19:00:00+05:30', end: '2027-01-27T23:00:00+05:30',
      venue: 'The Mandapam Lawns', dress: 'Jewel tones',
      swatches: ['#5B2A6E', '#B8323A', '#D9A441'],
      photo: 'media/event-haldi.webp', alt: 'The couple in yellow, smiling at each other among marigold strings'
    },
    {
      vignette: 'media/vignette-vilakku.webp',
      key: 'muhurtham', name: 'Muhurtham', tagline: 'Kanyadanam, the mangalyam and the saptapadi',
      day: 'Thursday', date: '28 January', time: '9:15 AM', icon: 'lamp',
      start: '2027-01-28T09:15:00+05:30', end: '2027-01-28T12:00:00+05:30',
      venue: 'The Main Mandapam', dress: 'Kanjeevaram silks, temple gold',
      swatches: ['#9B1B30', '#C9962E', '#EFDEC5'],
      photo: '', alt: ''
    },
    {
      vignette: 'media/vignette-lanterns.webp',
      key: 'reception', name: 'Reception', tagline: 'Dinner on banana leaf, music under the lamps',
      day: 'Thursday', date: '28 January', time: '7:00 PM', icon: 'flower',
      start: '2027-01-28T19:00:00+05:30', end: '2027-01-28T23:00:00+05:30',
      venue: 'The Lamp-lit Terrace', dress: 'Evening formal',
      swatches: ['#2E3B2A', '#C9962E', '#F6EBD7'],
      photo: 'media/event-reception.webp', alt: 'The couple at their reception, he in a black tuxedo and she in a wine lehenga'
    }
  ],

  /* the couple's photographs; [] hides the section */
  gallery: [
    { photo: 'media/couple-2-laughter.webp', alt: 'She laughs behind her hand while he smiles beside her', caption: 'All the laughter' },
    { photo: 'media/couple-1-together.webp', alt: 'The couple arm in arm, smiling in the morning light', caption: 'Side by side' },
    { photo: 'media/couple-3-foreheads.webp', alt: 'The couple forehead to forehead, both smiling', caption: 'Forehead to forehead' }
  ],

  venue: {
    name: 'Sri Kapaleeshwarar Kalyana Mandapam',
    address: 'North Mada Street, Mylapore, Chennai 600004',
    mapsQuery: 'Kapaleeshwarar Temple, Mylapore, Chennai',
    notes: [
      { label: 'Getting here', text: 'Chennai airport (MAA) is about forty minutes away. Cars will meet every flight on the 25th and 26th.' },
      { label: 'Staying', text: 'Rooms are held for our guests at two hotels on Luz Church Road until 10 January.' },
      { label: 'Weather', text: 'Warm, bright January days around 29°C. Cotton and silk, and comfortable footwear for the temple floor.' }
    ]
  },

  /* the thank-you at the end of the invitation */
  closing: {
    heading: 'Thank You',
    text: 'Your presence, blessings and love will make our celebration truly special.',
    families: 'Along with our beloved families'
  },

  rsvp: {
    deadline: '5 January 2027',
    maxGuests: 6,
    /*
      Where replies are sent. `npm run invite` fills this in as
      '/api/rsvp/<slug>', which saves replies for the couple's private
      dashboard. Leave empty for the demo (replies stay in the guest's browser).
    */
    endpoint: '',
    /* Cloudflare Turnstile site key: a quiet "not a robot" check (see README.md) */
    turnstileSiteKey: '0x4AAAAAAGC43kqgWQOCSh1z'
  }
};
```

### How the script describes the flow

```
Ambari – tap the palace doors, they open on the couple riding a temple elephant, and their
   names are written on the film's last frame. The page then scrolls on normally into the
   invitation as plain text in
   the standard order: couple, blessings, families, save the date, celebrations, ceremonies,
   photographs, schedule, guest information, RSVP and thank you.
   Everything the couple changes is in content.js. No inline scripts: the site's security
   policy blocks them.
```

### Section banners in the code (CSS/JS order)

1. helpers
2. fill in the couple's details
3. The opening film
4. the song (optional)
5. 3. blessings: hidden when there is nothing to say
6. 4. the families, in the couple's chosen order
7. 5. save the date, the countdown and the calendar
8. 6 and 7. the celebrations, then each ceremony
9. 8. the venue, above the swans: one button for the way there
10. 8. the couple's photographs
11. 11. RSVP
12. the parchment: from its top (bells) to its bottom (the temple) over the page after the film
13. a soft gold ripple wherever the page is tapped
14. scroll
15. go
16. The invitation after the film: plain sections, filled from content.js.
17. 1. The opening film
18. reduced motion
19. 2–12. The invitation after the film: plain text on the film's cream,
20. 2–4. The couple, blessings and families inside one temple arch.
21. 5. Save the date and the countdown, on the countdown art (media/countdown-art.webp, 941 × 1330).
22. 7a. Every ceremony, inside a golden arch standing on a lotus in the water
23. 8. The album: one photograph at a time inside the floral temple archway
24. 11. The RSVP board: a simple South Indian card. Cream, a fine double gold border, the lotus
25. 12. The ending: the oonjal in a Chettinad courtyard at sunset (media/ending.webp, 1086 x 1448)

### Page sequence (from index.html, in order)

- 💬 the drawn ornaments: each is used several times with &lt;use>
- 💬 the parchment behind everything after the film: fixed to the screen, panned top to bottom by script.js
- **&lt;main>**
- 💬 ===== Opening film: tap the doors, they open on the couple; the details are written on the last frame. =====
  - **&lt;section> id="home" class="film" aria-label="Opening"**
    - 💬 #t= starts the film past the still doors (film.startAt in content.js)
    - 💬 written into the empty cream sky of the last frame
      - H1: &
    - **&lt;div> id="gate" class="film__gate"**
- 💬 ===================================================================== After the film: the invitation as plain text, in the standard order (docs/sequence.txt, sections 2–12). Everything is filled in from content.js by script.js; a section with nothing to show is hidden. =====================================================================
- 💬 3–4. The blessings and the families, together inside one temple arch (media/patra-frame.webp). The arch stretches down its plain pillar shafts to fit the words; a lotus divider (media/lotus-divider.webp) separates the two parts.
  - **&lt;section> id="couple" class="patra" aria-label="The invitation"**
    - 💬 3. Traditional blessings and formal invitation
    - 💬 4. Bride and groom families
- 💬 5. Save the date and countdown
- 💬 The art (media/countdown-art.webp, 941 × 1330) is cut into bands at its empty rows: the hanging lamps and lotus divider, the muhurtham frame, the thin rule, the brass rod with its four bell plaques, and the calendar pill. The bands stack with real space between them, where the city and the closing line sit. The temple tank (media/temple-tank.webp) closes it: the lotus pond and gopuram, the water s
  - **&lt;section> id="save-the-date" class="std" aria-label="Save the date"**
      - H2: Save the Date
- 💬 6. Wedding celebrations introduction: written into the open lower half of the temple tank above
  - **&lt;section> id="celebrations" class="sec" aria-label="The celebrations"**
- 💬 7. Individual ceremonies (one article each, in date order)
  - **&lt;section> id="ceremonies" class="sec" aria-label="Ceremonies"**
- 💬 8. The venue and the couple's photographs. It opens with the way to the wedding, written in the open space above a pair of golden annapakshi swans on a lotus pond between banana plants (media/swan-pond.webp, background keyed out), which carry the water of the lotuses above into the couple's own photographs.
  - **&lt;section> id="photos" class="sec" aria-label="Photographs"**
    - 💬 a brass rod with lotuses (media/rod.webp); four brass lamps hang from it on long chains, down past the heading to either side of the archway
      - H2: Moments Together
    - 💬 the album: one photograph at a time inside the floral temple archway (media/arch-frame.webp), with arrows, the caption, dots and small arch thumbnails. Built by script.js from C.gallery.
- 💬 11. RSVP, on a simple South Indian board: cream card, fine double gold border, the lotus ornament (media/lotus-divider.webp) as its crown and a row of kolam dots at its foot
  - **&lt;section> id="rsvp" class="sec" aria-label="RSVP"**
      - H2: Kindly RSVP
- 💬 12. Thank you and closing: the words in the evening sky above a Chettinad courtyard (media/ending.webp), the oonjal (wedding swing) hung with jasmine and marigold, the brass lamps and the kolam closing the page
- **&lt;footer> id="thanks" class="sec"**
- 💬 pause or play the song (shown once it starts; script.js, from music in content.js)
- 💬 a brass temple bell (mani): it sways while the song plays, with soft rings of sound
- 💬 smooth mouse-wheel scrolling on a computer (assets/lib/vendor/README.txt)

**Buttons:** Open the invitation · Skip · Add to calendar · One fewer guest · One more guest · Send RSVP · Change my reply · Copy a link to change it from another phone · Pause the music

### Media files

media/arch-frame.webp, media/ceremony-lotus.webp, media/chain.png, media/countdown-art.webp, media/couple-1-together.webp, media/couple-2-laughter.webp, media/couple-3-foreheads.webp, media/ending.webp, media/event-haldi.webp, media/event-mehendi.webp, media/event-reception.webp, media/event-wedding.webp, media/film-first.webp, media/film-last.webp, media/film.mp4, media/film.webm, media/lamp-a.webp, media/lamp-b.webp, media/lotus-divider.webp, media/music-inkem.mp3, media/parchment.webp, media/patra-frame.webp, media/rod.webp, media/swan-pond.webp, media/temple-tank.webp, media/vignette-lanterns.webp, media/vignette-nalangu.webp, media/vignette-thamboolam.webp, media/vignette-veena.webp, media/vignette-vilakku.webp

**Shared files used:** /shared/lib/dv.js, /shared/lib/rsvp-client.js, /shared/lib/vendor/lenis.min.js
