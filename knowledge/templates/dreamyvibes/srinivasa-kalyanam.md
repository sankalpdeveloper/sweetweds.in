# srinivasa-kalyanam

| | |
|---|---|
| Occasion | Wedding |
| Theme | Telugu/Tirupati: Sri Venkateswara & Padmavathi, burgundy silk |
| Opening | Film: temple doors open |
| Came from | Dreamy Vibes (`/dreamyvibes/templates/wedding/srinivasa-kalyanam`) |
| Build pattern | A · content.js + script.js + style.css + media/ |
| RSVP | API (rsvp-client) |
| Music | song file |
| On home page | no |
| URL | `/templates/dreamyvibes/srinivasa-kalyanam/` (old `/templates/srinivasa-kalyanam/` redirects here) |
| Folder | `public/templates/dreamyvibes/srinivasa-kalyanam/` |

## The guest's journey, step by step

1. Gate: tap the temple doors
2. Film: the doors open on Sri Venkateswara and Padmavathi Thayar; the couple's and parents' names are written on the last frame
3. Golden lotus divider joins the film to the page
4. Burgundy silk hall: blessing, formal invitation, families
5. Save the date + countdown on four hanging plaques
6. Celebrations intro: a carved temple doorway
7. Events: one silk banner each (two banner pictures alternate)
8. Venue + Google Maps button
9. Photographs in a golden temple arch
10. RSVP (shared rsvp-client)
11. Thank you in the pointed canopy of the wedding hall

**Notes:** Music button is a tilak.

---

## Extracted reference

_Generated from the template's files: page sections and their code comments in order, the content/config the family edits, and the media list._


- **Page title:** Aditya & Sravani · 21 February 2027
- **Description:** You are invited to the wedding of Aditya and Sravani, Sri Padmavathi Kalyana Mandapam, Tirupati.
- **Build pattern:** A · content.js + script.js + style.css + media/ (editable content file)
- **Code size:** index.html 262 lines (inline JS ~0, inline CSS ~0); JS files: content.js, script.js
- **Fonts:** Cormorant+Garamond, Great+Vibes, Jost, Marcellus, Noto+Serif+Telugu
- **Features detected:** Opening film (video intro), Tap-to-open gate, Doors / curtain opening, Countdown timer, Event schedule / timeline, Photo gallery / carousel, Couple / family section, RSVP form, Map / directions, Background music + toggle, Personal guest name (?to= / ?guest=), Particles (petals/sparkles/diyas), Scroll-driven animation (pinned/scrub), Reveal-on-scroll, Smooth scroll (Lenis), Low-end device tiers (DV.lite/mid), Language: Hindi/Devanagari, Language: Telugu/Tamil

### What the family edits (content.js)

**Fields:** couple, groom, bride, order, relation, families, blessing, invitation, saveTheDate, line, done, weddingStart, dateLong, muhurtham, city, celebrations, heading, text, events, vignette, key, day, start, venue, name, address, mapsQuery, gallery, rsvp, maxGuests, endpoint, turnstileSiteKey, closing, film, focusX, openAt, writeAt, Track, music, src, startAt, volume, fadeIn

