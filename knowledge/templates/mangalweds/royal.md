# royal

| | |
|---|---|
| Occasion | Wedding |
| Theme | Royal Rajasthan: palace doors, camel, jharokhas |
| Opening | Carved palace gate opens |
| Came from | Mangal Weds (`/mangalweds/demo/royal`) |
| Build pattern | E · one self-contained index.html: inline CSS + JS + `const CONFIG = {…}` |
| RSVP | WhatsApp |
| Music | song file + synthesised |
| On home page | no |
| URL | `/templates/mangalweds/royal/` (old `/templates/royal/` redirects here) |
| Folder | `public/templates/mangalweds/royal/` |

## The guest's journey, step by step

1. Cover: carved palace gate (Ganesh + monogram) opens
2. Hero: lanterns, floating diyas, parallax
3. Ganesh blessing: diya, self-drawing outline, temple bells
4. (optional) Resort / venue screen; (optional) quick links
5. Invitation
6. Surprise: scratch-to-reveal
7. Countdown: split-flap board + sparkles
8. Story: palace shutters, Ken Burns, counting years
9. Events: folded invitations that unfold
10. Journey: decorated camel
11. (optional) Memories slideshow
12. Family: brass nameplates hanging in jharokha windows
13. RSVP boarding pass: wax seal + fireworks
14. Thanks: palace doors close + handwritten line; footer

**Notes:** Classic Mangal Weds skeleton: cover → hero → invitation/couple → countdown → story → events → journey → family → RSVP → thanks + footer, with a section nav, a progress bar, live-synthesised music (WebAudio, or CONFIG.song mp3), ambient canvas particles, .ics calendar and RSVP to WhatsApp.

---

## Extracted reference

_Generated from the template's files: page sections and their code comments in order, the content/config the family edits, and the media list._


- **Page title:** Arjun & Meera · Wedding Invitation
- **Description:** You are invited to celebrate the wedding of Arjun & Meera — 14 February 2027, Udaipur.
- **Build pattern:** E · single self-contained index.html (inline CSS + JS) + assets/ media
- **Code size:** index.html 2811 lines (inline JS ~1399, inline CSS ~1024); JS files: none
- **Fonts:** Great+Vibes, Jost, Lora, Noto+Serif+Devanagari, Noto+Serif+Gurmukhi, Playfair+Display
- **Features detected:** Tap-to-open gate, Doors / curtain opening, Scratch-to-reveal, Countdown timer, Event schedule / timeline, Love story / journey, Couple / family section, RSVP form, Wishes / guestbook, Add to calendar (.ics), Map / directions, Background music + toggle, Personal guest name (?to= / ?guest=), Particles (petals/sparkles/diyas), Scroll-driven animation (pinned/scrub), Reveal-on-scroll, Dress code, Share / WhatsApp, Language: Hindi/Devanagari

### What the family edits (inline const CONFIG in index.html)

