# emerald-jharokha

| | |
|---|---|
| Occasion | Wedding |
| Theme | Emerald & gold jharokha, flora ornaments |
| Opening | Animated lotus medallion opens into a portal |
| Came from | Dreamy Vibes (`/dreamyvibes/templates/wedding/emerald-jharokha`) |
| Build pattern | C · content.js + css/ js/ images/ audio/ fonts/ (GSAP/Lenis) |
| RSVP | API (rsvp-client) |
| Music | song file + synthesised |
| On home page | no |
| URL | `/templates/dreamyvibes/emerald-jharokha/` (old `/templates/emerald-jharokha/` redirects here) |
| Folder | `public/templates/dreamyvibes/emerald-jharokha/` |

## The guest's journey, step by step

1. Intro: a lotus medallion that opens into a portal
2. Hero: arch frame, names drawn in gold
3. Shlok / blessing
4. Couple / hosts in arch photo frames
5. Our story
6. Events as tarot cards
7. Countdown
8. Venue
9. Gallery: a photo book whose pages turn by themselves (+ lightbox)
10. Family
11. RSVP (shared rsvp-client)
12. Footer: the sign-off framed in white roses and gold

**Notes:** Uses GSAP + ScrollTrigger + Lenis; ornaments drawn in ornaments.js. content.js can switch whole sections off.

---

## Extracted reference

_Generated from the template's files: page sections and their code comments in order, the content/config the family edits, and the media list._


- **Page title:** Mira & Advait · 11 February 2027
- **Description:** You are warmly invited to the wedding of Mira and Advait, The Emerald Bagh, Jaipur.
- **Build pattern:** C · content.js + css/ js/ images/ audio/ (editable content file, split folders)
- **Code size:** index.html 369 lines (inline JS ~0, inline CSS ~0); JS files: content.js, js/emerald-jharokha.js, js/ornaments.js
- **Fonts:** great-vibes.woff2, jost.woff2, playfair-italic.woff2, playfair.woff2
- **Features detected:** Tap-to-open gate, Envelope / card opening, Countdown timer, Event schedule / timeline, Photo gallery / carousel, Love story / journey, Couple / family section, RSVP form, Add to calendar (.ics), Map / directions, Background music + toggle, Personal guest name (?to= / ?guest=), Particles (petals/sparkles/diyas), Scroll-driven animation (pinned/scrub), Reveal-on-scroll, Smooth scroll (Lenis), GSAP, Dress code, Share / WhatsApp, Low-end device tiers (DV.lite/mid), Language: Hindi/Devanagari

### What the family edits (content.js)

**Fields:** occasion, title, names, joiner, initials, hashtag, date, dateLong, dateShort, place, city, colors, sections, shlok, hosts, story, events, countdown, venue, gallery, family, rsvp, intro, kicker, to, guest, hint, hero, tagline, headings, invocation, text, meaning, name, role, note, photo, focus, alt, when, key, day, start, swatches, address, mapsQuery, notes, deadline, maxGuests, endpoint, turnstileSiteKey, whatsapp, share, footer, line, volume, music, src, fadeIn, meta, description, image

