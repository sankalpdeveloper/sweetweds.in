# storybook

| | |
|---|---|
| Occasion | Wedding |
| Theme | Illustrated storybook: ink, quill, pop-up |
| Opening | Painted doors in a marble jharokha |
| Came from | Mangal Weds (`/mangalweds/demo/storybook`) |
| Build pattern | E · one self-contained index.html: inline CSS + JS + `const CONFIG = {…}` |
| RSVP | WhatsApp |
| Music | song file + synthesised |
| On home page | no |
| URL | `/templates/mangalweds/storybook/` (old `/templates/storybook/` redirects here) |
| Folder | `public/templates/mangalweds/storybook/` |

## The guest's journey, step by step

1. Cover: painted doors in a marble jharokha, wax seal
2. Couple
3. Invocation (kalash)
4. Story: one vignette scene per memory
5. Journey: lake, boats, a walking elephant
6. Events: one themed scene each with an action button (e.g. Haldi splash)
7. Countdown
8. Family
9. RSVP
10. Closing

**Notes:** Scene-book layout; page turns, handwriting with a quill; tanpura + santoor synthesised.

---

## Extracted reference

_Generated from the template's files: page sections and their code comments in order, the content/config the family edits, and the media list._


- **Page title:** Kabir & Aarohi · Wedding Invitation
- **Description:** You are invited to celebrate the wedding of Kabir & Aarohi — 27 November 2027, Udaipur.
- **Build pattern:** E · single self-contained index.html (inline CSS + JS) + assets/ media
- **Code size:** index.html 2094 lines (inline JS ~1537, inline CSS ~483); JS files: none
- **Fonts:** Cinzel, Cormorant+Garamond, Dancing+Script, Jost, Rozha+One, Tiro+Devanagari+Hindi
- **Features detected:** Doors / curtain opening, Countdown timer, Event schedule / timeline, Love story / journey, Couple / family section, RSVP form, Add to calendar (.ics), Map / directions, Background music + toggle, Personal guest name (?to= / ?guest=), Particles (petals/sparkles/diyas), Reveal-on-scroll, Dress code, Share / WhatsApp, Language: Hindi/Devanagari

### What the family edits (inline const CONFIG in index.html)

