# safarnama

| | |
|---|---|
| Occasion | Wedding |
| Theme | Jungle safari journey: tiger, misty hills, lake lanterns |
| Opening | Two leafy curtains part |
| Came from | Mangal Weds (`/mangalweds/demo/safarnama`) |
| Build pattern | E · one self-contained index.html: inline CSS + JS + `const CONFIG = {…}` |
| RSVP | WhatsApp |
| Music | song file |
| On home page | no |
| URL | `/templates/mangalweds/safarnama/` (old `/templates/safarnama/` redirects here) |
| Folder | `public/templates/mangalweds/safarnama/` |

## The guest's journey, step by step

1. Cover: two leafy curtains on white paper part (the jungle opens)
2. Hello: names & date on misty hills — a tiger walks in, birds cross
3. (optional) Scratch-to-reveal date
4. Invitation
5. One painted chapter per ceremony
6. Countdown band
7. Families
8. Travel & stay
9. RSVP → WhatsApp
10. Closing: lanterns over the lake

**Notes:** Optional photo story (CONFIG.gallery).

---

## Extracted reference

_Generated from the template's files: page sections and their code comments in order, the content/config the family edits, and the media list._


- **Page title:** Kabir & Meher · Wedding Invitation
- **Description:** You are invited to celebrate the wedding of Kabir & Meher — 13 March 2027, Kasauli, Himachal Pradesh.
- **Build pattern:** E · single self-contained index.html (inline CSS + JS) + assets/ media
- **Code size:** index.html 1267 lines (inline JS ~812, inline CSS ~417); JS files: none
- **Fonts:** Cormorant+Garamond, Hind+Vadodara, Jost, Tiro+Devanagari+Hindi
- **Features detected:** Tap-to-open gate, Scratch-to-reveal, Countdown timer, Event schedule / timeline, Photo gallery / carousel, Love story / journey, Couple / family section, RSVP form, Add to calendar (.ics), Map / directions, Background music + toggle, Personal guest name (?to= / ?guest=), Particles (petals/sparkles/diyas), Reveal-on-scroll, Dress code, Share / WhatsApp, Language: Hindi/Devanagari, Language: Gujarati

### What the family edits (inline const CONFIG in index.html)

```js
const CONFIG = {
  "hero": {
    "img": "assets/photos/02-hills-jungle.jpg",
    "alt": "A watercolour stone path winding up green hills towards misty mountains"
  },
  "groom": {
    "name": "Kabir",
    "parents": "Son of Smt. Nandini & Shri Rajeev Malhotra"
  },
  "bride": {
    "name": "Meher",
    "parents": "Daughter of Smt. Kavita & Shri Anil Kapoor"
  },
  "weddingDate": "2027-03-13T19:30:00+05:30",
  "to": {
    "city": "Kasauli, Himachal Pradesh",
    "venue": "The Cedar Ridge Resort"
  },
  "hashtag": "#KabirMeherKaSafar",
  "couple": {
    "img": "assets/photos/couple-main.webp"
  },
  "coupleStyle": "painted",
  "rsvpBy": "Kindly reply by 10 February 2027",
  "whatsapp": "",
  "events": [
    {
      "name": "Tilak Ceremony",
      "scene": {
        "img": "assets/photos/04-tilak.jpg"
      },
      "couple": {
        "img": "assets/photos/couple-tilak.webp"
      },
      "start": "2027-03-11T11:00:00+05:30",
      "end": "2027-03-11T14:00:00+05:30",
      "venue": "The Chhatri Lawn, Cedar Ridge",
      "address": "Upper Mall, Kasauli, Himachal Pradesh",
      "dress": "Ivory, black & soft peach"
    },
    {
      "name": "Haldi",
      "scene": {
        "img": "assets/photos/05-haldi.jpg"
      },
      "couple": {
        "img": "assets/photos/couple-haldi.webp"
      },
      "start": "2027-03-12T10:00:00+05:30",
      "end": "2027-03-12T13:00:00+05:30",
      "venue": "The Marigold Courtyard",
      "address": "Cedar Ridge Resort, Kasauli",
      "dress": "Yellow, mustard & white"
    },
    {
      "name": "Mehndi",
      "scene": {
        "img": "assets/photos/06-mehndi.jpg"
      },
      "couple": {
        "img": "assets/photos/couple-mehndi.webp"
      },
      "start": "2027-03-12T16:00:00+05:30",
      "end": "2027-03-12T19:00:00+05:30",
      "venue": "The Mango Orchard",
      "address": "Cedar Ridge Resort, Kasauli",
      "dress": "Greens, pinks & florals"
    },
    {
      "name": "Sangeet",
      "scene": {
        "img": "assets/photos/07-sangeet.jpg"
      },
      "couple": {
        "img": "assets/photos/couple-sangeet.webp"
      },
      "start": "2027-03-12T20:00:00+05:30",
      "end": "2027-03-12T23:30:00+05:30",
      "venue": "The Starlight Pavilion",
      "address": "Cedar Ridge Resort, Kasauli",
      "dress": "Jewel tones & sparkle"
    },
    {
      "name": "The Wedding",
      "scene": {
        "img": "assets/photos/08-wedding.jpg"
      },
      "couple": {
        "img": "assets/photos/couple-wedding.webp"
      },
      "start": "2027-03-13T19:30:00+05:30",
      "end": "2027-03-13T23:30:00+05:30",
      "venue": "The Sunset Mandap",
      "address": "Cedar Ridge Resort, Kasauli",
      "dress": "Traditional: reds, golds & ivory"
    },
    {
      "name": "Reception",
      "scene": {
        "img": "assets/photos/09-reception.jpg"
      },
      "couple": {
        "img": "assets/photos/couple-reception.webp"
      },
      "start": "2027-03-14T19:30:00+05:30",
      "end": "2027-03-14T23:30:00+05:30",
      "venue": "The Garden Terrace",
      "address": "Cedar Ridge Resort, Kasauli",
      "dress": "Evening wear: pastels & navy"
    }
  ],
  "family": [
    {
      "side": "groom",
      "role": "Grandparents",
      "names": "Smt. Sushila & Shri Prem Malhotra"
    },
    {
      "side": "groom",
      "role": "Sister & Jijaji",
      "names": "Ananya & Rohan Sethi"
    },
    {
      "side": "groom",
      "role": "Chacha & Chachi",
      "names": "Vikram & Ritu Malhotra"
    },
    {
      "side": "bride",
      "role": "Grandparents",
      "names": "Smt. Kamla & Shri Devendra Kapoor"
    },
    {
      "side": "bride",
      "role": "Brother & Bhabhi",
      "names": "Arjun & Tara Kapoor"
    },
    {
      "side": "bride",
      "role": "Mama & Mami",
      "names": "Sameer & Neha Khanna"
    }
  ],
  "travel": [
    {
      "title": "By air",
      "text": "Chandigarh airport is about 65 km away. Tell us your flight and a cab will be waiting."
    },
    {
      "title": "By train",
      "text": "Kalka station is 40 km away, or ride the little toy train up to Dharampur."
    },
    {
      "title": "Stay",
      "text": "Rooms for every guest are booked at Cedar Ridge from 11 to 14 March. Evenings are cool, so bring a shawl."
    }
  ],
  "credits": [],
  "song": "assets/music/song.m4a"
};
```

