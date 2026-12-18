# shahi-dwaar

| | |
|---|---|
| Occasion | Wedding |
| Theme | Royal palace doors, Banarasi red & cream, haveli sunset |
| Opening | Film: carved palace doors open |
| Came from | Dreamy Vibes (`/dreamyvibes/templates/wedding/shahi-dwaar`) |
| Build pattern | A · content.js + script.js + style.css + media/ |
| RSVP | API (rsvp-client) |
| Music | song file |
| On home page | no |
| URL | `/templates/dreamyvibes/shahi-dwaar/` (old `/templates/shahi-dwaar/` redirects here) |
| Folder | `public/templates/dreamyvibes/shahi-dwaar/` |

## The guest's journey, step by step

1. Gate: tap the glow between the brass knockers
2. Film: the carved doors open onto a courtyard mandap; names written in the sky
3. Cream Banarasi jharokha arch: invitation + both families (the red carpet from the film continues down)
4. Save the date: swipe two red curtains apart in a sandstone jharokha window
5. The flower shower: rose petals fall over the couple in a palace courtyard ("your blessings")
6. The celebrations: one page each — a silk dupatta over a carved shelf; tapping the items sends up a shower
7. Our moments: photos in a carved gold frame, neighbours peeking
8. RSVP: ivory card with red rose badge (shared rsvp-client)
9. Thank you: haveli terrace at sunset, sky lanterns rising

---

## Extracted reference

_Generated from the template's files: page sections and their code comments in order, the content/config the family edits, and the media list._


- **Page title:** Aarav & Kiara · 14 March 2027
- **Description:** You are invited to the wedding of Aarav and Kiara.
- **Build pattern:** A · content.js + script.js + style.css + media/ (editable content file)
- **Code size:** index.html 296 lines (inline JS ~0, inline CSS ~0); JS files: content.js, script.js
- **Fonts:** Cinzel, Cormorant+Garamond, Pinyon+Script
- **Features detected:** Opening film (video intro), Tap-to-open gate, Doors / curtain opening, Event schedule / timeline, Photo gallery / carousel, Love story / journey, Couple / family section, RSVP form, Wishes / guestbook, Map / directions, Background music + toggle, Personal guest name (?to= / ?guest=), Particles (petals/sparkles/diyas), Scroll-driven animation (pinned/scrub), Reveal-on-scroll, Smooth scroll (Lenis), Low-end device tiers (DV.lite/mid)

### What the family edits (content.js)

**Fields:** couple, groom, bride, order, welcome, families, invitation, blessing, heading, text, joined, saveDate, title, hint, after, date, weekday, day, month, year, time, blessings, events, key, start, venue, name, address, album, kicker, gallery, rsvp, deadline, line, missTitle, missText, maxGuests, endpoint, turnstileSiteKey, closing, signOff, bless, blessed, dateLong, music, src, startAt, volume, fadeIn, film, focusX, focusEndX, openAt, writeAt

