# pastel

| | |
|---|---|
| Occasion | Wedding |
| Theme | Pastel watercolour blooms |
| Opening | Envelope opens |
| Came from | Mangal Weds (`/mangalweds/demo/pastel`) |
| Build pattern | E · one self-contained index.html: inline CSS + JS + `const CONFIG = {…}` |
| RSVP | WhatsApp |
| Music | song file + synthesised |
| On home page | no |
| URL | `/templates/mangalweds/pastel/` (old `/templates/pastel/` redirects here) |
| Folder | `public/templates/mangalweds/pastel/` |

## The guest's journey, step by step

1. Cover: the envelope opens
2. Hero
3. Couple
4. Countdown
5. Story
6. Events
7. Journey
8. Family
9. RSVP
10. Closing + footer (finale petals)

**Notes:** Classic Mangal Weds skeleton: cover → hero → invitation/couple → countdown → story → events → journey → family → RSVP → thanks + footer, with a section nav, a progress bar, live-synthesised music (WebAudio, or CONFIG.song mp3), ambient canvas particles, .ics calendar and RSVP to WhatsApp. Watercolour bloom generator; music-box waltz.

---

## Extracted reference

_Generated from the template's files: page sections and their code comments in order, the content/config the family edits, and the media list._


- **Page title:** Kabir & Ananya · Wedding Invitation
- **Description:** You are invited to celebrate the wedding of Kabir & Ananya — 20 February 2027, Jaipur.
- **Build pattern:** E · single self-contained index.html (inline CSS + JS) + assets/ media
- **Code size:** index.html 1747 lines (inline JS ~956, inline CSS ~551); JS files: none
- **Fonts:** Cormorant+Garamond, Montserrat, Parisienne
- **Features detected:** Opening film (video intro), Tap-to-open gate, Envelope / card opening, Countdown timer, Event schedule / timeline, Love story / journey, Couple / family section, RSVP form, Wishes / guestbook, Add to calendar (.ics), Map / directions, Background music + toggle, Personal guest name (?to= / ?guest=), Particles (petals/sparkles/diyas), Reveal-on-scroll, Dress code, Share / WhatsApp

### What the family edits (inline const CONFIG in index.html)

```js
const CONFIG = {
  "hero": {
    "img": "assets/photos/hero-sisodia-garden.jpg",
    "focus": "52%",
    "video": "assets/videos/hero.mp4",
    "alt": "The pink-domed pavilion of Sisodia Rani Garden in Jaipur"
  },
  "groom": {
    "name": "Kabir",
    "parents": "Son of Smt. Ritu Malhotra & Shri Sanjay Malhotra"
  },
  "bride": {
    "name": "Ananya",
    "parents": "Daughter of Smt. Shalini Kapoor & Shri Alok Kapoor"
  },
  "weddingDate": "2027-02-20T18:30:00+05:30",
  "rsvpBy": "We would love to hear from you by 20 January 2027",
  "whatsapp": "",
  "from": {
    "code": "DEL",
    "city": "New Delhi",
    "date": "18 Feb",
    "img": "assets/photos/city-delhi.jpg",
    "focus": "52%",
    "note": "Haldi brunch"
  },
  "to": {
    "code": "JAI",
    "city": "Jaipur",
    "date": "19–20 Feb",
    "img": "assets/photos/city-jaipur.jpg",
    "focus": "58%",
    "note": "Mehndi, Sangeet & Wedding"
  },
  "story": [
    {
      "tag": "2018 · Lodhi Garden",
      "title": "A runaway pencil",
      "text": "Ananya was sketching the ducks by the old bridge when Kabir's beagle bolted past and stole her pencil. He spent twenty minutes chasing the dog and the next six months finding excuses to walk the same path at the same hour.",
      "img": "assets/photos/story-1.jpg",
      "focus": "57%"
    },
    {
      "tag": "2021 · Two cities",
      "title": "Sunday coffee, long distance",
      "text": "When work took Ananya to Bengaluru, Sunday mornings became sacred: the same order at two different cafés, a video call propped against the sugar jar, and conversations that always ran past lunch.",
      "img": "assets/photos/story-2.jpg",
      "focus": "72%"
    },
    {
      "tag": "2025 · Back where it began",
      "title": "The page with the ducks",
      "text": "On a misty December morning Kabir handed back her old sketchbook. Tucked into the page with the ducks was a ring, and a note in his terrible handwriting asking if she would like to keep walking together.",
      "img": "assets/photos/story-3.jpg",
      "focus": "55%"
    }
  ],
  "events": [
    {
      "name": "Haldi",
      "icon": "sun",
      "img": "assets/photos/event-haldi.jpg",
      "focus": "55%",
      "start": "2027-02-18T10:30:00+05:30",
      "end": "2027-02-18T13:30:00+05:30",
      "venue": "The Lodhi",
      "address": "Lodhi Road, New Delhi",
      "dress": "Sunshine yellow"
    },
    {
      "name": "Mehndi",
      "icon": "hand",
      "img": "assets/photos/event-mehndi.jpg",
      "focus": "50%",
      "start": "2027-02-19T12:00:00+05:30",
      "end": "2027-02-19T17:00:00+05:30",
      "venue": "Narain Niwas Palace",
      "address": "Kanota Bagh, Narain Singh Road, Jaipur",
      "dress": "Mint, sage & florals"
    },
    {
      "name": "Sangeet",
      "icon": "music",
      "img": "assets/photos/event-sangeet.jpg",
      "focus": "55%",
      "start": "2027-02-19T19:30:00+05:30",
      "end": "2027-02-19T23:30:00+05:30",
      "venue": "Rambagh Palace",
      "address": "Bhawani Singh Road, Jaipur",
      "dress": "Pastel glam"
    },
    {
      "name": "Wedding",
      "icon": "fire",
      "img": "assets/photos/event-wedding.jpg",
      "focus": "55%",
      "start": "2027-02-20T18:30:00+05:30",
      "end": "2027-02-20T23:59:00+05:30",
      "venue": "Jai Mahal Palace",
      "address": "Jacob Road, Civil Lines, Jaipur",
      "dress": "Traditional, in soft hues"
    }
  ],
  "family": [
    {
      "role": "Grandparents",
      "names": "Smt. Kamini & Shri Harish Malhotra"
    },
    {
      "role": "Grandparents",
      "names": "Smt. Usha & Shri Narendra Kapoor"
    },
    {
      "role": "Brother & Bhabhi",
      "names": "Arnav & Tanya Malhotra"
    },
    {
      "role": "Sister",
      "names": "Ishita Kapoor"
    },
    {
      "role": "Bua & Phuphaji",
      "names": "Neelam & Rajiv Sethi"
    },
    {
      "role": "The little ones",
      "names": "Myra, Reyansh & Zoya"
    }
  ],
  "credits": [],
  "song": "assets/music/song.mp3"
};
```

