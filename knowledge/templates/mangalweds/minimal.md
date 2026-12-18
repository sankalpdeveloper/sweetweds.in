# minimal

| | |
|---|---|
| Occasion | Wedding |
| Theme | Minimal luxe: monogram, gold dust |
| Opening | Monogram draws, box opens |
| Came from | Mangal Weds (`/mangalweds/demo/minimal`) |
| Build pattern | E · one self-contained index.html: inline CSS + JS + `const CONFIG = {…}` |
| RSVP | WhatsApp |
| Music | synthesised |
| On home page | no |
| URL | `/templates/mangalweds/minimal/` (old `/templates/minimal/` redirects here) |
| Folder | `public/templates/mangalweds/minimal/` |

## The guest's journey, step by step

1. Cover: the monogram draws itself, then the box opens
2. Hero
3. Marquee
4. Invitation
5. Countdown with rolling digits
6. Story
7. Events
8. Journey
9. Family
10. RSVP
11. Thanks + credits

**Notes:** Classic Mangal Weds skeleton: cover → hero → invitation/couple → countdown → story → events → journey → family → RSVP → thanks + footer, with a section nav, a progress bar, live-synthesised music (WebAudio, or CONFIG.song mp3), ambient canvas particles, .ics calendar and RSVP to WhatsApp. Music: slow ambient piano.

---

## Extracted reference

_Generated from the template's files: page sections and their code comments in order, the content/config the family edits, and the media list._


- **Page title:** Vikram & Naina · Wedding Invitation
- **Description:** You are invited to celebrate the wedding of Vikram & Naina — 30 January 2027, Udaipur.
- **Build pattern:** E · single self-contained index.html (inline CSS + JS) + assets/ media
- **Code size:** index.html 1567 lines (inline JS ~832, inline CSS ~519); JS files: none
- **Fonts:** Bodoni+Moda, Manrope
- **Features detected:** Opening film (video intro), Tap-to-open gate, Countdown timer, Event schedule / timeline, Love story / journey, Couple / family section, RSVP form, Wishes / guestbook, Add to calendar (.ics), Map / directions, Personal guest name (?to= / ?guest=), Particles (petals/sparkles/diyas), Scroll-driven animation (pinned/scrub), Reveal-on-scroll, Dress code, Share / WhatsApp

### What the family edits (inline const CONFIG in index.html)

```js
const CONFIG = {
  "hero": {
    "img": "assets/photos/hero-golden-hands.jpg",
    "focus": "48%",
    "video": "assets/videos/hero.mp4",
    "alt": "A bride and groom in gold wedding clothes, holding hands"
  },
  "groom": {
    "name": "Vikram",
    "parents": "Son of Mrs. Radhika Khanna & Mr. Anil Khanna"
  },
  "bride": {
    "name": "Naina",
    "parents": "Daughter of Mrs. Sunita Kapoor & Mr. Ajay Kapoor"
  },
  "weddingDate": "2027-01-30T18:30:00+05:30",
  "rsvpBy": "Kindly reply by 20 December 2026",
  "whatsapp": "",
  "from": {
    "code": "BOM",
    "city": "Mumbai",
    "date": "23 Jan",
    "img": "assets/photos/city-mumbai.jpg",
    "focus": "82%",
    "note": "Where it started: one rooftop, one long cocktail night above the Sea Link."
  },
  "to": {
    "code": "UDR",
    "city": "Udaipur",
    "date": "29–31 Jan",
    "img": "assets/photos/city-udaipur.jpg",
    "focus": "90%",
    "note": "Three days by the lakes: a garden brunch, the wedding and a late reception."
  },
  "story": [
    {
      "tag": "2018 · Bandra",
      "title": "Two flat whites",
      "text": "One free table in a packed café and two people who both claimed it. We split the table, then the cake, then the rest of the afternoon.",
      "img": "assets/photos/story-1.jpg",
      "focus": "58%"
    },
    {
      "tag": "2021 · Mumbai to London",
      "title": "Five and a half hours apart",
      "text": "Her mornings were his evenings. We got very good at voice notes, airport arrivals and watching the same film on two screens.",
      "img": "assets/photos/story-2.jpg",
      "focus": "60%"
    },
    {
      "tag": "2025 · Udaipur",
      "title": "The question",
      "text": "A quiet terrace, a ring hidden in a succulent pot, and a long pause before a very short answer. It was yes.",
      "img": "assets/photos/story-3.jpg",
      "focus": "50%"
    }
  ],
  "events": [
    {
      "name": "Cocktail Night",
      "icon": "glass",
      "img": "assets/photos/event-cocktail.jpg",
      "focus": "58%",
      "start": "2027-01-23T20:00:00+05:30",
      "end": "2027-01-24T01:00:00+05:30",
      "venue": "Four Seasons Hotel Mumbai",
      "address": "Dr E Moses Road, Worli, Mumbai",
      "dress": "Black tie, all the sparkle"
    },
    {
      "name": "Mehndi Brunch",
      "icon": "hand",
      "img": "assets/photos/event-mehndi.jpg",
      "focus": "45%",
      "start": "2027-01-29T11:30:00+05:30",
      "end": "2027-01-29T15:30:00+05:30",
      "venue": "Raffles Udaipur",
      "address": "Udai Sagar Lake, Udaipur",
      "dress": "Garden pastels"
    },
    {
      "name": "The Wedding",
      "icon": "fire",
      "img": "assets/photos/event-wedding.jpg",
      "focus": "58%",
      "start": "2027-01-30T18:30:00+05:30",
      "end": "2027-01-30T23:30:00+05:30",
      "venue": "The Leela Palace Udaipur",
      "address": "Lake Pichola, Udaipur",
      "dress": "Ivory, gold & heirlooms"
    },
    {
      "name": "Reception",
      "icon": "music",
      "img": "assets/photos/event-reception.jpg",
      "focus": "57%",
      "start": "2027-01-31T20:00:00+05:30",
      "end": "2027-02-01T00:30:00+05:30",
      "venue": "Taj Lake Palace",
      "address": "Lake Pichola, Udaipur",
      "dress": "Evening formal"
    }
  ],
  "family": [
    {
      "role": "Grandparents",
      "names": "Mrs. Kamla & Mr. Prakash Khanna"
    },
    {
      "role": "Grandmother",
      "names": "Mrs. Veena Kapoor"
    },
    {
      "role": "Brother & Sister-in-law",
      "names": "Kabir & Tanya Khanna"
    },
    {
      "role": "Sister",
      "names": "Ira Kapoor"
    }
  ],
  "credits": []
};
```