```js
/*
  Srinivasa Kalyanam – the couple's details.
  ------------------------------------------
  1. Carved temple doors open on film onto Sri Venkateswara and Padmavathi Thayar. The film stops
     on its last frame and the couple's names, with their parents' names, are written above them.
  2. A golden lotus divider, then a burgundy silk hall with the blessing, the invitation and the
     two families.
  3. Save the date in a golden arch, and the countdown on four hanging plaques.
  4. The introduction to the celebrations, in a temple doorway under Sri Venkateswara.
  5. The events, each written on a silk banner; the two banners take turns.
  6. The venue, with a button for directions.
  7. The couple's photographs, in a golden temple arch.
  8. The RSVP.
  9. The thank you, running down into the canopy of the wedding hall, which ends the page.
  The order is the same as Ambari's (see docs/sequence.txt).

  Edit the text between the quotes. Keep the commas and brackets as they are.
  Anything left as '' is simply left out of the invitation.
  Paths are relative to this folder.

  Greet a guest by name with a link such as:  index.html?to=The%20Reddy%20Family
*/
window.INVITE = {
  couple: {
    groom: 'Aditya',
    bride: 'Sravani'
  },

  /* names are shown in this order on the page */
  order: ['groom', 'bride'],

  /* the parents, written under each name on page 1 and again, with `place`, in the burgundy hall.
     relation: 'son' or 'daughter' gives "Beloved son of". name: the full name for the hall (the
     first name above is used if left out). Leave a family out to hide it. */
  families: {
    groom: { parents: 'Smt. Padma & Sri Venkata Ramana', relation: 'son', place: 'Vijayawada' },
    bride: { parents: 'Smt. Lakshmi & Sri Satyanarayana', relation: 'daughter', place: 'Tirupati' }
  },

  /* ---------- the burgundy hall (the families above are written here too) ---------- */

  /* the line at the top: English, or the family's own script,
     e.g. Telugu 'శుభ ముహూర్తం', Tamil 'சுப முகூர்த்தம்', Sanskrit '॥ शुभ विवाह ॥' */
  blessing: 'Shubha Muhurtham',
  /* the formal invitation message */
  invitation: 'With the blessings of Lord Venkateswara and our elders and the love of our families, we cordially invite you and your family to celebrate the auspicious occasion of our wedding.',

  /* ---------- save the date ---------- */

  /* the line above the countdown, and what replaces it once the day has come */
  saveTheDate: {
    line: 'Counting down to our forever.',
    done: 'The muhurtham is here. Thank you for celebrating with us.'
  },

  /* the muhurtham itself, for the countdown (ISO format with the time zone). The big arch and the
     plaques are pictures, so weddingStart and dateLong are both needed: without either, the whole
     page is left out */
  weddingStart: '2027-02-21T10:42:00+05:30',
  dateLong: 'Sunday, 21 February 2027',
  muhurtham: 'Sumuhurtham · 10:42 AM',
  city: 'Tirupati',

  /* ---------- the temple doorway ---------- */

  /* the introduction before the individual ceremonies; leave both '' to leave the page out */
  celebrations: {
    heading: 'The Wedding Celebrations',
    text: 'Three days of rituals, music and feasting. We would love you to be with us for every one of them.'
  },

  /* ---------- the events, on the silk banners ---------- */

  /*
    Shown in date order from `start`, whatever their order here; the two banners take turns.
    key: short id, lowercase letters only (also used by `npm run invite` for the RSVP).
    vignette: the small picture above the name (optional).
    name, tagline, day, date, time and venue are written on the banner. The year and the end time
    come from `start` and `end` (ISO format with the time zone). Optional: endTime (else from `end`). Anything left as '' is left out; [] leaves out
    every banner. If the wedding's own time changes, change weddingStart above too.
  */
  events: [
    {
      vignette: 'media/vignette-thamboolam.webp',
      key: 'nichayathartham', name: 'Nichayathartham', tagline: 'The engagement, and the exchange of thamboolam',
      day: 'Friday', date: '19 February', time: '6:00 PM',
      start: '2027-02-19T18:00:00+05:30', end: '2027-02-19T21:00:00+05:30',
      venue: 'The Jasmine Hall'
    },
    {
      vignette: 'media/vignette-nalangu.webp',
      key: 'mehendi', name: 'Mehendi & Nalangu', tagline: 'Henna, folk songs and playful games',
      day: 'Saturday', date: '20 February', time: '11:00 AM',
      start: '2027-02-20T11:00:00+05:30', end: '2027-02-20T15:00:00+05:30',
      venue: 'The Banana Grove Courtyard'
    },
    {
      vignette: 'media/vignette-veena.webp',
      key: 'sangeet', name: 'Sangeet', tagline: 'Carnatic, film songs and both families on stage',
      day: 'Saturday', date: '20 February', time: '7:00 PM',
      start: '2027-02-20T19:00:00+05:30', end: '2027-02-20T23:00:00+05:30',
      venue: 'The Mandapam Lawns'
    },
    {
      vignette: 'media/vignette-vilakku.webp',
      key: 'muhurtham', name: 'Muhurtham', tagline: 'Kanyadanam, the mangalyam and the saptapadi',
      day: 'Sunday', date: '21 February', time: '10:42 AM',
      start: '2027-02-21T10:42:00+05:30', end: '2027-02-21T13:00:00+05:30',
      venue: 'The Main Mandapam'
    },
    {
      vignette: 'media/vignette-lanterns.webp',
      key: 'reception', name: 'Reception', tagline: 'Dinner on banana leaf, music under the lamps',
      day: 'Sunday', date: '21 February', time: '7:00 PM',
      start: '2027-02-21T19:00:00+05:30', end: '2027-02-21T23:00:00+05:30',
      venue: 'The Lamp-lit Terrace'
    }
  ],

  /* ---------- the venue, after the events ---------- */

  /* mapsQuery: what the "Get directions" button searches for in Google Maps (else the address or
     the name). Leave name and address both '' to leave the venue out. */
  venue: {
    name: 'Sri Padmavathi Kalyana Mandapam',
    address: 'Tiruchanoor Road, Tirupati 517503',
    mapsQuery: 'Sri Padmavathi Ammavari Temple, Tiruchanoor, Tirupati'
  },

  /* ---------- the photographs, in the golden arch ---------- */

  /*
    Any number of photographs; [] leaves the album out. The arch is tall (about 2 wide to 3 high)
    and round at the top, so an upright photograph with some space above the heads fits best.
    focus: the part of the photograph to keep in view when its sides (or its top and bottom) are
    cropped, across then down, e.g. '50% 50%' keeps the middle and '80% 50%' more of the right.
    Put the files in media/, about 1000 pixels wide. alt: a short description for guests who can't
    see the photograph. (These are demo photographs: replace them with the couple's own.)
  */
  gallery: [
    { photo: 'media/photo-1.webp', focus: '80% 50%', caption: 'Side by side', alt: 'The couple arm in arm, smiling at each other in the morning light' },
    { photo: 'media/photo-2.webp', focus: '62% 50%', caption: 'All the laughter', alt: 'She laughs behind her hand while he smiles beside her' },
    { photo: 'media/photo-3.webp', focus: '54% 50%', caption: 'Under the mandap', alt: 'The couple in garlands, seated under a flower-draped mandap' },
    { photo: 'media/photo-4.webp', focus: '60% 50%', caption: 'Forehead to forehead', alt: 'The couple forehead to forehead, both smiling' }
  ],

  /* ---------- the RSVP ---------- */

  rsvp: {
    maxGuests: 6,
    /*
      Where replies are sent. `npm run invite` fills this in as '/api/rsvp/<slug>', which saves
      replies for the couple's private dashboard. Leave empty for the demo (replies stay in the
      guest's own browser).
    */
    endpoint: '',
    /* Cloudflare Turnstile site key: a quiet "not a robot" check (see README.md) */
    turnstileSiteKey: '0x4AAAAAAGC43kqgWQOCSh1z'
  },

  /* ---------- the thank you ---------- */

  /* the names, dateLong and city (above) are written here too */
  closing: {
    heading: 'Thank You',
    text: 'Your presence, blessings and love will make our celebration truly special.',
    families: 'Along with our beloved families'
  },

  /* the opening film: tap the doors, they open, the names are written in as the camera comes to
     rest, and it stays on its last frame. Its files (media/film.*) are named in index.html. */
  film: {
    /* where the middle of the doors is across the frame (0 = left, 0.5 = middle, 1 = right):
       on phones the sides are cropped, and this point is kept in view */
    focusX: 0.5,
    /* both in seconds from the start of the film, which is 10 s long and plays on to its end:
       openAt: the doors are fully open, and from here the page can be scrolled
       writeAt: the names start to appear (any earlier and they land on the garlands) */
    openAt: 4.9,
    writeAt: 5.9
  },

  /*
    Background song (optional): it starts with the tap on the doors and loops. The tilak at the
    bottom right pauses it or plays it again; it moves only while the song plays, and fills with
    colour as the guest scrolls down. Put the file in media/ and its path in src. Leave src empty
    for no song (and no tilak).
    Track: "Othaiyadi Pathayila" (Anirudh Ravichander, Dhibu Ninan Thomas, Arunraja Kamaraj). This
    is a commercially released song: make sure it may be used before publishing.
    fadeIn: iPhones ignore volume changes made by a page, so this song's 4-second fade-in is in the
    file itself and fadeIn is 0. For a song without its own fade-in, use 4 (not heard on iPhones).
  */
  music: {
    src: 'media/music.mp3',
    startAt: 0,      // seconds skipped at the start of the song
    volume: 0.6,
    fadeIn: 0        // seconds it takes to rise to full volume
  }
};
```