### Section banners in the code (CSS/JS order)

1. shared bits
2. 1. the opening: two leafy curtains on white paper
3. 2. names & date on the misty hills
4. pages whose picture sits at the bottom and the text flows above it (invitation, travel)
5. 4. one painted chapter per ceremony
6. 5. countdown band
7. 6. families
8. 7. travel & stay
9. 8. RSVP
10. 9. closing: lanterns over the lake
11. optional: scratch-to-reveal date + photo story (CONFIG.scratch, CONFIG.gallery)
12. ===
13. small drawings
14. 1. the cover
15. build the page
16. music
17. .ics
18. RSVP → WhatsApp
19. countdown (days · hours · minutes · seconds)
20. scratch card + photo story
21. reveal sections as they come into view
22. gentle parallax + the reading line at the top
23. only paint the scenes near the screen: each section remembers its real height
24. open: the jungle parts; on the hills the tiger walks in, birds cross, the names and the couple appear
25. shrink display text that would overflow (long names)
26. Photo focus: an img entry may have focus: "65%" (or "65% 30%")
27. Song: CONFIG.song (an mp3 file) plays when the guest opens the invitation
28. SAFARNAMA (सफ़रनामा) — a watercolour storybook. Edit everything here, or let

### Sections rendered by JavaScript (in source order)

1. id=hello class=ch-hello label="${esc(G)} and ${esc(B)}"
2. id=reveal class=${SCRATCH ? '' : 'won'} label="Save the date"
3. id=invite class=page label="Invitation"
4. id=ev${i} class=ch${sc.dark ? ' dark' : ''}${e.smallTitle === true label="${esc(e.name)}"
5. id=count label="Countdown"
6. id=family class=sec label="Family"
7. id=travel class=page label="Travel and stay"
8. id=rsvp class=sec label="RSVP"
9. id=closing label="Thank you"

### Page sequence (from index.html, in order)

- **&lt;div> id="intro" aria-label="Invitation cover" role="dialog"**
- **&lt;main> id="main"**

**Buttons:** Music on or off

### Media files

assets/music/song.m4a, assets/photos/02-hills-jungle.jpg, assets/photos/03-invitation.jpg, assets/photos/04-tilak.jpg, assets/photos/05-haldi.jpg, assets/photos/06-mehndi.jpg, assets/photos/07-sangeet.jpg, assets/photos/08-wedding.jpg, assets/photos/09-reception.jpg, assets/photos/10-travel.jpg, assets/photos/11-closing.jpg, assets/photos/couple-haldi.webp, assets/photos/couple-main.webp, assets/photos/couple-mehndi.webp, assets/photos/couple-reception.webp, assets/photos/couple-sangeet.webp, assets/photos/couple-tilak.webp, assets/photos/couple-wedding.webp, assets/photos/jungle-left.webp, assets/photos/jungle-right.webp, assets/photos/jungle-top.webp
