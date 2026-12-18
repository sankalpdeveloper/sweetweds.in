# blossom-palace

| | |
|---|---|
| Occasion | Wedding |
| Theme | Cherry blossom, blush marble, cream & gold palace |
| Opening | Film: cherry trees part |
| Came from | Dreamy Vibes (`/dreamyvibes/templates/wedding/blossom-palace`) |
| Build pattern | A · content.js + script.js + style.css + media/ |
| RSVP | API (rsvp-client) |
| Music | song file |
| On home page | no |
| URL | `/templates/dreamyvibes/blossom-palace/` (old `/templates/blossom-palace/` redirects here) |
| Folder | `public/templates/dreamyvibes/blossom-palace/` |

## The guest's journey, step by step

1. Gate: tap the glow between two cherry blossom trees
2. Film: the trees part onto a cream and gold palace; the names are written in the open sky while the film still plays
3. Blush marble arch: blessing, formal invitation, both families
4. Save the date: scratch the rose-gold off a cherry-blossom medallion → the date appears and petals spread out
5. The celebrations begin: the couple on a gold sofa under a cherry branch
6. Ceremonies: one gold cherry-blossom frame per event
7. Album: one photo at a time, neighbours peeking in (swipe / arrows)
8. RSVP: ivory card, double gold edge (shared rsvp-client)
9. Thank you: cherry-blossom pavilion at dusk + "send blessings" button

---

## Extracted reference

_Generated from the template's files: page sections and their code comments in order, the content/config the family edits, and the media list._


- **Page title:** Aarav & Kiara · 14 March 2027
- **Description:** You are invited to the wedding of Aarav and Kiara.
- **Build pattern:** A · content.js + script.js + style.css + media/ (editable content file)
- **Code size:** index.html 265 lines (inline JS ~0, inline CSS ~0); JS files: content.js, script.js
- **Fonts:** Great+Vibes, Marcellus, Playfair+Display
- **Features detected:** Opening film (video intro), Tap-to-open gate, Scratch-to-reveal, Event schedule / timeline, Photo gallery / carousel, Couple / family section, RSVP form, Wishes / guestbook, Map / directions, Background music + toggle, Personal guest name (?to= / ?guest=), Particles (petals/sparkles/diyas), Scroll-driven animation (pinned/scrub), Reveal-on-scroll, Smooth scroll (Lenis), Dress code, Low-end device tiers (DV.lite/mid)

### What the family edits (content.js)

**Fields:** couple, groom, bride, order, welcome, families, invitation, blessing, heading, text, joined, saveDate, title, hint, after, date, weekday, day, month, year, time, celebrations, events, key, start, venue, picture, description, host, name, address, album, kicker, caption, gallery, rsvp, deadline, line, maxGuests, endpoint, turnstileSiteKey, closing, bless, blessed, blessings, dateLong, city, music, src, startAt, volume, fadeIn, film, focusX, focusEndX, openAt, writeAt