```js
const CONFIG = {
  "hero": {
    "img": "",
    "focus": "50%",
    "alt": "A lake palace at golden hour"
  },
  "groom": {
    "name": "Kabir",
    "parents": "Son of Smt. Ritu & Shri Alok Mehta"
  },
  "bride": {
    "name": "Aarohi",
    "parents": "Daughter of Smt. Nandini & Shri Rajeev Sharma"
  },
  "weddingDate": "2027-11-27T18:30:00+05:30",
  "rsvpBy": "Kindly reply by 25 October 2027",
  "whatsapp": "",
  "invocation": "With the blessings of Lord Ganesha and the love of our grandparents",
  "hosts": "The Mehta & Sharma families",
  "from": {
    "code": "BOM",
    "city": "Mumbai",
    "date": "24 Nov",
    "img": "",
    "note": "The baraat sets out"
  },
  "to": {
    "code": "UDR",
    "city": "Udaipur",
    "date": "25 to 28 Nov",
    "img": "",
    "note": "Four days of celebration"
  },
  "story": [
    {
      "tag": "2021 · The first chai",
      "title": "A rainy afternoon",
      "text": "A power cut at a Pune bookshop, two strangers and one shared table by the window. The rain lasted an hour; the conversation never really stopped.",
      "img": ""
    },
    {
      "tag": "2023 · Across the sky",
      "title": "Kites over Jaipur",
      "text": "Her first Makar Sankranti in his hometown. He lost every kite battle that day, and decided he did not mind losing to her.",
      "img": ""
    },
    {
      "tag": "2026 · The question",
      "title": "A ring on a lotus",
      "text": "A quiet boat on Lake Pichola, a single lotus and a very small box. She said yes before the boatman finished his song.",
      "img": ""
    }
  ],
  "events": [
    {
      "name": "Mehndi",
      "theme": "mehndi",
      "img": "",
      "start": "2027-11-25T16:00:00+05:30",
      "end": "2027-11-25T20:00:00+05:30",
      "venue": "Shiv Niwas Palace",
      "address": "City Palace Complex, Udaipur",
      "dress": "Pinks, greens & florals"
    },
    {
      "name": "Haldi",
      "theme": "haldi",
      "img": "",
      "start": "2027-11-26T10:00:00+05:30",
      "end": "2027-11-26T13:00:00+05:30",
      "venue": "Trident Udaipur",
      "address": "Haridasji Ki Magri, Mulla Talai, Udaipur",
      "dress": "Yellow & white, ready to get messy"
    },
    {
      "name": "Sangeet",
      "theme": "sangeet",
      "img": "",
      "start": "2027-11-26T19:30:00+05:30",
      "end": "2027-11-26T23:30:00+05:30",
      "venue": "Fateh Prakash Palace",
      "address": "City Palace Complex, Udaipur",
      "dress": "Sequins & sparkle"
    },
    {
      "name": "Wedding",
      "theme": "wedding",
      "img": "",
      "start": "2027-11-27T18:30:00+05:30",
      "end": "2027-11-27T23:59:00+05:30",
      "venue": "Jagmandir Island Palace",
      "address": "Lake Pichola, Udaipur",
      "dress": "Traditional finery"
    },
    {
      "name": "Reception",
      "theme": "reception",
      "img": "",
      "start": "2027-11-28T19:30:00+05:30",
      "end": "2027-11-28T23:30:00+05:30",
      "venue": "The Leela Palace Udaipur",
      "address": "Lake Pichola, Udaipur",
      "dress": "Black tie or Indo-western"
    }
  ],
  "family": [
    {
      "role": "Grandparents",
      "names": "Smt. Shanta & Shri Devendra Mehta"
    },
    {
      "role": "Grandparents",
      "names": "Smt. Kusum & Shri Harish Sharma"
    },
    {
      "role": "Brother & Bhabhi",
      "names": "Arjun & Ishita Mehta"
    },
    {
      "role": "Sister",
      "names": "Meher Sharma"
    }
  ],
  "credits": [],
  "song": "assets/music/song.mp3"
};
```

### Section banners in the code (CSS/JS order)

1. scenes
2. cover
3. HUD
4. couple
5. invocation
6. story
7. journey
8. haldi card + splash
9. countdown
10. family
11. rsvp
12. closing
13. ===
14. tiny SVG toolkit
15. the cover: painted doors in a marble jharokha
16. scene art
17. story vignettes (300 x 360, inside an arched frame)
18. journey landscape: lake, boats and a walking elephant with a howdah
19. more scene art
20. populate
21. FX canvas: petals, powder and sparkles
22. Music (synthesised: a tanpura drone with santoor-like plucks)
23. interactive touches
24. .ics
25. RSVP
26. scenes, progress and autoplay
27. open the doors
28. shrink display text that would overflow (long names)
29. finale
30. Song: if CONFIG.song is set (an mp3 file), it plays instead of the built-in tune
31. STORYBOOK MOTION: turning pages, pop-up layers, ink and quill.
32. EDIT EVERYTHING HERE: names, dates, events, story, family, RSVP, photos.
33. STORYBOOK MOTION: page turns, handwriting, counting years, the ribbon.

### Sections rendered by JavaScript (in source order)

1. id=sc-couple class=scene s-couple label="${esc(G)} and ${esc(B)}"
2. class=scene s-inv label="Invitation"
3. class=scene s-story${has ? ' has-img' : ''} label="${esc(s.title)}"
4. class=scene s-journey label="The journey"
5. class=scene ev th-${th} label="${esc(e.name)}"
6. class=scene s-count label="Countdown"
7. class=scene s-family tall label="Family"
8. id=rsvp class=scene s-rsvp tall label="RSVP"
9. id=closing class=scene s-close label="Thank you"

### Page sequence (from index.html, in order)

- **&lt;div> id="cover" aria-label="Invitation cover" role="dialog"**
- **&lt;div> id="doorL" class="door l"**
- **&lt;div> id="doorR" class="door r"**
- **&lt;main> id="book"**

**Buttons:** Open with music · open without music · Pause autoplay · Music on or off

### Media files

assets/music/song.mp3