```js
const CONFIG = {
  "hero": {
    "img": "assets/photos/hero-udaipur-night.jpg",
    "focus": "50%",
    "alt": "City Palace, Udaipur, lit up at night across Lake Pichola"
  },
  "groom": {
    "name": "Arjun",
    "parents": "Son of Smt. Kavita Sharma & Shri Rakesh Sharma"
  },
  "bride": {
    "name": "Meera",
    "parents": "Daughter of Smt. Anjali Rathore & Shri Vikram Rathore"
  },
  "weddingDate": "2027-02-14T19:00:00+05:30",
  "rsvpBy": "Kindly confirm your presence by 15 January 2027",
  "whatsapp": "",
  "from": {
    "code": "JAI",
    "city": "Jaipur",
    "date": "12 Feb",
    "img": "assets/photos/city-jaipur.jpg",
    "focus": "58%",
    "note": "Haldi & Mehndi"
  },
  "to": {
    "code": "UDR",
    "city": "Udaipur",
    "date": "13–14 Feb",
    "img": "assets/photos/city-udaipur.jpg",
    "focus": "85%",
    "note": "Sangeet & Wedding"
  },
  "story": [
    {
      "tag": "2019 · The first hello",
      "title": "A chance meeting",
      "text": "A borrowed umbrella on a rainy Mumbai evening turned into a three-hour conversation over cutting chai. Neither of us noticed the rain had stopped.",
      "img": "assets/photos/story-1.jpg",
      "focus": "62%"
    },
    {
      "tag": "2022 · Miles apart",
      "title": "Love across cities",
      "text": "Late-night calls, surprise visits and a shared playlist that grew to six hundred songs. Distance only made the heart grow louder.",
      "img": "assets/photos/story-2.jpg",
      "focus": "58%"
    },
    {
      "tag": "2025 · The question",
      "title": "She said yes",
      "text": "On a sunrise hike above the clouds: one knee, one ring and one very nervous boy. The answer came before the question was finished.",
      "img": "assets/photos/story-3.jpg",
      "focus": "55%"
    }
  ],
  "events": [
    {
      "name": "Haldi",
      "icon": "sun",
      "img": "assets/photos/event-haldi.jpg",
      "focus": "45%",
      "video": "assets/videos/event-haldi.mp4",
      "start": "2027-02-12T10:00:00+05:30",
      "end": "2027-02-12T13:00:00+05:30",
      "venue": "Samode Haveli",
      "address": "Gangapole, Jaipur",
      "dress": "Shades of yellow"
    },
    {
      "name": "Mehndi",
      "icon": "hand",
      "img": "assets/photos/event-mehndi.jpg",
      "focus": "55%",
      "start": "2027-02-12T16:00:00+05:30",
      "end": "2027-02-12T20:00:00+05:30",
      "venue": "Samode Haveli Gardens",
      "address": "Gangapole, Jaipur",
      "dress": "Greens & florals"
    },
    {
      "name": "Sangeet",
      "icon": "music",
      "img": "assets/photos/event-sangeet.jpg",
      "focus": "50%",
      "video": "assets/videos/event-sangeet.mp4",
      "start": "2027-02-13T19:30:00+05:30",
      "end": "2027-02-13T23:30:00+05:30",
      "venue": "Taj Fateh Prakash Palace",
      "address": "City Palace Complex, Udaipur",
      "dress": "Indo-western glam"
    },
    {
      "name": "Wedding",
      "icon": "fire",
      "img": "assets/photos/event-wedding.jpg",
      "focus": "50%",
      "video": "assets/videos/event-wedding.mp4",
      "start": "2027-02-14T19:00:00+05:30",
      "end": "2027-02-14T23:59:00+05:30",
      "venue": "The Oberoi Udaivilas",
      "address": "Lake Pichola, Udaipur",
      "dress": "Traditional royal"
    }
  ],
  "family": [
    {
      "role": "Grandparents",
      "names": "Smt. Kamla Devi & Shri Ramesh Chand Sharma"
    },
    {
      "role": "Grandparents",
      "names": "Smt. Pushpa & Shri Bhupendra Singh Rathore"
    },
    {
      "role": "Brother & Bhabhi",
      "names": "Rohan & Nisha Sharma"
    },
    {
      "role": "Sister & Jiju",
      "names": "Priya & Karan Mehta"
    },
    {
      "role": "Little Stars",
      "names": "Aarav, Kiara & Vihaan"
    }
  ],
  "credits": [],
  "song": "assets/music/song.mp3"
};
```

### Section banners in the code (CSS/JS order)