```js
/*
  Shahi Dwaar – the couple's details.
  -----------------------------------
  Tap the glow between the two brass knockers: the carved palace doors open on film, rose petals
  fall, and the camera walks through a scalloped arch into a courtyard where the bride and groom
  go hand in hand down the aisle to a flower-hung mandap. The names are written in the open sky
  while the film is still playing, and it stays on its last frame with the names in place.
  Scroll on: the red carpet from the film carries down into a cream Banarasi jharokha arch, hung
  with rose vines, with the invitation and the two families. Then the save the date: two red
  curtains in a sandstone jharokha window, which the guest swipes apart to find the date.

  Then the flower shower: the couple in a palace courtyard under a shower of rose petals, with a
  line asking for the guests' blessings. Then the celebrations, one page each: a silk dupatta on a
  brass rod over a carved shelf, with that ceremony's own things on it (the guest taps them for a
  little shower of petals, leaves or music notes). Then the couple's photographs, one at a time in
  a carved gold frame, the RSVP, and the thank-you on a haveli terrace at sunset, where a tap on
  the hanging lantern sends sky lanterns up into the evening.

  Edit the text between the quotes. Keep the commas and brackets as they are.
  Anything left as '' is simply left out of the invitation.

  Greet a guest by name with a link such as:  index.html?to=The%20Mehra%20Family
*/
window.INVITE = {
  couple: {
    groom: 'Aarav',
    bride: 'Kiara'
  },

  /* names are shown in this order */
  order: ['groom', 'bride'],

  /* page 1: the line above the names */
  welcome: 'The wedding of',

  /* The parents, written under each name on page 1 and again, with `place`, in the jharokha arch.
     relation: the words before the parents ('Son of', 'Daughter of', 'Beloved son of'…).
     Leave a family out to hide it. */
  families: {
    groom: { relation: 'Son of', parents: 'Mrs. Ritu & Mr. Anil Mehra', place: 'New Delhi' },
    bride: { relation: 'Daughter of', parents: 'Mrs. Pooja & Mr. Sameer Khanna', place: 'Mumbai' }
  },

  /* ---------- page 2: the cream Banarasi jharokha arch ---------- */
  invitation: {
    /* a small line at the top, such as '॥ Shri Ganeshaya Namah ॥'; '' leaves it out */
    blessing: 'With the blessings of our elders',
    heading: 'You\'re Invited',
    text: 'Together with our families, we joyfully invite you to celebrate the beginning of our forever, as we say our vows among the blossoms.',
    /* between the two families: 'weds', 'with' or '&' */
    joined: 'weds'
  },

  /* ---------- page 3: save the date, behind two red curtains in a sandstone jharokha ---------- */
  saveDate: {
    title: 'Save the Date',
    hint: 'Swipe the curtains to reveal the date',
    after: 'Counting down to our forever'
  },
  date: {
    weekday: 'Sunday',
    day: '14',
    month: 'March',
    year: '2027',
    time: 'Seven in the evening'
  },

  /* ---------- page 4: the flower shower ---------- */
  blessings: {
    title: 'Shower Your Blessings',
    text: 'Come, be a part of our happiest moments, and shower us with your love and blessings as we begin this beautiful journey together.'
  },

  /* ---------- page 5: the celebrations, one page each ----------
     They are shown in the order they happen (by start); add, remove or reorder freely.
       design       the page it is shown on: 'haldi', 'mehndi', 'sangeet', 'wedding' or 'reception'
                    (each has its own picture, colours and shower; a new ceremony, such as an
                    engagement, can borrow any of them)
       name, tagline   what it is ('' leaves a line out)
       start, end   ISO format with the time zone; the day, date and times are written from these
       venue, address  where it is (the main venue below is used if both are left out)
       maps         a Google Maps link for "Directions"; without it, the venue and address are
                    looked up instead */
  events: [
    {
      key: 'haldi', design: 'haldi', name: 'Haldi', tagline: 'Turmeric, sunshine and a lot of laughter',
      start: '2027-03-12T10:00:00+05:30', end: '2027-03-12T13:00:00+05:30',
      venue: 'The Mehra Residence', address: 'Vasant Vihar, New Delhi 110057'
    },
    {
      key: 'mehndi', design: 'mehndi', name: 'Mehndi', tagline: 'Henna, chai and songs from the bride\'s side',
      start: '2027-03-12T17:00:00+05:30', end: '2027-03-12T21:00:00+05:30'
    },
    {
      key: 'sangeet', design: 'sangeet', name: 'Sangeet', tagline: 'Two families, one dance floor',
      start: '2027-03-13T19:30:00+05:30', end: '2027-03-13T23:30:00+05:30'
    },
    {
      key: 'wedding', design: 'wedding', name: 'The Wedding', tagline: 'The varmala and seven vows',
      start: '2027-03-14T19:00:00+05:30', end: '2027-03-14T23:00:00+05:30'
    },
    {
      key: 'reception', design: 'reception', name: 'Reception', tagline: 'Dinner, music and a toast to the newlyweds',
      start: '2027-03-15T19:30:00+05:30', end: '2027-03-15T23:00:00+05:30'
    }
  ],

  /* the main venue: used for a ceremony with no venue or address of its own */
  venue: {
    name: 'The Sheesh Mahal Lawns',
    address: 'Chhattarpur, New Delhi 110074'
  },

  /* ---------- page 6: the couple's photographs, one at a time in a carved gold frame ----------
     The guest swipes (or taps the arrows) from one to the next; the ones either side peek in. */
  album: {
    kicker: 'Captured with love',
    title: 'Our Moments',
    hint: 'Swipe to see more'
  },
  /* Their photographs, in this order. Portrait photos fill the frame best (about 4 : 5).
       photo     the file, such as 'media/our-photo.webp'
       alt       a few words on what the photo shows, for guests who cannot see it
       caption   a short line under the shelf while it is shown ('' or left out: none)
       position  which part stays in the frame when the photo is cropped, such as 'center top' */
  gallery: [
    { photo: 'media/couple-1-together.webp', alt: 'The couple arm in arm, smiling at each other' },
    { photo: 'media/couple-2-laughter.webp', alt: 'She laughs behind her hand while he smiles beside her' },
    { photo: 'media/couple-3-foreheads.webp', alt: 'The couple forehead to forehead, both smiling' }
  ],

  /* ---------- page 7: RSVP ---------- */
  rsvp: {
    /* such as '1 March 2027': written above the title as "Kindly reply by …"; '' leaves it out */
    deadline: '',
    title: 'Will You Join Us?',
    line: 'Your presence would make our celebration complete.',
    /* shown in the card when the guest chooses "Regretfully decline"; {names} becomes the couple's names */
    missTitle: 'We will miss you',
    missText: 'Your presence would have made our day complete. Though you cannot be with us, your love and blessings will be with {names} as they begin their forever.',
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

  /* ---------- the ending: the thank-you, in the sunset sky over a haveli terrace ---------- */
  closing: {
    heading: 'Thank You',
    text: 'Your presence, blessings and love will make our celebration truly special.',
    /* the line above the couple's names; '' leaves out the line and the names */
    signOff: 'With love',
    /* under the names, such as 'The Mehra & Khanna families'; '' leaves it out */
    families: 'Along with our beloved families',
    /* the line asking guests to tap the lantern hanging in the jharokha (it sends sky lanterns up),
       and what it says once they have; '' for bless leaves the lantern still */
    bless: 'Tap the glowing lantern to send your blessings',
    blessed: 'Your blessings are on their way'
  },

  /* the date in the browser tab's title */
  dateLong: 'Sunday, 14 March 2027',

  /*
    The song: it starts as the doors are tapped and loops. A round button at the bottom right
    pauses it or plays it again. Leave src '' for no song.
  */
  music: {
    src: 'media/music.mp3',
    startAt: 0,      // "Zaalima" (Raees) from its first note, with a 3 s fade-in built into the file (iPhones ignore volume changes)
    volume: 0.7,
    fadeIn: 0.1      // seconds: the fade is already in the file
  },

  /* the opening film (7.9 s): tap the glow between the doors. Its files (media/film.*) are named in
     index.html. */
  film: {
    /* tall phones crop the film's sides. This is the point across the frame (0 = left, 1 = right)
       kept in the middle of the screen, at the start and at the end: the couple are in the middle */
    focusX: 0.5,
    focusEndX: 0.5,
    /* both in seconds from the start of the film, which plays on to its end:
       openAt: the doors have opened, and from here the page can be scrolled while the film plays on
       writeAt: the names start to fade in, in the sky inside the arch as the camera walks through
                it (about 3.9 s); they are all there by the time the arch has passed (about 5.2 s),
                well before the film stops */
    openAt: 3.0,
    writeAt: 3.9
  }
};
```

