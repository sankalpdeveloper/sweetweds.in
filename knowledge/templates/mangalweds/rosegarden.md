# rosegarden

| | |
|---|---|
| Occasion | Wedding |
| Theme | Rose arbour garden |
| Opening | Garden gate opens |
| Came from | Mangal Weds (`/mangalweds/demo/rosegarden`) |
| Build pattern | E · one self-contained index.html: inline CSS + JS + `const CONFIG = {…}` |
| RSVP | WhatsApp |
| Music | song file |
| On home page | no |
| URL | `/templates/mangalweds/rosegarden/` (old `/templates/rosegarden/` redirects here) |
| Folder | `public/templates/mangalweds/rosegarden/` |

## The guest's journey, step by step

1. Gate: the rose arbour opens
2. Hero / invitation
3. The couple
4. Save the date
5. Celebrations (event icons)
6. Our story
7. Family
8. RSVP
9. Closing: pavilion + shower of petals

---

## Extracted reference

_Generated from the template's files: page sections and their code comments in order, the content/config the family edits, and the media list._


- **Page title:** Vihaan & Roohi · Wedding Invitation
- **Description:** You are invited to celebrate the wedding of Vihaan & Roohi — 21 February 2027, Chandigarh.
- **Build pattern:** E · single self-contained index.html (inline CSS + JS) + assets/ media
- **Code size:** index.html 1231 lines (inline JS ~889, inline CSS ~283); JS files: none
- **Fonts:** Cormorant+Garamond, Jost, Pinyon+Script, Tiro+Devanagari+Hindi
- **Features detected:** Tap-to-open gate, Doors / curtain opening, Countdown timer, Event schedule / timeline, Love story / journey, Couple / family section, RSVP form, Add to calendar (.ics), Map / directions, Background music + toggle, Personal guest name (?to= / ?guest=), Particles (petals/sparkles/diyas), Reveal-on-scroll, Dress code, Share / WhatsApp, Language: Hindi/Devanagari

### What the family edits (inline const CONFIG in index.html)

