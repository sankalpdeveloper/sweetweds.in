# vintage-garden

| | |
|---|---|
| Occasion | Engagement |
| Theme | Carved garden doors, rose terrace, Mughal arch, gold locket |
| Opening | Film: garden doors open, couple dance |
| Came from | Dreamy Vibes (`/dreamyvibes/templates/engagement/vintage-garden`) |
| Build pattern | A · content.js + script.js + style.css + media/ |
| RSVP | API (rsvp-client) |
| Music | song file |
| On home page | no |
| URL | `/templates/dreamyvibes/vintage-garden/` (old `/templates/vintage-garden/` redirects here) |
| Folder | `public/templates/dreamyvibes/vintage-garden/` |

## The guest's journey, step by step

1. Tap: carved garden doors open onto the rose terrace, the couple dance (10 s film), stops under the rose arch
2. From 0:07 the names (each with their family) are written in the sky; scrolling unlocks
3. Invitation under a Mughal arch
4. The date: scratch away a gold locket cover
5. When and where (venue)
6. Countdown
7. RSVP (shared rsvp-client)
8. Thank you in the sky above the couple

---

## Extracted reference

_Generated from the template's files: page sections and their code comments in order, the content/config the family edits, and the media list._


- **Page title:** Anannya & Shivam · Engagement
- **Build pattern:** A · content.js + script.js + style.css + media/ (editable content file)
- **Code size:** index.html 264 lines (inline JS ~0, inline CSS ~0); JS files: content.js, script.js
- **Fonts:** Alex+Brush, Cormorant+Garamond
- **Features detected:** Opening film (video intro), Tap-to-open gate, Doors / curtain opening, Scratch-to-reveal, Countdown timer, Event schedule / timeline, Couple / family section, RSVP form, Map / directions, Background music + toggle, Personal guest name (?to= / ?guest=), Particles (petals/sparkles/diyas), Reveal-on-scroll, Smooth scroll (Lenis), Low-end device tiers (DV.lite/mid)

### What the family edits (content.js)

**Fields:** couple, bride, groom, invite, heading, intro, order, families, scratch, eyebrow, title, hint, date, weekday, day, month, year, time, venue, name, address, mapsQuery, countdown, to, done, events, dateLong, rsvp, deadline, maxGuests, endpoint, turnstileSiteKey, closing, text, music, src, volume

```js
/*
  Vintage Garden (engagement) – the couple's details.
  ---------------------------------------------------
  Tap the carved garden doors: they open onto the rose terrace, the couple dance, and from
  0:07 of the film their names are written into the sky above them, each with their family
  underneath, while the film finishes under the rose arch.

  Edit the text between the quotes. Keep the commas and brackets as they are.
  Anything left as '' is simply left out.
*/
window.INVITE = {
  couple: {
    bride: 'Anannya',
    groom: 'Shivam'
  },

  /* the page after the film: under the Mughal arch, above the names and families */
  invite: {
    heading: 'We Joyfully Invite You',
    intro: 'Together with our beloved families, we request the honour of your gracious presence as two hearts promise forever at the engagement ceremony of'
  },

  /* the names are written in this order (in the film and under the arch), with "&" between them */
  order: ['bride', 'groom'],

  /* the line under each name. relation: the words before the parents' names. */
  families: {
    bride: { relation: 'Daughter of', parents: 'Smt. Bhavna Patel & Shri Mahesh Patel' },
    groom: { relation: 'Son of', parents: 'Smt. Hetal Mehta & Shri Rajesh Mehta' }
  },

  /* after the arch, on parchment: a round gold medallion with a locket cover in it; scratch the
     cover away and the date shows. eyebrow: a small line above the title ('' = none). */
  scratch: {
    eyebrow: 'Save the date',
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

  /* after the date: the couple's portrait, with the day and time (from `date` above) and the place
     written in the empty arch above them. heading: a small line at the top ('' = none). */
  venue: {
    heading: 'When & Where',
    name: 'The Rose Pavilion',
    address: 'S.G. Highway, Ahmedabad, Gujarat',
    // what "Get directions" searches for in Google Maps ('' = the name and address above)
    mapsQuery: 'The Rose Pavilion, S.G. Highway, Ahmedabad'
  },

  /* the countdown in the four hanging gold frames, after the portrait: to the start of the
     ceremony, in ISO format with the time zone ('' = no countdown). The labels (Days, Hours,
     Minutes, Seconds) are drawn in the picture. done: the line shown once the moment has come. */
  countdown: {
    to: '2027-02-14T19:00:00+05:30',
    done: 'Today is the day'
  },

  /* RSVP (after the countdown, behind the garden door, which swings open onto it).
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

  /* the ending: the thank-you in the sky above the garden terrace (the last picture on the page),
     then the couple's names, families and the date (from dateLong above) */
  closing: {
    heading: 'Thank You',
    text: 'Your presence, blessings and love will make our celebration truly special.',
    families: 'Along with our beloved families'
  },

  /* the song: starts with the tap that opens the doors (phones allow sound only from a tap).
     media/song.mp3 is "Ishq Bulaava" already cut to start at 0:35 of the song, with a 3-second
     fade-in and a soft fade-out at its end (so it loops gently). '' = no song. volume: 0 to 1
     (on iPhones the phone's own volume buttons decide). */
  music: {
    src: 'media/song.mp3',
    volume: 0.7
  }
};
```

