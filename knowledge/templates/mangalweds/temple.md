# temple

| | |
|---|---|
| Occasion | Wedding |
| Theme | South Indian temple: kolam, jasmine, veena |
| Opening | Temple doors open |
| Came from | Mangal Weds (`/mangalweds/demo/temple`) |
| Build pattern | E · one self-contained index.html: inline CSS + JS + `const CONFIG = {…}` |
| RSVP | WhatsApp |
| Music | synthesised |
| On home page | no |
| URL | `/templates/mangalweds/temple/` (old `/templates/temple/` redirects here) |
| Folder | `public/templates/mangalweds/temple/` |

## The guest's journey, step by step

1. Cover: temple doors open (kolam + monogram)
2. Hero
3. Blessing + couple
4. Countdown
5. Story (rail)
6. Events
7. Journey
8. Family
9. RSVP
10. Thanks: the shrine doors slowly close, flowers fall, a gold line draws itself
11. Footer

**Notes:** Classic Mangal Weds skeleton: cover → hero → invitation/couple → countdown → story → events → journey → family → RSVP → thanks + footer, with a section nav, a progress bar, live-synthesised music (WebAudio, or CONFIG.song mp3), ambient canvas particles, .ics calendar and RSVP to WhatsApp. Sound: temple bell + veena over tanpura.

---

## Extracted reference

_Generated from the template's files: page sections and their code comments in order, the content/config the family edits, and the media list._


- **Page title:** Karthik & Lakshmi · Wedding Invitation
- **Description:** You are invited to celebrate the wedding of Karthik & Lakshmi — 8 February 2027, Madurai.
- **Build pattern:** E · single self-contained index.html (inline CSS + JS) + assets/ media
- **Code size:** index.html 1792 lines (inline JS ~966, inline CSS ~575); JS files: none
- **Fonts:** Cinzel, Cormorant+Garamond, Crimson+Pro, Noto+Serif+Tamil
- **Features detected:** Opening film (video intro), Tap-to-open gate, Doors / curtain opening, Countdown timer, Event schedule / timeline, Love story / journey, Couple / family section, RSVP form, Wishes / guestbook, Add to calendar (.ics), Map / directions, Personal guest name (?to= / ?guest=), Particles (petals/sparkles/diyas), Scroll-driven animation (pinned/scrub), Reveal-on-scroll, Share / WhatsApp, Language: Telugu/Tamil

### What the family edits (inline const CONFIG in index.html)

```js
const CONFIG = {
  "hero": {
    "img": "assets/photos/hero-gopuram.jpg",
    "focus": "52%",
    "video": "assets/videos/hero.mp4",
    "alt": "A gopuram of the Meenakshi Amman Temple rising above the temple tank in Madurai"
  },
  "groom": {
    "name": "Karthik",
    "parents": "Son of Smt. Padmini & Shri S. Srinivasan, Chennai"
  },
  "bride": {
    "name": "Lakshmi",
    "parents": "Daughter of Smt. Meenakshi & Shri K. Ramanathan, Madurai"
  },
  "weddingDate": "2027-02-08T07:30:00+05:30",
  "rsvpBy": "Kindly let us know by 10 January 2027, so we can plan the feast",
  "whatsapp": "",
  "from": {
    "code": "MAA",
    "city": "Chennai",
    "date": "5 Feb",
    "img": "assets/photos/city-chennai.jpg",
    "focus": "85%",
    "note": "Nichayathartham"
  },
  "to": {
    "code": "IXM",
    "city": "Madurai",
    "date": "7–8 Feb",
    "img": "assets/photos/city-madurai.jpg",
    "focus": "100%",
    "note": "Nalangu, Muhurtham & Reception"
  },
  "story": [
    {
      "tag": "2018 · Margazhi season",
      "title": "Two seats at a kutcheri",
      "text": "We were both late for the same December concert in Mylapore and squeezed into the last two seats in the back row. By the interval we were sharing filter coffee and arguing happily about which raga had just been sung.",
      "img": "assets/photos/story-1.jpg",
      "focus": "60%"
    },
    {
      "tag": "2021 · Letters and trains",
      "title": "Two cities, one heart",
      "text": "Work sent us to different cities, so we wrote real letters, booked weekend trains and learnt each other's family recipes over video calls. Every Pongal we still found a way to draw the kolam together.",
      "img": "assets/photos/story-2.jpg",
      "focus": "68%"
    },
    {
      "tag": "2025 · Karthigai Deepam",
      "title": "A promise by lamplight",
      "text": "On Karthigai Deepam, with a hundred little lamps glowing on her parents' terrace, Karthik finally asked. Lakshmi said yes before he finished, and both families had fixed the muhurtham within the week.",
      "img": "assets/photos/story-3.jpg",
      "focus": "68%"
    }
  ],
  "events": [
    {
      "name": "Nichayathartham",
      "icon": "ring",
      "img": "assets/photos/event-nichayathartham.jpg",
      "focus": "65%",
      "start": "2027-02-05T18:00:00+05:30",
      "end": "2027-02-05T21:30:00+05:30",
      "venue": "ITC Grand Chola",
      "address": "Mount Road, Guindy, Chennai",
      "dress": "Silk sarees & veshtis"
    },
    {
      "name": "Nalangu",
      "icon": "sun",
      "img": "assets/photos/event-nalangu.jpg",
      "focus": "55%",
      "start": "2027-02-07T16:00:00+05:30",
      "end": "2027-02-07T19:30:00+05:30",
      "venue": "Heritage Madurai",
      "address": "Melakkal Main Road, Kochadai, Madurai",
      "dress": "Turmeric yellow & leaf green"
    },
    {
      "name": "Muhurtham",
      "icon": "fire",
      "img": "assets/photos/event-muhurtham.jpg",
      "focus": "60%",
      "start": "2027-02-08T07:30:00+05:30",
      "end": "2027-02-08T10:30:00+05:30",
      "venue": "Fortune Pandiyan Hotel",
      "address": "Race Course Road, Madurai",
      "dress": "Traditional silks"
    },
    {
      "name": "Reception",
      "icon": "music",
      "img": "assets/photos/event-reception.jpg",
      "focus": "50%",
      "start": "2027-02-08T19:00:00+05:30",
      "end": "2027-02-08T22:30:00+05:30",
      "venue": "The Gateway Hotel Pasumalai",
      "address": "TPK Road, Pasumalai, Madurai",
      "dress": "Festive evening wear"
    }
  ],
  "family": [
    {
      "role": "Grandparents",
      "names": "Smt. Kamakshi & Shri R. Venkataraman"
    },
    {
      "role": "Grandparents",
      "names": "Smt. Saradha & Shri K. Subramanian"
    },
    {
      "role": "Uncles & Aunts",
      "names": "Shri S. Ramesh & Smt. Uma, Shri S. Mohan & Smt. Geetha"
    },
    {
      "role": "Brother & Sister-in-law",
      "names": "Arvind & Divya Srinivasan"
    },
    {
      "role": "Sister & Brother-in-law",
      "names": "Priya & Vignesh Raghavan"
    },
    {
      "role": "Little ones",
      "names": "Aadhya, Kavin & Nila"
    }
  ],
  "credits": []
};
```