```js
/*
  Emerald Jharokha — invitation content (wedding demo)
  ----------------------------------------------------
  Everything that changes from client to client lives in this one file:
  names, dates, wording, events, photos, colours, music and which sections show.
  A new invitation is a copy of this folder with this file edited.

  Good to know
  - Dates use ISO format with the time zone, e.g. 2027-02-11T19:00:00+05:30.
  - Paths are relative to this folder.
  - Photos: write 'images/name' (no extension) to use name-480/-1080 .avif/.webp
    files made by `npm run images`, or give any single file ('images/photo.jpg').
  - In titles, *a word between stars* is shown in italics.
  - Greet a guest by name with a link such as  index.html?to=The%20Sharma%20Family
  - After editing, run `npm run meta -- <folder>` so WhatsApp previews show the
    new title and picture (see docs/README.md).
*/
window.INVITE = {
  /* wedding | engagement | birthday | housewarming | babyshower | other */
  occasion: 'wedding',

  /* the invitation's name (dashboard, browser tab) */
  title: 'Mira & Advait',
  /* one or two names, drawn in gold on the first screen, in this order */
  names: ['Mira', 'Advait'],
  joiner: '&',
  /* on the wax seal and the footer monogram */
  initials: ['M', 'A'],
  hashtag: '#MiraWedsAdvait',

  /* the main moment: drives the countdown */
  date: '2027-02-11T19:00:00+05:30',
  dateLong: 'Thursday, 11 February 2027',
  dateShort: '11 · 02 · 2027',
  place: 'The Emerald Bagh, Jaipur',
  city: 'Jaipur',

  /* optional colour changes, e.g. { emerald: '#245E4A', antiqueGold: '#B08D57' }
     keys: ivory, pearl, emeraldDeep, emerald, sage, mintWash, antiqueGold, ink */
  colors: {},

  /* switch any section off with false */
  sections: {
    shlok: true,
    hosts: true,
    story: true,
    events: true,
    countdown: true,
    venue: true,
    gallery: true,
    family: true,
    rsvp: true
  },

  /* the envelope screen */
  intro: {
    kicker: '॥ शुभ विवाह ॥',
    to: 'For',
    guest: 'our dearest family & friends',   /* replaced by ?to=Name */
    hint: 'Tap to open your invitation'
  },

  hero: {
    kicker: 'Together with their families',
    tagline: 'request the pleasure of your company at their wedding'
  },

  /* the wording above each section; *word* = italics */
  headings: {
    hosts:     { eyebrow: 'The bride & the groom', title: 'Two hearts, *one promise*' },
    story:     { eyebrow: 'Our story', title: 'How it *began*' },
    events:    { eyebrow: 'The celebrations', title: 'Four days of *joy*', note: 'Each card turns as you reach it. Tap “Add to calendar” to keep the date.' },
    countdown: { eyebrow: 'Counting the days', title: 'Until we say *forever*', after: 'The celebrations have begun' },
    venue:     { eyebrow: 'The venue', title: 'Where we *gather*' },
    gallery:   { eyebrow: 'Moments', title: 'A few of our *favourite* days', end: 'and many more to come' },
    family:    { eyebrow: 'With love', title: 'With best *compliments* from' },
    rsvp:      { eyebrow: 'Kindly reply by {deadline}', title: 'Will you *join us*?' }
  },

  shlok: {
    invocation: '॥ श्री गणेशाय नमः ॥',
    text: 'वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ ।\nनिर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा ॥',
    meaning: 'O Lord of the curved trunk and mighty form, radiant as a million suns, bless every beginning and keep it free of obstacles, always.'
  },

  /* the bride and groom (or the hosts); photo is optional, the initial is shown without one.
     focus (optional) is which part of the photo to keep in the frame's window, e.g. '75% 40%' */
  hosts: [
    {
      name: 'Mira Khanna',
      role: 'The Bride',
      note: 'Daughter of Mrs. Radhika & Mr. Sameer Khanna',
      photo: 'images/host-bride',
      focus: '50% 30%',
      alt: 'Mira smiling in a garden, in a blush embroidered lehenga with a sheer veil and a gold maang tikka'
    },
    {
      name: 'Advait Bhatia',
      role: 'The Groom',
      note: 'Son of Mrs. Nidhi & Mr. Rohan Bhatia',
      photo: 'images/host-groom',
      focus: '50% 30%',
      alt: 'Advait smiling in a garden, in an emerald green sherwani with a peach rose at the chest'
    }
  ],

  story: [
    {
      when: 'Delhi · Winter 2019',
      title: 'A borrowed book',
      text: 'She lent him a dog-eared copy of her favourite poems at a friend’s wedding. He took a year to return it, and a lifetime to stop quoting it.',
      photo: 'images/couple-laughter',
      alt: 'Mira and Advait laughing together in a garden, both dressed in emerald green and gold'
    },
    {
      when: 'Jaipur · Diwali 2025',
      title: 'Under the jharokha',
      text: 'On a palace balcony lit with a hundred diyas, he asked. She said yes before he could finish the line he had practised for weeks.',
      photo: 'images/couple-foreheads',
      alt: 'A close moment between Mira and Advait, her hand resting on his chest, both smiling'
    },
    {
      when: 'Jaipur · 11 February 2027',
      title: 'Seven steps',
      text: 'Seven vows around the sacred fire, with everyone we love beside us. Come and be part of our forever.',
      photo: 'images/promise',
      alt: 'A groom’s hand gently holding his bride’s hand, a diamond ring on her finger'
    }
  ],

  /*
    Each event becomes a card, a calendar file and an RSVP choice.
    key: short id (lowercase letters, numbers, hyphens), used by the RSVP dashboard.
    icon: mehendi, haldi, sangeet, wedding, reception, engagement, birthday,
          puja, griha, babyshower, dinner, music (or give a photo instead).
  */
  events: [
    {
      key: 'mehendi', name: 'Mehendi', icon: 'mehendi',
      tagline: 'Henna, folk songs and long afternoons',
      day: 'Tuesday', date: '9 February 2027', time: '3:00 PM onwards',
      start: '2027-02-09T15:00:00+05:30', end: '2027-02-09T19:00:00+05:30',
      venue: 'The Mango Grove', dress: 'Shades of green',
      swatches: ['#1F5C45', '#A8BFA3', '#EEF3EC']
    },
    {
      key: 'haldi', name: 'Haldi', icon: 'haldi',
      tagline: 'Turmeric, marigolds and laughter',
      day: 'Wednesday', date: '10 February 2027', time: '10:00 AM',
      start: '2027-02-10T10:00:00+05:30', end: '2027-02-10T13:00:00+05:30',
      venue: 'The Courtyard', dress: 'Yellow and ivory',
      swatches: ['#E2B547', '#F4E3A8', '#FBF8F1']
    },
    {
      key: 'sangeet', name: 'Sangeet', icon: 'sangeet',
      tagline: 'Both families take the stage',
      day: 'Wednesday', date: '10 February 2027', time: '7:30 PM',
      start: '2027-02-10T19:30:00+05:30', end: '2027-02-10T23:30:00+05:30',
      venue: 'The Durbar Hall', dress: 'Jewel tones and sparkle',
      swatches: ['#0F3D2E', '#7A2E4F', '#B8955A']
    },
    {
      key: 'wedding', name: 'Wedding', icon: 'wedding',
      tagline: 'The pheras, under the evening sky',
      day: 'Thursday', date: '11 February 2027', time: '7:00 PM',
      start: '2027-02-11T19:00:00+05:30', end: '2027-02-11T23:00:00+05:30',
      venue: 'The Lotus Lawn', dress: 'Traditional finery',
      swatches: ['#8C2F39', '#B8955A', '#FBF8F1']
    },
    {
      key: 'reception', name: 'Reception', icon: 'reception',
      tagline: 'Dinner and dancing by lantern light',
      day: 'Friday', date: '12 February 2027', time: '8:00 PM',
      start: '2027-02-12T20:00:00+05:30', end: '2027-02-13T00:30:00+05:30',
      venue: 'The Sheesh Mahal Terrace', dress: 'Black tie, Indian or western',
      swatches: ['#2B2B2B', '#0F3D2E', '#E3CF9F']
    }
  ],

  venue: {
    name: 'The Emerald Bagh',
    address: 'Amer Road, Jaipur, Rajasthan',
    /* what Google Maps should search for: an address or a place name */
    mapsQuery: 'Amer Fort, Jaipur',
    photo: 'images/venue-lake-palace',
    alt: 'An ivory palace by a lake in the soft evening light',
    notes: [
      { label: 'Getting here', text: 'Jaipur International Airport (JAI) is about forty minutes away. Cars will meet every flight on the 8th and 9th.' },
      { label: 'Staying', text: 'Rooms are held for our guests at the Bagh and two hotels nearby until 10 January.' },
      { label: 'Weather', text: 'Sunny days around 24°C and cool evenings near 10°C. Bring a shawl for the reception.' }
    ]
  },

  gallery: [
    { photo: 'images/gallery-archway', alt: 'The couple walking hand in hand through a carved stone archway hung with flowers, both in deep maroon and gold', caption: 'Through the archway' },
    { photo: 'images/gallery-noir', alt: 'The couple in black against a dark, gold-streaked wall, she laughing as she looks at him', caption: 'An evening in black and gold' },
    { photo: 'images/gallery-staircase', alt: 'The couple smiling at each other on a marble palace staircase, he in ivory and gold and she in red', caption: 'On the palace stairs' },
    { photo: 'images/gallery-rain', alt: 'The couple close together under a clear umbrella in the evening rain, lantern light glowing behind them', caption: 'Rain, and one umbrella' },
    { photo: 'images/gallery-sunset', alt: 'The couple holding hands in a golden field at sunset, he in ivory and she in blush pink', caption: 'Golden hour' }
  ],

  /* "With best compliments from": any number of groups, each a list of names */
  family: [
    { title: 'With blessings from', names: ['Smt. Shanti Devi & Late Shri Harish Khanna', 'Smt. Usha & Shri Prakash Bhatia'] },
    { title: 'With best compliments from', names: ['Mr. & Mrs. Vivek Khanna', 'Mr. & Mrs. Anand Bhatia', 'Mr. & Mrs. Karan Sethi', 'The Khanna & Bhatia families'] },
    { title: 'Eagerly awaiting', names: ['Little Aanya, Vihu & Reyansh'] }
  ],

  rsvp: {
    deadline: '10 January 2027',
    maxGuests: 6,
    /*
      Where replies are sent. `npm run invite` fills this in as
      '/api/rsvp/<slug>', which saves replies for the client's private
      dashboard. Leave empty for the demo (replies stay in the guest's browser).
    */
    endpoint: '',
    /* Cloudflare Turnstile site key: a quiet "not a robot" check (see README.md) */
    turnstileSiteKey: '0x4AAAAAAGC43kqgWQOCSh1z',
    /* optional: a WhatsApp number (country code, digits only) for "Reply on WhatsApp" */
    whatsapp: ''
  },

  /* the "Share on WhatsApp" message; {url} is the invitation link */
  share: 'You are invited to the wedding of Mira & Advait, 11 February 2027 in Jaipur. {url}',

  footer: {
    line: 'With love, and gratitude for your blessings'
  },

  /*
    Background music (same behaviour as the Moonlit Vows song): it starts the moment
    the guest taps the medallion and the card opens (phones allow sound only after a
    tap), fades in, and loops. The music button in the corner pauses and resumes it,
    and little notes drift up from it while it plays. Remove this block for no music.
    audio/forever.mp3 is the whole track; it begins at 0:32.
    start: seconds to skip into the file (a loop comes back to this point);
    volume: 0 to 1; fadeIn: seconds.
  */
  music: {
    src: 'audio/forever.mp3',
    start: 32,
    volume: 0.7,
    fadeIn: 3
  },

  /* the link preview on WhatsApp and other apps: run `npm run meta -- <folder>` after editing */
  meta: {
    title: 'Mira & Advait · 11 February 2027',
    description: 'You are warmly invited to the wedding of Mira and Advait, The Emerald Bagh, Jaipur.',
    image: 'images/og-wedding.jpg'
  }
};
```

