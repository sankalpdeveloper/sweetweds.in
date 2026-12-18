# dwarkadhish

| | |
|---|---|
| Occasion | Wedding |
| Theme | Shri Krishna, Dwarka palace, Gujarati kankotri wording |
| Opening | Film: teal curtains part |
| Came from | Dreamy Vibes (`/dreamyvibes/templates/wedding/dwarkadhish`) |
| Build pattern | A · content.js + script.js + style.css + media/ |
| RSVP | API (rsvp-client) |
| Music | song file |
| On home page | no |
| URL | `/templates/dreamyvibes/dwarkadhish/` (old `/templates/dwarkadhish/` redirects here) |
| Folder | `public/templates/dreamyvibes/dwarkadhish/` |

## The guest's journey, step by step

1. Gate: tap the teal curtains
2. Film: the curtains part on Shri Krishna at a palace window above Dwarka; names written in the sky
3. Golden palace niche: blessing, invitation, families (in the words of a Gujarati kankotri)
4. Save the date + countdown + calendar
5. The celebrations begin: a couple on a golden hindola (swing)
6. Each ceremony in its own golden temple card (crest / sides / foot pieces so the card grows with the text)
7. Album: one photo at a time in a golden arch
8. RSVP on parchment (shared rsvp-client)
9. Thank you: palace garden above Dwarka at sunset, peacocks on the path

**Notes:** Music button is a conch that fills with gold as the page is read.

---

## Extracted reference

_Generated from the template's files: page sections and their code comments in order, the content/config the family edits, and the media list._


- **Page title:** Madhav & Radhika · 12 February 2027
- **Description:** You are invited to the wedding of Madhav and Radhika in Dwarka, Gujarat.
- **Build pattern:** A · content.js + script.js + style.css + media/ (editable content file)
- **Code size:** index.html 280 lines (inline JS ~0, inline CSS ~0); JS files: content.js, script.js
- **Fonts:** Cormorant+Garamond, Great+Vibes, Marcellus, Noto+Serif+Gujarati
- **Features detected:** Opening film (video intro), Tap-to-open gate, Doors / curtain opening, Countdown timer, Event schedule / timeline, Photo gallery / carousel, Couple / family section, RSVP form, Wishes / guestbook, Add to calendar (.ics), Map / directions, Background music + toggle, Personal guest name (?to= / ?guest=), Particles (petals/sparkles/diyas), Scroll-driven animation (pinned/scrub), Reveal-on-scroll, Smooth scroll (Lenis), Dress code, Low-end device tiers (DV.lite/mid), Language: Gujarati

### What the family edits (content.js)

**Fields:** couple, groom, bride, order, blessing, families, kankotri, heading, text, joined, dateLong, city, muhurat, weddingStart, saveTheDate, title, line, done, celebrations, span, dates, events, key, start, venue, dress, vignette, description, name, address, mapsQuery, album, kicker, caption, hint, gallery, rsvp, deadline, maxGuests, endpoint, turnstileSiteKey, closing, Track, music, src, startAt, volume, fadeIn, film, focusX, focusEndX, openAt, writeAt