```js
const CONFIG = {
  "hero": {
    "img": "",
    "alt": "A rose-covered garden arbour"
  },
  "groom": {
    "name": "Vihaan",
    "parents": "Son of Smt. Neeru & Shri Rajesh Bhalla"
  },
  "bride": {
    "name": "Roohi",
    "parents": "Daughter of Smt. Alka & Shri Vinod Sood"
  },
  "weddingDate": "2027-02-21T19:30:00+05:30",
  "rsvpBy": "Kindly reply by 25 January 2027",
  "whatsapp": "",
  "mantra": "॥ श्री गणेशाय नमः ॥",
  "invocation": "With the blessings of Shri Ganesh and the love of our elders",
  "hosts": "The Bhalla & Sood families",
  "from": {
    "code": "LUH",
    "city": "Ludhiana",
    "date": "18 Feb",
    "img": "",
    "note": "The baraat gets ready"
  },
  "to": {
    "code": "IXC",
    "city": "Chandigarh",
    "date": "19 to 22 Feb",
    "img": "",
    "note": "Four days among the roses"
  },
  "story": [
    {
      "tag": "2019 · Sector 16",
      "title": "A wrong turn at the Rose Garden",
      "text": "She was photographing roses for a college project. He was lost, looking for the gate. She pointed the way, and he somehow walked the other way, right beside her.",
      "img": ""
    },
    {
      "tag": "2022 · Two cities",
      "title": "Pressed roses by post",
      "text": "Work took Vihaan to Bengaluru. Every month a pressed rose reached Chandigarh with a short note, and every night a phone call ran far too long.",
      "img": ""
    },
    {
      "tag": "2026 · Back to the garden",
      "title": "The same bench",
      "text": "During the Rose Festival he led her back to the bench by the fountain and asked. She said yes before he could finish the question.",
      "img": ""
    }
  ],
  "events": [
    {
      "name": "Mehndi",
      "start": "2027-02-19T15:00:00+05:30",
      "end": "2027-02-19T19:00:00+05:30",
      "venue": "The Rose Lawn, Hotel Mountview",
      "address": "Sector 10, Chandigarh",
      "dress": "Greens, pinks & florals"
    },
    {
      "name": "Haldi",
      "start": "2027-02-20T10:00:00+05:30",
      "end": "2027-02-20T13:00:00+05:30",
      "venue": "The Sood family home",
      "address": "Sector 8-B, Chandigarh",
      "dress": "Yellow & white, ready to get messy"
    },
    {
      "name": "Sangeet",
      "start": "2027-02-20T19:30:00+05:30",
      "end": "2027-02-20T23:30:00+05:30",
      "venue": "JW Marriott Chandigarh",
      "address": "Plot 6, Sector 35-B, Chandigarh",
      "dress": "Sequins & sparkle"
    },
    {
      "name": "Wedding",
      "start": "2027-02-21T19:30:00+05:30",
      "end": "2027-02-21T23:59:00+05:30",
      "venue": "Forest Hill Golf & Country Club",
      "address": "Kansal, Chandigarh",
      "dress": "Traditional, in rose & ivory"
    },
    {
      "name": "Reception",
      "start": "2027-02-22T19:30:00+05:30",
      "end": "2027-02-22T23:30:00+05:30",
      "venue": "Taj Chandigarh",
      "address": "Block 9, Sector 17-A, Chandigarh",
      "dress": "Indo-western or black tie"
    }
  ],
  "family": [
    {
      "role": "Grandparents",
      "names": "Smt. Kamla & Shri Om Prakash Bhalla"
    },
    {
      "role": "Grandparents",
      "names": "Smt. Raj & Shri Krishan Lal Sood"
    },
    {
      "role": "Brother & Bhabhi",
      "names": "Dhruv & Nikita Bhalla"
    },
    {
      "role": "Sister",
      "names": "Tanvi Sood"
    },
    {
      "role": "Mama & Mami",
      "names": "Sanjay & Ritu Kapoor"
    },
    {
      "role": "The little ones",
      "names": "Aadya, Vivaan & Kiara"
    }
  ],
  "credits": [],
  "song": "assets/music/song.mp3"
};
```

### Section banners in the code (CSS/JS order)

1. motion helpers
2. GATE: the rose arbour
3. petals, fx, music
4. sections
5. ===
6. tiny SVG toolkit
7. people & dates
8. ART
9. the arbour (gate), drawn in a 400 x 860 stage
10. hero pieces
11. event icons, 64 x 64
12. pavilion for the closing
13. PAGE
14. rows that depend on the screen width
15. gate
16. drifting petals
17. FX canvas: petal bursts
18. music
19. .ics
20. RSVP
21. countdown
22. reveal sections as they scroll in
23. open the garden gate
24. shrink display text that would overflow (long names)
25. a shower of petals at the end
26. Photo focus: an img entry may have focus: "65%" (or "65% 30%")
27. Song: CONFIG.song (an mp3 file) plays when the guest opens the invitation
28. ROSE GARDEN — edit everything here, or let build.js replace the block

### Sections rendered by JavaScript (in source order)

1. id=hero label="Invitation"
2. id=couple class=lattice label="The couple"
3. id=date class=blushbg label="Save the date"
4. id=events class=lattice label="Celebrations"
5. id=story class=blushbg label="Our story"
6. id=family class=lattice label="Family"
7. id=rsvp class=blushbg label="RSVP"
8. id=closing label="With love"

### Page sequence (from index.html, in order)

- **&lt;div> id="gate" aria-label="Invitation cover" role="dialog"**
- **&lt;main> id="main"**

**Buttons:** Open the invitation · Step into the garden · open without music · Music on or off

### Media files

assets/music/song.mp3
