# shivshakti

| | |
|---|---|
| Occasion | Wedding |
| Theme | Shiva–Shakti: Kailash, sacred fire, temple bell |
| Opening | Two hands reach for each other |
| Came from | Mangal Weds (`/mangalweds/demo/shivshakti`) |
| Build pattern | E · one self-contained index.html: inline CSS + JS + `const CONFIG = {…}` |
| RSVP | WhatsApp |
| Music | song file |
| On home page | no |
| URL | `/templates/mangalweds/shivshakti/` (old `/templates/shivshakti/` redirects here) |
| Folder | `public/templates/mangalweds/shivshakti/` |

## The guest's journey, step by step

1. Cover: two hands reach for each other
2. Kailash at dawn (river sparkles)
3. Two become one: the couple (pinned)
4. The pheras around the sacred fire = celebrations (pinned / slider)
5. Save the date
6. Our story
7. Family
8. Ring the temple bell
9. RSVP: the bell rings, then WhatsApp opens
10. Finale: Kailash at night

---

## Extracted reference

_Generated from the template's files: page sections and their code comments in order, the content/config the family edits, and the media list._


- **Page title:** Ishaan & Uma · Wedding Invitation
- **Description:** You are invited to celebrate the wedding of Ishaan & Uma — 25 February 2027, Varanasi.
- **Build pattern:** E · single self-contained index.html (inline CSS + JS) + assets/ media
- **Code size:** index.html 1627 lines (inline JS ~1001, inline CSS ~588); JS files: none
- **Fonts:** Cormorant+Garamond, Great+Vibes, Jost, Marcellus, Tiro+Devanagari+Hindi, Yatra+One
- **Features detected:** Countdown timer, Photo gallery / carousel, Love story / journey, Couple / family section, RSVP form, Add to calendar (.ics), Map / directions, Background music + toggle, Personal guest name (?to= / ?guest=), Particles (petals/sparkles/diyas), Scroll-driven animation (pinned/scrub), Reveal-on-scroll, Dress code, Share / WhatsApp, Language: Hindi/Devanagari

### What the family edits (inline const CONFIG in index.html)

```js
const CONFIG = {
  "hero": {
    "img": "assets/photos/kailash-dawn.jpg",
    "alt": "Mount Kailash glowing pink at sunrise under a crescent moon"
  },
  "groom": {
    "name": "Ishaan",
    "parents": "Son of Smt. Annapurna & Shri Vishwanath Mishra",
    "img": "assets/photos/groom.jpg"
  },
  "bride": {
    "name": "Uma",
    "parents": "Daughter of Smt. Gayatri & Shri Shashank Tripathi",
    "img": "assets/photos/bride.jpg"
  },
  "weddingDate": "2027-02-25T19:30:00+05:30",
  "rsvpBy": "Kindly reply by 25 January 2027",
  "whatsapp": "",
  "to": {
    "city": "Varanasi"
  },
  "story": [
    {
      "tag": "2019 · BHU, Varanasi",
      "title": "A walk under the old trees",
      "text": "Two library cards, one shared table and a long walk across the campus that neither of them wanted to end.",
      "img": "assets/photos/story-1.jpg"
    },
    {
      "tag": "2022 · Pune to Delhi",
      "title": "Window seats and late calls",
      "text": "Weekend flights, sunrise phone calls and a countdown on the fridge to every visit home.",
      "img": "assets/photos/story-2.jpg"
    },
    {
      "tag": "2025 · Dev Deepawali",
      "title": "A yes by the river of lights",
      "text": "The night a million diyas lit the ghats, he asked her beside the Ganga. She said yes before he had finished.",
      "img": "assets/photos/story-3.jpg",
      "focus": "50% 72%"
    }
  ],
  "events": [
    {
      "name": "Mehndi",
      "img": "assets/photos/ev-mehndi.jpg",
      "start": "2027-02-23T16:00:00+05:30",
      "end": "2027-02-23T20:00:00+05:30",
      "venue": "Suryauday Haveli",
      "address": "Shivala Ghat, Varanasi",
      "dress": "Greens & florals"
    },
    {
      "name": "Haldi",
      "img": "assets/photos/ev-haldi.jpg",
      "start": "2027-02-24T10:30:00+05:30",
      "end": "2027-02-24T13:30:00+05:30",
      "venue": "The Ghat Courtyard, Hotel Ganges View",
      "address": "Assi Ghat, Varanasi",
      "dress": "Yellow & white"
    },
    {
      "name": "Sangeet",
      "img": "assets/photos/ev-sangeet.jpg",
      "start": "2027-02-24T19:30:00+05:30",
      "end": "2027-02-24T23:30:00+05:30",
      "venue": "The Lawns, Taj Nadesar Palace",
      "address": "Nadesar Palace Compound, Varanasi Cantt",
      "dress": "Jewel tones & sparkle"
    },
    {
      "name": "Wedding",
      "img": "assets/photos/ev-wedding.jpg",
      "focus": "50% 88%",
      "start": "2027-02-25T19:30:00+05:30",
      "end": "2027-02-25T23:59:00+05:30",
      "venue": "BrijRama Palace",
      "address": "Darbhanga Ghat, Varanasi",
      "dress": "Traditional: saffron, red & gold"
    },
    {
      "name": "Reception",
      "img": "assets/photos/ev-reception.jpg",
      "start": "2027-02-26T20:00:00+05:30",
      "end": "2027-02-26T23:59:00+05:30",
      "venue": "Taj Ganges",
      "address": "Nadesar Palace Grounds, Varanasi",
      "dress": "Indo-western"
    }
  ],
  "family": [
    {
      "role": "Grandparents",
      "names": "Smt. Savitri & Shri Kashinath Mishra"
    },
    {
      "role": "Grandparents",
      "names": "Smt. Kamla & Shri Raghunath Tripathi"
    },
    {
      "role": "Brother & Bhabhi",
      "names": "Aniruddh & Shreya Mishra"
    },
    {
      "role": "Sister & Jijaji",
      "names": "Shivani & Rohit Pandey"
    },
    {
      "role": "Mama & Mami",
      "names": "Prakash & Sunita Dubey"
    },
    {
      "role": "The little ones",
      "names": "Advay, Kashvi & Rudra"
    }
  ],
  "credits": [],
  "song": "assets/music/song.mp3"
};
```