```js
/*
  Blossom Palace – the couple's details.
  --------------------------------------
  1. Tap the glow between two cherry blossom trees: they part on film onto a cream and gold palace
     at the end of a marble walk, under a pink and lavender sky. The names are written in the open
     sky while the film is still playing, and it stays on its last frame.
  2. The marble walk carries on down to a blush marble arch with the invitation and the two families.
  3. Save the date: scratch the rose gold off a cherry blossom medallion and the date shows.
  4. The celebrations begin: the couple side by side on a gold and ivory sofa under a cherry branch,
     with the heading and a few words in the blush sky above them.
  5. The ceremonies, each in a gold cherry blossom frame, in the order they happen.
  6. The couple's photographs, one at a time in an arched gold frame, the ones on either side peeking in.
  7. RSVP, on an ivory card with a double gold edge and a cherry blossom badge.
  8. The thank-you, in the sky over a cherry blossom pavilion at dusk, with a button that sends
     the couple a guest's blessings: a few petals and gold sparks float up into the sky.
  (The order is the same as Ambari's: see docs/sequence.txt.)

  Edit the text between the quotes. Keep the commas and brackets as they are.
  Anything left as '' is simply left out of the invitation.

  Greet a guest by name with a link such as:  index.html?to=The%20Mehra%20Family
*/
window.INVITE = {
  couple: {
    groom: 'Aarav',
    bride: 'Kiara'
  },

  /* names are shown in this order on the page */
  order: ['groom', 'bride'],

  /* page 1: the line above the names */
  welcome: 'The wedding of',

  /* The parents, written under each name on page 1 and again, with `place`, in the arch.
     relation: the words before the parents ('Son of', 'Daughter of', 'Beloved son of'…).
     Leave a family out to hide it. */
  families: {
    groom: { relation: 'Son of', parents: 'Mrs. Ritu & Mr. Anil Mehra', place: 'New Delhi' },
    bride: { relation: 'Daughter of', parents: 'Mrs. Pooja & Mr. Sameer Khanna', place: 'Mumbai' }
  },

  /* ---------- page 2: the blush marble arch ---------- */
  invitation: {
    /* a small line at the top, such as '॥ Shri Ganeshaya Namah ॥'; '' leaves it out */
    blessing: 'With the blessings of our elders',
    heading: 'You\'re Invited',
    text: 'Together with our families, we joyfully invite you to celebrate the beginning of our forever, as we say our vows among the blossoms.',
    /* between the two families: 'weds', 'with' or '&' */
    joined: 'weds'
  },

  /* ---------- page 3: save the date, in the rose-gold cherry blossom medallion ----------
     The date lies under a rose-gold cover: the guest scratches it away with a finger (or the
     mouse), the date shows on white, and a few petals spread out of the flower. */
  saveDate: {
    title: 'Save the Date',
    hint: 'Scratch to reveal the date',   // under the flower, until the date shows
    after: 'Counting down to our forever'  // under the flower, once it shows; '' leaves it out
  },
  date: {
    weekday: 'Sunday',
    day: '14',
    month: 'March',
    year: '2027',
    time: ''          // such as '7:00 PM onwards'; '' leaves it out
  },

  /* ---------- page 4: the celebrations begin ---------- */
  celebrations: {
    heading: 'The Celebrations',
    text: 'Join us as two families become one. Every ritual, every song and every dance is sweeter with you there.'
  },

  /* ---------- page 5: the ceremonies, one gold cherry blossom frame each ----------
     They are shown in the order they happen (by start); add, remove or reorder freely.
       key          a short name for the ceremony (letters only)
       name, tagline, description   what it is ('' leaves a line out)
       start, end   ISO format with the time zone; the day, date and times are written from these
       venue, address  where it is (the main venue below is used if both are left out)
       maps         a Google Maps link for "Directions"; without it, mapsQuery, the address or the
                    venue's name is looked up instead
       dress, instructions, host   (each '' or left out: that line is not shown)
       picture      a small painted picture at the top of the frame, such as 'media/event-haldi.webp'
                    ('' or left out: the frame simply has none) */
  events: [
    {
      key: 'haldi', name: 'Haldi', tagline: 'Turmeric, sunshine and a lot of laughter',
      start: '2027-03-12T10:00:00+05:30', end: '2027-03-12T13:00:00+05:30',
      venue: 'The Mehra Residence', address: 'Vasant Vihar, New Delhi 110057',
      picture: 'media/event-haldi.webp'
    },
    {
      key: 'mehendi', name: 'Mehendi', tagline: 'Henna, chai and songs from the bride\'s side',
      start: '2027-03-12T17:00:00+05:30', end: '2027-03-12T21:00:00+05:30',
      picture: 'media/event-mehendi.webp'
    },
    {
      key: 'sangeet', name: 'Sangeet', tagline: 'Two families, one dance floor',
      start: '2027-03-13T19:30:00+05:30', end: '2027-03-13T23:30:00+05:30',
      picture: 'media/event-sangeet.webp'
    },
    {
      key: 'wedding', name: 'The Wedding', tagline: 'The varmala and seven vows under the blossoms',
      description: 'The baraat arrives at 6:00 PM, and the pheras follow at the muhurat.',
      start: '2027-03-14T18:00:00+05:30', end: '2027-03-14T22:00:00+05:30',
      picture: 'media/event-wedding.webp'
    },
    {
      key: 'reception', name: 'Reception', tagline: 'Dinner, music and a toast to the newlyweds',
      start: '2027-03-15T19:30:00+05:30', end: '2027-03-15T23:00:00+05:30',
      host: 'Mrs. Ritu & Mr. Anil Mehra',
      picture: 'media/event-reception.webp'
    }
  ],

  /* the main venue: used for a ceremony with no venue or address of its own */
  venue: {
    name: 'The Rose Courtyard',
    address: 'Chattarpur Farms, Mehrauli, New Delhi 110074'
  },

  /* ---------- page 6: the couple's photographs ---------- */
  album: {
    kicker: 'Captured with love',
    title: 'Our Moments',
    /* under the photos: the photo's own caption, or this one */
    caption: 'Our little world',
    hint: 'Swipe to explore'
  },
  /* photo, alt (what it shows, for screen readers), caption (optional), photoPos (which part to keep
     when it is cropped, e.g. '50% 20%'). Portrait photos look best. [] leaves the page out.
     The page opens on the middle photo, so the ones on either side peek in. */
  gallery: [
    { photo: 'media/couple-2-laughter.webp', alt: 'She laughs behind her hand while he smiles beside her', caption: 'All the laughter' },
    { photo: 'media/couple-1-together.webp', alt: 'The couple arm in arm, smiling at each other', caption: 'Our little world' },
    { photo: 'media/couple-3-foreheads.webp', alt: 'The couple forehead to forehead, both smiling', caption: 'Forehead to forehead' }
  ],

  /* ---------- page 7: RSVP ---------- */
  rsvp: {
    /* such as '1 March 2027': written above the title as "Kindly reply by …"; '' leaves it out */
    deadline: '',
    title: 'Will You Join Us?',
    line: 'Your presence would make our celebration bloom.',
    maxGuests: 6,
    /*
      Where replies are sent. `npm run invite` fills this in as
      '/api/rsvp/<slug>', which saves replies for the couple's private
      dashboard. Leave empty for the demo (replies stay in the guest's browser).
    */
    endpoint: '',
    /* Cloudflare Turnstile site key: a quiet "not a robot" check (see README.md) */
    turnstileSiteKey: '0x4AAAAAAGC43kqgWQOCSh1z'
  },

  /* ---------- the ending: the thank-you, in the sky over the pavilion (the date and the city under
     it are taken from dateLong and city) ---------- */
  closing: {
    heading: 'Thank You',
    text: 'Your presence and blessings will make our celebration truly special.',
    /* such as 'With love, the Mehra & Khanna families'; '' leaves it out */
    families: 'With love, the Mehra & Khanna families',
    /* the button, and what it says once the guest has sent their blessings; '' leaves the button out */
    bless: 'Send your blessings',
    blessed: 'Blessings sent',
    /* at each tap one of these floats up from the button, in turn */
    blessings: [
      'May your love bloom forever',
      'Happily ever after',
      'Two hearts, one soul',
      'A lifetime of joy',
      'Endless love & laughter',
      'Shubh Vivah',
      'Forever & always',
      'Blessed together, always'
    ]
  },

  /* the date in the browser tab's title (and under the thank-you), and the city under it */
  dateLong: 'Sunday, 14 March 2027',
  city: 'New Delhi',

  /*
    The song: it starts as the trees are tapped and loops. A round blossom button at the bottom
    right pauses it or plays it again. Leave src '' for no song.
  */
  music: {
    src: 'media/music.mp3',
    startAt: 0,      // the file already begins at 2:05 of the song, with a 3 s fade-in built in (iPhones ignore volume changes)
    volume: 0.7,
    fadeIn: 0.1      // seconds: the fade is already in the file
  },

  /* the opening film (7.9 s): tap the glow between the trees. Its files (media/film.*) are named in
     index.html. */
  film: {
    /* tall phones crop the film's sides. This is the point across the frame (0 = left, 1 = right)
       kept in the middle of the screen, at the start and at the end: the palace is in the middle */
    focusX: 0.5,
    focusEndX: 0.5,
    /* both in seconds from the start of the film, which plays on to its end:
       openAt: the palace comes into view between the trees, and from here the page can be
               scrolled while the film plays on
       writeAt: the names start to fade in, as the palace appears; they are fully there by the
                time the trees have cleared the sky (about 4 s) */
    openAt: 2.8,
    writeAt: 3.2
  }
};
```