### How the script describes the flow

```
Srinivasa Kalyanam – tap the temple doors, they open on Sri Venkateswara and Padmavathi Thayar,
   and the couple's names, with their parents' names, are written on the film's last frame. The page
   then scrolls on, past a golden lotus divider, into a burgundy silk hall (the blessing, the
   invitation and the families), save the date with its countdown on hanging plaques, the
   introduction to the celebrations in a temple doorway, each event on a silk banner, and the
   venue, the photographs in a golden arch, the RSVP, and the thank you in the
   canopy of the wedding hall.
   Everything the couple changes is in content.js. No inline scripts: the site's security
   policy blocks them.
```

### Section banners in the code (CSS/JS order)

1. the burgundy hall (the families above are written here too)
2. save the date
3. the temple doorway
4. the events, on the silk banners
5. the venue, after the events
6. the photographs, in the golden arch
7. the RSVP
8. the thank you
9. helpers
10. fill in the couple's details
11. The opening film
12. the song (optional) and its button, the tilak
13. The burgundy hall (the blessing, the invitation and the families), then save the date
14. the events: one silk banner each, the two banners taking turns
15. the venue, and the way there
16. the photographs: one at a time in the golden arch
17. the thank you: one name above the other, the & between them
18. go
19. The venue, on the same velvet as the events
20. the song button: the tilak (see index.html)
21. reduced motion
22. The golden lotus divider (media/divider.webp, 2144 × 272 at full size)
23. The burgundy silk hall (media/hall.webp, 941 × 2024: the original picture is 1672 tall, and one
24. Save the date (media/countdown.webp, 941 × 1672)
25. The celebrations (media/temple.webp, 1122 × 1358 shown 941 wide, so 1139 tall; media/velvet.webp)
26. The events, on silk banners (media/silk-a.webp and silk-b.webp, 1009 × 1526, see-through)
27. The photographs, one at a time in a golden arch (media/frame.webp, 1004 × 1499, shown 840 wide)
28. The RSVP: one calm cream card with a burgundy and gold edge. Its text is in rem, not --u, so it
29. The thank you (media/ending.webp, 941 × 1672, its first 150 rows fade in from the velvet)

### Page sequence (from index.html, in order)

- **&lt;main>**
- 💬 ===== Opening film: tap the doors, they open on Sri Venkateswara and Padmavathi Thayar; the couple's names and their parents' names are written on the last frame. =====
  - **&lt;section> id="home" class="film" aria-label="Opening"**
    - 💬 written on the open maroon velvet of the last frame
    - **&lt;div> id="gate" class="film__gate"**
- 💬 ===== The golden lotus divider (media/divider.webp): its beam lies along the line where the film's last frame meets the hall, so the two join behind it. =====
- 💬 ===== The burgundy silk hall (media/hall.webp, 941 × 2024): the blessing, the formal invitation and the two families. Everything is filled in from content.js by script.js; a line with nothing to show is hidden. =====
  - **&lt;section> id="invitation" class="hall" aria-label="The invitation"**
    - 💬 a fine gold rule with a lotus, like the lotuses carved on the doors
    - 💬 4. The families: built by script.js from families in content.js
- 💬 ===== Save the date (media/countdown.webp, 941 × 1672; its big arch is part of the picture) and the countdown on four hanging plaques (media/plaques.webp, 1722 × 804, see-through). Every word and number is real text, placed by style.css. =====
  - **&lt;section> id="save-the-date" class="std" aria-label="Save the date"**
      - H2: Save the Date
- 💬 ===== The celebrations: Sri Venkateswara above a carved temple doorway (media/temple.webp, 1122 × 1358, see-through), on velvet that carries on from the page above (media/velvet.webp). The arch rises between the two lamp birds; the words are in the doorway. =====
  - **&lt;section> id="celebrations" class="fest" aria-label="The celebrations"**
- 💬 ===== The events: one silk banner each, built by script.js from events in content.js. Two see-through photos take turns: media/silk-a.webp (roses on the left) and silk-b.webp (roses on the right), 1009 × 1526. =====
  - **&lt;section> id="ceremonies" class="evs" aria-label="The events"**
- 💬 ===== The venue, on the same velvet, with a button that opens Google Maps =====
  - **&lt;section> id="venue" class="venue" aria-label="The venue"**
- 💬 ===== The photographs, one at a time in a golden temple arch (media/frame.webp, 1004 × 1499, see-through inside). The photographs lie behind the arch. Filled in by script.js from gallery in content.js; the arrows, the dots, a sideways swipe and the arrow keys all change them. It opens under a pointed silk arch (media/arch-start.webp, 941 × 640): the canopy that ends the page, turned the other way 
  - **&lt;section> id="photos" class="album" aria-label="Our photographs"**
      - H2: Moments Together
- 💬 ===== The RSVP, on cream with a burgundy and gold edge. script.js fills in the events and sends the reply with the shared RSVP code (assets/lib/rsvp-client.js). =====
  - **&lt;section> id="rsvp" class="rsvp" aria-label="RSVP"**
      - H2: Kindly RSVP
- 💬 ===== The thank you. The words grow narrower as they run down into the pointed canopy of the wedding hall (media/ending.webp, 941 × 1672, its top fades in from the velvet), which ends the page; the credit is on its dark floor. =====
  - **&lt;section> id="thanks" class="thanks" aria-label="Thank you"**
- 💬 The song's button, at the bottom right (shown once the doors are tapped; script.js): Lord Venkateswara's tilak, the same shape as on the temple doorway. It starts as a fine gold outline and its white and red rise from the foot as the guest scrolls, full at the end of the page. It moves only while the song plays. The coloured tilak sits in a window that slides up while the tilak inside slides down 
- 💬 smooth mouse-wheel scrolling on a computer (assets/lib/vendor/README.txt)

**Buttons:** Open the invitation · Skip · Previous photograph · Next photograph · One fewer guest · One more guest · Send RSVP · Change my reply · Copy a link to change it from another phone · Play the music

### Media files

media/arch-start.webp, media/countdown.webp, media/divider.webp, media/ending.webp, media/film-first.webp, media/film-last.webp, media/film.mp4, media/film.webm, media/frame.webp, media/hall.webp, media/music.mp3, media/photo-1.webp, media/photo-2.webp, media/photo-3.webp, media/photo-4.webp, media/plaques.webp, media/temple.webp, media/velvet-row.webp, media/velvet.webp, media/vignette-lanterns.webp, media/vignette-nalangu.webp, media/vignette-thamboolam.webp, media/vignette-veena.webp, media/vignette-vilakku.webp

**Shared files used:** /shared/lib/dv.js, /shared/lib/rsvp-client.js, /shared/lib/vendor/lenis.min.js
