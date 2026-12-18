# cloud-cradle

| | |
|---|---|
| Occasion | Baby shower |
| Theme | Peach bow, clouds, cradle, teddy bears |
| Opening | Film: bow unties, clouds part |
| Came from | Dreamy Vibes (`/dreamyvibes/templates/baby_shower/cloud-cradle`) |
| Build pattern | A · content.js + script.js + style.css + media/ |
| RSVP | — |
| Music | song file |
| On home page | no |
| URL | `/templates/dreamyvibes/cloud-cradle/` (old `/templates/cloud-cradle/` redirects here) |
| Folder | `public/templates/dreamyvibes/cloud-cradle/` |

## The guest's journey, step by step

1. Gate: tap the glowing peach bow
2. Film: the bow unties, the cloud drifts apart, the sky opens onto a cradle among roses and peonies; words written in the sky; tiny hearts and stars float up
3. Details on peach paper: parents-to-be photo, date, programme, venue + Directions
4. Countdown in four little gold frames
5. Thank you among teddy bears and presents on clouds, with fluttering butterflies

**Notes:** No RSVP section.

---

## Extracted reference

_Generated from the template's files: page sections and their code comments in order, the content/config the family edits, and the media list._


- **Page title:** Ananya & Rohan · Baby Shower
- **Description:** You are invited to the baby shower of Ananya and Rohan.
- **Build pattern:** A · content.js + script.js + style.css + media/ (editable content file)
- **Code size:** index.html 189 lines (inline JS ~0, inline CSS ~0); JS files: content.js, script.js
- **Fonts:** Cormorant+Garamond, Great+Vibes, Marcellus
- **Features detected:** Opening film (video intro), Tap-to-open gate, Countdown timer, Event schedule / timeline, Love story / journey, Couple / family section, Map / directions, Background music + toggle, Scroll-driven animation (pinned/scrub), Reveal-on-scroll, Smooth scroll (Lenis), Low-end device tiers (DV.lite/mid)

### What the family edits (content.js)

**Fields:** parents, mom, dad, order, welcome, title, honouring, note, details, kicker, heading, text, photo, photoAlt, photoLabel, closing, hosts, date, weekday, day, month, year, time, start, programme, venue, label, name, address, map, button, countdown, until, arrived, thanks, music, src, startAt, volume, fadeIn, dateLong, film, focusX, focusEndX, openAt, writeAt