### Section banners in the code (CSS/JS order)

1. type
2. layout
3. fixed chrome
4. INTRO: monogram + opening box
5. HERO
6. MARQUEE
7. INVITATION
8. COUNTDOWN
9. STORY
10. EVENTS
11. JOURNEY
12. FAMILY
13. RSVP
14. THANKS
15. LUXE MOTION
16. larger screens
17. ===
18. Data
19. Populate
20. Fit long names to their box
21. Ambient canvas: drifting gold dust
22. Music: slow ambient piano, synthesised live
23. Intro: draw the monogram, then open the box
24. Reveal on scroll
25. Countdown with rolling digits
26. Add to calendar (.ics)
27. Song: if CONFIG.song is set (an mp3 file), it plays instead of the built-in tune
28. EDIT EVERYTHING HERE: names, dates, events, story, family, RSVP, photos.
29. LUXE MOTION: each effect starts when its section scrolls into view.

### Page sequence (from index.html, in order)

- 💬 ============ INTRO ============
- **&lt;div> id="intro" aria-label="Invitation cover"**
- **&lt;div> id="introNames" class="intro-names"**
- **&lt;nav> id="nav" aria-label="Sections"**
- **&lt;main>**
  - **&lt;section> id="hero"**
- 💬 INVITATION
  - **&lt;section> id="invite" class="section"**
      - H2: Two families,one celebration.
- 💬 COUNTDOWN
  - **&lt;section> id="countdown" class="section dark"**
      - H2: Until wesay yes
  - **&lt;section> id="story" class="section"**
      - H2: How we gothere.
  - **&lt;section> id="events" class="section paper-2"**
      - H2: Where to be,and when.
  - **&lt;section> id="journey" class="section dark"**
      - H2: Two cities,one long weekend.
  - **&lt;section> id="family" class="section"**
      - H2: With love fromour families.
  - **&lt;section> id="rsvp" class="section paper-2"**
      - H2: Will youjoin us?
  - **&lt;section> id="thanks" class="section dark"**
      - H2: See you onthe dance floor.
- **&lt;footer> id="credits"**

**Buttons:** Open the invitation · Open without music · Play or pause music · Fewer guests · More guests · Send reply · Change my reply

### Media files

assets/photos/city-mumbai.jpg, assets/photos/city-udaipur.jpg, assets/photos/event-cocktail.jpg, assets/photos/event-mehndi.jpg, assets/photos/event-reception.jpg, assets/photos/event-wedding.jpg, assets/photos/hero-golden-hands.jpg, assets/photos/story-1.jpg, assets/photos/story-2.jpg, assets/photos/story-3.jpg, assets/videos/hero.mp4