### How the script describes the flow

```
=====================================================================
   Emerald Jharokha — rendering, the opening, motion and every interaction
   Reads window.INVITE (content.js). Uses GSAP + ScrollTrigger and Lenis
   from ../vendor, and the ornaments from ornaments.js.
   =====================================================================
```

### Section banners in the code (CSS/JS order)

1. fonts (self-hosted latin subsets, SIL OFL)
2. tokens
3. base
4. type
5. buttons: a gold underline draws in on hover
6. 1. The opening: a lotus medallion that opens into a portal
7. 2. Hero
8. 3. Sections
9. shlok
10. arch photo frame (hosts, story, venue)
11. hosts
12. photo frames: each section frames its photos differently
13. story
14. events: tarot cards
15. countdown
16. venue
17. gallery: a photo book whose pages turn by themselves
18. family
19. RSVP
20. footer: the ending, framed in white roses and gold
21. music
22. lightbox
23. petals, cursor glow, toast
24. Larger screens
25. Reduced motion: everything becomes a simple fade
26. Emerald Jharokha — No. 03 · a Sweet Events invitation
27. 1. Colours, words and the guest's name
28. 2. Sections: switched off, empty, or on (and their backgrounds)
29. 3. Pictures: 'images/name' → AVIF/WebP at 480 and 1080; or one file
30. 5. Hero: the arch frame and the names (drawn in gold later)
31. 6. Shlok, hosts, story
32. 7. Events: tarot cards
33. 8. Countdown: gold digits that roll
34. 9. Venue
35. 11. Family
36. 12. Toast + hashtag
37. 13. RSVP (same API and behaviour as the other templates)
38. 14. Music: fades in through Web Audio (iPhones ignore volume)
39. 15. Smooth scroll, reveals and the section transitions
40. 16. Lightbox with a FLIP open and close
41. 17. Petals and the cursor glow
42. 18. Golden shine on the envelope screen: tiny twinkling dots streaming down the lower left and up the upper right
43. 19. The opening
44. 20. Go
45. Emerald Jharokha — rendering, the opening, motion and every interaction
46. 10. Gallery: a photo book that turns its own pages
47. small motifs
48. divider: hairline vine, mango leaves, lotus bud
49. mandala quarter rosette for card corners (corner at 0,0)
50. a big faint mandala ring (behind the names)
51. toran: festoons of mango leaves and buds
52. hanging brass diya on three chains (hangs from 0,-400)
53. event emblems (64 × 64, monoline)
54. the back of a tarot card
55. the little studded door of the invitation card (left half)
56. the gold wax seal: an irregular pool of wax with a pressed ring
57. the sprite