```js
/*
  Cloud Cradle – a baby shower invitation.
  ----------------------------------------
  Tap the glowing peach bow: it unties, the cloud it was holding together drifts apart, and the
  sky opens onto a little cradle and a toy bunny among roses and peonies. The words are written in
  the clear peach sky while the film is still playing, and it stays on its last frame with them in
  place, while a few tiny hearts and stars float up like balloons.
  Scroll on: the clouds melt into peach paper with knitted booties, with the date, the programme
  and the venue.

  Edit the text between the quotes. Keep the commas and brackets as they are.
  Anything left as '' is simply left out of the invitation.
*/
window.INVITE = {
  /* the parents-to-be, in the order they are shown ('mom' first here) */
  parents: {
    mom: 'Ananya',
    dad: 'Rohan'
  },
  order: ['mom', 'dad'],

  /* ---------- page 1: written in the open sky after the clouds part ---------- */
  welcome: 'Please join us for the',
  title: 'Baby Shower',
  /* the small line between the title and the names: 'in honour of', 'of', 'celebrating'… */
  honouring: 'in honour of',
  /* a line under the names; '' leaves it out */
  note: 'A little blessing is on the way',

  /* ---------- page 2: the details, on peach paper with knitted booties ---------- */
  details: {
    kicker: 'Save the date',
    heading: 'Celebrate with us',
    text: 'Come shower the mom-to-be with love, laughter and blessings before our little one arrives.',
    /* the parents-to-be's photo, under the words, with this line and their names under it;
       set photo to '' to leave it out */
    photo: 'media/parents.webp',
    photoAlt: 'Ananya, expecting, smiles up at Rohan from a cream armchair as he leans over her shoulders',
    photoLabel: 'Mom & Dad to be',
    closing: 'Your blessings are the sweetest gift for our little one',
    hosts: 'With love, the Sharma & Kapoor families'
  },
  date: {
    weekday: 'Sunday',
    day: '14',
    month: 'March',
    year: '2027',
    time: '11:00 in the morning onwards',
    /* when the celebration starts, for the countdown on page 3 (India time: +05:30) */
    start: '2027-03-14T11:00:00+05:30'
  },
  /* what happens, in order: each line is a time and what happens then. Leave [] for none. */
  programme: [
    { time: '11:00 AM', what: 'Godh Bharai ceremony' },
    { time: '12:30 PM', what: 'Games & fun with the mom-to-be' },
    { time: '1:30 PM', what: 'Lunch' }
  ],
  venue: {
    label: 'Venue',
    name: 'The Rosewood Garden',
    address: 'Bandra West, Mumbai',
    /* the Directions button opens this link (Google Maps); '' hides the button */
    map: 'https://maps.google.com/?q=Bandra+West+Mumbai',
    button: 'Directions'
  },

  /* ---------- page 3: the countdown, in four little gold frames ---------- */
  countdown: {
    kicker: 'Counting down',
    heading: 'Waiting for You',
    text: 'Every day brings us a little closer to holding our little one, and to celebrating with you.',
    until: 'Until we celebrate',
    /* shown in place of the countdown once the day has come */
    arrived: 'The day is here! We can’t wait to see you.'
  },

  /* ---------- page 4: thank you, among teddy bears and presents on the clouds ---------- */
  thanks: {
    kicker: 'With love & gratitude',
    heading: 'Thank You',
    text: 'Thank you for being part of our little miracle. Your love and blessings mean the world to us as we wait to welcome our baby.'
    /* the parents-to-be's names are written under these words */
  },

  /*
    The song: "Love Story" (Indila), the violin instrumental by ViOLiNiA. It starts as the bow is
    tapped and loops; a round heart button at the bottom right pauses it or plays it again.
    Leave src '' for no song.
  */
  music: {
    src: 'media/music.mp3',
    startAt: 0,      // the file already begins at 0:12 of the song, with a 3 s fade-in built in (iPhones ignore volume changes)
    volume: 0.7,
    fadeIn: 0.1      // seconds: the fade is already in the file
  },

  /* the date in the browser tab's title */
  dateLong: 'Sunday, 14 March 2027',

  /* the opening film (7.9 s): tap the bow. Its files (media/film.*) are named in index.html. */
  film: {
    /* tall phones crop the film's sides. This is the point across the frame (0 = left, 1 = right)
       kept in the middle of the screen, at the start and at the end: the bow and the cradle are
       in the middle */
    focusX: 0.5,
    focusEndX: 0.5,
    /* both in seconds from the start of the film, which plays on to its end:
       openAt: the cloud has drifted apart, and from here the page can be scrolled
       writeAt: the words start to fade in, once the middle of the sky is clear of cloud (about
                5.0 s); the last gold stars twinkle out above them by about 6.5 s */
    openAt: 4.3,
    writeAt: 5.0
  }
};
```

### How the script describes the flow

```
Cloud Cradle – tap the glowing peach bow: it unties on film, the cloud it held together drifts
   apart, and the sky opens onto a little cradle among roses and peonies. The words are written in
   the clear sky while the film is still playing, and a few tiny hearts and stars float up once.
   Then the page scrolls on to the details on peach paper (the parents-to-be's photo, the date, the
   programme and the venue), to the countdown in four little gold frames, and to the
   thank-you among teddy bears and presents on the clouds, where butterflies flutter.
   Everything the parents change is in content.js. No inline scripts: the site's security policy
   blocks them.
```

### Section banners in the code (CSS/JS order)

