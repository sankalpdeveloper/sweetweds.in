# padharo-sa

| | |
|---|---|
| Occasion | Wedding |
| Theme | Traditional Rajasthan: palace door, lake, chhatri, evening ghat |
| Opening | Video: palace doors open, then pauses as backdrop |
| Came from | Dreamy Vibes (`/dreamyvibes/templates/wedding/padharo-sa`) |
| Build pattern | A · content.js + script.js + style.css + media/ |
| RSVP | API (rsvp-client) |
| Music | song file + synthesised |
| On home page | no |
| URL | `/templates/dreamyvibes/padharo-sa/` (old `/templates/padharo-sa/` redirects here) |
| Folder | `public/templates/dreamyvibes/padharo-sa/` |

## The guest's journey, step by step

1. Gate: tap the closed palace door (over the video's first frame)
2. The video plays the doors opening; the invitation card (arch, bells, flowers, words) appears over it; at 0:08 it pauses and stays as the background
3. Scroll out across the lake: the couple in a sandstone chhatri on the water; gold frame with the date and venue; birds fly
4. Inside the palace: a carved ivory wall — the celebrations, one carved frame at a time
5. Photo album: a pile of prints, swipe to toss the top one aside
6. In the pavilion beneath the sacred fire
7. RSVP: a palace jharokha on a parchment sky
8. Finale: the ghat at evening (diyas and petals on the lake)

**Notes:** Uses GSAP. Has an extra sound.js.

---

## Extracted reference

_Generated from the template's files: page sections and their code comments in order, the content/config the family edits, and the media list._


- **Page title:** Arjun & Siya · Shubh Vivah
- **Description:** Together with our families, we joyfully invite you to celebrate our wedding.
- **Build pattern:** A · content.js + script.js + style.css + media/ (editable content file)
- **Code size:** index.html 452 lines (inline JS ~0, inline CSS ~0); JS files: content.js, script.js, sound.js
- **Fonts:** Cinzel, Cormorant+Garamond, Jost, Playfair+Display, Tiro+Devanagari+Hindi
- **Features detected:** Tap-to-open gate, Doors / curtain opening, Countdown timer, Event schedule / timeline, Couple / family section, RSVP form, Add to calendar (.ics), Map / directions, Background music + toggle, Personal guest name (?to= / ?guest=), Particles (petals/sparkles/diyas), Scroll-driven animation (pinned/scrub), Reveal-on-scroll, Smooth scroll (Lenis), GSAP, Low-end device tiers (DV.lite/mid), Language: Hindi/Devanagari

### What the family edits (content.js)

**Fields:** order, couple, parents, groom, bride, doorGreeting, doorHint, invocation, dateTitle, dateLabel, date, dateLong, tithi, time, timeLabel, venueLabel, venue, venueNote, mapUrl, mapLabel, eventsIntro, eventsTitle, events, key, image, album, title, subtitle, photos, rsvp, deadline, maxGuests, endpoint, turnstileSiteKey, hashtag, volume, Track, music, src, startAt, closing, closingFrom

```js
/*
  Padharo Sa (the Traditional Rajasthan design) – the couple's details.
  Edit the text between the quotes. Keep the commas and brackets as they are.
  Anything left as '' (or a list left as []) is simply left out of the invitation.

  The invitation reads like a traditional Rajasthani nimantran patrika, top to bottom:
    1. the palace door          – a welcome, and "tap to enter"
    2. the first view           – Shri Ganesh, the couple's names and their parents
    3. the gold frame on the lake – the date, tithi, muhurat, countdown and venue
    4. the palace wall          – the celebrations (Mangal Utsav), each in a carved frame
    5. the pavilion             – the sacred fire, the couple's photo album, the RSVP (Manuhar)
    6. the ghat at evening      – the closing words
*/
window.INVITE = {
  // which name comes first on the card (also on the RSVP's lac seal)
  order: ['groom', 'bride'],
  couple: { groom: 'Arjun', bride: 'Siya' },
  // the small line under each name on the first view; '' leaves that line out
  parents: {
    groom: 'S/O Shri Rajendra Singh Rathore & Smt. Sunita Rathore',
    bride: 'D/O Shri Vikram Singh Shekhawat & Smt. Neha Shekhawat',
  },

  /* ---------- 1. at the palace door ---------- */
  // a guest's personal link (…/?to=The%20Sharma%20Family) shows their name instead of the greeting
  doorGreeting: 'Padharo Sa',
  doorHint: 'Tap the door to enter',

  /* ---------- 2. the first view, over the palace ---------- */
  invocation: '॥ श्री गणेशाय नमः ॥',

  /* ---------- 3. the gold frame on the lake ---------- */
  dateTitle: 'शुभ विवाह',
  dateLabel: 'Save the date',
  // 'YYYY-MM-DD'. Leave it as '' to show DAY · DD · MONTH · YEAR.
  date: '2027-02-13',
  // the date in words (used when the invitation is registered with `npm run invite`)
  dateLong: 'Saturday, 13 February 2027',
  // the Hindu calendar date – check it with your family pandit; '' hides it
  tithi: 'Magh Shukla Saptami · Vikram Samvat 2083',
  // the muhurat, 24-hour 'HH:MM', India time. The live countdown counts down to this moment.
  // Leave it as '' to hide the time and the countdown.
  time: '19:00',
  timeLabel: 'Shubh Muhurat',
  venueLabel: 'at the palace on the lake',
  venue: 'Jag Mandir Island Palace',
  venueNote: 'Lake Pichola, Udaipur',
  // the map button under the venue; leave mapUrl as '' to hide it
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=Jag+Mandir+Udaipur',
  mapLabel: 'Show us the way',

  /* ---------- 4. the celebrations, on the palace wall ----------
     In this order, one carved frame each (also used by `npm run invite` for the RSVP).
     key:    short id, lowercase letters only (the RSVP uses it)
     hindi:  the name in Devanagari, above the name
     date 'YYYY-MM-DD', time 24-hour 'HH:MM'
     image:  the picture in the frame */
  eventsIntro: 'two days of',
  eventsTitle: 'Mangal Utsav',
  events: [
    {
      key: 'haldi', name: 'Haldi', hindi: 'हल्दी',
      date: '2027-02-12', time: '10:00', place: 'Kunj Garden',
      image: 'media/event-haldi.webp',
    },
    {
      key: 'mehendi', name: 'Mehendi', hindi: 'मेहंदी',
      date: '2027-02-12', time: '15:00', place: 'Zenana Mahal Courtyard',
      image: 'media/event-mehendi.webp',
    },
    {
      key: 'sangeet', name: 'Sangeet', hindi: 'संगीत',
      date: '2027-02-12', time: '20:00', place: 'Durbar Hall',
      image: 'media/event-sangeet.webp',
    },
    {
      key: 'wedding', name: 'Wedding', hindi: 'शुभ विवाह',
      date: '2027-02-13', time: '19:00', place: 'Jag Mandir Island Palace',
      image: 'media/event-wedding.webp',
    },
  ],

  /* ---------- 5. in the pavilion, beneath the sacred fire ---------- */
  // the couple's photo album: a little pile of prints; swipe or tap for the next photo.
  // Put your photos in the media folder (portrait, about 4 : 5, e.g. 960 × 1200) and list them
  // here in order; caption is optional. Leave photos as [] to leave the album out.
  album: {
    title: 'Our Album',
    subtitle: 'a few of our favourite moments',
    photos: [
      { image: 'media/album-1.webp', caption: 'Where forever began' },
      { image: 'media/album-2.webp', caption: 'Our first dance' },
      { image: 'media/album-3.webp', caption: 'Laughter, always' },
      { image: 'media/album-4.webp', caption: 'Counting the days' },
    ],
  },

  // the RSVP – "Manuhar", a heartfelt Rajasthani request – under the album
  rsvp: {
    // 'YYYY-MM-DD'; shown as "Kindly reply by …" ('' hides it)
    deadline: '2027-01-15',
    // the most diyas (guests, including the guest themself) one reply can light
    maxGuests: 6,
    /*
      Where replies are sent. `npm run invite` fills this in as
      '/api/rsvp/<slug>', which saves replies for the couple's private
      dashboard. Leave empty for the demo (replies stay in the guest's browser).
    */
    endpoint: '',
    /* Cloudflare Turnstile site key: a quiet "not a robot" check */
    turnstileSiteKey: '0x4AAAAAAGC43kqgWQOCSh1z',
  },

  hashtag: '#ArjunWedsSiya',

  /* ---------- background music ----------
     Takes over as the door video's own music fades at 0:08, plays once and fades away; a
     small button lets guests pause it or play it again. Remove this block for no music.
     src:     the music file (in the media folder)
     startAt: second of the door video at which it starts fading in
     volume:  0 to 1 (0.5 sits just under the door video's music)
     Track: "Chaudhary / Lukk Chup Na Jao Ji", from 1:07 of the song (the file starts there),
     level-matched to the door's music, 128 kbps, with a short fade at its end. This is a
     commercially released song: make sure it may be used before publishing.
     (The original Raag Bhupali piece made by scripts/compose-rajasthan-raga.py can be put
     back by generating it again and pointing src at it.) */
  music: {
    src: 'media/music-chaudhary.mp3',
    startAt: 6.8,
    volume: 0.5,
  },

  /* ---------- 6. the ghat at evening ---------- */
  closing: 'Your presence is our good fortune',
  closingFrom: 'with love, the Rathore & Shekhawat families',
};
```

### How the script describes the flow

```
Traditional Rajasthan – tap the palace door, it opens, the invitation appears.
   Loaded in <head> (no inline scripts: the site's security policy blocks them).
```

### Section banners in the code (CSS/JS order)

1. 1. at the palace door
2. 2. the first view, over the palace
3. 3. the gold frame on the lake
4. 5. in the pavilion, beneath the sacred fire
5. 6. the ghat at evening
6. small helpers
7. fill in the couple's details from content.js
8. the album, the RSVP card and the closing words rise in as they scroll into view (they simply show where IntersectionObserver is missing)
9. order of the words appearing
10. a few rose petals drifting down over the card
11. the door
12. scrolling down to the lake
13. birds
14. 1. First view – the closed door
15. 2. The invitation card
16. arch
17. bells
18. flowers
19. falling petals
20. words
21. "Scroll" cue
22. 3. Scroll down – the lake and the wedding date
23. 4. Next page – inside the palace, the carved ivory wall
24. the celebrations: one carved frame at a time, down the wall
25. The RSVP – a palace jharokha on the parchment sky
26. the closing words, over the last picture's parchment sky
27. 5. The ending – an evening ghat on the lake
28. Reveal choreography (only once the doors have opened)
29. Scroll-linked scenes – one continuous film rather than separate pages

### Page sequence (from index.html, in order)

- **&lt;main> id="stage" class="stage"**
- 💬 ============ The video: stays on screen the whole time ============ It plays the doors opening, the invitation's details appear over it while it is still playing, and at 0:08 it simply pauses and stays as the background. MP4 (H.264) for phones and most browsers; WebM (VP9) for browsers without H.264, such as VS Code's preview and some Linux builds. The browser picks the first it can play.
- 💬 ============ The invitation, layered over the video ============
  - **&lt;section> id="card" class="card" aria-label="Wedding invitation"**
  - 💬 backup only: the 0:08 frame as a picture, used if the video can't play or on "Skip"
  - 💬 portrait frame in the middle of the screen (the whole screen on phones)
    - 💬 gold Rajasthani arch
    - 💬 hanging temple bells
  - 💬 flowers sit in the real corners of the screen
      - H1: Arjun and Siya
    - 💬 invites the guest down to the lake (and the wedding date)
- 💬 ============ First view: tap the closed doors (sits over the video's first frame) ============
  - **&lt;div> id="door" class="door" aria-label="Tap the door to open the invitation" role="button"**
- 💬 shared drawing for both bells
- 💬 ============ Scroll down: out across the lake, to the wedding date ============ Appears once the doors have opened. It starts on open water, continuing the water at the bottom of the first view, so the two read as one scene.
- **&lt;section> id="lake" class="lake" aria-label="Wedding date and venue"**
- 💬 the water's reflection of the view above: the 0:08 frame (chhatri, palace water) and the roses, mirrored at the join, rippled, fading into the open lake below
  - 💬 already mirrored and rippled (baked into the pictures, so the phone only shows them)
- 💬 the couple in their sandstone chhatri, standing on the water in the middle of the lake, its rippled reflection below; the gold frame with the date begins under it
  - 💬 the three floating diyas, so their flames can flicker
- 💬 the open water carries on up above the lake picture (drawn after it, so it covers the far shore): its own water, mirrored at the join (media/lake-up.webp), so the lake page can be taller and hold the couple
- 💬 the gold Rajasthani frame in the middle of the river, holding the date. It scrolls up with the page; its base sits on the bottom edge of the screen once the lake fills it. Drawn with border-image: the arch and corner ornaments keep their exact shape and only the plain side rails grow, so the frame can be as tall as the screen needs.
  - 💬 the Hindu calendar date (hidden when content.js leaves it empty)
  - 💬 the muhurat, and a live countdown to it (filled in by script.js from content.js)
- 💬 ============ Next page: inside the palace – carved ivory wall ============ Follows the lake. The wall picture fills the screen; add this page's content inside .hall__content.
- **&lt;section> id="hall" class="hall" aria-label="Inside the palace"**
- 💬 the carved ivory wall runs all the way down to the mandap: the wall picture's top (media/wall-top.webp), its carved panels repeated as far as the celebrations need (media/wall-tile.webp), then its own lower part, melting into the ivory behind the mandap (media/wall-foot.webp). script.js sets its height (--wall-h).
- 💬 the golden palace arch: two flowering chhatri pillars on the screen's two sides, joined by a wide scalloped arch. The date frame above sits on its beam, and its pillars hang down over the top of this page, tapering to points. Drawn in five pieces – pillar, beam, crown, beam, pillar – so only the plain beams stretch to span the screen; the pillars and the lotus crown keep their exact shape.
  - 💬 the date frame's two gold rails and its ivory, carried on down behind the arch
  - 💬 the celebrations, under the golden arch: each event's picture in a carved wooden frame, its details on an arched ivory plaque below (built by script.js from the events in content.js)
  - **&lt;section> class="events"**
  - 💬 the heading sits up inside the golden arch, between its pillars
      - H2: Mangal Utsav
  - 💬 the carved sandstone pavilion with flowering vines, as wide as the screen: it starts in the lower part of the wall, below empty wall under the golden arch, and carries the page on; its ivory panel can hold this page's words
  - 💬 the sacred havan fire burning in the pavilion's window, behind its hanging bell (a still flame for guests who prefer less motion)
  - 💬 the pavilion is drawn in three parts so it can grow as tall as its details need: the picture (media/mandap.webp) down to row 2280, then its carved pillars repeated (a seamless 300-row stretch of the same picture), then the picture's last 127 rows
  - 💬 below the sacred fire, in the pavilion's ivory panel: the couple's photo album (filled in by script.js from content.js)
  - 💬 ===== the photo album: a little pile of prints. Swipe (or tap) and the top photo is tossed aside and slips back under the pile, bringing the next one up =====
  - **&lt;section> id="album" class="album details__block"**
      - H3: Our Album
  - 💬 the pavilion's ending: its carved pillars end in kumbha and lotus pedestal bases
- 💬 ============ The RSVP: a palace jharokha ============ Between the pavilion's tapering pillars and the evening ghat, on the same parchment sky (media/rsvp-sky.webp is the ghat picture's top row, softened, so both joins are seamless). A compact, nearly square ivory card in a Rajasthani frame (media/rsvp-frame.webp, made with Canva): gold paisley corners, flowering gold vines with lotus motifs along 
- **&lt;section> id="rsvp" class="rsvp"**
  - **&lt;header> class="rsvp__head"**
      - H2: Will you join us?
- 💬 ============ The ending: an evening ghat on the lake ============ After the pavilion's tapering pillars, the ivory melts into one picture: a parchment sky over the lake, palaces and a chhatri on its banks, diyas and petals on the water, stone steps and flowers in the bottom corners.
- **&lt;section> id="finale" class="finale" aria-label="The ghat at evening"**
- 💬 the picture, with its diyas flickering on the water and a flock of birds crossing the evening sky (positions are shares of the picture)
- 💬 the closing words, over the picture's parchment sky
- 💬 background music: the shehnai takes over as the door's own music fades at 0:08, plays through once and fades away (script.js, from music in content.js). The small round button – a dhol that fills with gold as the guest scrolls – pauses it or plays it again.
- 💬 a dhol on its side – two heads, gold bands and its criss-cross rope lacing – centred in the medallion, that fills with gold, bottom to top, as the guest scrolls down the page (like the other templates' rose and moon)

**Buttons:** Skip · Previous photo · Next photo · One fewer guest · One more guest · Send my reply · Change my reply · Copy a link to change it from another phone · Pause the music

### Media files

media/album-1.webp, media/album-2.webp, media/album-3.webp, media/album-4.webp, media/bougainvillea.webp, media/couple-reflect.webp, media/couple.webp, media/door-end.webp, media/door-poster.webp, media/door.mp4, media/door.webm, media/ending-short.webp, media/event-frame.webp, media/event-haldi.webp, media/event-mehendi.webp, media/event-sangeet.webp, media/event-wedding.webp, media/frame.webp, media/garch-beam-l.webp, media/garch-beam-r.webp, media/garch-crown.webp, media/garch-fill-l.webp, media/garch-fill-r.webp, media/garch-l.webp, media/garch-r.webp, media/havan-still.webp, media/havan.webp, media/lake-up.webp, media/lake.webp, media/mandap.webp, media/music-chaudhary.mp3, media/reflect-roses.webp, media/reflect-scene.webp, media/roses.webp, media/rsvp-frame.webp, media/rsvp-sky.webp, media/shrine-end.webp, media/shrine-tile.webp, media/wall-foot.webp, media/wall-tile.webp, media/wall-top.webp

**Shared files used:** /shared/lib/dv.js, /shared/lib/rsvp-client.js, /shared/lib/vendor/ScrollTrigger.min.js, /shared/lib/vendor/gsap.min.js, /shared/lib/vendor/lenis.min.js