### Page sequence (from index.html, in order)

- 💬 ===================== The lotus medallion (opening animation) =====================
- **&lt;div> id="intro" class="intro"**
- **&lt;main> id="main"**
- 💬 ===================== Hero =====================
  - **&lt;section> id="home" class="hero"**
- 💬 ===================== Shlok / blessing =====================
  - **&lt;section> id="blessing" class="sec shlok" aria-label="Blessing"**
- 💬 ===================== Couple / hosts =====================
  - **&lt;section> id="couple" class="sec hosts"**
    - **&lt;header> class="head"**
- 💬 ===================== Our story =====================
  - **&lt;section> id="story" class="sec story"**
    - **&lt;header> class="head"**
- 💬 ===================== Events =====================
  - **&lt;section> id="celebrations" class="sec events"**
    - **&lt;header> class="head"**
- 💬 ===================== Countdown =====================
  - **&lt;section> id="countdown" class="sec countdown"**
    - **&lt;header> class="head head--light"**
- 💬 ===================== Venue =====================
  - **&lt;section> id="venue" class="sec venue"**
    - **&lt;header> class="head"**
- 💬 ===================== Gallery =====================
  - **&lt;section> id="gallery" class="sec gallery"**
    - **&lt;header> class="head"**
- 💬 ===================== Family =====================
  - **&lt;section> id="family" class="sec family"**
    - **&lt;header> class="head"**