### How the script describes the flow

```
Shahi Dwaar – tap the glow between the brass knockers, the carved palace doors open on film onto
   a courtyard mandap, and the names are written in the open sky while the film is still playing.
   From the moment the doors have opened the page scrolls on, down the red carpet into a cream
   Banarasi jharokha arch with the invitation and the two families, then the save the date behind
   two red curtains that the guest swipes apart, the flower shower, where rose petals fall over the
   couple in a palace courtyard, a page for each celebration (a tap on the things on its shelf
   sends up a little shower), the couple's photographs in a carved gold frame, the RSVP, and the thank-you on a haveli terrace
   at sunset, where sky lanterns rise. Everything the couple changes is in content.js. No inline scripts: the site's security policy
   blocks them.
```

### Section banners in the code (CSS/JS order)

1. page 2: the cream Banarasi jharokha arch
2. page 3: save the date, behind two red curtains in a sandstone jharokha
3. page 4: the flower shower
4. page 7: RSVP
5. the ending: the thank-you, in the sunset sky over a haveli terrace
6. helpers
7. fill in the couple's details
8. The opening film
9. The cream Banarasi jharokha arch: the invitation and the families
10. The celebrations: one page each, a silk dupatta over a carved shelf
11. Our moments: one photo at a time in a carved gold frame, the ones either side peeking in
12. RSVP (the shared client, assets/lib/rsvp-client.js, sends and remembers the reply)
13. The thank-you: the couple's names, and sky lanterns rising from the terrace at sunset
14. The song: it fades in as the doors are tapped, and a round rose button pauses it
15. Save the date: two red curtains in the jharokha's window. A finger (or the mouse) dragged across
16. The flower shower: the first time the page comes
17. reduced motion
18. The cream Banarasi jharokha arch (939 × 1674, --u is one pixel of it). Its top rows carry on the
19. Save the date (media/save-date.webp, 941 × 1672; --u is one pixel of it). Its top 110 rows are
20. The celebrations: one page each (media/event-*.webp, 941 × 1672; --u is one pixel of it). A silk
21. The flower shower (media/flower-shower.webp, 941 × 1671; --u is one pixel of it). Its top 90 rows
22. Our moments (media/moments.webp, 941 × 1672; --u is one pixel of it). The photos and their carved
23. RSVP: on the same cream paper as the pages before it (media/paper.webp, its gold side lines
24. The thank-you (media/ending.webp, 941 × 1672; --u is one pixel of it): a haveli terrace at sunset.

### Page sequence (from index.html, in order)

- **&lt;main>**
- 💬 ===== Opening film: tap the glow between the brass knockers, the carved palace doors open onto a courtyard mandap; the names are written in the open sky while the film is still playing, and it stays on its last frame with the names in place. =====
  - **&lt;section> id="home" class="film" aria-label="Opening"**
    - 💬 preload="none": script.js asks for the film only once the doors are on the screen, so it never slows down the picture of the doors on arrival
    - 💬 data-src: script.js asks for the last frame once the doors are on the screen
    - **&lt;div> id="gate" class="film__gate"**
- 💬 ===== 2. The cream Banarasi jharokha arch (939 × 1674, cut into four: jharokha-edge, -top, -mid and -bottom.webp): the red carpet from the film carries down into it, under a scalloped gold arch with a jharokha on each side, rose vines and brass bowls of roses. The invitation and the two families are filled in from content.js by script.js; a line with nothing to show is hidden. =====
  - **&lt;section> id="invitation" class="jh" aria-label="The invitation"**
    - 💬 the blessings and the formal invitation
    - 💬 a fine gold rule with a red rose
    - 💬 the families: built by script.js from families in content.js
- 💬 ===== 3. Save the date (media/save-date.webp, 941 × 1672): a carved sandstone jharokha on cream paper, a red Banarasi dupatta thrown over its corner, bougainvillea and a brass bowl of petals. Its window (x 257–684, y 638–1017) is cut out of the picture: behind the stone hang two red curtains, and behind them the date. Swipe the curtains in any direction and they draw apart. =====
  - **&lt;section> id="date" class="sd" aria-label="Save the date"**
    - 💬 the date, behind the curtains
    - 💬 the two red curtains: drag them apart with a finger (or the mouse), in any direction
    - **&lt;div> id="sd-curtains" class="sd__curtains" aria-label="Draw the curtains apart to reveal the date" role="button"**
- 💬 ===== 4. The flower shower (media/flower-shower.webp, 941 × 1671): the bride and groom in a palace courtyard while their friends throw rose petals over them. Its top rows are blended from the save the date's last rows, so the two meet with no line. The words sit in the open sky, under the gold rule. When the page first comes into view a shower of rose petals falls over it. =====
  - **&lt;section> id="blessings" class="fs" aria-label="Your blessings"**
- 💬 ===== 5. The celebrations, one page each (media/event-*.webp, 941 × 1672): a silk dupatta on a brass rod over a carved sandstone shelf, with the ceremony's own things on the shelf. Each picture's top rows are blended from the last rows of the one before (the first from the flower shower's), so they meet with no line. Built by script.js from events in content.js, in the order they happen. =====
  - **&lt;section> id="celebrations" class="evs" aria-label="The celebrations"**
- 💬 ===== 6. Our moments (media/moments.webp, 941 × 1672, its top rows blended from the reception page's last rows): the couple's photographs one at a time in a carved gold frame (media/moments-frame.webp, see-through where the photo shows), the ones either side peeking in, over a carved sandstone shelf. Swipe, tap a neighbour, or the arrows. Built by script.js from gallery in content.js. =====
  - **&lt;section> id="moments" class="mo"**
- 💬 ===== 7. RSVP: on the same cream paper (media/paper.webp), an ivory card with a double gold edge and a red rose badge. Its lines rise in one after another; the choice slides between accept and decline; the count pops; the rose turns while the reply is sent, and blooms, with a burst of petals, once it is saved. Replies go through the shared RSVP client (assets/lib/rsvp-client.js) to rsvp.endpoint i
  - **&lt;section> id="rsvp" class="rsv"**
    - 💬 accept: how many, and which celebrations; decline: a warm word instead. Both share one place, so the card keeps its size and the two simply cross-fade (script.js, sync)
- 💬 ===== 8. The thank-you (media/ending.webp, 941 × 1672, its top rows blended from the RSVP's paper): a haveli terrace at sunset, carved jali screens hung with bougainvillea, lanterns, brass peacocks on the balustrade and a wine silk dupatta over it. The words keep to the open sky. A few sky lanterns rise over the balustrade on the right the first time it comes into view, and more with each tap on t
  - **&lt;section> id="thanks" class="end"**
    - 💬 the lantern hanging in the jharokha: tap it, and sky lanterns rise over the balustrade on the right
- 💬 pause or play the song (shown once the doors are tapped; script.js, from music in content.js). While it plays, the rose turns slowly and a soft gold ring goes out from it.
- 💬 smooth mouse-wheel scrolling on a computer (assets/lib/vendor/README.txt)

**Buttons:** Open the invitation · Skip · Previous photo · Next photo · One fewer guest · One more guest · Send RSVP · Change my reply · Copy a link to change it from another phone · Pause the music

### Media files

media/couple-1-together.webp, media/couple-2-laughter.webp, media/couple-3-foreheads.webp, media/ending.webp, media/event-haldi.webp, media/event-mehndi.webp, media/event-reception.webp, media/event-sangeet.webp, media/event-wedding.webp, media/film-first.webp, media/film-last.webp, media/film.mp4, media/film.webm, media/flower-shower.webp, media/jharokha-bottom.webp, media/jharokha-edge.webp, media/jharokha-mid.webp, media/jharokha-top.webp, media/moments-frame.webp, media/moments.webp, media/music.mp3, media/paper.webp, media/save-date.webp

**Shared files used:** /shared/lib/dv.js, /shared/lib/rsvp-client.js, /shared/lib/vendor/lenis.min.js
