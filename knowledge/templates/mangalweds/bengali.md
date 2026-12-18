# bengali

| | |
|---|---|
| Occasion | Wedding |
| Theme | Bengali: paan leaves, alpana, shankha-pola |
| Opening | Paan leaves part |
| Came from | Mangal Weds (`/mangalweds/demo/bengali`) |
| Build pattern | E · one self-contained index.html: inline CSS + JS + `const CONFIG = {…}` |
| RSVP | WhatsApp |
| Music | song file + synthesised |
| On home page | no |
| URL | `/templates/mangalweds/bengali/` (old `/templates/bengali/` redirects here) |
| Folder | `public/templates/mangalweds/bengali/` |

## The guest's journey, step by step

1. Cover: the paan leaves part (alpana drawn)
2. Hero with tappable shankhas
3. Blessing (alpana draws itself) + couple
4. Countdown inside shankha-pola bangles
5. Story (thread)
6. Events
7. Journey (train)
8. Family
9. RSVP (→ WhatsApp)
10. Thanks: paan leaves close over the names and part again, petals fall, a gold line is written

**Notes:** Classic Mangal Weds skeleton: cover → hero → invitation/couple → countdown → story → events → journey → family → RSVP → thanks + footer, with a section nav, a progress bar, live-synthesised music (WebAudio, or CONFIG.song mp3), ambient canvas particles, .ics calendar and RSVP to WhatsApp. Music: esraj over a tanpura drone.

---

## Extracted reference

_Generated from the template's files: page sections and their code comments in order, the content/config the family edits, and the media list._


- **Page title:** Sayan & Riya · Wedding Invitation
- **Description:** You are invited to celebrate the wedding of Sayan & Riya — 12 February 2027, Kolkata.
- **Build pattern:** E · single self-contained index.html (inline CSS + JS) + assets/ media
- **Code size:** index.html 1803 lines (inline JS ~952, inline CSS ~611); JS files: none
- **Fonts:** Fraunces, Hind+Siliguri, Tiro+Bangla
- **Features detected:** Countdown timer, Event schedule / timeline, Love story / journey, Couple / family section, RSVP form, Wishes / guestbook, Add to calendar (.ics), Map / directions, Background music + toggle, Personal guest name (?to= / ?guest=), Particles (petals/sparkles/diyas), Scroll-driven animation (pinned/scrub), Reveal-on-scroll, Dress code, Share / WhatsApp, Language: Bengali

### What the family edits (inline const CONFIG in index.html)

```js
const CONFIG = {
  "hero": {
    "img": "assets/photos/hero-bridal-gachkouto.jpg",
    "focus": "47%",
    "alt": "A bride's hennaed hand holding a painted gachkouto, the Bengali wedding vermilion box"
  },
  "groom": {
    "name": "Sayan",
    "parents": "Son of Smt. Sutapa Chatterjee & Shri Debashis Chatterjee"
  },
  "bride": {
    "name": "Riya",
    "parents": "Daughter of Smt. Mousumi Banerjee & Shri Partha Banerjee"
  },
  "weddingDate": "2027-02-12T19:30:00+05:30",
  "rsvpBy": "Kindly let us know by 20 January 2027",
  "whatsapp": "",
  "from": {
    "code": "BHP",
    "city": "Shantiniketan",
    "date": "10 Feb",
    "img": "assets/photos/city-shantiniketan.jpg",
    "focus": "55%",
    "note": "Aiburobhaat at the bride's home"
  },
  "to": {
    "code": "HWH",
    "city": "Kolkata",
    "date": "12–14 Feb",
    "img": "assets/photos/city-kolkata.jpg",
    "focus": "100%",
    "note": "Gaye Holud, Biye & Bou Bhaat"
  },
  "story": [
    {
      "tag": "2019 · The first hello",
      "title": "One yellow taxi",
      "text": "A rainy evening outside Howrah station, one last yellow taxi and two strangers both headed to Gariahat. We split the fare, argued about Satyajit Ray the whole way, and missed our stop.",
      "img": "assets/photos/story-1.jpg",
      "focus": "72%"
    },
    {
      "tag": "2022 · Pujo nights",
      "title": "A hundred little lamps",
      "text": "Four nights of pandal hopping, far too many phuchkas and a hundred diyas on Kali Pujo. Somewhere between the crowds and the last tram home, we both knew.",
      "img": "assets/photos/story-2.jpg",
      "focus": "52%"
    },
    {
      "tag": "2025 · The question",
      "title": "Yes, by the Ganga",
      "text": "A winter sunset at Prinsep Ghat, the bridge turning gold and a ring hidden in a bag of jhalmuri. She said yes before he finished the question.",
      "img": "assets/photos/story-3.jpg",
      "focus": "54%"
    }
  ],
  "events": [
    {
      "name": "Aiburobhaat",
      "icon": "rice",
      "img": "assets/photos/event-aiburobhaat.jpg",
      "focus": "55%",
      "start": "2027-02-10T12:30:00+05:30",
      "end": "2027-02-10T15:30:00+05:30",
      "venue": "Chhuti Holiday Resort",
      "address": "Jamboni, Bolpur, Shantiniketan",
      "dress": "Handloom tant & dhoti-panjabi"
    },
    {
      "name": "Gaye Holud",
      "icon": "turmeric",
      "img": "assets/photos/event-gaye-holud.jpg",
      "focus": "50%",
      "start": "2027-02-12T09:00:00+05:30",
      "end": "2027-02-12T11:30:00+05:30",
      "venue": "The Calcutta Rowing Club",
      "address": "Rabindra Sarobar, Kolkata",
      "dress": "Yellow & white"
    },
    {
      "name": "Biye",
      "icon": "fire",
      "img": "assets/photos/event-biye.jpg",
      "focus": "65%",
      "start": "2027-02-12T19:30:00+05:30",
      "end": "2027-02-13T01:00:00+05:30",
      "venue": "Tollygunge Club",
      "address": "120 Deshapran Sasmal Road, Kolkata",
      "dress": "Red, gold & traditional"
    },
    {
      "name": "Bou Bhaat",
      "icon": "feast",
      "img": "assets/photos/event-bou-bhaat.jpg",
      "focus": "100%",
      "start": "2027-02-14T19:30:00+05:30",
      "end": "2027-02-14T23:30:00+05:30",
      "venue": "ITC Royal Bengal",
      "address": "1 JBS Haldane Avenue, Kolkata",
      "dress": "Festive evening wear"
    }
  ],
  "family": [
    {
      "role": "Thakuma & Dadu",
      "names": "Smt. Bela & Shri Ajit Kumar Chatterjee"
    },
    {
      "role": "Dida & Dadu",
      "names": "Smt. Gouri & Shri Tarapada Banerjee"
    },
    {
      "role": "Mama & Mami",
      "names": "Shri Subrata & Smt. Rina Ghosh"
    },
    {
      "role": "Pishi & Pishemoshai",
      "names": "Smt. Shampa & Shri Arunabha Sen"
    },
    {
      "role": "Dada & Boudi",
      "names": "Rajdeep & Payel Chatterjee"
    },
    {
      "role": "The little ones",
      "names": "Tutul, Mishti & Bumba"
    }
  ],
  "credits": [],
  "song": "assets/music/song.mp3"
};
```

