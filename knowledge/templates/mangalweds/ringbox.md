# ringbox

| | |
|---|---|
| Occasion | Engagement |
| Theme | Ring box (single-file copy of ring-box) |
| Opening | Film: ring box opens |
| Came from | Mangal Weds (`/mangalweds/demo/ringbox`) |
| Build pattern | E · one self-contained index.html: inline CSS + JS + `const CONFIG = {…}` |
| RSVP | API (rsvp-client) |
| Music | song file |
| On home page | no |
| URL | `/templates/mangalweds/ringbox/` (old `/templates/ringbox/` redirects here) |
| Folder | `public/templates/mangalweds/ringbox/` |

## The guest's journey, step by step

1. Same flow as ring-box: ring box opens → names in gold circle → invitation → scratch date → ring ceremony + countdown → RSVP → thanks

**Notes:** Duplicate of ring-box kept for the old Mangal Weds URL.

---

## Extracted reference

_Generated from the template's files: page sections and their code comments in order, the content/config the family edits, and the media list._


- **Page title:** Anannya & Shivam · Engagement
- **Description:** You are invited to the engagement of Anannya & Shivam — 14 February 2027.
- **Build pattern:** E · single self-contained index.html (inline CSS + JS) + assets/ media
- **Code size:** index.html 2028 lines (inline JS ~973, inline CSS ~843); JS files: none
- **Fonts:** Alex+Brush, Cormorant+Garamond, Rasa
- **Features detected:** Opening film (video intro), Tap-to-open gate, Scratch-to-reveal, Countdown timer, Event schedule / timeline, Couple / family section, RSVP form, Map / directions, Background music + toggle, Personal guest name (?to= / ?guest=), Particles (petals/sparkles/diyas), Reveal-on-scroll, Smooth scroll (Lenis), Share / WhatsApp, Low-end device tiers (DV.lite/mid)

### What the family edits (inline const CONFIG in index.html)

```js
const CONFIG = {
  "ceremony": "Engagement",
  "brideFirstTitle": true,
  "hero": {
    "img": "assets/media/film-first.webp"
  },
  "shareImg": "assets/media/film-last.webp",
  "bride": {
    "name": "Anannya",
    "relation": "Daughter of",
    "parents": "Smt. Bhavna Patel & Shri Mahesh Patel"
  },
  "groom": {
    "name": "Shivam",
    "relation": "Son of",
    "parents": "Smt. Hetal Mehta & Shri Rajesh Mehta"
  },
  "order": [
    "bride",
    "groom"
  ],
  "weddingDate": "2027-02-14T19:00:00+05:30",
  "invite": {
    "heading": "We Joyfully Invite You",
    "intro": "Together with our beloved families, we request the honour of your gracious presence as two hearts promise forever at the engagement ceremony of"
  },
  "scratch": {
    "eyebrow": "",
    "title": "Reveal the day",
    "hint": "Scratch the gold"
  },
  "date": {
    "weekday": "Sunday",
    "day": "14",
    "month": "February",
    "year": "2027",
    "time": "7:00 PM onwards"
  },
  "dateLong": "Sunday, 14 February 2027",
  "event": {
    "eyebrow": "Join us for",
    "title": "The Ring Ceremony",
    "video": "assets/media/rings.mp4",
    "poster": "assets/media/rings-first.webp",
    "venue": "The Rose Pavilion",
    "address": "S.G. Highway, Ahmedabad, Gujarat",
    "mapsQuery": "S.G. Highway, Ahmedabad"
  },
  "countdown": {
    "labels": [
      "Days",
      "Hours",
      "Minutes",
      "Seconds"
    ],
    "done": "Today is the day"
  },
  "rsvp": {
    "eyebrow": "Kindly respond",
    "title": "Will you join us?",
    "deadline": "31 January 2027",
    "maxGuests": 6
  },
  "whatsapp": "",
  "volume": 0.7,
  "closing": {
    "heading": "Thank You",
    "text": "Your presence, blessings and love will make our celebration truly special.",
    "families": "Along with our beloved families"
  },
  "credits": [],
  "song": "assets/music/song.mp3"
};
```

### Section banners in the code (CSS/JS order)

1. the names and families, from content.js
2. the invitation in the gold frame, after the film
3. the ending: the words above the garden swing
4. the ring ceremony: the film in the gold frame, when and where, the countdown
5. the film

### Page sequence (from index.html, in order)

- **&lt;main>**
- 💬 The opening film: tap, the ring box opens, and the film stops on its last frame.
  - **&lt;section> id="home" class="film" aria-label="Opening"**
  - 💬 wide screens only: the film's own picture, softly blurred, fills the sides (style.css)
    - 💬 #t= starts the film at 0.5 s, the frame shown as film-first.webp (START in script.js)
    - 💬 written into the gold circle of the last frame (from content.js, by script.js): each name with their family under it, "&" between them
  - 💬 once the film has finished, the wallpaper grows out of the cream floor of its last frame
  - 💬 appears in the top-right corner once the film is playing; goes straight to the last frame
- 💬 After the film: the page scrolls on over the cream floral wallpaper (media/wallpaper.webp). Scrolling is locked until the film has finished (script.js).
  - 💬 the invitation in the gold frame (media/frame.webp): the heading, the words, then each name with their family (from content.js, by script.js)
  - **&lt;section> id="couple" class="invite" aria-label="The invitation"**
  - 💬 the date, under a gold locket cover (media/locket-cover.webp) in the round gold medallion frame (media/medallion.webp): scratch the gold away and the date shows (from content.js)
  - **&lt;section> id="date" class="medal" aria-label="The date"**
    - 💬 a cartoon hand rubbing over the gold, until the first scratch
  - 💬 the ring ceremony: the gold vine (media/vine.webp), the heading, the couple's film in the ornate gold frame (media/photo-frame.webp), when and where, then the countdown in the four hanging gold frames (media/countdown.webp) (all from content.js)
  - **&lt;section> id="event" class="event" aria-label="The ring ceremony"**
  - 💬 (its size, so it has its height before it loads: a lazy picture with no height that runs off the sides of the screen is never seen as coming near, and never loads)
    - 💬 the source is added by script.js as the film comes near, so it doesn't load before then
  - 💬 RSVP, in the gold frame with the rose (media/rsvp-frame.webp). The words come from content.js; the reply is sent by assets/lib/rsvp-client.js (script.js, rsvp()).
  - **&lt;section> id="rsvp" class="rsvp"**
    - 💬 only when accepting: opens and closes smoothly
  - 💬 the ending: the words in the evening sky above the garden swing (media/ending.webp): the rose arch, the swing with the two rings, the lanterns glowing (from content.js)
  - **&lt;footer> id="thanks" class="ending"**
- 💬 pause or play the song (shown once it starts; script.js, from music in content.js): a gold ring with its diamond, swaying while the song plays

**Buttons:** Open the invitation · Skip · One guest fewer · One guest more · Reply on WhatsApp · Change my reply · Copy a link to change it later · Pause the music

### Media files

assets/media/countdown.webp, assets/media/ending.webp, assets/media/film-first.webp, assets/media/film-last.webp, assets/media/film.mp4, assets/media/film.webm, assets/media/frame.webp, assets/media/hand.webp, assets/media/locket-cover.webp, assets/media/medallion.webp, assets/media/photo-frame.webp, assets/media/rings-first.webp, assets/media/rings.mp4, assets/media/rsvp-frame.webp, assets/media/vine.webp, assets/media/wallpaper.webp, assets/music/song.mp3
