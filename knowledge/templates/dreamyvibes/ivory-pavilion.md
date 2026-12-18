# ivory-pavilion

| | |
|---|---|
| Occasion | Wedding |
| Theme | Ivory curtains, garden pavilion, cream floral wallpaper |
| Opening | Film: ivory curtains part |
| Came from | Dreamy Vibes (`/dreamyvibes/templates/wedding/ivory-pavilion`) |
| Build pattern | A · content.js + script.js + style.css + media/ |
| RSVP | API (rsvp-client) |
| Music | song file |
| On home page | no |
| URL | `/templates/dreamyvibes/ivory-pavilion/` (old `/templates/ivory-pavilion/` redirects here) |
| Folder | `public/templates/dreamyvibes/ivory-pavilion/` |

## The guest's journey, step by step

1. Gate: tap the seam of the ivory curtains
2. Film: the curtains part onto a garden with a white pavilion; names and families written in the sky
3. Invitation in a gold frame over cream floral wallpaper
4. Save the date: scratch away a champagne-gold emblem
5. The celebrations begin
6. Ceremonies: one jharokha frame each
7. Venue
8. Album: one photo at a time
9. RSVP (Ring Box's card; shared rsvp-client)
10. Thank you: names and date under the words of thanks

**Notes:** Explicitly re-uses parts of Blossom Palace (scratch card, album) and Ring Box (wallpaper, RSVP).

---

## Extracted reference

_Generated from the template's files: page sections and their code comments in order, the content/config the family edits, and the media list._


- **Page title:** Reyansh & Myra · Wedding
- **Description:** You are invited to the wedding of Reyansh and Myra.
- **Build pattern:** A · content.js + script.js + style.css + media/ (editable content file)
- **Code size:** index.html 245 lines (inline JS ~0, inline CSS ~0); JS files: content.js, script.js
- **Fonts:** Alex+Brush, Cormorant+Garamond
- **Features detected:** Opening film (video intro), Tap-to-open gate, Doors / curtain opening, Scratch-to-reveal, Event schedule / timeline, Photo gallery / carousel, Couple / family section, RSVP form, Map / directions, Background music + toggle, Personal guest name (?to= / ?guest=), Particles (petals/sparkles/diyas), Scroll-driven animation (pinned/scrub), Reveal-on-scroll, Smooth scroll (Lenis), Low-end device tiers (DV.lite/mid)

### What the family edits (content.js)

**Fields:** couple, bride, groom, order, families, invite, heading, intro, saveDate, title, hint, after, date, weekday, day, month, year, time, celebrations, text, events, key, start, picture, programme, venue, kicker, name, address, maps, album, caption, gallery, rsvp, eyebrow, deadline, maxGuests, endpoint, turnstileSiteKey, closing, place, dateLong, music, src, startAt, volume, fadeIn, film, namesOnly, focusX, focusEndX, openAt, writeAt

```js
/*
  Ivory Pavilion – the couple's details.
  --------------------------------------
  1. Tap the seam of the ivory curtains: under a carved arch they part on film onto a garden with a
     white pavilion hung with roses. The names, each with their family, are written into the open
     cream sky while the film is still playing, and it stays on its last frame.
  2. The page scrolls on over cream floral wallpaper: the invitation in a gold frame, then the
     couple's names and families.
  3. Save the date: scratch a champagne gold five-petal emblem away and the date shows on ivory
     (the same scratch card as Blossom Palace's).
  4. The celebrations begin: an ivory and champagne-gold vine, the heading and a few words, and the
     bride and groom on an ivory and gold sofa under a garland of white roses.
  5. The ceremonies, each in an ivory and champagne-gold Jharokha frame with its own picture, then
     the venue (the same for all of them) with one Directions button.
  6. The couple's photographs, one at a time in an arched gold frame, the ones either side peeking in.
  7. RSVP, in a gold frame with a white rose (Ring Box's card).
  (The order is the same as Ambari's: see docs/sequence.txt. The thank-you comes next.)
  The fonts and colours are Ring Box's (templates/engagement/ring-box).

  Edit the text between the quotes. Keep the commas and brackets as they are.
  Anything left as '' is simply left out.
*/
window.INVITE = {
  couple: {
    bride: 'Myra',
    groom: 'Reyansh'
  },

  /* names are shown in this order, everywhere: the groom first */
  order: ['groom', 'bride'],

  /* the line under each name. relation: the words before the parents' names. */
  families: {
    bride: { relation: 'Daughter of', parents: 'Smt. Nisha Arora & Shri Rakesh Arora' },
    groom: { relation: 'Son of', parents: 'Smt. Kavita Bhatia & Shri Sunil Bhatia' }
  },

  /* ---------- page 2: inside the gold frame, above the names and families ---------- */
  invite: {
    heading: 'We Joyfully Invite You',
    intro: 'Together with our beloved families, we request the honour of your gracious presence as two hearts become one at the wedding of'
  },

  /* ---------- page 3: save the date, under a champagne gold emblem ----------
     The date lies under a gold cover: the guest scratches it away with a finger (or the mouse),
     the date shows on ivory, and a few petals spread out of it. */
  saveDate: {
    title: 'Save the Date',
    hint: 'Scratch to reveal the date',   // under the emblem, until the date shows
    after: 'Counting down to our forever'  // under the emblem, once it shows; '' leaves it out
  },
  date: {
    weekday: 'Saturday',
    day: '6',
    month: 'February',
    year: '2027',
    time: ''          // such as '7:00 PM onwards'; '' leaves it out
  },
  /* ---------- page 4: the celebrations begin ---------- */
  celebrations: {
    heading: 'The Celebrations',
    text: 'From the first haldi to the last dance, every ritual and every song is sweeter with you by our side.'
  },

  /* ---------- page 5: the ceremonies, one Jharokha frame each ----------
     Shown in the order they happen (by start). The venue is the same for all of them, so it is
     written once, after the last one (venue, below).
       key          a short name (letters only)
       name, tagline   what it is ('' leaves a line out)
       start        ISO format with the time zone: the day and the date (and the time) come from it
       time         such as '7:00 PM onwards', in place of the time from start
       programme    the parts of the day with their times, such as [['Sagai', '3:00 PM'], ['Ring Ceremony', '5:00 PM']];
                    shown in place of the time
       picture      the small painted picture at the top of the frame (media/event-*.webp: haldi, ring,
                    mehendi, wedding); '' or left out: none */
  events: [
    {
      key: 'haldi', name: 'Haldi', tagline: 'Turmeric, laughter and the blessings of our elders',
      start: '2027-02-05T11:00:00+05:30',
      picture: 'media/event-haldi.webp'
    },
    {
      key: 'sagai', name: 'Sagai & Ring Ceremony', tagline: 'Two families, one promise',
      start: '2027-02-05T15:00:00+05:30',
      programme: [['Sagai', '3:00 PM'], ['Ring Ceremony', '5:00 PM']],
      picture: 'media/event-ring.webp'
    },
    {
      key: 'sangeet', name: 'Sangeet & Mehendi', tagline: 'Henna, music and dancing all night',
      start: '2027-02-05T19:00:00+05:30',
      picture: 'media/event-mehendi.webp'
    },
    {
      key: 'wedding', name: 'The Wedding', tagline: 'Seven vows, one forever',
      start: '2027-02-06T18:00:00+05:30',
      programme: [['Baraat', '6:00 PM'], ['Varmala', '8:00 PM'], ['Pheras', '9:30 PM']],
      picture: 'media/event-wedding.webp'
    }
  ],

  /* the venue: one for all the ceremonies, after the last one, with a Directions button
     (maps: a Google Maps link; without it, the name and address are looked up) */
  venue: {
    kicker: 'All celebrations at',
    name: 'The Ivory Gardens',
    address: 'Chhatarpur, New Delhi 110074',
    maps: ''
  },

  /* ---------- page 6: the couple's photographs ---------- */
  album: {
    kicker: 'Captured with love',
    title: 'Our Moments',
    /* under the photos: the photo's own caption, or this one */
    caption: 'Our little world',
    hint: 'Swipe to explore'
  },
  /* photo, alt (what it shows), caption (optional), photoPos (which part to keep when cropped, such as
     '50% 20%'). Portrait photos look best. [] leaves the page out. It opens on the middle photo. */
  gallery: [
    { photo: 'media/couple-2-laughter.webp', alt: 'She laughs behind her hand while he smiles beside her', caption: 'All the laughter' },
    { photo: 'media/couple-1-together.webp', alt: 'The couple arm in arm, smiling in the morning light', caption: 'Side by side' },
    { photo: 'media/couple-3-foreheads.webp', alt: 'The couple forehead to forehead, both smiling', caption: 'Forehead to forehead' }
  ],

  /* ---------- page 7: RSVP (Ring Box's card) ----------
     deadline: such as '20 January 2027', written as "Kindly reply by …"; '' leaves it out.
     endpoint: where replies are sent; `npm run invite` fills it in as '/api/rsvp/<slug>'. Left
     empty (the demo), replies stay in the guest's own browser. */
  rsvp: {
    eyebrow: 'Kindly respond',
    title: 'Will you join us?',
    deadline: '',
    maxGuests: 6,
    endpoint: '',
    turnstileSiteKey: '0x4AAAAAAGC43kqgWQOCSh1z'
  },

  /* ---------- the ending: the thank-you, then the couple's names and the date (from dateLong) ---------- */
  closing: {
    heading: 'Thank You',
    text: 'Your presence and blessings will make our celebration truly special.',
    /* such as 'With love, the Arora & Bhatia families'; '' leaves it out */
    families: 'With love, the Arora & Bhatia families',
    /* the city, after the date; '' leaves it out */
    place: 'New Delhi'
  },

  /* the date in the browser tab's title */
  dateLong: 'Saturday, 6 February 2027',

  /*
    The song: "Mera Hua" (the same as Shahi Dwaar's). It starts as the curtains are tapped and loops;
    a round blossom button at the bottom right pauses it or plays it again. Leave src '' for no song.
  */
  music: {
    src: 'media/music.mp3',
    startAt: 0,      // the file already begins at 1:23 of the song, with a 3 s fade-in built in (iPhones ignore volume changes)
    volume: 0.7,
    fadeIn: 0.1      // seconds: the fade is already in the file
  },

  /* the opening film (7.9 s): tap the curtains. Its files (media/film.*) are named in index.html. */
  film: {
    /* true: the first page shows only the two names and "&" (the families are on the invitation card) */
    namesOnly: false,
    /* tall phones crop the film's sides. This is the point across the frame (0 = left, 1 = right)
       kept in the middle of the screen, at the start and at the end: the pavilion is in the middle */
    focusX: 0.5,
    focusEndX: 0.5,
    /* both in seconds from the start of the film, which plays on to its end:
       openAt: the curtains have opened, and from here the page can be scrolled
       writeAt: the names start to appear (any earlier and the curtains still cross the sky) */
    openAt: 4.4,
    writeAt: 5.0
  }
};
```

### How the script describes the flow

```
Ivory Pavilion – tap the seam of the ivory curtains, they part on film onto a garden with a white
   pavilion, and the names and families are written into the open sky while the film is still
   playing. From the moment the curtains have opened the page scrolls on, over cream floral
   wallpaper, into the invitation in a gold frame.
   Everything the couple changes is in content.js. No inline scripts: the site's security policy
   blocks them.
```

### Section banners in the code (CSS/JS order)

1. page 2: inside the gold frame, above the names and families
2. page 4: the celebrations begin
3. page 6: the couple's photographs
4. the ending: the thank-you, then the couple's names and the date (from dateLong)
5. helpers
6. The opening film
7. Page 2: the invitation in the gold frame
8. Page 3: save the date, a champagne gold emblem scratched away (Blossom Palace's scratch card)
9. Page 5: the ceremonies, one Jharokha frame each, then the venue
10. Page 6: the album (Blossom Palace's): one photo at a time, the ones either side peeking in
11. Page 7: RSVP (Ring Box's card; the shared client, assets/lib/rsvp-client.js, sends and remembers it)
12. go
13. The song: it fades in as the curtains are tapped, and a round blossom button pauses it
14. The thank-you: the couple's names and the date, under the words of thanks
15. reduced motion
16. After the film: the cream floral wallpaper (Ring Box's, 941 × 1672), as wide as a phone screen
17. Save the date, on the wallpaper under the invitation (Blossom Palace's scratch card): the
18. The celebrations begin, on the wallpaper: the heading and a few words between two ivory and
19. The ceremonies: an ivory and champagne-gold Jharokha frame each (media/jharokha-top, -mid, -bottom,
20. The album (Blossom Palace's): one photo in an arched gold frame, the ones either side peeking in.
21. The thank-you (media/ending.webp, 941 × 1672; --u is one pixel of it): an ivory mandap between white

### Page sequence (from index.html, in order)

- **&lt;main>**
- 💬 ===== Opening film: tap the seam of the ivory curtains, they part onto a garden with a white pavilion; the names and families are written into the open cream sky while the film plays on. =====
  - **&lt;section> id="home" class="film" aria-label="Opening"**
    - 💬 preload="none": script.js asks for the film only once the curtains are on the screen, so it never slows down the first picture
    - 💬 data-src: script.js asks for the last frame once the curtains are on the screen
    - 💬 built by script.js: each name, "Daughter of" / "Son of", the parents, and "&" between them
    - 💬 the cream floral wallpaper grows out of the foot of the film once it has finished
    - **&lt;div> id="gate" class="film__gate"**
- 💬 ===== After the film: the page scrolls on over the cream floral wallpaper (media/wallpaper.webp, the same as Ring Box's). =====
  - 💬 2. the invitation in the gold frame (media/frame.webp, Ring Box's): the heading, the words, then each name with their family (from content.js, by script.js)
  - **&lt;section> id="couple" class="invite" aria-label="The invitation"**
  - 💬 3. save the date: the champagne gold emblem (media/date-cover.webp, drawn on the canvas by script.js) over the same shape in ivory with the same gold rim (media/date-under.webp), where the date lies: scratch the gold away and the date shows, then a few petals spread out
  - **&lt;section> id="date" class="sd" aria-label="Save the date"**
    - 💬 the petals that spread out once the date shows (script.js adds them)
    - 💬 a cartoon hand rubbing over the gold, until the first scratch
  - 💬 4. the celebrations begin: the heading and a few words under an ivory and champagne-gold vine with white roses above them (media/vine.webp, 1100 × 138, see-through)
  - **&lt;section> id="celebrations" class="cel" aria-label="The celebrations"**
  - 💬 the bride and groom on an ivory and gold sofa under a garland of white roses (media/couple.webp, see-through)
  - 💬 5. the ceremonies: one ivory and champagne-gold Jharokha frame each (media/jharokha-top, -mid and -bottom.webp, cut from one 1122 × 1402 picture: only the plain middle of its sides stretches), with the ceremony's own picture. Built by script.js from events in content.js.
  - **&lt;section> id="ceremonies" class="evs" aria-label="The ceremonies"**
  - 💬 the venue, the same for every ceremony: written once, with one Directions button
  - **&lt;section> id="venue" class="venue" aria-label="The venue"**
  - 💬 8. the couple's photographs: one at a time in an arched gold frame, the ones either side peeking in. Swipe, or the arrows on a computer (Blossom Palace's album). Built from gallery in content.js.
  - **&lt;section> id="album" class="alb"**
  - 💬 11. RSVP: Ring Box's form, in the Banarasi Jharokha frame (media/rsvp-top, -mid, -bottom.webp). Replies go through the shared RSVP client (assets/lib/rsvp-client.js).
  - **&lt;section> id="rsvp" class="rsvp"**
    - 💬 only when accepting: opens and closes smoothly
    - 💬 "Regretfully decline": a few warm words in the guests' place, so the card never feels empty
    - 💬 which celebrations: one gold pill each, all ticked to begin with (script.js; hidden with only one)
  - 💬 12. The thank-you (media/ending.webp, 941 × 1672): an ivory mandap with two seats, white peacocks and jasmine vines at sunset; its top fades into the wallpaper. The words are in its open cream sky.
  - **&lt;section> id="thank-you" class="end" aria-label="Thank you"**
- 💬 pause or play the song (shown once the curtains are tapped; script.js, from music in content.js). While it plays, the ivory blossom turns slowly and a soft gold ring goes out from it.
- 💬 smooth mouse-wheel scrolling on a computer (assets/lib/vendor/README.txt)

**Buttons:** Open the invitation · Skip · Previous photo · Next photo · One guest fewer · One guest more · Send my reply · Change my reply · Copy a link to change it later · Pause the music

### Media files

media/couple-1-together.webp, media/couple-2-laughter.webp, media/couple-3-foreheads.webp, media/couple.webp, media/date-cover.webp, media/date-under.webp, media/ending.webp, media/event-haldi.webp, media/event-mehendi.webp, media/event-ring.webp, media/event-wedding.webp, media/film-first.webp, media/film-last.webp, media/film.mp4, media/film.webm, media/frame.webp, media/hand.webp, media/jharokha-bottom.webp, media/jharokha-mid.webp, media/jharokha-top.webp, media/music.mp3, media/rsvp-bottom.webp, media/rsvp-mid.webp, media/rsvp-top.webp, media/vine.webp, media/wallpaper.webp

**Shared files used:** /shared/lib/dv.js, /shared/lib/rsvp-client.js, /shared/lib/vendor/lenis.min.js