```js
/*
  Dwarkadhish – the couple's details.
  -----------------------------------
  1. Teal velvet curtains part on film, peacock feathers drift past, and Shri Krishna stands at a
     palace window looking out over the sea to Dwarka. The names are written in the open sky while
     the film is still playing, and it stays on its last frame.
  2. A golden palace niche with the blessing, the invitation and the two families, in the words of
     a Gujarati kankotri.
  3. Save the date in a flowered palace arch: the hast melap time in the gold and green frame at its
     foot, and the countdown in four frames hanging from a golden rod.
  4. The celebrations begin: a bride and groom on a golden hindola, with a welcome to the days of
     the wedding.
  5. Each ceremony in its own golden temple card, with its little painted picture, when and where,
     the dress code, and buttons for directions and the calendar.
  6. The couple's photographs, one at a time in a golden arch, to swipe through.
  7. RSVP.
  8. The thank-you, running down into the sky of a palace garden above Dwarka, with peacocks.
  (The order is the same as Ambari's: see docs/sequence.txt.)

  Edit the text between the quotes. Keep the commas and brackets as they are.
  Anything left as '' is simply left out of the invitation.

  Greet a guest by name with a link such as:  index.html?to=The%20Mehta%20Family
*/
window.INVITE = {
  couple: {
    groom: 'Madhav',
    bride: 'Radhika'
  },

  /* names are shown in this order on the page */
  order: ['groom', 'bride'],

  /* page 1: the line above the names */
  blessing: '॥ શ્રી કૃષ્ણાય નમઃ ॥',

  /* The parents, written under each name on page 1 and again, with `place`, in the niche.
     relation: the words before the parents ('Suputra of', 'Suputri of', 'Beloved son of'…).
     name: how the name is written in the niche ('Chi.', for Chiranjeevi, is the traditional
     blessing before it); the first name above is used if left out. Leave a family out to hide it. */
  families: {
    groom: { name: 'Chi. Madhav', relation: 'Suputra of', parents: 'Gitaben & Nandkishorbhai Joshi', place: 'Dwarka' },
    bride: { name: 'Chi. Radhika', relation: 'Suputri of', parents: 'Kalpanaben & Maheshbhai Trivedi', place: 'Bhavnagar' }
  },

  /* ---------- page 2: the golden niche ---------- */
  kankotri: {
    /* a line above the heading, such as '॥ શ્રી ગણેશાય નમઃ ॥'; '' leaves it out */
    blessing: '',
    /* "a heartfelt invitation" */
    heading: 'ભાવભર્યું આમંત્રણ',
    text: 'With the divine grace of Shri Dwarkadhish, our Kuldevi and the blessings of our vadils, we lovingly invite you and your parivar to bless our children on their Shubh Lagna.',
    /* between the two families: 'Sang' ("together with"), or 'Weds' */
    joined: 'Sang'
  },

  /* ---------- page 3: save the date ---------- */

  /* the date is in the browser tab's title too */
  dateLong: 'Friday, 12 February 2027',
  city: 'Dwarka, Gujarat',
  /* written in the gold and green frame; if it is left out, the city goes there instead */
  muhurat: 'Hast Melap · 6:30 PM',
  /* the same moment, for the countdown (ISO format with the time zone). The four hanging frames are
     part of the picture, so weddingStart and dateLong are both needed: without either, the whole
     page is left out */
  weddingStart: '2027-02-12T18:30:00+05:30',

  saveTheDate: {
    /* "the auspicious moment", above the title */
    blessing: 'શુભ મુહૂર્ત',
    title: 'Save the Date',
    /* the line under the countdown, and what replaces it once the time has come */
    line: 'Counting down to our Shubh Ghadi',
    done: 'The Shubh Ghadi is here. Thank you for celebrating with us.'
  },

  /* ---------- page 4: the celebrations, on the golden hindola ---------- */
  celebrations: {
    /* a small line above the heading, such as 'શુભ લગ્નોત્સવ' ("the auspicious wedding
       festivities"); '' leaves it out */
    blessing: '',
    title: 'The Wedding Celebrations',
    /* under the swing */
    text: 'From the pithi to the mangal fera, every ritual is a reason to gather. Come, fill each of these moments with your love and blessings.',
    /* in the arch at the foot of the page: how long the celebrations last, and when. The dates stay
       on one line, so keep them short ('10 – 12 February 2027', not the names of the days) */
    span: 'Four days of celebration',
    dates: '10 – 13 February 2027'
  },

  /* ---------- page 5: each ceremony, in its own golden temple card ----------
     Also used by `npm run invite` for the RSVP. Shown in date order from `start`.
     key: a short id, lowercase letters, numbers and hyphens only.
     start / end: ISO format with the time zone. The day, the date and the times on the card are
     read from them (write day: and date: to say them differently).
     Everything else is optional; anything left '' or out is left off the card:
       tagline      the line under the name
       description  a sentence or two about the ceremony
       venue, address  where it is (the main venue below is used if both are left out)
       maps         a Google Maps link for "Directions"; without it, mapsQuery, the address or the
                    venue's name is looked up instead
       dress, instructions, host
       vignette     the little painted picture at the top of the card. There are five in media/:
                    vignette-thamboolam (betel leaves, coconut and offerings), vignette-nalangu
                    (a bowl of turmeric paste), vignette-veena (a veena and a dhol), vignette-vilakku
                    (a lamp and a kalash) and vignette-lanterns (hanging lanterns and a bell) */
  events: [
    {
      key: 'ganesh', name: 'Ganesh Sthapana', tagline: 'Inviting Shri Ganesh, and the mandap muhurat',
      start: '2027-02-10T09:00:00+05:30', end: '2027-02-10T12:00:00+05:30',
      venue: 'Joshi Nivas', address: 'Near Gomti Ghat, Dwarka, Gujarat 361335', mapsQuery: 'Gomti Ghat, Dwarka',
      dress: 'Traditional, in bright colours',
      vignette: 'media/vignette-thamboolam.webp'
    },
    {
      key: 'pithi', name: 'Pithi', tagline: 'Turmeric, laughter and the blessings of the elders',
      start: '2027-02-11T10:00:00+05:30', end: '2027-02-11T13:00:00+05:30',
      venue: 'Joshi Nivas', address: 'Near Gomti Ghat, Dwarka, Gujarat 361335', mapsQuery: 'Gomti Ghat, Dwarka',
      dress: 'Yellow, and nothing you would mind getting haldi on',
      vignette: 'media/vignette-nalangu.webp'
    },
    {
      key: 'sangeet', name: 'Sangeet & Raas Garba', tagline: 'Songs, dandiya and both families on the floor',
      start: '2027-02-11T19:30:00+05:30', end: '2027-02-11T23:30:00+05:30',
      venue: 'The Sea Breeze Lawns', address: 'Bhadkeshwar Road, Dwarka, Gujarat 361335',
      dress: 'Chaniya choli and kediyu',
      vignette: 'media/vignette-veena.webp'
    },
    {
      key: 'lagna', name: 'Hast Melap', tagline: 'The joining of hands, and the mangal fera',
      description: 'The jaan arrives at 5:30 PM, and dinner follows the pheras.',
      start: '2027-02-12T18:30:00+05:30', end: '2027-02-12T22:00:00+05:30',
      venue: 'The Sea Breeze Lawns', address: 'Bhadkeshwar Road, Dwarka, Gujarat 361335',
      dress: 'Traditional: gharchola, bandhani, kurta and safa',
      vignette: 'media/vignette-vilakku.webp'
    },
    {
      key: 'reception', name: 'Reception', tagline: 'Dinner, music and a toast to the newlyweds',
      start: '2027-02-13T19:30:00+05:30', end: '2027-02-13T23:00:00+05:30',
      venue: 'The Sea Breeze Lawns', address: 'Bhadkeshwar Road, Dwarka, Gujarat 361335',
      dress: 'Evening formal', host: 'Gitaben & Nandkishorbhai Joshi',
      vignette: 'media/vignette-lanterns.webp'
    }
  ],

  /* the main venue: used for a ceremony with no venue or address of its own */
  venue: {
    name: 'The Sea Breeze Lawns',
    address: 'Bhadkeshwar Road, Dwarka, Gujarat 361335',
    mapsQuery: ''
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
    deadline: '10 January 2027',
    title: 'Will You Join Us?',
    line: 'Your presence would make our day complete.',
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

  /* ---------- the ending: the thank-you, in the sky of the palace garden (the date and the city
     under it are taken from above) ---------- */
  closing: {
    heading: 'Thank You',
    /* a line under it, such as 'Your presence and blessings will make our celebration truly special.'; '' leaves it out */
    text: '',
    /* such as 'With love, the Joshi and Trivedi families'; '' leaves it out */
    families: ''
  },

  /*
    The song: it fades in as the curtains are tapped, from startAt seconds, and loops. A round
    button at the bottom right pauses it or plays it again; the conch in it fills with gold as the
    guest scrolls down the page. Leave src '' for no song.
    Track: "Naagar Nandji Na Laal" (Aditya Gadhvi ft. Kinjal Rajpriya). This is a commercially
    released song: make sure it may be used before publishing.
    The file itself starts at 0:50 of the song (cut there), so startAt stays 0: the site's server
    does not let the browser jump into a song, and a large startAt left the song silent.
  */
  music: {
    src: 'media/music.mp3',
    startAt: 0,      // the file already begins at 0:50 of the song
    volume: 0.6,
    fadeIn: 3        // seconds it takes to rise to full volume
  },

  /* the opening film (8 s): tap the curtains. Its files (media/film.*) are named in index.html. */
  film: {
    /* tall phones crop the film's sides. This is the point across the frame (0 = left, 1 = right)
       kept in the middle of the screen: the curtains' seam at first, then a little further left as
       the camera moves in, so that Shri Krishna stays whole */
    focusX: 0.5,
    focusEndX: 0.455,
    /* both in seconds from the start of the film, which plays on to its end:
       openAt: the curtains have opened, and from here the page can be scrolled
       writeAt: the names start to appear (any earlier and a peacock feather is still in the
       middle of the sky) */
    openAt: 4.2,
    writeAt: 5.2
  }
};
```

