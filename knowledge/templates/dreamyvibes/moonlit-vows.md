# moonlit-vows

| | |
|---|---|
| Occasion | Wedding |
| Theme | Night sky, moon, stardust |
| Opening | Break the seal, doors swing open |
| Came from | Dreamy Vibes (`/dreamyvibes/templates/wedding/moonlit-vows`) |
| Build pattern | C · content.js + css/ js/ images/ audio/ fonts/ (GSAP/Lenis) |
| RSVP | API (rsvp-client) |
| Music | song file + synthesised |
| On home page | no |
| URL | `/templates/dreamyvibes/moonlit-vows/` (old `/templates/moonlit-vows/` redirects here) |
| Folder | `public/templates/dreamyvibes/moonlit-vows/` |

## The guest's journey, step by step

1. Gate: break the seal, the doors swing open
2. Hero: night sky with twinkling stars (shooting star on tap)
3. Countdown
4. Invitation wording
5. Our story
6. Celebrations: a sideways track with arrows, drag and progress
7. Gallery + moon album: polaroids orbit the moon; tap opens the album; lightbox zooms from the photo
8. Venue: photo drifts as you scroll
9. RSVP (shared rsvp-client)
10. Footer; hashtag + toast

**Notes:** Moon-phase progress button (waxes as you scroll); every click leaves stardust.

---

## Extracted reference

_Generated from the template's files: page sections and their code comments in order, the content/config the family edits, and the media list._


- **Page title:** Ananya & Vihaan · 11 December 2027
- **Description:** You are invited to the wedding of Ananya and Vihaan, Lake Pichola, Udaipur.
- **Build pattern:** C · content.js + css/ js/ images/ audio/ (editable content file, split folders)
- **Code size:** index.html 401 lines (inline JS ~0, inline CSS ~0); JS files: content.js, js/moonlit-vows.js
- **Fonts:** Cinzel, Cormorant+Garamond, Manrope, Pinyon+Script, Tiro+Devanagari+Hindi
- **Features detected:** Tap-to-open gate, Doors / curtain opening, Countdown timer, Event schedule / timeline, Photo gallery / carousel, Love story / journey, Couple / family section, RSVP form, Add to calendar (.ics), Map / directions, Background music + toggle, Personal guest name (?to= / ?guest=), Particles (petals/sparkles/diyas), Scroll-driven animation (pinned/scrub), Reveal-on-scroll, Dress code, Low-end device tiers (DV.lite/mid), Language: Hindi/Devanagari

### What the family edits (content.js)

**Fields:** couple, bride, groom, monogram, hashtag, blessing, weddingStart, dateLong, dateRoman, place, hero, photo, alt, music, src, start, volume, fadeIn, families, story, when, title, text, focus, events, key, name, tagline, day, date, time, end, venue, dress, swatches, gallery, address, mapsQuery, notes, rsvp, deadline, maxGuests, endpoint, turnstileSiteKey

