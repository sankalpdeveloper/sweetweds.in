# blessings

| | |
|---|---|
| Occasion | Baby shower |
| Theme | Nursery: doors, heart frame, toy train |
| Opening | Doors open |
| Came from | Mangal Weds (`/mangalweds/demo/blessings`) |
| Build pattern | E · one self-contained index.html: inline CSS + JS + `const CONFIG = {…}` |
| RSVP | WhatsApp |
| Music | song file + synthesised |
| On home page | no |
| URL | `/templates/mangalweds/blessings/` (old `/templates/blessings/` redirects here) |
| Folder | `public/templates/mangalweds/blessings/` |

## The guest's journey, step by step

1. Cover: open the doors
2. Scene: the news
3. Heart frame: the parents
4. Welcome / date + countdown
5. Events
6. Family
7. RSVP (→ WhatsApp)
8. Closing (confetti of hearts & stars)

**Notes:** Scene-book layout: full-screen scenes with progress dots and autoplay; footprints progress + toy train; music-box lullaby synthesised.

---

## Extracted reference

_Generated from the template's files: page sections and their code comments in order, the content/config the family edits, and the media list._


- **Page title:** Baby Shower · Nisha & Arjun
- **Description:** You are invited to the Baby Shower of Nisha & Arjun — 7 February 2027, Kesar Garden Banquets.
- **Build pattern:** E · single self-contained index.html (inline CSS + JS) + assets/ media
- **Code size:** index.html 1528 lines (inline JS ~973, inline CSS ~473); JS files: none
- **Fonts:** Cormorant+Garamond, Great+Vibes, Jost, Parisienne
- **Features detected:** Countdown timer, Event schedule / timeline, Couple / family section, RSVP form, Add to calendar (.ics), Map / directions, Background music + toggle, Personal guest name (?to= / ?guest=), Particles (petals/sparkles/diyas), Reveal-on-scroll, Dress code, Share / WhatsApp

### What the family edits (inline const CONFIG in index.html)

```js
const CONFIG = {
  "occasion": "Baby Shower",
  "theme": "neutral",
  "hero": {
    "img": "",
    "alt": ""
  },
  "mother": {
    "name": "Nisha",
    "note": ""
  },
  "father": {
    "name": "Arjun",
    "note": ""
  },
  "eventDate": "2027-02-07T17:00:00+05:30",
  "message": "Two hearts, soon to be three. A tiny miracle is tiptoeing into our lives!",
  "blessing": "Before the lullabies and the midnight feeds, come fill our home with laughter, blessings and a little extra love.",
  "rsvpBy": "Kindly let us know by 25 January 2027",
  "whatsapp": "",
  "scenes": {
    "news": {
      "img": ""
    },
    "parents": {
      "img": ""
    },
    "closing": {
      "img": ""
    }
  },
  "events": [
    {
      "name": "Godh Bharai & Dinner",
      "icon": "balloon",
      "img": "",
      "start": "2027-02-07T17:00:00+05:30",
      "end": "2027-02-07T22:00:00+05:30",
      "venue": "Kesar Garden Banquets",
      "address": "Off Sindhu Bhavan Road, Bodakdev, Ahmedabad",
      "dress": "Pastels & florals"
    }
  ],
  "family": [
    {
      "role": "Dadi & Dada",
      "names": "Smt. Hansaben & Shri Rameshbhai Patel"
    },
    {
      "role": "Nani & Nana",
      "names": "Smt. Manjulaben & Shri Dilipbhai Shah"
    },
    {
      "role": "Waiting with hugs",
      "names": "Hetal Masi, Krupa Fai & little cousin Dev"
    }
  ],
  "hosts": "With love, the Patel family",
  "contact": "+91 98765 43210",
  "credits": [],
  "song": "assets/music/song.mp3"
};
```

### Section banners in the code (CSS/JS order)

1. desktop backdrop
2. story column
3. entrances (only when motion is allowed)
4. loops
5. cover
6. HUD
7. scene: news
8. heart frame (parents)
9. welcome / date
10. events
11. family
12. rsvp
13. closing
14. ANIMATION LAYER — gentle nursery motion (transform / opacity / stroke only)
15. small screens
16. ===
17. painted SVG pieces
18. scenes
19. fit long names
20. scenes: activation, dots, autoplay
21. countdown
22. save to calendar (.ics)
23. RSVP
24. confetti of hearts & stars
25. music: a gentle music-box lullaby (generated live, no file needed)
26. open the doors
27. Motion: footprints progress + toy train (rAF only while needed)
28. Song: if CONFIG.song is set (an mp3 file), it plays instead of the built-in tune
29. EDIT EVERYTHING HERE — names, dates, the event(s), family, RSVP, pictures.

### Sections rendered by JavaScript (in source order)

1. id=${id} class=scene ${cls}${entry && str(entry.img) ? ' has-img' label="${esc(label)}"

### Page sequence (from index.html, in order)

- 💬 Shared painted pieces (gradients, filters, symbols)
- **&lt;div> id="intro"**
- **&lt;main> id="story"**
- **&lt;nav> id="dots" class="hud" aria-label="Scenes"**

**Buttons:** Open with music · open without music · Music on or off · Pause or play the slideshow

### Media files

assets/music/song.mp3