### Section banners in the code (CSS/JS order)

1. a picture that fills its scene like object-fit:cover, so overlays can be placed in % of the picture
2. 1. COVER: two hands reach for each other
3. ambient leaves + petals, fx canvas, music
4. 2. KAILASH AT DAWN
5. 3. TWO BECOME ONE
6. 4. THE PHERAS around the sacred fire
7. shared section look
8. 6. RING THE TEMPLE BELL + RSVP
9. 7. FINALE: Kailash at night
10. ===
11. ornaments: tripundra, trishul, damru, bilva leaf, rudraksha
12. the cover
13. build the page
14. FX canvas: sparks, petals, bilva leaves
15. music
16. .ics
17. RSVP: the temple bell rings, then WhatsApp opens
18. countdown: each digit rolls over when it changes
19. reveal sections as they scroll in
20. the river at dawn: sparkles travel along its course
21. slider mode: the cards sit in a sideways scroll-snap track; the header follows the card in view
22. the sacred fire: rising embers + a golden light circling the fire (canvas)
23. finale: twinkling stars, a shooting star, flickering floating diyas (canvas)
24. guest interactions
25. open: the hands meet, the thread is tied, Om rises, light blooms
26. shrink display text that would overflow (long names)
27. build + run
28. Photo focus: an img entry may have focus: "65%" (or "65% 30%")
29. Song: CONFIG.song (an mp3 file) plays when the guest opens the invitation
30. SHIV SHAKTI — edit everything here, or let build.js replace the block
31. SCROLL SCENES

### Sections rendered by JavaScript (in source order)

1. id=dawn label="${esc(G)} and ${esc(B)}"
2. id=couple class=pinsec${reduceMotion ? ' static merged' : ''}${CON label="The couple"
3. id=pheras class=static label="The celebrations"
4. id=pheras class=slider label="The celebrations"
5. id=pheras class=pinsec label="The celebrations"
6. id=date class=sec label="Save the date"
7. id=story class=sec label="Our story"
8. id=family class=sec label="Family"
9. id=bell label="Ring the temple bell"
10. id=rsvp class=sec label="RSVP"
11. id=finale label="With love"

### Page sequence (from index.html, in order)

- **&lt;div> id="intro" aria-label="Invitation cover" role="dialog"**
- **&lt;main> id="main"**

**Buttons:** Music on or off

### Media files

assets/music/song.mp3, assets/photos/bell.jpg, assets/photos/bride.jpg, assets/photos/ev-haldi.jpg, assets/photos/ev-mehndi.jpg, assets/photos/ev-reception.jpg, assets/photos/ev-sangeet.jpg, assets/photos/ev-wedding.jpg, assets/photos/groom.jpg, assets/photos/hands.jpg, assets/photos/havan.jpg, assets/photos/kailash-dawn.jpg, assets/photos/kailash-night.jpg, assets/photos/story-1.jpg, assets/photos/story-2.jpg, assets/photos/story-3.jpg
