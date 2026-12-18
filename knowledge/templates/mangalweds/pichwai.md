# pichwai

| | |
|---|---|
| Occasion | Baby shower (Seemantham) |
| Theme | Pichwai painting: peacock, lotus pond, marigold toran |
| Opening | Temple doors open |
| Came from | Mangal Weds (`/mangalweds/demo/pichwai`) |
| Build pattern | E · one self-contained index.html: inline CSS + JS + `const CONFIG = {…}` |
| RSVP | WhatsApp |
| Music | song file + synthesised |
| On home page | no |
| URL | `/templates/mangalweds/pichwai/` (old `/templates/pichwai/` redirects here) |
| Folder | `public/templates/mangalweds/pichwai/` |

## The guest's journey, step by step

1. Cover: temple doors
2. S1 Invocation / title
3. S2 Cradle — good news
4. S3 Parents-to-be
5. S4 Date + countdown
6. S5 One scene per event (generated)
7. S6 Blessings + family
8. S7 RSVP
9. S8 Closing

**Notes:** Scene-book layout with dots + autoplay; lullaby in raga Mohanam over tanpura, synthesised.

---

## Extracted reference

_Generated from the template's files: page sections and their code comments in order, the content/config the family edits, and the media list._


- **Page title:** Seemantham · Meghana & Karthik
- **Description:** You are invited to the Seemantham of Meghana & Karthik — 24 January 2027, Sri Lakshmi Venkateshwara Kalyana Mantapa.
- **Build pattern:** E · single self-contained index.html (inline CSS + JS) + assets/ media
- **Code size:** index.html 1990 lines (inline JS ~1157, inline CSS ~534); JS files: none
- **Fonts:** Cormorant+Garamond, Great+Vibes, Jost, Noto+Serif+Bengali, Noto+Serif+Devanagari, Noto+Serif+Gujarati, Noto+Serif+Kannada, Noto+Serif+Malayalam, Noto+Serif+Tamil, Noto+Serif+Telugu
- **Features detected:** Countdown timer, Event schedule / timeline, Couple / family section, RSVP form, Add to calendar (.ics), Map / directions, Background music + toggle, Personal guest name (?to= / ?guest=), Particles (petals/sparkles/diyas), Reveal-on-scroll, Share / WhatsApp

### What the family edits (inline const CONFIG in index.html)

```js
const CONFIG = {
  "occasion": "Seemantham",
  "occasionNative": "ಸೀಮಂತ",
  "hero": {
    "img": "",
    "alt": ""
  },
  "mother": {
    "name": "Meghana",
    "note": "Daughter of Smt. Sudha & Shri Prakash Hegde"
  },
  "father": {
    "name": "Karthik",
    "note": "Son of Smt. Lakshmi & Shri Raghavendra Rao"
  },
  "eventDate": "2027-01-24T10:30:00+05:30",
  "message": "Our family is growing by two tiny feet. Before we welcome our little one into the world, we would love to celebrate this happy season with the people who mean the most to us.",
  "blessing": "Come shower Meghana and Karthik with bangles, flowers and your heartfelt blessings as they step joyfully into parenthood.",
  "rsvpBy": "Kindly let us know by 15 January 2027",
  "whatsapp": "",
  "scenes": {
    "cradle": {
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
      "name": "Seemantham",
      "icon": "lotus",
      "img": "",
      "start": "2027-01-24T10:30:00+05:30",
      "end": "2027-01-24T14:00:00+05:30",
      "venue": "Sri Lakshmi Venkateshwara Kalyana Mantapa",
      "address": "Kalidasa Road, VV Mohalla, Mysuru, Karnataka",
      "dress": "Traditional silks & florals"
    }
  ],
  "family": [
    {
      "role": "Grandparents-to-be",
      "names": "Smt. Sudha & Shri Prakash Hegde"
    },
    {
      "role": "Grandparents-to-be",
      "names": "Smt. Lakshmi & Shri Raghavendra Rao"
    },
    {
      "role": "Great-grandmother",
      "names": "Smt. Kamalamma Hegde"
    },
    {
      "role": "Aunt & Uncle-to-be",
      "names": "Divya & Arjun Hegde"
    }
  ],
  "hosts": "With love, the Rao & Hegde families",
  "contact": "Raghavendra Rao · +91 98450 12345",
  "credits": [],
  "song": "assets/music/song.mp3"
};
```

### Section banners in the code (CSS/JS order)

1. scenes
2. S1 invocation
3. S2 cradle
4. S3 parents
5. S4 date
6. S5 event
7. S6 family
8. S7 RSVP
9. S8 closing
10. HUD
11. Cover: temple doors
12. ===
13. ART — original painted-style SVG, built as strings so parts can animate
14. motion-layer art: peacock, hero pond, marigold toran, temple doors
15. CONTENT
16. SCENES: activate on view, progress dots, autoplay
17. PETALS (canvas, DPR capped at 1.5, runs only while visible)
18. MUSIC — a gentle lullaby in raga Mohanam over a tanpura drone, synthesised live
19. OPEN THE TEMPLE DOORS
20. COUNTDOWN
21. SAVE TO CALENDAR (.ics)
22. RSVP
23. Song: if CONFIG.song is set (an mp3 file), it plays instead of the built-in tune
24. PICHWAI MOTION LAYER — transform / opacity / stroke-dashoffset only.
25. EDIT EVERYTHING HERE — names, date, event, family, RSVP, illustrations.

### Sections rendered by JavaScript (in source order)

1. class=scene g-maroon s-event${img ? ' has-img' : ''} label="${esc(str(e.name) || 'Event')}"

### Page sequence (from index.html, in order)

- 💬 shared SVG definitions
- 💬 ============ COVER ============
- **&lt;div> id="cover" aria-label="Invitation cover" role="dialog"**
- **&lt;div> id="doorL" class="door l"**
- **&lt;div> id="doorR" class="door r"**
- **&lt;main> id="story" class="story"**
- 💬 S1: invocation / title
  - **&lt;section> id="s-hero" class="scene g-mustard" aria-label="Invitation"**
- 💬 S2: little one on the way
  - **&lt;section> id="s-cradle" class="scene g-indigo" aria-label="Good news"**
      - H2: A little blessing is on its way
- 💬 S3: parents-to-be
  - **&lt;section> id="s-parents" class="scene g-cream" aria-label="The parents-to-be"**
- 💬 S4: date + countdown
  - **&lt;section> id="s-date" class="scene g-mustard" aria-label="Date"**
- 💬 S5: events (one scene per event, generated)
- 💬 S6: blessings + family
  - **&lt;section> id="s-family" class="scene g-indigo" aria-label="Blessings"**
  - **&lt;section> id="s-rsvp" class="scene g-mustard" aria-label="RSVP"**
      - H2: Will you join us?
      - H3: Thank you
- 💬 S8: closing
  - **&lt;section> id="s-close" class="scene g-saffron" aria-label="With love"**
- **&lt;nav> id="dots" class="dots" aria-label="Scenes"**

**Buttons:** Open with music · open without music · Fewer guests · More guests · Send RSVP · Change my reply · Play or pause music · Pause auto-play

### Media files

assets/music/song.mp3
