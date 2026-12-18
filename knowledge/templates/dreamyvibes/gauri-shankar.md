# gauri-shankar

| | |
|---|---|
| Occasion | Wedding |
| Theme | Shiv ji & Parvati ji, Himalayan pines, lotus pond |
| Opening | Film: velvet curtains draw apart |
| Came from | Dreamy Vibes (`/dreamyvibes/templates/wedding/gauri-shankar`) |
| Build pattern | A · content.js + script.js + style.css + media/ |
| RSVP | API (rsvp-client) |
| Music | song file |
| On home page | no |
| URL | `/templates/dreamyvibes/gauri-shankar/` (old `/templates/gauri-shankar/` redirects here) |
| Folder | `public/templates/dreamyvibes/gauri-shankar/` |

## The guest's journey, step by step

1. Gate: tap the closed velvet curtains (film's first frame)
2. Film: the curtains draw apart onto Shiv ji and Parvati ji; the invitation appears over the parchment; the last frame keeps "breathing" (lanterns, halos, petals, gold dust)
3. Scroll: a carved sandstone jharokha balcony rises in front of the gods
4. The couple: portrait in a gold-edged frame (milan)
5. The vow: the gods' hands reach for each other; a lotus blooms around the date; venue + countdown dial
6. Celebrations: painted pages stepping left/right, hung on a golden lotus vine with jhumka bells (utsav)
7. Album: tall gold frame; each photo blooms in through an opening lotus
8. RSVP: ivory card
9. Finale: the lotus pond at dusk

**Notes:** The painted scenery is fixed behind the whole walk; everything is one continuous scroll.

---

## Extracted reference

_Generated from the template's files: page sections and their code comments in order, the content/config the family edits, and the media list._


- **Page title:** Arjun & Siya · Shubh Vivah
- **Description:** With the blessings of Shiv and Parvati, together with our families, we joyfully invite you to celebrate our wedding.
- **Build pattern:** A · content.js + script.js + style.css + media/ (editable content file)
- **Code size:** index.html 323 lines (inline JS ~0, inline CSS ~0); JS files: content.js, script.js
- **Fonts:** Cinzel, Cormorant+Garamond, Great+Vibes, Playfair+Display, Tiro+Devanagari+Hindi
- **Features detected:** Opening film (video intro), Tap-to-open gate, Doors / curtain opening, Countdown timer, Love story / journey, Couple / family section, RSVP form, Add to calendar (.ics), Map / directions, Background music + toggle, Personal guest name (?to= / ?guest=), Particles (petals/sparkles/diyas), Scroll-driven animation (pinned/scrub), Reveal-on-scroll, Smooth scroll (Lenis), GSAP, Dress code, Low-end device tiers (DV.lite/mid), Language: Hindi/Devanagari

### What the family edits (content.js)

**Fields:** order, couple, parents, groom, bride, curtainGreeting, curtainHint, om, invocation, blessing, unionHindi, couplePhoto, unionLine, unionNote, dateTitle, dateLabel, date, dateLong, tithi, time, timeLabel, countLabel, eventsIntro, eventsTitle, events, album, title, subtitle, photos, venueLabel, venue, venueNote, mapUrl, mapLabel, rsvp, deadline, maxGuests, endpoint, turnstileSiteKey, music, src, startAt, volume, closing, closingFrom, hashtag

```js
/*
  Gauri Shankar (Shiv–Parvati, velvet curtains, lotus) – the couple's details.
  Edit the text between the quotes. Keep the commas and brackets as they are.
  Anything left as '' (or a list left as []) is simply left out of the invitation.

  The invitation, top to bottom – one continuous scroll:
    1. the closed velvet curtains – a welcome, and "tap to open"
    2. the curtains open onto Shiv ji and Parvati ji – the couple's names and their parents
    3. the sacred union – as the guest scrolls, Parvati ji's hand and Shiv ji's hand reach
       for each other until their fingertips almost touch, and light blooms between them
    4. the lotus – the date, tithi, muhurat and a countdown
    5. the celebrations – each in a gold lotus arch, along a golden thread
    6. the venue, and the RSVP
    7. the lotus pond at dusk – the closing words
*/
window.INVITE = {
  // which name comes first on the card
  order: ['groom', 'bride'],
  couple: { groom: 'Arjun', bride: 'Siya' },
  // the small line under each name; '' leaves that line out
  parents: {
    groom: 'S/O Shri Rajendra Singh Rathore & Smt. Sunita Rathore',
    bride: 'D/O Shri Vikram Singh Shekhawat & Smt. Neha Shekhawat',
  },

  /* ---------- 1. at the closed curtains ---------- */
  // a guest's personal link (…/?to=The%20Sharma%20Family) shows their name instead of the greeting
  curtainGreeting: 'Shubh Vivah',
  curtainHint: 'Tap to open the curtains',

  /* ---------- 2. the first page, over the parchment ---------- */
  om: 'ॐ',
  // salutation to Uma–Maheshwara (Parvati ji and Shiv ji)
  invocation: '॥ ॐ उमामहेश्वराभ्यां नमः ॥',
  blessing: 'With the divine blessings of Shiv & Parvati',

  /* ---------- 3. the couple ---------- */
  unionHindi: '॥ शिव पार्वती ॥',
  // the couple's portrait in the frame: put the photo in the media folder (square works best)
  couplePhoto: 'media/couple.webp',
  unionLine: 'As Shiv is to Shakti, two souls become one',
  unionNote: 'Together with our families, we invite you to bless our union',

  /* ---------- 4. the lotus: the date ---------- */
  dateTitle: 'शुभ विवाह',
  dateLabel: 'Save the date',
  // 'YYYY-MM-DD'
  date: '2027-02-13',
  // the date in words (used when the invitation is registered with `npm run invite`)
  dateLong: 'Saturday, 13 February 2027',
  // the Hindu calendar date – check it with your family pandit; '' hides it
  tithi: 'Magh Shukla Saptami · Vikram Samvat 2083',
  // the muhurat, 24-hour 'HH:MM', India time. The countdown counts down to it. '' hides both.
  time: '19:00',
  timeLabel: 'Shubh Muhurat',
  // the words over the dial that counts down to the muhurat
  countLabel: 'until the saat phere',

  /* ---------- 5. the celebrations ----------
     key: short id, lowercase letters only (the RSVP uses it)
     hindi: the name in Devanagari · date 'YYYY-MM-DD' · time 24-hour 'HH:MM'
     image: the painting on its page (square), in the media folder · note: optional line (e.g. a dress code) */
  eventsIntro: 'two days of',
  eventsTitle: 'Mangal Utsav',
  events: [
    { key: 'haldi',   name: 'Haldi',   hindi: 'हल्दी',    date: '2027-02-12', time: '10:00', place: 'Kunj Garden', image: 'media/scene-haldi.webp' },
    { key: 'mehendi', name: 'Mehendi', hindi: 'मेहंदी',   date: '2027-02-12', time: '15:00', place: 'Zenana Mahal Courtyard', image: 'media/scene-mehendi.webp' },
    { key: 'sangeet', name: 'Sangeet', hindi: 'संगीत',    date: '2027-02-12', time: '20:00', place: 'Durbar Hall', image: 'media/scene-sangeet.webp' },
    { key: 'wedding', name: 'Wedding', hindi: 'शुभ विवाह', date: '2027-02-13', time: '19:00', place: 'Jag Mandir Island Palace', image: 'media/scene-wedding.webp' },
  ],

  /* ---------- 5b. the album, in a tall gold frame ----------
     Put your photos in the media folder (portrait, about 4 : 5, e.g. 960 x 1200) and list them
     here in order; caption is optional. Leave photos as [] to leave the album out. */
  album: {
    title: 'Our Album',
    subtitle: 'a few of our favourite moments',
    photos: [
      { image: 'media/album-1.webp', caption: 'By the lotus pond' },
      { image: 'media/album-2.webp', caption: 'Under the blossoms' },
      { image: 'media/album-3.webp', caption: 'Lighting the diyas' },
      { image: 'media/album-4.webp', caption: 'On the mountain path' },
    ],
  },

  /* ---------- 6. the venue and the RSVP ---------- */
  venueLabel: 'the sacred venue',
  venue: 'Jag Mandir Island Palace',
  venueNote: 'Lake Pichola, Udaipur',
  // the map button under the venue; '' hides it
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=Jag+Mandir+Udaipur',
  mapLabel: 'Show us the way',

  rsvp: {
    // 'YYYY-MM-DD'; shown as "Kindly reply by …" ('' hides it)
    deadline: '2027-01-15',
    // the most guests (including the guest themself) one reply can bring
    maxGuests: 6,
    // `npm run invite` fills this in as '/api/rsvp/<slug>'. Empty = demo (replies stay on the guest's phone).
    endpoint: '',
    /* Cloudflare Turnstile site key: a quiet "not a robot" check */
    turnstileSiteKey: '0x4AAAAAAGC43kqgWQOCSh1z',
  },

  /* ---------- the song ----------
     Starts (from startAt) when the guest taps the curtains, fades in and loops; the round
     trishul button pauses it or plays it again. Remove this block for no music.
     src: the music file (in the media folder) · startAt: seconds into the song · volume: 0 to 1
     "Jab Zid Pe Aa Gayi Parvati" is a commercially released song: make sure it may be used
     before publishing an invitation with it. */
  music: {
    src: 'media/song.mp3',
    // the file already begins at 0:14 of the original song (trimmed), so it starts there and loops from there
    startAt: 0,
    volume: 0.7,
  },

  /* ---------- 7. the lotus pond at dusk ---------- */
  closing: 'Your presence is our greatest blessing',
  closingFrom: 'with love, the Rathore & Shekhawat families',
  hashtag: '#ArjunWedsSiya',
};
```

### How the script describes the flow

```
Gauri Shankar – tap the velvet curtains, they draw apart onto Shiv ji and Parvati ji,
   and the invitation appears over the parchment. The film stops on its last frame, which
   keeps breathing (lanterns, halos, petals, gold dust). Then one continuous walk down:
   a carved balcony rises in front of the gods, Shiv ji's and Parvati ji's hands reach for
   each other, a lotus blooms around the date, golden lotus vines link the celebrations,
   and the walk ends at a lotus pond at dusk.
   Loaded in <head> (no inline scripts: the site's security policy blocks them).
```

### Section banners in the code (CSS/JS order)

1. 1. at the closed curtains
2. 2. the first page, over the parchment
3. 3. the couple
4. 4. the lotus: the date
5. 6. the venue and the RSVP
6. 7. the lotus pond at dusk
7. small helpers
8. fill in the couple's details from content.js
9. the celebrations: one gold lotus arch each, along the thread
10. things rise in as they scroll into view
11. the wedding's week, and the countdown dial's ticks
12. the living picture on the first page
13. no blinking while scrolling: load every picture below once the curtains open
14. the ending's hands glide in as they come up the screen
15. the curtains
16. The living picture: the last frame keeps breathing
17. The first page: words over the parchment, between the lanterns and the gods
18. First view – the closed curtains
19. Motion
20. The scroll cue on the first page
21. 3. the couple: their portrait in a frame
22. 5. the celebrations, along a golden thread
23. 6b. the RSVP: an ivory card shaped like a temple arch
24. The RSVP form (shared with Padharo Sa): sized in cqw of the card's body
25. 5b. The album: a tall gold frame (media/album-frame.webp, 860 x 1425), the photos inside
26. 7. The ending: Shiv ji's and Parvati ji's hands meeting under the closing words
27. The music button: a gold trishul with a damru, in a round ivory medallion
28. The golden touch glow
29. The scene: one 9:16 box, exactly the film's shape.
30. The walk below: one continuous parchment, the balcony to the lotus pond
31. The RSVP form, in the card's own style: gold hairlines, little diamonds, a lotus on the
32. The RSVP, filling its card: every part runs the full width of the cream panel, a little

### Page sequence (from index.html, in order)

- 💬 the painted scenery behind the whole walk, held still while the page moves over it: Himalayan pines and a lotus pond on one side, a Shiva temple with its saffron flag on the other, peach paper and mist between (media/scenery.webp)
- **&lt;main> id="stage" class="stage"**
- 💬 ============ The scene: one 9:16 picture, the same shape as the film ============ It covers a phone's screen, and on wider screens stands in the middle at full height (over a soft, blurred copy of itself), so Shiv ji and Parvati ji are never cut off. Everything below is placed in shares of this box, so the glows, petals and words always sit on the same spot of the picture.
  - 💬 the film: the velvet curtains draw apart onto Shiv ji and Parvati ji. It plays once and stops on its last frame, which then stays on screen as the page's background. MP4 (H.264) for phones and most browsers; WebM (VP9) for browsers without H.264.
  - 💬 backup only: the film's last frame as a picture, used if the film can't play or on "Skip"
  - 💬 ===== the living picture: after the film stops, its last frame keeps breathing, so the film never seems to end – the lanterns flicker, the gods' halos glow, petals keep drifting down as they did in the film, and gold dust rises =====
  - 💬 ============ The first page, over the parchment ============
  - **&lt;section> id="card" class="card" aria-label="Wedding invitation"**
      - H1: Arjun Siya
- 💬 invites the guest down the page
- 💬 ============ First view: tap the closed curtains (over the film's first frame) ============
  - **&lt;div> id="curtain" class="curtain" aria-label="Tap to open the invitation" role="button"**
- 💬 the song: starts from its beginning with the guest's tap on the curtains (phones only allow sound that a tap starts), and loops. The round button – Shiv ji's golden trishul with its damru and red cloth (media/trishul.webp) – pauses it or plays it again (script.js, music(); music in content.js).
- 💬 =================================================================== Everything below appears once the curtains have opened: one continuous walk from the balcony down to the lotus pond. The painted scenery stays still behind all of it and each picture melts into it at its edges, so it reads as one scene. ===================================================================
- 💬 ============ The balcony ============ As the guest starts to scroll, a carved sandstone jharokha balcony – bougainvillea and white lilies spilling over its ends – rises up in front of Shiv ji and Parvati ji (the first page holds still for a moment), and its base melts into the mist below.
- 💬 ============ 3. The couple ============ Their portrait in a gold-edged frame on a paper mount, a lotus sprig at its corner; the frame rises in and the picture drifts slowly. The picture is couplePhoto in content.js.
- **&lt;section> id="milan" class="milan" aria-label="The couple"**
- 💬 two lanterns from the first page, hanging on gold chains either side, swaying gently, their light flickering
  - **&lt;header> class="milan__words"**
- **&lt;section> id="vow" class="vow" aria-label="Wedding date and venue"**
  - 💬 the wedding's week: seven days, the day itself ringed by a gold lotus
  - 💬 the countdown: the days left in the middle of a dial of 60 gold ticks, which empty one by one as the seconds go; hours, minutes and seconds beneath
- 💬 ============ 5. The celebrations ============ One painted page each, stepping left and right down the page in a zig-zag, each hung from the one above by a golden lotus vine with jhumka bells; static, no animation (built by script.js, events()).
- **&lt;section> id="utsav" class="utsav"**
  - **&lt;header> class="utsav__head"**
      - H2: Mangal Utsav
- 💬 ============ 5b. The album ============ The couple's photos inside a tall gold frame (media/album-frame.webp). Each new photo blooms in through an opening lotus while the last one softly fades back; it moves on by itself every few seconds, and a swipe, a tap or the arrows turn it by hand (built by script.js, album(), from album in content.js).
- **&lt;section> id="album" class="album"**
    - H2: Our Album
- 💬 ============ 6. The RSVP ============
- **&lt;section> id="rsvp" class="rsvp"**
  - **&lt;header> class="rsvp__head"**
      - H2: Will you bless us?
- 💬 ============ 7. The lotus pond at dusk ============
- **&lt;section> id="finale" class="finale" aria-label="Closing words"**
- 💬 the ending: Shiv ji's hand from the left, palm open, and Parvati ji's from the right, holding a lotus out to him; they glide in towards each other as the ending comes into view, a soft light blooming between them, then rest there, floating gently
- 💬 a small lotus mark, drawn once and used by the dividers

**Buttons:** Skip · Pause the music · Add to my calendar · Previous photo · Next photo · One fewer guest · One more guest · Send my reply · Change my reply · Copy a link to change it from another phone

### Media files

media/album-1.webp, media/album-2.webp, media/album-3.webp, media/album-4.webp, media/album-frame.webp, media/balcony.webp, media/couple.webp, media/curtain-end.webp, media/curtain-poster.webp, media/curtain.mp4, media/curtain.webm, media/end-gauri.webp, media/end-shiv.webp, media/lantern.webp, media/lotus-frame.webp, media/lotus-vine.webp, media/offer-lotus.webp, media/rsvp-frame.webp, media/scene-haldi.webp, media/scene-mehendi.webp, media/scene-sangeet.webp, media/scene-wedding.webp, media/scenery-phone.webp, media/scenery-tall.webp, media/scenery.webp, media/song.mp3, media/trishul.webp

**Shared files used:** /shared/lib/dv.js, /shared/lib/rsvp-client.js, /shared/lib/vendor/ScrollTrigger.min.js, /shared/lib/vendor/gsap.min.js, /shared/lib/vendor/lenis.min.js