1. shared
2. FX, progress, music, nav
3. INTRO / palace doors
4. GANESH
5. INVITE
6. SCRATCH
7. COUNTDOWN
8. STORY
9. EVENTS
10. JOURNEY
11. FAMILY
12. RSVP boarding pass
13. THANKS + FOOTER
14. responsive
15. mehndi-vine scroll progress (left edge)
16. hero: lanterns, floating diyas, parallax layers
17. Ganesh blessing: diya, self-drawing outline, temple bells
18. Love story: palace shutters, Ken Burns, counting years
19. Events: folded invitations that unfold
20. Countdown: split-flap board + sparkles
21. Journey: decorated camel
22. Family: brass nameplates hanging in jharokha windows
23. RSVP: wax seal + fireworks
24. Thanks: palace doors close at the end + handwritten closing line
25. PREMIUM POLISH — cover gate, foil type, Rajasthani paper surfaces
26. cover: carved palace gate
27. Rajasthani surfaces: block-print ivory, jaali on maroon, printed borders
28. optional extras (only used when their CONFIG keys are set)
29. ===
30. Ornaments
31. Populate content
32. FX: petals, confetti, sparkles
33. Music (generated live in the browser, no file needed)
34. Reveal on scroll
35. Countdown
36. Scratch card
37. Scroll-driven: nav, progress, story rail, journey
38. Add to calendar (.ics)
39. RSVP
40. Finale when reaching the end
41. Cover: carved palace gate (one SVG drawn across both doors; each door shows its half)
42. Hero: hanging lanterns + floating diyas on the lake
43. Ganesh: draw, light the diya, temple bells that chime
44. Story: shutters part, Ken Burns, the chapter's year counts up
45. Events: each card unfolds like a folded royal invitation
46. Thanks: petals while the doors close; the closing line writes itself
47. RSVP: wax seal + fireworks over the palace (yes only)
48. Song: if CONFIG.song is set (an mp3 file), it plays instead of the built-in tune
49. ROYAL MOTION LAYER — transform / opacity / stroke-dashoffset only.
50. EDIT EVERYTHING HERE — names, dates, events, story, family, RSVP, photos
51. ROYAL MOTION — each effect starts when its section scrolls into view.

### Page sequence (from index.html, in order)

- 💬 ============ INTRO ============
- **&lt;div> id="intro" aria-label="Invitation cover"**
- **&lt;div> id="introGanesh" class="intro-ganesh"**
- **&lt;div> id="introMono" class="monogram gold-text"**
- **&lt;nav> id="nav" aria-label="Sections"**
- **&lt;main>**
  - **&lt;section> id="hero" aria-label="Wedding invitation"**
  - **&lt;section> id="ganesh" class="section cream center"**
- 💬 RESORT / VENUE SCREEN (optional, from CONFIG.venue)
  - **&lt;section> id="resort" class="section dark center"**
- 💬 QUICK LINKS (optional)
  - **&lt;section> id="links" class="section dark center"**
  - **&lt;section> id="invite" class="section dark center"**
      - H2: We cordially invite you
  - **&lt;section> id="surprise" class="section cream center"**
      - H2: Save the date
- 💬 COUNTDOWN
  - **&lt;section> id="countdown" class="section dark center"**
      - H2: The big day approaches
  - **&lt;section> id="story" class="section cream"**
      - H2: Our story
  - **&lt;section> id="events" class="section dark"**
      - H2: Wedding festivities
  - **&lt;section> id="journey" class="section cream center"**
      - H2: The journey
- 💬 MEMORIES (optional: CONFIG.memories) — auto slideshow
  - **&lt;section> id="memories" class="section cream center"**
      - H2: Our memories
  - **&lt;section> id="family" class="section cream-2 center"**
      - H2: Our families
  - **&lt;section> id="rsvp" class="section dark center"**
      - H2: Board the wedding express
  - **&lt;section> id="thanks" class="section dark"**
    - **&lt;div> id="endDoors" class="end-doors"**
      - H2: With love & gratitude
- **&lt;footer> id="credits"**

**Buttons:** Open the invitation · Open without music · Play or pause music · Ring the temple bell · Fewer guests · More guests · Send RSVP · Send another response

### Media files

assets/music/song.mp3, assets/photos/city-jaipur.jpg, assets/photos/city-udaipur.jpg, assets/photos/event-haldi.jpg, assets/photos/event-mehndi.jpg, assets/photos/event-sangeet.jpg, assets/photos/event-wedding.jpg, assets/photos/hero-udaipur-night.jpg, assets/photos/story-1.jpg, assets/photos/story-2.jpg, assets/photos/story-3.jpg, assets/videos/event-haldi.mp4, assets/videos/event-sangeet.mp4, assets/videos/event-wedding.mp4