```js
/*
  Moonlit Vows — invitation content
  ---------------------------------
  Everything that changes from couple to couple lives in this one file:
  names, dates, events, photos and the RSVP settings. The page reads it
  on load, so a new invitation is a copy of this folder with this file edited.

  Dates use ISO format with the time zone, e.g. 2027-12-11T17:30:00+05:30.
  Photos are paths relative to this folder.

  Guests can be greeted by name with a link such as:
    index.html?to=The%20Sharma%20Family
*/
window.INVITE = {
  couple: {
    bride: 'Ananya',
    groom: 'Vihaan',
    monogram: ['A', 'V'],
    hashtag: '#AnanyaWedsVihaan'
  },

  /* shown above the names; set to '' to hide */
  blessing: '॥ श्री गणेशाय नमः ॥',

  /* the wedding ceremony itself: drives the countdown */
  weddingStart: '2027-12-11T17:30:00+05:30',
  dateLong: 'Saturday, 11 December 2027',
  dateRoman: '12 · XII · MMXXVI',
  place: 'Lake Pichola, Udaipur',

  hero: {
    photo: 'images/hero-palace-walk.jpg',
    alt: 'A bride and groom walk hand in hand towards a palace gateway lined with flowers and candles'
  },

  /*
    Background song: it starts the moment the guest breaks the seal and the
    doors open (phones only allow sound after a tap), fades in, and loops.
    The moon button in the corner pauses and resumes it.
    audio/te-amo.mp3 is already cut to begin at 0:42 of the original track.
    start: seconds to skip into the file; volume: 0 to 1; fadeIn: seconds.
    Remove this block for an invitation without music.
  */
  music: {
    src: 'audio/te-amo.mp3',
    start: 0,
    volume: 0.7,
    fadeIn: 3
  },

  families: {
    bride: { parents: 'Mrs. Meera & Mr. Rajiv Sharma', relation: 'daughter' },
    groom: { parents: 'Mrs. Kavya & Mr. Arjun Mehta', relation: 'son' }
  },

  /* three chapters, drawn as three phases of the moon */
  story: [
    {
      when: 'Mumbai · Monsoon 2019',
      title: 'A shared umbrella',
      text: 'One umbrella, two strangers and a bus that never came. We talked until the rain stopped, and then kept talking.',
      photo: 'images/story-1-first-meeting.jpg',
      alt: 'Two hands reaching for each other at dusk'
    },
    {
      when: 'Udaipur · Sharad Purnima 2025',
      title: 'The question',
      text: 'Under the brightest moon of the year, by the same lake we will marry beside, he asked. She said yes before he finished.',
      photo: 'images/couple-beach.jpg',
      alt: 'The couple walking along the shore at sunset, foreheads close, both smiling',
      focus: '50% 30%'
    },
    {
      when: 'Udaipur · 11 December 2027',
      title: 'Forever, by moonlight',
      text: 'Seven steps around the sacred fire, and a lifetime after. It would mean the world to have you beside us.',
      photo: 'images/couple-aisle.jpg',
      alt: 'The bride in a navy lehenga and the groom in an ivory sherwani walking arm in arm down a candlelit aisle',
      focus: '45% 35%'
    }
  ],

  /* each event can be added to a guest's calendar; end is optional (3 hours by default) */
  events: [
    {
      key: 'haldi',
      name: 'Haldi',
      tagline: 'A morning of turmeric and laughter',
      day: 'Thursday',
      date: '9 December',
      time: '10:00 AM',
      start: '2027-12-09T10:00:00+05:30',
      end: '2027-12-09T13:00:00+05:30',
      venue: 'The Sun Courtyard',
      dress: 'Shades of yellow',
      swatches: ['#F2C14E', '#F8DE8F', '#FFF4D6'],
      photo: 'images/couple-cheek.jpg',
      alt: 'The groom playfully pinching the bride’s cheek as she laughs'
    },
    {
      key: 'mehendi',
      name: 'Mehendi',
      tagline: 'Henna, music and long stories',
      day: 'Thursday',
      date: '9 December',
      time: '4:00 PM',
      start: '2027-12-09T16:00:00+05:30',
      end: '2027-12-09T20:00:00+05:30',
      venue: 'The Garden Terrace',
      dress: 'Greens and florals',
      swatches: ['#3F6B4E', '#8DB596', '#E7D9B5'],
      photo: 'images/event-mehendi.jpg',
      alt: 'Henna being drawn onto a bride’s arm'
    },
    {
      key: 'sangeet',
      name: 'Sangeet',
      tagline: 'Both families take the stage',
      day: 'Friday',
      date: '10 December',
      time: '7:30 PM',
      start: '2027-12-10T19:30:00+05:30',
      end: '2027-12-10T23:30:00+05:30',
      venue: 'The Durbar Hall',
      dress: 'Indo-western glamour',
      swatches: ['#7A2E4F', '#C9A86A', '#1E2340'],
      photo: 'images/event-sangeet.jpg',
      alt: 'Strings of warm lights glowing in the dark'
    },
    {
      key: 'wedding',
      name: 'Wedding',
      tagline: 'The pheras, at golden hour',
      day: 'Saturday',
      date: '11 December',
      time: '5:30 PM',
      start: '2027-12-11T17:30:00+05:30',
      end: '2027-12-11T20:30:00+05:30',
      venue: 'The Lakeside Mandap',
      dress: 'Traditional finery',
      swatches: ['#A3222E', '#D9C49A', '#F4E9D8'],
      photo: 'images/couple-friends.jpg',
      alt: 'The couple beneath a floral mandap, surrounded by cheering friends and sparklers'
    },
    {
      key: 'reception',
      name: 'Reception',
      tagline: 'Dinner and dancing under the moon',
      day: 'Saturday',
      date: '11 December',
      time: '9:00 PM',
      start: '2027-12-11T21:00:00+05:30',
      end: '2027-12-12T01:00:00+05:30',
      venue: 'The Moonlit Terrace',
      dress: 'Midnight hues, black tie',
      swatches: ['#121A2A', '#3A4A6E', '#D9C49A'],
      photo: 'images/couple-dance.jpg',
      alt: 'The couple dancing on a marble floor, her starry navy gown swirling'
    }
  ],

  gallery: [
    { photo: 'images/couple-cheek.jpg', alt: 'The groom playfully pinching the bride’s cheek as she laughs', caption: 'That smile' },
    { photo: 'images/gallery-02-henna.jpg', alt: 'Hands covered in intricate henna', caption: 'Mehendi, the night before' },
    { photo: 'images/couple-aisle.jpg', alt: 'The couple walking arm in arm down a candlelit aisle lined with blue and white flowers', caption: 'Down the aisle' },
    { photo: 'images/gallery-04-rings.jpg', alt: 'A hennaed hand wearing rings', caption: 'The rings' },
    { photo: 'images/gallery-05-promise.jpg', alt: 'One hand placing a ring on another, softly lit', caption: 'A promise' },
    { photo: 'images/couple-friends.jpg', alt: 'Friends cheering and teasing the couple beneath the mandap', caption: 'Our people' },
    { photo: 'images/couple-dance.jpg', alt: 'The couple dancing on a marble floor, seen from above', caption: 'First dance' },
    { photo: 'images/couple-beach.jpg', alt: 'The couple on the beach at sunset', caption: 'Golden hour' }
  ],

  venue: {
    name: 'The Lakeside Palace',
    address: 'Lake Pichola, Udaipur, Rajasthan',
    mapsQuery: 'Lake Pichola, Udaipur',
    photo: 'images/venue-lake-palace.jpg',
    alt: 'A white palace lit up at night, reflected in the still lake',
    notes: [
      { label: 'Getting here', text: 'Maharana Pratap Airport (UDR) is about forty minutes away by car. We will arrange pickups for every flight on the 9th and 10th.' },
      { label: 'Staying', text: 'Rooms are held for our guests until 20 November. Mention our names when you book.' },
      { label: 'Weather', text: 'Warm afternoons and cool nights around 12°C. Bring a shawl for the moonlit reception.' }
    ]
  },

  rsvp: {
    deadline: '20 November 2027',
    maxGuests: 6,
    /*
      Where replies are sent. `npm run invite` fills this in as
      '/api/rsvp/<slug>', which saves replies for the couple's private
      dashboard. Leave empty for the demo (replies stay in the guest's browser).
      Any other endpoint that accepts a JSON POST (Formspree, Apps Script) also works.
    */
    endpoint: '',
    /* Cloudflare Turnstile site key: a quiet "not a robot" check (see README.md) */
    turnstileSiteKey: '0x4AAAAAAGC43kqgWQOCSh1z'
  }
};
```