### Section banners in the code (CSS/JS order)

1. shared
2. FX layer, progress, music, nav
3. INTRO: paan leaves
4. HERO
5. BLESSING + COUPLE
6. COUNTDOWN
7. STORY
8. EVENTS
9. JOURNEY
10. FAMILY
11. RSVP
12. THANKS + FOOTER
13. responsive
14. PREMIUM MOTION LAYER (transform / opacity / stroke only)
15. ===
16. Ornaments (inline SVG)
17. Populate content
18. Ambient canvas: shiuli flowers & hibiscus petals
19. Music: esraj-like bowed melody over a tanpura drone (synthesised live)
20. Opening: the paan leaves part
21. Reveal on scroll (+ alpana drawing)
22. Countdown in shankha-pola bangles
23. Scroll-driven: nav, progress, story thread, train
24. Add to calendar (.ics)
25. Finale
26. Tappable shankhas (hero + blessing)
27. Blessing alpana draws itself when it scrolls into view
28. Thanks: paan leaves close over the names, part again, petals fall, a gold line is written
29. Song: if CONFIG.song is set (an mp3 file), it plays instead of the built-in tune
30. EDIT EVERYTHING HERE: names, dates, events, story, family, RSVP, photos.

### Page sequence (from index.html, in order)

- 💬 shared gradients for the paan leaves
- 💬 ============ INTRO ============
- **&lt;div> id="intro" aria-label="Invitation cover" role="dialog"**
- **&lt;div> id="introAlp" class="alp"**
- **&lt;nav> id="nav" aria-label="Sections"**
- **&lt;main>**
  - **&lt;section> id="hero"**
- 💬 BLESSING + COUPLE
  - **&lt;section> id="blessing" class="section light center"**
      - H2: You are warmly invited
- 💬 COUNTDOWN
  - **&lt;section> id="countdown" class="section red center"**
      - H2: Until the lagna
  - **&lt;section> id="story" class="section light"**
      - H2: Our story
  - **&lt;section> id="events" class="section red"**
      - H2: The celebrations
  - **&lt;section> id="journey" class="section light center"**
  - **&lt;section> id="family" class="section light-2 center"**
      - H2: Our families
  - **&lt;section> id="rsvp" class="section red center"**
      - H2: Will you join us?
  - **&lt;section> id="thanks" class="section light center"**
      - H2: With love & gratitude
- **&lt;footer> id="credits"**

**Buttons:** Lower the leaves · Open without music · Play or pause music · Blow the shankha · Fewer guests · More guests · Send my reply · Send another reply

### Media files

assets/music/song.mp3, assets/photos/city-kolkata.jpg, assets/photos/city-shantiniketan.jpg, assets/photos/event-aiburobhaat.jpg, assets/photos/event-biye.jpg, assets/photos/event-bou-bhaat.jpg, assets/photos/event-gaye-holud.jpg, assets/photos/hero-bridal-gachkouto.jpg, assets/photos/story-1.jpg, assets/photos/story-2.jpg, assets/photos/story-3.jpg