### How the script describes the flow

```
Dwarkadhish – tap the teal curtains, they part on Shri Krishna at a palace window above Dwarka,
   and the names are written in the open sky while the film is still playing. From the moment the
   curtains have opened the page scrolls on, into a golden palace niche with the blessing, the
   invitation and the families, in the words of a Gujarati kankotri, then save the date with its
   countdown, the celebrations begin on a golden hindola, and each ceremony has its own golden
   temple card, then the couple's photographs, the RSVP, and the thank-you over a palace garden.
   Everything the couple changes is in content.js. No inline scripts: the site's security
   policy blocks them.
```

### Section banners in the code (CSS/JS order)

1. page 2: the golden niche
2. page 3: save the date
3. page 4: the celebrations, on the golden hindola
4. page 6: the couple's photographs
5. page 7: RSVP
6. helpers
7. fill in the couple's details
8. The opening film
9. The golden niche: the blessing, the invitation and the families
10. Save the date and the countdown
11. The celebrations: the golden hindola
12. Each ceremony, in its golden temple card
13. The album: one photo at a time, the ones either side peeking in
14. RSVP (the shared client, assets/lib/rsvp-client.js, sends and remembers the reply)
15. The song: it fades in as the curtains are tapped, and a round button pauses it
16. go
17. the album: one photo in a golden arch, the ones either side peeking in
18. RSVP: the form on a card of lighter parchment with a double gold edge
19. the music button: a conch on teal that fills with gold as the page is read
20. reduced motion
21. The golden palace niche (media/niche.webp, 941 × 1731: the original picture is 1471 tall, and
22. Save the date (media/save-the-date.webp, 887 × 1774; --u is one pixel of the picture)
23. The celebrations (media/hindola.webp, 941 × 1672; --u is one pixel of the picture)
24. Each ceremony (media/event-card-*.webp, cut from one 1086 × 1448 picture; --u is one pixel of it)
25. The album and RSVP, on the ceremony cards' parchment (media/parchment.webp: a plain piece of it

### Page sequence (from index.html, in order)

- **&lt;main>**
- 💬 ===== Opening film: tap the teal curtains, they part on Shri Krishna at a palace window above Dwarka; the details are written in the open sky while the film is still playing. =====
  - **&lt;section> id="home" class="film" aria-label="Opening"**
    - **&lt;div> id="gate" class="film__gate"**
- 💬 ===== The golden palace niche (media/niche.webp, 941 × 1731): the blessing, the invitation and the two families. Everything is filled in from content.js by script.js; a line with nothing to show is hidden. =====
  - **&lt;section> id="invitation" class="niche" aria-label="The invitation"**
    - 💬 3. Traditional blessings and formal invitation
    - 💬 a fine gold rule with the eye of Krishna's peacock feather
    - 💬 4. The families: built by script.js from families in content.js
- 💬 ===== Save the date (media/save-the-date.webp, 887 × 1774; its arch and frames are part of the picture). The golden rail along its top is the ledge the niche's lamps stand on. Every word and number is real text, placed by style.css. =====
  - **&lt;section> id="save-the-date" class="std" aria-label="Save the date"**
- 💬 ===== The celebrations begin (media/hindola.webp, 941 × 1672): a bride and groom on a golden hindola. The heading is in the open parchment above them, the welcome under the swing between the two lamps, and the days of the celebrations in the arch at its foot. Every word is real text, placed by style.css; a box with nothing to show is hidden. =====
  - **&lt;section> id="celebrations" class="cel" aria-label="The celebrations"**
- 💬 ===== Each ceremony, in date order, in its own golden temple card (media/event-card-*.webp: the frame's crest, its plain sides and its foot, so the card grows with a ceremony's words without stretching a carving). Built by script.js from events in content.js. =====
  - **&lt;section> id="ceremonies" class="evs"**
      - H2: The ceremonies
- 💬 the album and RSVP share one sheet of parchment, so it runs on from one to the other
  - 💬 ===== The couple's photographs, on the cards' parchment (media/parchment.webp): one at a time in a golden arch, the ones on either side peeking in. Swipe, or the arrows on a computer. Built by script.js from gallery in content.js. =====
  - **&lt;section> id="album" class="paper alb"**
  - 💬 the end of the ceremonies: the flowered arch from the foot of the hindola page, upside down, on its own (media/events-foot.webp, 941 × 310, transparent around it)
  - 💬 ===== RSVP, on the same parchment. Replies go through the shared RSVP client (assets/lib/rsvp-client.js) to rsvp.endpoint in content.js. =====
  - **&lt;section> id="rsvp" class="paper rsv"**
  - 💬 ===== The ending: a palace garden above Dwarka at sunset, with peacocks on its path (media/ending.webp, 939 × 1674), its sky fading in from the parchment. The thank-you is written in the open sky between its two pavilions, and the page ends on the picture. =====
  - **&lt;footer> id="thanks" class="paper end"**
- 💬 pause or play the song (shown once the curtains are tapped; script.js, from music in content.js). The conch fills with gold, from its tip up, as the guest scrolls down the page.
- 💬 smooth mouse-wheel scrolling on a computer (assets/lib/vendor/README.txt)

**Buttons:** Open the invitation · Skip · Previous photo · Next photo · One fewer guest · One more guest · Send RSVP · Change my reply · Copy a link to change it from another phone · Pause the music

### Media files

media/couple-1-together.webp, media/couple-2-laughter.webp, media/couple-3-foreheads.webp, media/ending.webp, media/event-card-bottom.webp, media/event-card-mid.webp, media/event-card-top.webp, media/events-foot.webp, media/film-first.webp, media/film-last.webp, media/film.mp4, media/film.webm, media/hindola.webp, media/music.mp3, media/niche.webp, media/parchment.webp, media/save-the-date.webp, media/vignette-lanterns.webp, media/vignette-nalangu.webp, media/vignette-thamboolam.webp, media/vignette-veena.webp, media/vignette-vilakku.webp

**Shared files used:** /shared/lib/dv.js, /shared/lib/rsvp-client.js, /shared/lib/vendor/lenis.min.js