### Section banners in the code (CSS/JS order)

1. shared
2. FX, progress, music, nav
3. INTRO: the envelope
4. HERO
5. COUPLE
6. COUNTDOWN
7. STORY
8. EVENTS
9. JOURNEY
10. FAMILY
11. RSVP
12. CLOSING + FOOTER
13. PREMIUM MOTION LAYER — transform / opacity / stroke only
14. responsive
15. ===
16. Watercolour bloom generator
17. Populate content
18. FX: drifting petals and blossoms
19. Music: a soft music-box waltz, synthesised live
20. Open the envelope
21. Reveal and bloom on scroll
22. Countdown
23. Scroll: nav + progress
24. Save to calendar (.ics)
25. Finale petals at the end
26. Song: if CONFIG.song is set (an mp3 file), it plays instead of the built-in tune
27. EDIT EVERYTHING HERE — names, dates, events, story, family, RSVP, photos

### Page sequence (from index.html, in order)

- 💬 shared watercolour paints for every inline SVG bloom
- 💬 ============ INTRO ============
- **&lt;div> id="intro" aria-label="Invitation envelope" role="dialog"**
- **&lt;div> id="introNames" class="intro-names"**
- **&lt;nav> id="nav" aria-label="Sections"**
- **&lt;main>**
  - **&lt;section> id="hero"**
  - **&lt;section> id="couple" class="section center"**
      - H2: We're getting married
- 💬 COUNTDOWN
  - **&lt;section> id="countdown" class="section bg-sage center"**
      - H2: Until we say forever
  - **&lt;section> id="story" class="section center"**
      - H2: Our little story
  - **&lt;section> id="events" class="section bg-blush"**
      - H2: The celebrations
  - **&lt;section> id="journey" class="section center"**
      - H2: From to
  - **&lt;section> id="family" class="section bg-sage center"**
      - H2: Our families
  - **&lt;section> id="rsvp" class="section bg-blush center"**
      - H2: Will you join us?
  - **&lt;section> id="closing" class="section center"**
      - H2: With love & gratitude
- **&lt;footer> id="credits"**

**Buttons:** Open the invitation · Open without music · Play or pause music · Fewer guests · More guests · Send my reply · Change my reply

### Media files

assets/music/song.mp3, assets/photos/city-delhi.jpg, assets/photos/city-jaipur.jpg, assets/photos/event-haldi.jpg, assets/photos/event-mehndi.jpg, assets/photos/event-sangeet.jpg, assets/photos/event-wedding.jpg, assets/photos/hero-sisodia-garden.jpg, assets/photos/story-1.jpg, assets/photos/story-2.jpg, assets/photos/story-3.jpg, assets/videos/hero.mp4
