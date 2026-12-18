# ring-box

| | |
|---|---|
| Occasion | Engagement |
| Theme | Ring box, gold circle, cream floral wallpaper, garden swing |
| Opening | Film: ring box opens |
| Came from | Dreamy Vibes (`/dreamyvibes/templates/engagement/ring-box`) |
| Build pattern | A · content.js + script.js + style.css + media/ |
| RSVP | API (rsvp-client) |
| Music | song file |
| On home page | no |
| URL | `/templates/dreamyvibes/ring-box/` (old `/templates/ring-box/` redirects here) |
| Folder | `public/templates/dreamyvibes/ring-box/` |

## The guest's journey, step by step

1. Tap: the ring box opens on film and stops on its last frame
2. Names (each with their family) are written into the gold circle; scrolling is unlocked
3. Invitation in a gold frame over cream floral wallpaper
4. The date: scratch to reveal
5. The ring ceremony: the film in a gold frame, when and where, countdown
6. RSVP (shared rsvp-client)
7. Thank you: words above the garden swing

---

## Extracted reference

_Generated from the template's files: page sections and their code comments in order, the content/config the family edits, and the media list._


- **Page title:** Anannya & Shivam · Engagement
- **Build pattern:** A · content.js + script.js + style.css + media/ (editable content file)
- **Code size:** index.html 211 lines (inline JS ~0, inline CSS ~0); JS files: content.js, script.js
- **Fonts:** Alex+Brush, Cormorant+Garamond
- **Features detected:** Opening film (video intro), Tap-to-open gate, Scratch-to-reveal, Countdown timer, Event schedule / timeline, Couple / family section, RSVP form, Map / directions, Background music + toggle, Personal guest name (?to= / ?guest=), Particles (petals/sparkles/diyas), Reveal-on-scroll, Smooth scroll (Lenis), Low-end device tiers (DV.lite/mid)

### What the family edits (content.js)

**Fields:** couple, bride, groom, invite, heading, intro, scratch, eyebrow, title, hint, date, weekday, day, month, year, time, event, video, poster, venue, address, mapsQuery, countdown, to, labels, done, events, dateLong, rsvp, deadline, maxGuests, endpoint, turnstileSiteKey, volume, music, src, closing, text, families, order

```js
/*
  Engagement – the couple's details.
  ----------------------------------
  Tap, the ring box opens, and the names are written into the gold circle of the film's last
  frame, each with their family underneath, while the film finishes.

  Edit the text between the quotes. Keep the commas and brackets as they are.
  Anything left as '' is simply left out.
*/
window.INVITE = {
  couple: {
    bride: 'Anannya',
    groom: 'Shivam'
  },

  /* the page after the film: inside the gold frame, above the names and families */
  invite: {
    heading: 'We Joyfully Invite You',
    intro: 'Together with our beloved families, we request the honour of your gracious presence as two hearts promise forever at the engagement ceremony of'
  },

  /* after the gold frame: a round gold medallion with a locket cover in it; scratch the cover
     away and the date shows */
  scratch: {
    eyebrow: '',
    title: 'Reveal the day',
    hint: 'Scratch the gold'
  },
  date: {
    weekday: 'Sunday',
    day: '14',
    month: 'February',
    year: '2027',
    time: '7:00 PM onwards'
  },

  /* the ring ceremony (after the date): the couple's film in the gold frame, then when and where,
     then the countdown. The day and time come from `date` above. mapsQuery: what "Get directions"
     searches for in Google Maps (the venue and its city is usually enough).
     video: a portrait film in media/ (it plays silently on a loop while it is on the screen);
     poster: its first frame, shown until it plays. */
  event: {
    eyebrow: 'Join us for',
    title: 'The Ring Ceremony',
    video: 'media/rings.mp4',
    poster: 'media/rings-first.webp',
    venue: 'The Rose Pavilion',
    address: 'S.G. Highway, Ahmedabad, Gujarat',
    mapsQuery: 'S.G. Highway, Ahmedabad'
  },

  /* the countdown in the four hanging gold frames, under "Get directions": to the start of the
     ceremony, in ISO format with the time zone. done: the line shown once the moment has come. */
  countdown: {
    to: '2027-02-14T19:00:00+05:30',
    labels: ['Days', 'Hours', 'Minutes', 'Seconds'],
    done: 'Today is the day'
  },

  /* RSVP (the last part of the page, in the gold frame with the rose).
     events / dateLong: also read by `npm run invite`, which sets up the couple's reply dashboard.
     endpoint: where replies are sent; `npm run invite` fills it in as '/api/rsvp/<slug>'. Left
     empty (the demo), a reply stays in the guest's own browser.
     turnstileSiteKey: Cloudflare Turnstile, a quiet "not a robot" check. */
  events: [{ key: 'ring-ceremony', name: 'Ring Ceremony' }],
  dateLong: 'Sunday, 14 February 2027',
  rsvp: {
    eyebrow: 'Kindly respond',
    title: 'Will you join us?',
    deadline: '31 January 2027',
    maxGuests: 6,
    endpoint: '',
    turnstileSiteKey: '0x4AAAAAAGC43kqgWQOCSh1z'
  },

  /* the song: starts with the tap that opens the ring box. media/song.mp3 is already cut to start
     at 0:23 of the song, with a 3-second fade-in and a soft fade-out (so it loops gently).
     volume: 0 to 1 (phones' own volume buttons still decide on iPhones). '' for src: no song. */
  music: {
    src: 'media/song.mp3',
    volume: 0.7
  },

  /* the ending: the words in the sky above the garden swing (the last picture on the page),
     then the couple's names, families and the date (from dateLong above) */
  closing: {
    heading: 'Thank You',
    text: 'Your presence, blessings and love will make our celebration truly special.',
    families: 'Along with our beloved families'
  },

  /* the names are written in this order (in the film and on the page after it), with "&" between them */
  order: ['bride', 'groom'],

  /* the line under each name. relation: the words before the parents' names. */
  families: {
    bride: { relation: 'Daughter of', parents: 'Smt. Bhavna Patel & Shri Mahesh Patel' },
    groom: { relation: 'Son of', parents: 'Smt. Hetal Mehta & Shri Rajesh Mehta' }
  }
};
```

### How the script describes the flow

```
Engagement – tap, the ring box opens, and the film stops on its last frame. As the film
   finishes, the names (each with their family) are written into its gold circle, and from that
   moment the page can be scrolled, even while the film plays on (as in Ambari).
   Everything the couple changes is in content.js. No inline scripts: the site's security
   policy blocks them.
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
- 💬 sends RSVP replies (and remembers them on this phone)
- 💬 smooth scrolling (assets/lib/vendor/README.txt)

**Buttons:** Open the invitation · Skip · One guest fewer · One guest more · Send my reply · Change my reply · Copy a link to change it later · Pause the music

### Media files

media/countdown.webp, media/ending.webp, media/film-first.webp, media/film-last.webp, media/film.mp4, media/film.webm, media/frame.webp, media/hand.webp, media/locket-cover.webp, media/medallion.webp, media/photo-frame.webp, media/rings-first.webp, media/rings.mp4, media/rsvp-frame.webp, media/song.mp3, media/vine.webp, media/wallpaper.webp

**Shared files used:** /shared/lib/dv.js, /shared/lib/rsvp-client.js, /shared/lib/vendor/lenis.min.js
