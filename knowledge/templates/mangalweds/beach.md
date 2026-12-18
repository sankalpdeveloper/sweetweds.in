# beach

| | |
|---|---|
| Occasion | Wedding |
| Theme | Beach / destination: postcards, sand, sailboat |
| Opening | Postcard flips, a wave washes it away |
| Came from | Mangal Weds (`/mangalweds/demo/beach`) |
| Build pattern | E · one self-contained index.html: inline CSS + JS + `const CONFIG = {…}` |
| RSVP | WhatsApp |
| Music | song file + synthesised |
| On home page | no |
| URL | `/templates/mangalweds/beach/` (old `/templates/beach/` redirects here) |
| Folder | `public/templates/mangalweds/beach/` |

## The guest's journey, step by step

1. Cover: a postcard flips over, then a wave washes it away
2. Hero: message in a bottle
3. Postcard invitation: names written in the sand, settled by a wave
4. Couple
5. Countdown on wooden beach signboards
6. Story: polaroids pinned to a beach-hut string
7. Events: luggage tags slide up, stamps thump on
8. Journey: a sailboat bobs along the route
9. Family: driftwood tags with dangling shells
10. RSVP: postmark, fireworks and lanterns (→ WhatsApp)
11. Thanks: sunset deepens to dusk, footprints walk off

**Notes:** Classic Mangal Weds skeleton: cover → hero → invitation/couple → countdown → story → events → journey → family → RSVP → thanks + footer, with a section nav, a progress bar, live-synthesised music (WebAudio, or CONFIG.song mp3), ambient canvas particles, .ics calendar and RSVP to WhatsApp. Music: marimba & ukulele.

---

## Extracted reference

_Generated from the template's files: page sections and their code comments in order, the content/config the family edits, and the media list._


- **Page title:** Rohan & Tara · Wedding Invitation
- **Description:** You are invited to celebrate the wedding of Rohan & Tara — 14 February 2027, Goa.
- **Build pattern:** E · single self-contained index.html (inline CSS + JS) + assets/ media
- **Code size:** index.html 2019 lines (inline JS ~919, inline CSS ~766); JS files: none
- **Fonts:** Caveat, Outfit, Yellowtail
- **Features detected:** Tap-to-open gate, Countdown timer, Event schedule / timeline, Love story / journey, Couple / family section, RSVP form, Wishes / guestbook, Add to calendar (.ics), Map / directions, Background music + toggle, Personal guest name (?to= / ?guest=), Particles (petals/sparkles/diyas), Scroll-driven animation (pinned/scrub), Reveal-on-scroll, Dress code, Share / WhatsApp

### What the family edits (inline const CONFIG in index.html)

```js
const CONFIG = {
  "hero": {
    "img": "assets/photos/hero-goa-sunset.jpg",
    "focus": "53%",
    "alt": "Palm trees silhouetted against the evening sky over Vagator–Chapora Bay, Goa"
  },
  "groom": {
    "name": "Rohan",
    "parents": "Son of Smt. Neelam Mehra & Shri Sunil Mehra"
  },
  "bride": {
    "name": "Tara",
    "parents": "Daughter of Smt. Asha Kamath & Shri Vinayak Kamath"
  },
  "weddingDate": "2027-02-14T17:30:00+05:30",
  "rsvpBy": "Kindly reply by 10 January 2027 so we can save you a spot by the sea",
  "whatsapp": "",
  "from": {
    "code": "BOM",
    "city": "Mumbai",
    "date": "11 Feb",
    "img": "assets/photos/city-mumbai.jpg",
    "focus": "95%",
    "note": "Where it all began, on Marine Drive"
  },
  "to": {
    "code": "GOI",
    "city": "Goa",
    "date": "12–14 Feb",
    "img": "assets/photos/city-goa.jpg",
    "focus": "58%",
    "note": "Three days of sun, sea and celebrations"
  },
  "story": [
    {
      "tag": "2019 · Marine Drive",
      "title": "The evening run",
      "text": "Same stretch of the Queen's Necklace, same time every evening, two runners pretending not to notice each other. One twisted ankle and a shared glass of nimbu pani later, we stopped running and started walking, together.",
      "img": "assets/photos/story-1.jpg",
      "focus": "60%"
    },
    {
      "tag": "2022 · Weekends by the sea",
      "title": "Chasing horizons",
      "text": "Alibaug ferries, Gokarna sunrises and one very wobbly surf lesson. We learnt that we travel well together, argue happily about playlists, and always stay for one more sunset.",
      "img": "assets/photos/story-2.jpg",
      "focus": "55%"
    },
    {
      "tag": "2026 · Ashwem, Goa",
      "title": "A question at low tide",
      "text": "He wrote it in the sand while she went to buy tender coconut water. The tide nearly got there first, but she said yes before the second wave.",
      "img": "assets/photos/story-3.jpg",
      "focus": "58%"
    }
  ],
  "events": [
    {
      "name": "Welcome Sundowner",
      "icon": "glass",
      "img": "assets/photos/event-sundowner.jpg",
      "focus": "70%",
      "start": "2027-02-12T17:00:00+05:30",
      "end": "2027-02-12T21:00:00+05:30",
      "venue": "Antares Beach Club",
      "address": "Ozran Beach, Vagator, Goa",
      "dress": "Breezy linens & pastels"
    },
    {
      "name": "Haldi by the Pool",
      "icon": "sun",
      "img": "assets/photos/event-haldi.jpg",
      "focus": "65%",
      "video": "assets/videos/event-haldi.mp4",
      "start": "2027-02-13T10:00:00+05:30",
      "end": "2027-02-13T13:00:00+05:30",
      "venue": "Cidade de Goa",
      "address": "Vainguinim Beach, Dona Paula, Goa",
      "dress": "Yellows you don't mind splashing"
    },
    {
      "name": "Sangeet",
      "icon": "music",
      "img": "assets/photos/event-sangeet.jpg",
      "focus": "45%",
      "start": "2027-02-13T19:30:00+05:30",
      "end": "2027-02-14T00:30:00+05:30",
      "venue": "Taj Fort Aguada Resort & Spa",
      "address": "Sinquerim, Candolim, Goa",
      "dress": "Sequins & sparkle"
    },
    {
      "name": "Pheras by the Sea",
      "icon": "fire",
      "img": "assets/photos/event-wedding.jpg",
      "focus": "60%",
      "start": "2027-02-14T17:00:00+05:30",
      "end": "2027-02-14T22:00:00+05:30",
      "venue": "Taj Exotica Resort & Spa",
      "address": "Calwaddo, Benaulim, Goa",
      "dress": "Light traditional, sand-friendly footwear"
    }
  ],
  "family": [
    {
      "role": "Grandparents",
      "names": "Smt. Kusum & Shri Om Prakash Mehra"
    },
    {
      "role": "Aaji",
      "names": "Smt. Sharada Kamath"
    },
    {
      "role": "Brother & Bhabhi",
      "names": "Kabir & Ananya Mehra"
    },
    {
      "role": "Sister",
      "names": "Diya Kamath"
    },
    {
      "role": "Sandcastle Crew",
      "names": "Ishaan, Myra & Zoya"
    }
  ],
  "credits": [],
  "song": "assets/music/song.m4a"
};
```