### How the script describes the flow

```
Blossom Palace – tap the glow between two cherry blossom trees, they part on film onto a cream
   and gold palace, and the names are written in the open sky while the film is still playing.
   From the moment the trees have parted the page scrolls on, down the marble walk into a blush
   marble arch with the invitation and the two families, then save the date: scratch the rose gold
   off a cherry blossom medallion and the date shows, with a few petals spreading out of it.
   Everything the couple changes is in content.js. No inline scripts: the site's security policy
   blocks them.
```

### Section banners in the code (CSS/JS order)

1. page 2: the blush marble arch
2. page 4: the celebrations begin
3. page 6: the couple's photographs
4. page 7: RSVP
5. helpers
6. fill in the couple's details
7. The opening film
8. The blush marble arch: the invitation and the families
9. go
10. The ceremonies: one gold cherry blossom frame each
11. The album: one photo at a time, the ones either side peeking in
12. RSVP (the shared client, assets/lib/rsvp-client.js, sends and remembers the reply)
13. The ending: the thank-you, and the blessing button
14. The song: it fades in as the trees are tapped, and a round blossom button pauses it
15. Save the date: scratch the rose gold off the cherry blossom medallion (as in the ring-box
16. The album and RSVP: one blush sheet carrying on from the ceremonies. --u is 1/1000 of the column.
17. the album: one photo in an arched gold frame, the ones either side peeking in
18. RSVP: an ivory card with a double gold edge and a cherry blossom badge
19. reduced motion
20. The blush marble arch, closed at the foot by a gold scalloped line with a crest (media/arch.webp,
21. Save the date: the rose-gold cherry blossom medallion (media/date.webp, 941 × 1176, its flower
22. The celebrations begin (media/fest.webp, 941 × 1393): the couple on the sofa. The words keep to the
23. The ceremonies: a gold cherry blossom frame each (media/event-top, -mid, -bottom.webp, cut from one
24. The thank-you (media/ending.webp, 941 × 1672; --u is one pixel of it): a cherry blossom pavilion at

### Page sequence (from index.html, in order)

- **&lt;main>**
- 💬 ===== Opening film: tap the glow between two cherry blossom trees, they part onto a cream and gold palace; the names are written in the open sky while the film is still playing. =====
  - **&lt;section> id="home" class="film" aria-label="Opening"**
    - **&lt;div> id="gate" class="film__gate"**
- 💬 ===== The blush marble arch (media/arch-top.webp and arch.webp, 941 × 1972 together): the marble walk from the film carries on down into it. The invitation and the two families are filled in from content.js by script.js; a line with nothing to show is hidden. =====
  - **&lt;section> id="invitation" class="arch" aria-label="The invitation"**
    - 💬 3. Blessings and the formal invitation
    - 💬 a fine gold rule with a cherry blossom
    - 💬 4. The families: built by script.js from families in content.js
- 💬 ===== 5. Save the date: a rose-gold cherry blossom medallion on the same blush marble as the arch, carrying straight on from it (media/date.webp, 941 × 1176, its flower painted white inside). Over the white lies the rose-gold cover (media/date-cover.webp, drawn on the canvas by script.js): scratch it away and the date shows, then a few petals spread out of the flower. Everything is placed in % of 
  - **&lt;section> id="date" class="sd" aria-label="Save the date"**
    - 💬 the petals that spread out once the date shows (script.js adds them)
    - 💬 a cartoon hand rubbing over the rose gold, until the first scratch
- 💬 ===== 6. The celebrations begin (media/fest.webp, 941 × 1393): the couple side by side on a gold and ivory sofa under a cherry branch. Its top rows take on save the date's own blush, so the two pages meet with no line. The heading and the words are in the open sky above them. =====
  - **&lt;section> id="celebrations" class="fest" aria-label="The celebrations"**
- 💬 ===== 7. The ceremonies: one gold cherry blossom frame each, on the same blush (media/event-top, -mid and -bottom.webp, cut from one see-through 1122 × 1402 picture). Built by script.js from the events in content.js, in the order they happen. =====
  - **&lt;section> id="ceremonies" class="evs" aria-label="The ceremonies"**
- 💬 the album and RSVP share one blush sheet, carrying on from the ceremonies
  - 💬 ===== 8. The couple's photographs: one at a time in an arched gold frame, the ones on either side peeking in. Swipe, or the arrows on a computer. Built by script.js from gallery in content.js. =====
  - **&lt;section> id="album" class="paper alb"**
  - 💬 ===== 11. RSVP: an ivory card with a double gold edge and a cherry blossom badge. Its lines rise in one after another; the choice slides between accept and decline; the count pops; a blossom turns while the reply is sent, and blooms, with a burst of petals, once it is saved. Replies go through the shared RSVP client (assets/lib/rsvp-client.js) to rsvp.endpoint in content.js. =====
  - **&lt;section> id="rsvp" class="paper rsv"**
- 💬 ===== 12. The thank-you (media/ending.webp, 941 × 1672): a cherry blossom pavilion at dusk, its top rows taking on the sheet's own blush. The words are in its open sky; the button sends the couple a guest's blessings (script.js, bless). =====
  - **&lt;section> id="thank-you" class="end" aria-label="Thank you"**
- 💬 pause or play the song (shown once the trees are tapped; script.js, from music in content.js). While it plays, the blossom turns slowly and a soft gold ring goes out from it.
- 💬 smooth mouse-wheel scrolling on a computer (assets/lib/vendor/README.txt)

**Buttons:** Open the invitation · Skip · Previous photo · Next photo · One fewer guest · One more guest · Send RSVP · Change my reply · Copy a link to change it from another phone · Pause the music

### Media files

media/arch-top.webp, media/arch.webp, media/couple-1-together.webp, media/couple-2-laughter.webp, media/couple-3-foreheads.webp, media/date-cover.webp, media/date.webp, media/ending.webp, media/event-bottom.webp, media/event-haldi.webp, media/event-mehendi.webp, media/event-mid.webp, media/event-reception.webp, media/event-sangeet.webp, media/event-top.webp, media/event-wedding.webp, media/fest.webp, media/film-first.webp, media/film-last.webp, media/film.mp4, media/film.webm, media/hand.webp, media/music.mp3

**Shared files used:** /shared/lib/dv.js, /shared/lib/rsvp-client.js, /shared/lib/vendor/lenis.min.js
