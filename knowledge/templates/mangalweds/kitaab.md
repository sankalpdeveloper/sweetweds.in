# kitaab

| | |
|---|---|
| Occasion | Wedding |
| Theme | Book: pop-up palace, pull-cord curtain, wax seal |
| Opening | Closed book opens |
| Came from | Mangal Weds (`/mangalweds/demo/kitaab`) |
| Build pattern | E · one self-contained index.html: inline CSS + JS + `const CONFIG = {…}` |
| RSVP | WhatsApp |
| Music | song file |
| On home page | no |
| URL | `/templates/mangalweds/kitaab/` (old `/templates/kitaab/` redirects here) |
| Folder | `public/templates/mangalweds/kitaab/` |

## The guest's journey, step by step

1. Cover: the closed book — "Tap to open the book" (or open without music)
2. Hero: pop-up palace + parchment scroll with names, date, city
3. Pull-cord curtain: pull the tassel → the curtain opens on the invitation
4. Chapters: one book per celebration hanging on a gold thread (pages open)
5. Countdown (rolling digits) + Save the date
6. Families on ivory paper
7. RSVP: envelope sealed with wax, then WhatsApp opens
8. Finale: the palace at sunset

---

## Extracted reference

_Generated from the template's files: page sections and their code comments in order, the content/config the family edits, and the media list._


- **Page title:** Kabir & Naina · Wedding Invitation
- **Description:** You are invited to celebrate the wedding of Kabir & Naina — 12 March 2027, Udaipur.
- **Build pattern:** E · single self-contained index.html (inline CSS + JS) + assets/ media
- **Code size:** index.html 1304 lines (inline JS ~820, inline CSS ~448); JS files: none
- **Fonts:** Cinzel, Cormorant+Garamond, Great+Vibes, Jost, Tiro+Devanagari+Hindi
- **Features detected:** Tap-to-open gate, Envelope / card opening, Doors / curtain opening, Countdown timer, Love story / journey, Couple / family section, RSVP form, Add to calendar (.ics), Map / directions, Background music + toggle, Personal guest name (?to= / ?guest=), Particles (petals/sparkles/diyas), Reveal-on-scroll, Dress code, Share / WhatsApp, Language: Hindi/Devanagari

### What the family edits (inline const CONFIG in index.html)

```js
const CONFIG = {
  "hero": {
    "img": "assets/photos/book-closed.jpg",
    "alt": "A maroon velvet wedding book with a gold peacock on a carved wooden table"
  },
  "groom": {
    "name": "Kabir",
    "parents": "Son of Smt. Radhika & Shri Anil Rathore"
  },
  "bride": {
    "name": "Naina",
    "parents": "Daughter of Smt. Kavita & Shri Suresh Shekhawat"
  },
  "weddingDate": "2027-03-12T19:00:00+05:30",
  "rsvpBy": "Kindly reply by 10 February 2027",
  "whatsapp": "",
  "to": {
    "city": "Udaipur"
  },
  "events": [
    {
      "name": "Mehndi",
      "img": "assets/photos/chapter-mehndi.jpg",
      "start": "2027-03-10T16:00:00+05:30",
      "end": "2027-03-10T20:00:00+05:30",
      "venue": "Garden Courtyard, Jagat Niwas Palace",
      "address": "23-25 Lal Ghat, Udaipur",
      "dress": "Greens, florals & mirror work"
    },
    {
      "name": "Haldi",
      "img": "assets/photos/chapter-haldi.jpg",
      "start": "2027-03-11T10:00:00+05:30",
      "end": "2027-03-11T13:00:00+05:30",
      "venue": "Poolside Terrace, Chunda Palace",
      "address": "Sitamata Road, Ambamata, Udaipur",
      "dress": "Yellow & white"
    },
    {
      "name": "Sangeet",
      "img": "assets/photos/chapter-sangeet.jpg",
      "start": "2027-03-11T19:30:00+05:30",
      "end": "2027-03-11T23:59:00+05:30",
      "venue": "Durbar Hall, Fateh Prakash Palace",
      "address": "City Palace Complex, Udaipur",
      "dress": "Jewel tones & sparkle"
    },
    {
      "name": "Wedding",
      "img": "assets/photos/chapter-wedding.jpg",
      "start": "2027-03-12T19:00:00+05:30",
      "end": "2027-03-12T23:59:00+05:30",
      "venue": "Lakeside Lawns, The Leela Palace",
      "address": "Lake Pichola, Udaipur",
      "dress": "Traditional: maroon, red & gold"
    },
    {
      "name": "Reception",
      "img": "assets/photos/chapter-reception.jpg",
      "start": "2027-03-13T20:00:00+05:30",
      "end": "2027-03-13T23:59:00+05:30",
      "venue": "Jag Mandir Island Palace",
      "address": "Lake Pichola, Udaipur (boats from Rameshwar Ghat)",
      "dress": "Indo-western or black tie"
    }
  ],
  "family": [
    {
      "role": "Grandparents",
      "names": "Smt. Kamla & Shri Bhanwar Singh Rathore"
    },
    {
      "role": "Grandparents",
      "names": "Smt. Sushila & Shri Mahendra Shekhawat"
    },
    {
      "role": "Brother & Bhabhi",
      "names": "Arjun & Meera Rathore"
    },
    {
      "role": "Sister & Jijaji",
      "names": "Tara & Vikram Chauhan"
    },
    {
      "role": "Mama & Mami",
      "names": "Rajendra & Sunita Bhati"
    },
    {
      "role": "The little ones",
      "names": "Ishaan, Myra & Reyansh"
    }
  ],
  "credits": [],
  "song": "assets/music/song.mp3"
};
```

