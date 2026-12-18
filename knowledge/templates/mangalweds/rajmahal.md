# rajmahal

| | |
|---|---|
| Occasion | Wedding |
| Theme | Walk through a palace |
| Opening | Video: untie the silk bow, palace gates open |
| Came from | Mangal Weds (`/mangalweds/demo/rajmahal`) |
| Build pattern | E · one self-contained index.html: inline CSS + JS + `const CONFIG = {…}` |
| RSVP | WhatsApp |
| Music | song file |
| On home page | no |
| URL | `/templates/mangalweds/rajmahal/` (old `/templates/rajmahal/` redirects here) |
| Folder | `public/templates/mangalweds/rajmahal/` |

## The guest's journey, step by step

1. Cover: the silk bow on the palace gates (video) — untie it, the gates open
2. Hero hall
3. Pinned walk through the palace rooms = the celebrations
4. Save the date
5. Our story
6. Family
7. RSVP
8. Finale: fireworks over the palace + rose petals

---

## Extracted reference

_Generated from the template's files: page sections and their code comments in order, the content/config the family edits, and the media list._


- **Page title:** Yuvraj & Gauri · Wedding Invitation
- **Description:** You are invited to celebrate the wedding of Yuvraj & Gauri — 20 February 2027, Jaipur.
- **Build pattern:** E · single self-contained index.html (inline CSS + JS) + assets/ media
- **Code size:** index.html 1417 lines (inline JS ~973, inline CSS ~400); JS files: none
- **Fonts:** Cinzel, Cormorant+Garamond, Jost, Pinyon+Script, Tiro+Devanagari+Hindi
- **Features detected:** Opening film (video intro), Tap-to-open gate, Doors / curtain opening, Countdown timer, Photo gallery / carousel, Love story / journey, Couple / family section, RSVP form, Add to calendar (.ics), Map / directions, Background music + toggle, Personal guest name (?to= / ?guest=), Particles (petals/sparkles/diyas), Scroll-driven animation (pinned/scrub), Reveal-on-scroll, Dress code, Share / WhatsApp, Language: Hindi/Devanagari

### What the family edits (inline const CONFIG in index.html)

```js
const CONFIG = {
  "hero": {
    "img": "assets/photos/cover-loop.jpg",
    "alt": "A silk bow and wax seal on golden palace gates"
  },
  "groom": {
    "name": "Yuvraj",
    "parents": "Son of Smt. Rajlakshmi & Shri Mahendra Singh Rathore"
  },
  "bride": {
    "name": "Gauri",
    "parents": "Daughter of Smt. Hemlata & Shri Ajay Pratap Singh Kachhwaha"
  },
  "weddingDate": "2027-02-20T19:30:00+05:30",
  "rsvpBy": "Kindly reply by 20 January 2027",
  "whatsapp": "",
  "from": {
    "code": "JDH",
    "city": "Jodhpur",
    "date": "17 Feb",
    "img": "",
    "note": "The baraat rides from the Blue City"
  },
  "to": {
    "code": "JAI",
    "city": "Jaipur",
    "date": "18 to 21 Feb",
    "img": "",
    "note": "Four days in the Pink City"
  },
  "story": [
    {
      "tag": "2020 · A Mumbai monsoon",
      "title": "One umbrella, two cutting chais",
      "text": "A sudden downpour, a single umbrella and a roadside tea stall. By the time the rain stopped, so had the city around them.",
      "img": "assets/photos/story-1.jpg"
    },
    {
      "tag": "2022 · Jaipur to Bengaluru",
      "title": "Goodnight across 2,000 km",
      "text": "Video calls under fairy lights, dinners eaten together on two screens, and a countdown to every weekend visit.",
      "img": "assets/photos/story-2.jpg"
    },
    {
      "tag": "2025 · Above the clouds",
      "title": "A sunrise yes",
      "text": "A dawn trek, a sea of clouds and one very nervous knee on the ground. The answer came before the question was finished.",
      "img": "assets/photos/story-3.jpg"
    }
  ],
  "events": [
    {
      "name": "Mehndi",
      "img": "assets/photos/room-mehndi.jpg",
      "video": "assets/videos/room-mehndi.mp4",
      "start": "2027-02-18T16:00:00+05:30",
      "end": "2027-02-18T20:00:00+05:30",
      "venue": "Sheesh Mahal Lawns, Jai Mahal Palace",
      "address": "Jacob Road, Civil Lines, Jaipur",
      "dress": "Greens, florals & mirror work"
    },
    {
      "name": "Haldi",
      "img": "assets/photos/room-haldi.jpg",
      "video": "assets/videos/room-haldi.mp4",
      "start": "2027-02-19T10:30:00+05:30",
      "end": "2027-02-19T13:30:00+05:30",
      "venue": "The Courtyard, Narain Niwas Palace",
      "address": "Kanota Bagh, Narain Singh Road, Jaipur",
      "dress": "Yellow & white"
    },
    {
      "name": "Sangeet",
      "img": "assets/photos/room-sangeet.jpg",
      "video": "assets/videos/room-sangeet.mp4",
      "start": "2027-02-19T19:30:00+05:30",
      "end": "2027-02-19T23:59:00+05:30",
      "venue": "Durbar Hall, Rambagh Palace",
      "address": "Bhawani Singh Road, Jaipur",
      "dress": "Jewel tones & sparkle"
    },
    {
      "name": "Wedding",
      "img": "assets/photos/room-wedding.jpg",
      "video": "assets/videos/room-wedding.mp4",
      "start": "2027-02-20T19:30:00+05:30",
      "end": "2027-02-20T23:59:00+05:30",
      "venue": "Raj Mahal Palace",
      "address": "Sardar Patel Marg, C-Scheme, Jaipur",
      "dress": "Royal traditional, maroon & gold"
    },
    {
      "name": "Reception",
      "img": "assets/photos/room-reception.jpg",
      "video": "assets/videos/room-reception.mp4",
      "start": "2027-02-21T20:00:00+05:30",
      "end": "2027-02-21T23:59:00+05:30",
      "venue": "Mubarak Mahal Courtyard, City Palace",
      "address": "Tulsi Marg, Gangori Bazaar, Jaipur",
      "dress": "Black tie or Indo-western"
    }
  ],
  "family": [
    {
      "role": "Grandparents",
      "names": "Smt. Sajjan Kanwar & Shri Bhawani Singh Rathore"
    },
    {
      "role": "Grandparents",
      "names": "Smt. Chandra Kanwar & Shri Narendra Singh Kachhwaha"
    },
    {
      "role": "Brother & Bhabhi",
      "names": "Abhimanyu & Devyani Rathore"
    },
    {
      "role": "Sister & Jijaji",
      "names": "Padmavati & Siddharth Bhati"
    },
    {
      "role": "Bua & Fufaji",
      "names": "Kiran & Jaswant Singh Shekhawat"
    },
    {
      "role": "The little ones",
      "names": "Ranveer, Myra & Advik"
    }
  ],
  "credits": [],
  "song": "assets/music/song.mp3"
};
```