### Section banners in the code (CSS/JS order)

1. shared
2. shared ornaments
3. FX, progress, music, nav
4. INTRO: temple doors
5. HERO
6. BLESSING + COUPLE
7. COUNTDOWN
8. STORY
9. EVENTS
10. JOURNEY
11. FAMILY
12. RSVP
13. THANKS + FOOTER
14. responsive
15. PREMIUM MOTION LAYER (transform / opacity / stroke only)
16. ===
17. SVG ornaments (all drawn in code)
18. Populate content
19. Ambient canvas: falling jasmine and marigold
20. Sound: temple bell + veena over a tanpura drone (WebAudio, no files)
21. Open the temple doors
22. Reveal on scroll (and self-drawing kolams)
23. Countdown
24. Scroll-driven: nav, progress, story rail
25. Save to calendar (.ics)
26. Finale: the shrine doors slowly close, flowers fall, a gold line draws itself
27. Premium motion layer
28. Song: if CONFIG.song is set (an mp3 file), it plays instead of the built-in tune
29. EDIT EVERYTHING HERE: names, dates, events, story, family, RSVP, photos.

### Page sequence (from index.html, in order)

- 💬 shared gradients for the inline SVG ornaments
- 💬 ============ INTRO: temple doors ============
- **&lt;div> id="intro" aria-label="Invitation cover"**
- **&lt;div> id="introKolam" class="kolam"**
- **&lt;div> id="introMono" class="mono"**
- **&lt;nav> id="nav" aria-label="Sections"**
- **&lt;main>**
  - **&lt;section> id="hero"**
- 💬 BLESSING + COUPLE
  - **&lt;section> id="blessing" class="section s-cream center"**
- 💬 COUNTDOWN
  - **&lt;section> id="countdown" class="section s-sandal center"**
      - H2: Counting down to the muhurtham
  - **&lt;section> id="story" class="section s-cream"**
      - H2: Our story
  - **&lt;section> id="events" class="section s-leaf"**
      - H2: Wedding events
  - **&lt;section> id="journey" class="section s-sandal center"**
      - H2: The journey
  - **&lt;section> id="family" class="section s-cream center"**
      - H2: Our families
  - **&lt;section> id="rsvp" class="section s-sandal center"**
      - H2: Will you join us?
  - **&lt;section> id="thanks" class="section center"**
      - H2: With love and gratitude
- **&lt;footer> id="credits"**

**Buttons:** Open the temple doors · Open quietly, without sound · Play or pause music · Ring the temple bell · Fewer guests · More guests · Send my reply · Change my reply

### Media files

assets/photos/city-chennai.jpg, assets/photos/city-madurai.jpg, assets/photos/event-muhurtham.jpg, assets/photos/event-nalangu.jpg, assets/photos/event-nichayathartham.jpg, assets/photos/event-reception.jpg, assets/photos/hero-gopuram.jpg, assets/photos/story-1.jpg, assets/photos/story-2.jpg, assets/photos/story-3.jpg, assets/videos/hero.mp4
