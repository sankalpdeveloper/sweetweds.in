# madhuban

| | |
|---|---|
| Occasion | Wedding |
| Theme | Krishna/Braj: lotus pond, swing, bansuri |
| Opening | Gate opens |
| Came from | Mangal Weds (`/mangalweds/demo/madhuban`) |
| Build pattern | E · one self-contained index.html: inline CSS + JS + `const CONFIG = {…}` |
| RSVP | WhatsApp |
| Music | song file |
| On home page | no |
| URL | `/templates/mangalweds/madhuban/` (old `/templates/madhuban/` redirects here) |
| Folder | `public/templates/mangalweds/madhuban/` |

## The guest's journey, step by step

1. Gate
2. 1 Ganesh on the lotus pond
3. 2 Temple + red scroll (families)
4. 3 Bride & groom frames
5. 4 A heart drawn on the water
6. 5 The swing: names
7. Events (curtain reveal)
8. Photos on the pond
9. Family
10. RSVP
11. Closing

**Notes:** Bansuri song file.

---

## Extracted reference

_Generated from the template's files: page sections and their code comments in order, the content/config the family edits, and the media list._


- **Page title:** Kunal & Anjali · Wedding Invitation
- **Description:** You are invited to celebrate the wedding of Kunal & Anjali — 20 February 2027.
- **Build pattern:** E · single self-contained index.html (inline CSS + JS) + assets/ media
- **Code size:** index.html 876 lines (inline JS ~359, inline CSS ~311); JS files: none
- **Fonts:** Jost, Marcellus, Tiro+Devanagari+Hindi
- **Features detected:** Tap-to-open gate, Countdown timer, Photo gallery / carousel, Couple / family section, RSVP form, Wishes / guestbook, Add to calendar (.ics), Map / directions, Background music + toggle, Personal guest name (?to= / ?guest=), Particles (petals/sparkles/diyas), Reveal-on-scroll, Dress code, Share / WhatsApp, Language: Hindi/Devanagari

### What the family edits (inline const CONFIG in index.html)

```js
const CONFIG = {
  "hero": {
    "img": "assets/scenes/05-swing-first.jpg",
    "alt": "Radha and Krishna on a flower swing by the river"
  },
  "bride": {
    "name": "Anjali",
    "parents": "Daughter of Smt. Sunita & Shri Rakesh Sharma",
    "img": "assets/photos/bride-demo.jpg"
  },
  "groom": {
    "name": "Kunal",
    "parents": "Son of Smt. Neelam & Shri Vijay Mehra",
    "img": "assets/photos/groom-demo.jpg"
  },
  "weddingDate": "2027-02-20T19:00:00+05:30",
  "ganesh": "॥ श्री गणेशाय नमः ॥",
  "shloka": "वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ।\nनिर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा॥",
  "blessing": "With the blessings of Shri Ganesh and our elders",
  "invite": {
    "line1": "With the divine grace of the Almighty",
    "families": "The Sharma & Mehra Families",
    "line2": "joyfully invite you to celebrate the wedding of their children"
  },
  "love": {
    "small": "Join us in the celebration",
    "big": "of their divine love"
  },
  "events": [
    {
      "name": "Haldi & Mehndi",
      "hindi": "हल्दी एवं मेहंदी",
      "scene": "arch",
      "start": "2027-02-19T11:00:00+05:30",
      "venue": "Sharma Niwas",
      "address": "12, Lotus Lane, Civil Lines, Jaipur",
      "map": "",
      "dress": "Yellows and greens"
    },
    {
      "name": "Wedding",
      "hindi": "शुभ विवाह",
      "scene": "boat",
      "start": "2027-02-20T19:00:00+05:30",
      "venue": "The Lake Palace Lawns",
      "address": "Lake Road, Jaipur",
      "map": "",
      "dress": "Traditional Indian"
    },
    {
      "name": "Reception",
      "hindi": "प्रीतिभोज",
      "scene": "night",
      "start": "2027-02-21T19:30:00+05:30",
      "venue": "The Grand Pavilion",
      "address": "Tonk Road, Jaipur",
      "map": "",
      "dress": "Evening festive"
    }
  ],
  "gallery": [
    {
      "img": "assets/photos/couple-1.webp"
    },
    {
      "img": "assets/photos/couple-2.webp"
    }
  ],
  "family": [
    {
      "side": "bride",
      "role": "Grandparents",
      "names": "Smt. Kamla & Shri Mohan Sharma"
    },
    {
      "side": "bride",
      "role": "Brother & Bhabhi",
      "names": "Rohan & Priya Sharma"
    },
    {
      "side": "groom",
      "role": "Grandparents",
      "names": "Smt. Shanti & Shri Ramesh Mehra"
    },
    {
      "side": "groom",
      "role": "Sister & Jiju",
      "names": "Neha & Amit Gupta"
    }
  ],
  "closing": "The Sharma & Mehra families await your presence",
  "hashtag": "#KunjaliKiKahani",
  "rsvpBy": "Kindly reply by 5 February 2027",
  "whatsapp": "",
  "contact": "+91 98765 43210",
  "scenes": {
    "ganesh": "assets/scenes/01-ganesh-pond.jpg",
    "ganeshVideo": "",
    "temple": "assets/scenes/02-temple.jpg",
    "jharokha": "assets/scenes/03-jharokha-v3.jpg",
    "pond": "assets/scenes/04-lotus-pond.jpg",
    "swing": "assets/scenes/05-swing-first.jpg",
    "swingVideo": "assets/scenes/05-swing.mp4",
    "arch": "assets/scenes/06-haldi-arch.jpg",
    "boat": "assets/scenes/07-boat-first.jpg",
    "boatVideo": "assets/scenes/07-boat.mp4",
    "night": "assets/scenes/08-reception.jpg",
    "closing": "assets/scenes/09-closing.jpg"
  },
  "credits": [],
  "song": "assets/music/song.m4a"
};
```

