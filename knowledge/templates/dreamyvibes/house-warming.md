# house-warming

| | |
|---|---|
| Occasion | House warming |
| Theme | Green door under wisteria, Shri Ganesh courtyard, lavender arch |
| Opening | Film: front door swings open |
| Came from | Dreamy Vibes (`/dreamyvibes/templates/home_warming/template-1`) |
| Build pattern | A · content.js + script.js + style.css + media/ |
| RSVP | — |
| Music | song file |
| On home page | no |
| URL | `/templates/dreamyvibes/house-warming/` (old `/templates/house-warming/` redirects here) |
| Folder | `public/templates/dreamyvibes/house-warming/` |

## The guest's journey, step by step

1. Gate: the green front door, a soft gold ring on the knocker
2. Film: the door swings open onto a cream courtyard with Shri Ganesh; blessing, family name, title and invitation are written onto the wall of the last frame (+ ?to= guest name)
3. "Details" cue appears
4. Page 2, inside a cream arch between lavender flowers: intro, heading, date, programme (time + name list), venue, Get directions, closing line, hosts

**Notes:** Smallest template (826 lines) — the best starting point to copy. No RSVP, no countdown.

---

## Extracted reference

_Generated from the template's files: page sections and their code comments in order, the content/config the family edits, and the media list._


- **Page title:** Sarkar Family · House Warming
- **Description:** You are invited to the Sarkar family's house warming.
- **Build pattern:** A · content.js + script.js + style.css + media/ (editable content file)
- **Code size:** index.html 129 lines (inline JS ~0, inline CSS ~0); JS files: content.js, script.js
- **Fonts:** Cormorant+Garamond, Cormorant+SC, Great+Vibes, Jost, Noto+Serif+Devanagari, Parisienne
- **Features detected:** Opening film (video intro), Tap-to-open gate, Doors / curtain opening, Event schedule / timeline, Couple / family section, Map / directions, Background music + toggle, Personal guest name (?to= / ?guest=), Scroll-driven animation (pinned/scrub), Reveal-on-scroll, Smooth scroll (Lenis), Low-end device tiers (DV.lite/mid), Language: Hindi/Devanagari, Language: Bengali

### What the family edits (content.js)

**Fields:** blessing, family, title, invite, details, intro, heading, dateLabel, dateLong, programme, venueLabel, address, maps, closing, hosts, Track, music, src, startAt, volume, fadeIn, film, mp4, webm, first, last, focusX, writeAt