### Section banners in the code (CSS/JS order)

1. a picture that fills its scene like object-fit:cover; .vw is the part you can see
2. 1. COVER: the closed book
3. ambient petals, fx canvas, music
4. 2. HERO: the pop-up palace + the parchment scroll
5. 3. THE PULL-CORD CURTAIN
6. shared section look
7. 4. THE CHAPTERS: one book per celebration, each hanging on a gold thread
8. 5. COUNTDOWN
9. 6. FAMILIES (ivory paper)
10. 7. RSVP + wax seal
11. 8. FINALE: the palace at sunset
12. ===
13. ornaments
14. 1. the cover: the closed book
15. build the page
16. FX canvas: petals and gold sparks
17. music
18. .ics
19. RSVP: the envelope is sealed with wax, then WhatsApp opens
20. countdown: each digit rolls over when it changes
21. reveal sections as they scroll in
22. guest interactions
23. shrink display text that would overflow (long names)
24. build + run
25. Photo focus: an img entry may have focus: "65%" (or "65% 30%")
26. Song: CONFIG.song (an mp3 file) plays when the guest opens the invitation
27. SHAADI KI KITAAB — edit everything here, or let build.js replace the block
28. THE PULL-CORD CURTAIN
29. THE CHAPTERS: each celebration is a closed book on a gold thread. Its
30. OPENING: the book opens by itself (opening.mp4 plays over the cover,

### Sections rendered by JavaScript (in source order)

1. id=hero label="${esc(G)} and ${esc(B)}"
2. id=curtain label="The invitation"
3. id=chapters label="Our celebrations"
4. id=date class=sec label="Counting down"
5. id=family class=sec paper label="Family"
6. id=rsvp class=sec label="RSVP"
7. id=finale label="With love"

### Page sequence (from index.html, in order)

- **&lt;div> id="intro" aria-label="Invitation cover" role="dialog"**
- **&lt;main> id="main"**

**Buttons:** Music on or off

### Media files

assets/music/song.mp3, assets/photos/book-closed.jpg, assets/photos/book-open.jpg, assets/photos/chapter-haldi.jpg, assets/photos/chapter-mehndi.jpg, assets/photos/chapter-reception.jpg, assets/photos/chapter-sangeet.jpg, assets/photos/chapter-wedding.jpg, assets/photos/curtain.jpg, assets/photos/opening-end.jpg, assets/photos/opening-start.jpg, assets/photos/stage.jpg, assets/photos/sunset.jpg, assets/video/hero-loop.mp4, assets/video/opening.mp4