### Section banners in the code (CSS/JS order)

1. scene layout
2. GATE
3. 1. GANESH POND
4. 2. TEMPLE + RED SCROLL
5. 3. BRIDE & GROOM FRAMES
6. 4. HEART ON WATER
7. 5. SWING: NAMES
8. EVENTS (curtain reveal)
9. PHOTOS ON THE POND
10. FAMILY
11. RSVP
12. CLOSING
13. Each customer's details replace the CONFIG below (from their wedding.json).
14. ===
15. painted backgrounds (until the real pictures load)
16. words
17. scenes come alive as they scroll in
18. countdown
19. save to calendar
20. RSVP on WhatsApp
21. petals
22. music
23. open
24. Song: plays CONFIG.song (the design's bansuri song unless the customer sets their own)

### Sections rendered by JavaScript (in source order)

1. class=scene event ${sc}

### Page sequence (from index.html, in order)

- 💬 ============== GATE ==============
- **&lt;div> id="intro" aria-label="Invitation cover" role="dialog"**
  - H1: Anjali&Kunal
- **&lt;main> id="main"**
- 💬 1. Ganesh on the lotus pond
  - **&lt;section> id="ganesh" class="scene"**
- 💬 2. Temple + red scroll
  - **&lt;section> id="families" class="scene"**
- 💬 3. Bride & groom
  - **&lt;section> id="couple" class="scene"**
- 💬 4. A heart drawn on the water
  - **&lt;section> id="love" class="scene"**
- 💬 5. The swing: names
  - **&lt;section> id="swing" class="scene"**
- 💬 photos on the pond
  - **&lt;section> id="photos" class="scene"**
      - H2: Two hearts, one story
  - **&lt;section> id="family" class="scene"**
      - H2: Our Families
  - **&lt;section> id="rsvp" class="scene"**
      - H2: Will you join us?
      - H3: Thank you!
  - **&lt;section> id="closing" class="scene"**

**Buttons:** Tap to open · Open without music · Fewer guests · More guests · Send on WhatsApp · Edit reply · Music on or off

### Media files

assets/music/song.m4a, assets/photos/bride-demo.jpg, assets/photos/couple-1.webp, assets/photos/couple-2.webp, assets/photos/groom-demo.jpg, assets/scenes/01-ganesh-pond.jpg, assets/scenes/02-temple.jpg, assets/scenes/03-jharokha-v3.jpg, assets/scenes/04-lotus-pond.jpg, assets/scenes/05-swing-first.jpg, assets/scenes/05-swing.mp4, assets/scenes/06-haldi-arch.jpg, assets/scenes/07-boat-first.jpg, assets/scenes/07-boat.mp4, assets/scenes/08-reception.jpg, assets/scenes/09-closing.jpg