### Section banners in the code (CSS/JS order)

1. shared
2. FX, progress, music, nav
3. INTRO: postcard + wave
4. POSTCARD INVITE
5. COUPLE
6. COUNTDOWN
7. STORY
8. EVENTS: luggage tags
9. JOURNEY
10. FAMILY
11. RSVP
12. THANKS + FOOTER
13. 2a. message in a bottle
14. 2b. names written in the sand, settled by a wave
15. 3. countdown on wooden beach signboards
16. 4. polaroids pinned to a beach-hut string
17. 5. events: tags slide up, stamps thump on, living icons
18. 6. sailboat bobs as it sails the route
19. 7. family: driftwood tags with dangling shells
20. 8. RSVP: postmark, fireworks and lanterns
21. 9. thanks: sunset deepens to dusk, footprints walk off
22. responsive
23. POLISH: surfaces, type, rhythm (static textures, no new loops)
24. ===
25. Illustrations
26. Waves
27. Populate content
28. FX: frangipani, bubbles, splashes
29. Sound: marimba & ukulele over the sea (generated live, no file)
30. Open: flip the postcard, then a wave washes it away
31. Reveal on scroll
32. Countdown
33. Scroll-driven: sunset, nav, progress, footprints, boat
34. Save to calendar (.ics)
35. Scene triggers: the bottle washes in, dusk falls at the end
36. Finale: a splash when the sign-off is reached
37. Song: if CONFIG.song is set (an mp3 file), it plays instead of the built-in tune
38. PREMIUM MOTION LAYER  (transform / opacity / stroke-dashoffset only)
39. EDIT EVERYTHING HERE: names, dates, events, story, family, RSVP, photos.

### Page sequence (from index.html, in order)

- 💬 ============ INTRO: postcard ============
- **&lt;div> id="intro" aria-label="Invitation cover"**
- **&lt;nav> id="nav" aria-label="Sections"**
- **&lt;main>**
  - **&lt;section> id="hero"**
- 💬 POSTCARD INVITE
  - **&lt;section> id="invite" class="section bg-sand2 center"**
      - H2: A note from the shore
  - **&lt;section> id="couple" class="section bg-sand center"**
      - H2: Meet the couple
- 💬 COUNTDOWN
  - **&lt;section> id="countdown" class="section bg-sea center"**
      - H2: Until we say I do
  - **&lt;section> id="story" class="section bg-sand2"**
      - H2: Our story, written in sand
  - **&lt;section> id="events" class="section bg-deep"**
      - H2: Sun, sand & celebrations
  - **&lt;section> id="journey" class="section bg-sand center"**
      - H2: From the city to the sea
  - **&lt;section> id="family" class="section bg-sand2 center"**
      - H2: Our families
  - **&lt;section> id="rsvp" class="section bg-sea center"**
      - H2: Send us a postcard
  - **&lt;section> id="thanks" class="section"**
      - H2: See you on the shore
- **&lt;footer> id="credits"**

**Buttons:** Open without sound · Play or pause music · Fewer guests · More guests · Post my reply · Send another reply

### Media files

assets/music/song.m4a, assets/photos/city-goa.jpg, assets/photos/city-mumbai.jpg, assets/photos/event-haldi.jpg, assets/photos/event-sangeet.jpg, assets/photos/event-sundowner.jpg, assets/photos/event-wedding.jpg, assets/photos/hero-goa-sunset.jpg, assets/photos/story-1.jpg, assets/photos/story-2.jpg, assets/photos/story-3.jpg, assets/videos/event-haldi.mp4