### How the script describes the flow

```
Vintage Garden (engagement) – tap, the carved garden doors open onto the rose terrace, the
   couple dance, and the film (10 s) stops on its last frame, the two of them under the rose arch.
   From 0:07 the names (each with their family) are written into the sky above them while the
   film plays on, as in Ring Box. Then the page scrolls on: the invitation under the Mughal arch,
   and the date under a gold locket cover, scratched away by the guest (Ring Box's).
   Everything the couple changes is in content.js. No inline scripts: the site's security
   policy blocks them.
```

### Section banners in the code (CSS/JS order)

1. the invitation under the Mughal arch, after the film
2. the ending: the thank-you in the sky above the couple under the rose arch (as in Ring Box)
3. the film

### Page sequence (from index.html, in order)

- **&lt;main>**
- 💬 The opening film (10 s): tap, the carved garden doors open onto the rose terrace, the couple dance, and the film stops on its last frame, the two of them under the rose arch. From 0:07 the names are written into the sky above them (script.js, NAMES_AT).
  - **&lt;section> id="home" class="film" aria-label="Opening"**
  - 💬 wide screens only: the film's own picture, softly blurred, fills the sides (style.css)
    - 💬 a soft glow round the door handles: where to tap
    - 💬 a soft cream haze in the sky, so the names read clearly on the blue
    - 💬 written into the sky above the couple (from content.js, by script.js): each name with their family under it, "&" between them
  - 💬 appears in the top-right corner once the film is playing; goes straight to the last frame
- 💬 After the film: the page scrolls on. Scrolling is locked until the names are being written (script.js).
  - 💬 The invitation under the Mughal arch (media/invite.webp, 941 × 1672): roses climbing the arch, a lantern glowing on the balustrade, the river and its pavilions beyond. Inside the arch: the heading, the words, then each name with their family (from content.js, by script.js).
  - **&lt;section> id="couple" class="invite" aria-label="The invitation"**
    - 💬 the lantern's flame, flickering warmly
    - 💬 a few petals drifting down from the roses at the top of the arch
  - 💬 the rest of the page, after the arch (on the page's floral parchment, style.css)
  - 💬 The date, under a gold locket cover (media/locket-cover.webp) in the round gold medallion (media/medallion.webp): scratch the gold away and the date shows (from content.js, by script.js), as in Ring Box.
  - **&lt;section> id="date" class="medal" aria-label="The date"**
    - 💬 a hand rubbing the gold: where to scratch (gone at the first scratch)
    - 💬 once the date shows: a burst of petals out of the middle (as in Blossom Palace)
  - 💬 When and where (media/portrait.webp, 993 × 1947): a tall cream Mughal arch in gold and rose lines with a gold crest at its top; at its foot he kneels to put the ring on her finger, a sofa, roses and two lanterns behind them. The day, time and place are written in the arch's open space above them (from content.js, by script.js).
  - **&lt;section> id="venue" class="venue" aria-label="When and where"**
    - 💬 the arch's frame, drawn (so it stays crisp and even at any size): one line, its middle, drawn three times: gold, cream over it, then red down the middle
  - 💬 The countdown, as in Ring Box: a gold rod with roses and four gold frames hanging from it (media/countdown.webp, 1200 × 571, transparent round it), their labels drawn in; the days, hours, minutes and seconds to countdown.to (content.js) written in them, live, by script.js.
  - **&lt;section> id="count" class="count" aria-label="Countdown"**
  - 💬 RSVP, under a cusped Mughal arch drawn in fine gold and rose lines like the arch in the couple's portrait, a small gold crest under its point. Inside, no card: the page's floral parchment shows through, with a soft cream glow behind the form. The words come from content.js; the reply is sent by assets/lib/rsvp-client.js (script.js, rsvp()), as in Ring Box.
  - **&lt;section> id="rsvp" class="rsvp"**
    - 💬 the frame: the arch's head, its straight sides (stretched to the form's height) and its foot. The lines are drawn as one path three times (gold, cream, then a rose line down the middle), so they always run exactly side by side; their widths stay the same at any size.
    - 💬 only when accepting: opens and closes smoothly
  - 💬 the ending, as in Ring Box: the words first, then the picture pulled up under them so they sit in its open sky (media/ending.webp, 941 × 1672: the couple on a gilded sofa under a rose-hung stone arch, a lantern on either side, the sunset garden beyond). The picture ends the page. All centred, from content.js.
  - **&lt;footer> id="thanks" class="ending"**
  - 💬 next: the rest of the invitation
- 💬 pause or play the song (shown once it starts, only when content.js has one)
- 💬 sends RSVP replies (and remembers them on this phone)
- 💬 smooth scrolling on computers (assets/lib/vendor/README.txt)

**Buttons:** Open the invitation · Skip · One guest fewer · One guest more · Send my reply · Change my reply · Copy a link to change it later · Pause the music

### Media files

media/countdown.webp, media/ending.webp, media/film-first.webp, media/film-last.webp, media/film.mp4, media/film.webm, media/floral-tile.webp, media/hand.webp, media/invite.webp, media/locket-cover.webp, media/medallion.webp, media/portrait.webp, media/song.mp3

**Shared files used:** /shared/lib/dv.js, /shared/lib/rsvp-client.js, /shared/lib/vendor/lenis.min.js