### How the script describes the flow

```
Moonlit Vows — rendering, motion and every click interaction
```

### Section banners in the code (CSS/JS order)

1. type
2. buttons
3. chrome
4. the gate
5. hero
6. countdown
7. paper sections
8. story
9. celebrations
10. gallery
11. the moon orbit
12. the album that opens out of the moon
13. venue
14. rsvp
15. footer
16. responsive
17. reduced motion
18. Moonlit Vows — a Sweet Events wedding invitation
19. 1. Fill the page from content.js
20. 2. Sparkles — every click leaves a little stardust
21. 3. The gate: break the seal, the doors swing open
22. 4. Night sky — twinkling stars, shooting stars on tap
23. 5. Countdown
24. 6. Scroll reveals
25. 7. Celebrations track: arrows, drag and progress
26. 8. Lightbox, zooming out of the photo you tapped
27. 9. Venue photo drifts as you scroll
28. 10. RSVP
29. 11. Moon-phase progress (the page has no header bar)
30. 12. Hashtag + toast
31. 8b. The moon album: polaroids orbit the moon; tapping opens

### Page sequence (from index.html, in order)

- 💬 shared drawings
- 💬 ===== The gate: break the seal to enter =====
- **&lt;div> id="gate" class="gate"**
- **&lt;main>**
- 💬 ===== Hero =====
  - **&lt;section> id="home" class="hero"**
      - H1: and
