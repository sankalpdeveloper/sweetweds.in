# grihapravesh

| | |
|---|---|
| Occasion | House warming |
| Theme | Grah Pravesh: gate, marigolds, temple bell |
| Opening | Painted doors open |
| Came from | Mangal Weds (`/mangalweds/demo/grihapravesh`) |
| Build pattern | E · one self-contained index.html: inline CSS + JS + `const CONFIG = {…}` |
| RSVP | WhatsApp |
| Music | synthesised |
| On home page | no |
| URL | `/templates/mangalweds/grihapravesh/` (old `/templates/grihapravesh/` redirects here) |
| Folder | `public/templates/mangalweds/grihapravesh/` |

## The guest's journey, step by step

1. Gate: painted doors open
2. Welcome
3. Invitation
4. Muhurat + countdown
5. Programme
6. The home (address + map)
7. Family
8. RSVP → WhatsApp
9. Closing

**Notes:** Music: tanpura drone, temple bell and bansuri synthesised; optional photo+film mode.

---

## Extracted reference

_Generated from the template's files: page sections and their code comments in order, the content/config the family edits, and the media list._


- **Page title:** Sharma Family · Grah Pravesh
- **Description:** You are invited to the Grah Pravesh of our new home — 14 February 2027. With love, Sharma Family.
- **Build pattern:** E · single self-contained index.html (inline CSS + JS) + assets/ media
- **Code size:** index.html 1071 lines (inline JS ~420, inline CSS ~379); JS files: none
- **Fonts:** Jost, Marcellus, Tiro+Devanagari+Hindi
- **Features detected:** Opening film (video intro), Doors / curtain opening, Countdown timer, Event schedule / timeline, Couple / family section, RSVP form, Wishes / guestbook, Add to calendar (.ics), Map / directions, Personal guest name (?to= / ?guest=), Particles (petals/sparkles/diyas), Reveal-on-scroll, Share / WhatsApp, Language: Hindi/Devanagari

### What the family edits (inline const CONFIG in index.html)

```js
const CONFIG = {
  "occasion": "Grah Pravesh",
  "family": "Sharma Family",
  "hosts": "Rohit & Ananya Sharma",
  "ganesh": "॥ श्री गणेशाय नमः ॥",
  "titleHi": "गृह प्रवेश",
  "blessing": "With the blessings of Shri Ganesh and our elders",
  "eventDate": "2027-02-14T10:30:00+05:30",
  "message": "Our dream of a home of our own has come true. A house becomes a home only with the blessings of family and friends, so please join us for the puja and walk through our door with your love.",
  "home": {
    "name": "Shubh Niwas",
    "nameHi": "शुभ निवास",
    "address": "B-204, Green Park Residency,\nNear City Mall, Vastrapur, Ahmedabad",
    "map": ""
  },
  "events": [
    {
      "name": "Ganesh Pujan & Vastu Shanti",
      "hindi": "गणेश पूजन",
      "icon": "kalash",
      "start": "2027-02-14T09:00:00+05:30",
      "note": "Prayers to bless the new home"
    },
    {
      "name": "Grah Pravesh",
      "hindi": "गृह प्रवेश",
      "icon": "door",
      "start": "2027-02-14T10:30:00+05:30",
      "note": "The family steps in for the first time"
    },
    {
      "name": "Satyanarayan Katha",
      "hindi": "सत्यनारायण कथा",
      "icon": "diya",
      "start": "2027-02-14T11:30:00+05:30",
      "note": "Katha, aarti and prasad"
    },
    {
      "name": "Bhojan Prasad",
      "hindi": "भोजन",
      "icon": "thali",
      "start": "2027-02-14T13:00:00+05:30",
      "note": "Lunch with family and friends"
    }
  ],
  "relatives": [
    {
      "role": "Blessings",
      "names": "Smt. Kamla Devi & Shri Ramesh Chandra Sharma"
    },
    {
      "role": "Warm welcome",
      "names": "Rohit & Ananya Sharma, with little Aarav"
    },
    {
      "role": "Eagerly waiting",
      "names": "Sharma, Gupta & Agarwal families"
    }
  ],
  "closing": {
    "title": "A house becomes a home with you",
    "text": "Your presence and blessings will make our new beginning complete."
  },
  "rsvpBy": "Kindly let us know by 7 February 2027",
  "whatsapp": "",
  "contact": "+91 98765 43210",
  "film": {
    "video": "assets/film/door-open.mp4",
    "poster": "assets/film/door-open.jpg"
  },
  "pujaImg": "assets/photos/puja.jpg",
  "milkVideo": "assets/film/milk.mp4",
  "homeImg": "assets/film/door-open.jpg",
  "muhuratImg": "assets/film/courtyard.jpg",
  "rsvpImg": "assets/photos/puja.jpg",
  "closingImg": "assets/film/door-end.jpg",
  "credits": []
};
```

### Section banners in the code (CSS/JS order)

1. THE GATE
2. THE PAGE
3. photo + film mode (when CONFIG.film has video + poster)
4. richer sections
5. ===
6. fill in the text
7. the gate's painted pieces
8. photos & films
9. reveal on scroll
10. countdown
11. save to calendar (.ics)
12. RSVP on WhatsApp
13. falling marigold & rose petals
14. music: tanpura drone, temple bell and a gentle bansuri tune (made live, no file needed)
15. open the doors
16. Song: if CONFIG.song is set (an mp3 file), it plays instead of the built-in tune
17. Each customer's details replace the CONFIG below (from their wedding.json),

### Page sequence (from index.html, in order)

- 💬 ============== GATE ==============
- **&lt;div> id="intro" aria-label="Invitation cover" role="dialog"**
  - H1: Grah Pravesh
- 💬 ============== PAGE ==============
- **&lt;main> id="main"**
  - **&lt;section> id="welcome" class="sec"**
      - H2: Grah Pravesh
  - **&lt;section> id="invite" class="sec bg-pattern"**
      - H2: Come bless our homeआपका स्वागत है
  - **&lt;section> id="muhurat" class="sec"**
      - H2: Shubh Muhuratशुभ मुहूर्त
  - **&lt;section> id="programme" class="sec"**
      - H2: Puja Programmeकार्यक्रम
  - **&lt;section> id="home" class="sec"**
      - H2: Our New Homeहमारा नया घर
  - **&lt;section> id="family" class="sec"**
      - H2: Our Familyपरिवार
  - **&lt;section> id="rsvp" class="sec"**
      - H2: Will you come?आपकी प्रतीक्षा रहेगी
      - H3: Thank you!
  - **&lt;section> id="closing" class="sec"**
      - H2: A house becomes a home with you

**Buttons:** Ring & enter · Enter without music · Skip · Add to calendar · Fewer guests · More guests · Send on WhatsApp · Edit reply · Music on or off

### Media files

assets/film/courtyard.jpg, assets/film/door-end.jpg, assets/film/door-open.jpg, assets/film/door-open.mp4, assets/film/milk.mp4, assets/photos/puja.jpg