```js
/*
  Housewarming · Template 1 – the family's details.
  -------------------------------------------------
  Page 1: a green front door under wisteria. Tap it, it swings open onto a cream courtyard with
  Shri Ganesh, and the invitation is written onto the empty wall of the film's last frame.
  Page 2: scroll down to a cream arch between lavender flowers, with the details inside it.

  Edit the text between the quotes. Keep the commas and brackets as they are.
  Anything left as '' (or a list left as []) is simply left out.

  Greet a guest by name with a link such as:  index.html?to=The%20Das%20Family
*/
window.INVITE = {
  /* ---------- page 1: on the wall above Shri Ganesh ---------- */

  /* the invocation at the top (any script: '॥ श्री गणेशाय नमः ॥', '|| Shree Ganeshay Namah ||', 'শ্রী গণেশায় নমঃ') */
  blessing: '॥ श्री गणेशाय नमः ॥',

  /* the heading: the small line above, and the big script title */
  family: "Sarkar Family's",
  title: 'House Warming',

  /* the invitation under the title */
  invite: 'invite you and your family to bless our new home',

  /* ---------- page 2: inside the arch ---------- */
  details: {
    intro: 'With the blessings of Shri Ganesh and our elders',
    heading: 'Griha Pravesh',
    dateLabel: 'Save the date',
    dateLong: 'Sunday, 14 February 2027',

    /* the day's programme, in order; [] leaves it out */
    programme: [
      { time: '10:30 AM', name: 'Griha Pravesh Puja' },
      { time: '12:30 PM', name: 'Satyanarayan Katha' },
      { time: '1:30 PM',  name: 'Lunch' }
    ],

    venueLabel: 'Our new home',
    address: '12, Lake View Road, Ballygunge, Kolkata 700029',
    /* what Google Maps searches for (or a full maps link); '' uses the address */
    maps: '',

    closing: 'With love and warm regards',
    hosts: 'Amit & Rina Sarkar'
  },

  /*
    Background song (optional): it starts with the tap on the door, fades in, and loops; a small
    round bell at the bottom right pauses it or plays it again. Leave src empty for no song.
    Track: "Sahiba" (Jasleen Royal). media/music-sahiba.mp3 is already cut to begin at 0:55 of the
    song with a soft fade-in, so startAt stays 0 (set it to skip further in).
    This is a commercially released song: make sure it may be used before publishing.
  */
  music: {
    src: 'media/music-sahiba.mp3',
    startAt: 0,      // seconds skipped at the start of the file
    volume: 0.6,
    fadeIn: 2.5      // seconds it takes to rise to full volume
  },

  /* the opening film: tap the door, it opens, page 1 is written in as it ends, and it stays on its last frame */
  film: {
    mp4: 'media/film.mp4',
    webm: 'media/film.webm',
    first: 'media/film-first.webp', // the closed door, shown before the tap
    last: 'media/film-last.webp',   // the last frame, where page 1 is written
    /* the point kept in view on phones, where the sides are cropped (0 = left, 0.5 = middle, 1 = right) */
    focusX: 0.5,
    writeAt: 1.3                    // page 1 starts writing this many seconds before the film ends
  }
};
```

### How the script describes the flow

```
Housewarming · Template 1 – tap the green door, it swings open onto a cream courtyard with
   Shri Ganesh, and the invitation is written onto the wall of the film's last frame (page 1).
   Scroll on (or tap "Details") to a cream arch between lavender flowers holding the details (page 2).
   Everything the family changes is in content.js. No inline scripts: the site's security policy
   blocks them.
```

### Section banners in the code (CSS/JS order)

1. page 1: on the wall above Shri Ganesh
2. page 2: inside the arch
3. fill in the family's details
4. Page 1 · the opening film
5. Page 2 · written in the first time it comes into view
6. The cue down to page 2: appears once page 1 has been written
7. The closed door: a soft gold ring on the knocker (script.js places and sizes it on the picture)
8. Page 2 · the details inside the cream arch
9. The song: a small round bell at the bottom right pauses it or plays it again
10. Page 1's words, written onto the empty cream wall of the last frame,

### Page sequence (from index.html, in order)

- 💬 the gold rule between parts, used several times with &lt;use>
- **&lt;main>**
- 💬 ===== Opening film: tap the door, it opens on Shri Ganesh; the details are written on the last frame. =====
  - **&lt;section> id="home" class="film" aria-label="Opening"**
    - 💬 written onto the empty cream wall of the last frame
    - 💬 once page 1 is written: a soft cue down to the details
    - **&lt;div> id="gate" class="film__gate"**
- 💬 ===== Page 2: the details, inside a cream arch between lavender flowers (media/arch.webp, 941 × 1671) =====
  - **&lt;section> id="details" class="arch" aria-label="The details"**
    - 💬 on the floor under the arch
- 💬 pause or play the song (shown once it starts; script.js, from music in content.js)
- 💬 a brass bell: it sways while the song plays, with soft rings of sound
- 💬 smooth mouse-wheel scrolling on a computer (assets/lib/vendor/README.txt)

**Buttons:** Open the invitation · Skip · Pause the music

### Media files

media/arch.webp, media/film-first.webp, media/film-last.webp, media/film.mp4, media/film.webm, media/music-sahiba.mp3

**Shared files used:** /shared/lib/dv.js, /shared/lib/vendor/lenis.min.js