- 💬 ===== Countdown =====
  - **&lt;section> id="countdown" class="countdown"**
      - H2: Until we say forever
- 💬 ===== The invitation wording =====
  - **&lt;section> class="invite paper" aria-label="Invitation"**
- 💬 ===== Our story =====
  - **&lt;section> id="story" class="story"**
    - **&lt;header> class="head"**
        - H2: Told in three moons
- 💬 ===== Celebrations =====
  - **&lt;section> id="celebrations" class="events paper"**
    - **&lt;header> class="head head--split"**
        - H2: Five evenings, one story
- 💬 ===== Gallery =====
  - **&lt;section> id="gallery" class="gallery"**
    - **&lt;header> class="head head--center"**
        - H2: Kept by moonlight
    - 💬 the photos orbit a glowing moon; tap the moon (or any photo) to open the album
- 💬 ===== Venue =====
  - **&lt;section> id="venue" class="venue"**
- 💬 ===== RSVP =====
  - **&lt;section> id="rsvp" class="rsvp paper"**
    - **&lt;header> class="rsvp__head"**
        - H2: Will you join us?
    - 💬 takes the form's place while the reply is on its way
- 💬 ===== Footer =====
- **&lt;footer> class="footer"**
- 💬 moon that waxes as you scroll; takes you back to the top. With a song set in content.js it plays and pauses the song instead, like terracotta-sun's sun button.
- 💬 photo album: opens out of the moon
- **&lt;div> id="album" class="album" aria-label="Our photo album" role="dialog"**
- **&lt;header> class="album__top"**
    - H3: Kept by moonlight
- 💬 photo viewer
- **&lt;div> id="lb" class="lb" aria-label="Photo viewer" role="dialog"**

**Buttons:** Break the seal and open the invitation · Make a wish on the moon · Add every event to your calendar · Previous celebrations · Next celebrations · Open our photo album · One fewer guest · One more guest · Seal & send · Change my reply · Copy a link to change it from another phone · Tap to copy · Back to the top · Close album · Previous photo · Next photo · Close

### Media files

audio/seal-break.mp3, audio/te-amo.mp3, images/couple-aisle.jpg, images/couple-beach.jpg, images/couple-cheek.jpg, images/couple-dance.jpg, images/couple-friends.jpg, images/event-mehendi.jpg, images/event-sangeet.jpg, images/gallery-02-henna.jpg, images/gallery-04-rings.jpg, images/gallery-05-promise.jpg, images/hero-palace-walk.jpg, images/rose-corner.webp, images/rose-frame-shadow.webp, images/rose-gateway.webp, images/story-1-first-meeting.jpg, images/venue-lake-palace.jpg

**Shared files used:** /shared/lib/dv.js, /shared/lib/rsvp-client.js