1. page 1: written in the open sky after the clouds part
2. page 2: the details, on peach paper with knitted booties
3. page 3: the countdown, in four little gold frames
4. page 4: thank you, among teddy bears and presents on the clouds
5. helpers
6. fill in the details
7. The opening film
8. 2. The details: the programme and the venue's Directions button, from content.js
9. The song: it fades in as the bow is tapped, and a round heart button pauses it
10. 3. The countdown: the days, hours, minutes and seconds to the celebration in the four little gold
11. 4. Thank you: the parents-to-be's names under the words, and three butterflies fluttering round
12. reduced motion
13. 2. The details: peach paper (941 × 1672; --u is one pixel of it) in three pieces: the top with
14. 3. The countdown (media/countdown.webp, 941 × 1672; --u is one pixel of it). Its top 70 rows are
15. 4. Thank you (media/thanks.webp, 941 × 1672; --u is one pixel of it). Its top 60 rows are blended

### Page sequence (from index.html, in order)

- **&lt;main>**
- 💬 ===== Opening film: tap the glow on the peach bow; it unties, the cloud drifts apart and the sky opens onto a cradle and a toy bunny among roses and peonies. The words are written in the clear sky while the film is still playing, and it stays on its last frame with them in place. =====
  - **&lt;section> id="home" class="film" aria-label="Opening"**
    - 💬 preload="none": script.js asks for the film only once the bow is on the screen, so it never slows down the first picture
    - 💬 data-src: script.js asks for the last frame once the bow is on the screen
    - 💬 a fine gold line with a little heart
    - **&lt;div> id="gate" class="film__gate"**
- 💬 ===== 2. The details: plain peach paper (941 × 1672, cut in three): a peony spray at the top left and two little stars at the top right (details-top.webp, rows 0–262), plain peach (details-mid.webp, rows 260–1382, which stretches to fit the words), and a satin bow and a pair of knitted booties among peonies at the foot (details-bottom.webp, rows 1380–1672). Its top melts out of the film's clouds t
  - **&lt;section> id="details-page" class="bd" aria-label="The details"**
    - 💬 the parents-to-be: their photo in an arched frame, their names under it
    - 💬 the date: the month and the year either side of the day, between fine gold lines
    - 💬 the programme: what happens, one line each
    - 💬 the venue, with a Directions button
- 💬 ===== 3. The countdown (media/countdown.webp, 941 × 1672): peach paper under a band of ivory clouds, a satin bow over four small gold-edged frames, and two plush bunnies asleep on a cloud at the foot. The frames show the days, hours, minutes and seconds to the celebration (script.js, from date.start in content.js); the date itself is written under them. =====
  - **&lt;section> id="countdown" class="ph" aria-label="Counting down"**
    - 💬 the four frames: days, hours, minutes and seconds, filled in every second while the page is near
- 💬 ===== 4. Thank you (media/thanks.webp, 941 × 1672): a clear blush sky over soft peach clouds, where a big teddy bear hugs a little present and a small one naps on a sage gift box beside a tall peach one, with two gold twinkles. The words are in the open sky; three butterflies flutter round the teddies (drawn by the stylesheet from media/butterfly-*.svg). =====
  - **&lt;section> id="thank-you" class="ty" aria-label="Thank you"**
- 💬 pause or play the song (shown once the bow is tapped; script.js, from music in content.js). While it plays, the heart beats softly and a soft gold ring goes out from it.
- 💬 smooth mouse-wheel scrolling on a computer (assets/lib/vendor/README.txt)

**Buttons:** Open the invitation · Skip · Pause the music

### Media files

media/butterfly-body.svg, media/butterfly-shade-left.svg, media/butterfly-shade.svg, media/butterfly-wing-left.svg, media/butterfly-wing.svg, media/countdown.webp, media/details-bottom.webp, media/details-mid.webp, media/details-top.webp, media/film-first.webp, media/film-last.webp, media/film.mp4, media/film.webm, media/music.mp3, media/parents.webp, media/thanks.webp

**Shared files used:** /shared/lib/dv.js, /shared/lib/vendor/lenis.min.js