- 💬 ===================== RSVP =====================
  - **&lt;section> id="rsvp" class="sec rsvp"**
    - **&lt;header> class="head"**
- 💬 ===================== Footer =====================
- **&lt;footer> id="footer" class="footer"**
- 💬 the ending: the whole sign-off sits inside a frame of white roses and gold
- 💬 music: appears once the invitation is open (if content.js has a song)
- 💬 a rose that fills with gold, bottom to top, as the guest scrolls down the page (like Moonlit Vows' waxing moon)
- 💬 photo viewer
- **&lt;div> id="lb" class="lb" aria-label="Photo viewer" role="dialog"**

**Buttons:** Open your invitation · Skip · Add every event to your calendar · Previous page · Next page · Pause the pages turning · One fewer guest · One more guest · Send my reply · Change my reply · Copy a link to change it from another phone · Tap to copy · Pause the music · Close · Previous photo · Next photo

### Media files

audio/forever.mp3, images/flora/bouquet.webp, images/flora/ending-tall.webp, images/flora/ending-wide.webp, images/flora/frame-emerald-floral.webp, images/flora/ganesha.webp, images/flora/magnolia-ehret.webp, images/flora/magnolia-gold.webp, images/flora/magnolia-leaf.webp, images/flora/pink-rose-divider.webp, images/flora/pink-rose-spray.webp, images/flora/rhododendron.webp, images/flora/side-l.webp, images/flora/side-r.webp, images/flora/vine.webp, images/og-wedding.jpg

**Shared files used:** /shared/lib/dv.js, /shared/lib/rsvp-client.js, /shared/lib/vendor/ScrollTrigger.min.js, /shared/lib/vendor/gsap.min.js, /shared/lib/vendor/lenis.min.js