### Section banners in the code (CSS/JS order)

1. COVER: the silk bow on the palace gates (video)
2. ambient petals + gold dust, fx canvas, music
3. THE PALACE: hero hall + a pinned walk through the rooms
4. SECTIONS after the walk
5. ===
6. art
7. build the page
8. FX canvas: sparkles and petal bursts
9. music
10. .ics
11. RSVP
12. countdown: each digit rolls over when it changes
13. reveal sections as they scroll in
14. open: the bow, the gates, the hall
15. shrink display text that would overflow (long names)
16. finale: fireworks over the palace + rose petals
17. build + run
18. Photo focus: an img entry may have focus: "65%" (or "65% 30%")
19. Song: CONFIG.song (an mp3 file) plays when the guest opens the invitation
20. RAJMAHAL (walk through the palace) — edit everything here, or let
21. THE WALK THROUGH THE PALACE

### Sections rendered by JavaScript (in source order)

1. id=palace class=static label="The celebrations"
2. id=palace label="The celebrations"
3. id=date class=sec label="Save the date"
4. id=story class=sec lt jaali label="Our story"
5. id=family class=sec jaali label="Family"
6. id=rsvp class=sec label="RSVP"
7. id=finale class=sec label="With love"

### Page sequence (from index.html, in order)

- **&lt;div> id="intro" aria-label="Invitation cover" role="dialog"**
- **&lt;main> id="main"**

**Buttons:** Tap to open · open without music · Music on or off

### Media files

assets/music/song.mp3, assets/photos/cover-loop.jpg, assets/photos/hero-loop.jpg, assets/photos/opening.jpg, assets/photos/room-haldi.jpg, assets/photos/room-mehndi.jpg, assets/photos/room-reception.jpg, assets/photos/room-sangeet.jpg, assets/photos/room-wedding.jpg, assets/photos/story-1.jpg, assets/photos/story-2.jpg, assets/photos/story-3.jpg, assets/videos/cover-loop.mp4, assets/videos/hero-loop.mp4, assets/videos/opening.mp4, assets/videos/room-haldi.mp4, assets/videos/room-mehndi.mp4, assets/videos/room-reception.mp4, assets/videos/room-sangeet.mp4, assets/videos/room-wedding.mp4
