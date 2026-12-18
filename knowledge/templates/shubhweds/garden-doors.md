# garden-doors

| | |
|---|---|
| Occasion | Wedding |
| Theme | Template-6: sage doors, rose garden, pearls, butterflies |
| Opening | Film: carved sage doors open |
| Came from | Shubh Weds (`/shubhweds/demo/template-6`) |
| Build pattern | D · index.html + assets/js/main.js (minified); content in &lt;script type="application/json"> blocks |
| RSVP | sample form |
| Music | song file |
| On home page | no |
| URL | `/templates/shubhweds/garden-doors/` (old `/templates/garden-doors/` redirects here) |
| Folder | `public/templates/shubhweds/garden-doors/` |

## The guest's journey, step by step

1. Film: carved sage doors "Tap to open" → doors open, ivory curtains part, rose garden with fountain; names appear
2. Invitation: pearl-edged ivory arch + jhumars on leaf wallpaper
3. Scratch the sage-glitter heart → date → Save the date (.ics)
4. The celebrations: arched cards hung on a string of pearls that draws itself (butterflies)
5. Countdown in four sage windows of a plaque
6. Our moments: watercolour-bleed gallery, auto every 5 s
7. RSVP: blush card (sample — logs only)
8. Thank you: rose terrace, hashtag, "Send a blessing" carried by a butterfly

**Notes:** JSON blocks: functions-config, gallery-config, thanks-config.

> **Note:** this template's JS is minified and starts with a guard that blocks right-click and dev tools and redirects to sweetevents.in on any other domain. Read the CSS and index.html comments; there is no readable JS source here.

## Content blocks (`<script type="application/json">` in index.html)

### functions-config

```json
{
  "couple": "Vihaan & Anaya",
  "functions": [
    {
      "id": "haldi",
      "name": "Haldi",
      "subtitle": "",
      "start": "2027-02-19T10:00:00+05:30",
      "end": "2027-02-19T13:00:00+05:30",
      "venueName": "Poolside Courtyard",
      "venueAddress": "The Palace Lawns, Udaipur",
      "mapUrl": "",
      "dressCode": { "text": "Shades of yellow" },
      "accent": "#E8B85C",
      "image": "/shared/media/template-6/function-haldi.webp",
      "butterfly": "/shared/media/template-6/butterfly-pink"
    },
    {
      "id": "mehendi",
      "name": "Mehendi",
      "subtitle": "",
      "start": "2027-02-19T16:00:00+05:30",
      "end": "2027-02-19T20:00:00+05:30",
      "venueName": "Garden Terrace",
      "venueAddress": "The Palace Lawns, Udaipur",
      "mapUrl": "",
      "dressCode": { "text": "Greens & pastels" },
      "accent": "#9DAA80",
      "image": "/shared/media/template-6/function-mehendi.webp",
      "butterfly": "/shared/media/template-6/butterfly-pink"
    },
    {
      "id": "sangeet",
      "name": "Sangeet",
      "subtitle": "",
      "start": "2027-02-20T19:30:00+05:30",
      "end": "2027-02-20T23:30:00+05:30",
      "venueName": "Grand Ballroom",
      "venueAddress": "The Palace Lawns, Udaipur",
      "mapUrl": "",
      "dressCode": { "text": "Indo-western glam" },
      "accent": "#C78A9A",
      "image": "/shared/media/template-6/function-sangeet.webp",
      "butterfly": "/shared/media/template-6/butterfly-pink"
    },
    {
      "id": "wedding",
      "name": "Wedding",
      "subtitle": "Shubh Vivah",
      "start": "2027-02-21T19:00:00+05:30",
      "end": "2027-02-21T23:59:00+05:30",
      "venueName": "The Palace Lawns",
      "venueAddress": "Udaipur, Rajasthan",
      "mapUrl": "",
      "dressCode": { "text": "Traditional ethnic" },
      "accent": "#A8485E",
      "image": "/shared/media/template-6/function-wedding.webp",
      "butterfly": "/shared/media/template-6/butterfly-pink"
    }
  ]
}
```

### gallery-config

```json
{
  "photos": [
    {
      "src": "assets/media/gallery-photo-01.webp",
      "alt": "The couple sitting together among carved stone pillars",
      "caption": "Where it all began",
      "focus": "50% 32%"
    },
    {
      "src": "assets/media/gallery-photo-02.webp",
      "alt": "The couple on a boat at sunset, with gulls over the water",
      "caption": "Hand in hand",
      "focus": "55% 45%"
    },
    {
      "src": "assets/media/gallery-photo-03.webp",
      "alt": "The couple on the steps of a carved sandstone palace",
      "caption": "Our little world",
      "focus": "50% 50%"
    },
    {
      "src": "assets/media/gallery-photo-04.webp",
      "alt": "The couple sitting side by side on old stone steps",
      "caption": "Forever starts here",
      "focus": "45% 50%"
    }
  ]
}
```

### thanks-config

```json
{
  "butterfly": "/shared/media/template-6/butterfly-pink",
  "blessings": [
    "May you keep choosing each other, every single day.",
    "Wishing you a lifetime of laughter and long talks.",
    "May your home always bloom like this garden.",
    "Two hearts, one beautiful story.",
    "May every morning feel like your wedding day.",
    "Here's to forever, and then some.",
    "May love grow sweeter with every season.",
    "Blessings, light and endless happiness to you both."
  ]
}
```


---

## Extracted reference

_Generated from the template's files: page sections and their code comments in order, the content/config the family edits, and the media list._


- **Page title:** Vihaan & Anaya — Sample Wedding Invitation | Sweet Events
- **Description:** A sample wedding invitation website by Sweet Events — carved sage doors and ivory curtains open onto a rose garden, where the couple's names write themselves in.
- **Build pattern:** D · index.html + assets/ (css/js split, no config file)
- **Code size:** index.html 668 lines (inline JS ~105, inline CSS ~7); JS files: assets/js/main.js, assets/js/rsvp.js
- **Fonts:** cinzel-400-700var-latin.woff2, cormorant-garamond-300-700var-latin.woff2, cormorant-garamond-400-italic-latin.woff2, great-vibes-400-latin.woff2, marcellus-400-latin.woff2, tiro-devanagari-hindi-400-invite-subset.woff2
- **Features detected:** Opening film (video intro), Tap-to-open gate, Doors / curtain opening, Scratch-to-reveal, Countdown timer, Event schedule / timeline, Photo gallery / carousel, Couple / family section, RSVP form, Wishes / guestbook, Add to calendar (.ics), Map / directions, Background music + toggle, Particles (petals/sparkles/diyas), Reveal-on-scroll, Dress code, Language: Hindi/Devanagari

### Page sequence (from index.html, in order)

- 💬 Gold ornament, drawn once and reused.
- 💬 1. Opening film ========================================================== The page opens on the film's first frame: two carved sage doors, with the words "Tap to open" in the cartouche where they meet. A tap anywhere plays the film (muted, it has no sound of its own): the doors open, ivory curtains part, and a rose garden with a fountain is revealed. The film stops on that garden, and the words b
- **&lt;header> class="intro"**
  - 💬 The first frame, laid over the video until the film is actually moving, so no browser ever shows a black frame in between.
  - 💬 The last frame, swapped in as the film ends: a still is drawn once, a paused video is redrawn every frame.
  - 💬 The whole picture is the button; what it says sits in the cartouche.
  - 💬 What the garden says once the film is over. Every line has its own --d, the moment it appears; edit the words freely, the block stays centred in the open space above the fountain.
    - H1: Vihaan & Anaya
  - 💬 A few motes of gold light drifting up through the garden.
- 💬 appears with the garden words, once scrolling is handed back
- 💬 Background music: starts with the tap that opens the doors (or Skip), the gesture browsers need before a page may play sound, and loops. The round button bottom-right turns it off and on; it appears once the film ends. To change the song, change the src.
- **&lt;main>**
- 💬 2. The invitation ===================================================== As in template-4: the pearl-edged ivory arch with every word inside it, and jhumars swaying in front of its shoulders, here on the page's leaf-and-pearl wallpaper. The arch grows with its text — its pearl border simply repeats — so edit the words freely. The pictures here carry data-src, not src: main.js gives them their src o
  - **&lt;section> id="invitation" class="invitation"**
    - 💬 one jhumar, hung three times on chains of different lengths
    - 💬 one line each, so a narrow screen wraps within a line
      - H2: Vihaan S/O Shri Rajiv Kapoor & Smt. Meera Kapoor & Anaya D/O Shri Arvind Shah & Smt. Kavita Shah
- 💬 3. Scratch to reveal ================================================== A heart of sage glitter, edged in gold, hides the date. Scratching it away (assets/js/main.js paints the glitter on a canvas) reveals the date on ivory underneath; once enough is gone the rest melts away, the heart beats, small hearts burst out, and "Save the date" appears, which adds the wedding to the guest's own calendar. T
  - **&lt;section> id="save-date" class="save-date"**
    - **&lt;header> class="save-date__head reveal"**
        - H2: Scratch to Reveal
    - 💬 the heart's shadow and ivory ground, drawn once behind everything
    - 💬 the gold edge, over the glitter
    - 💬 a finger that shows what to do, until the guest has started
- 💬 4. The celebrations =================================================== One arched card per function, hung from a string of pearls that draws itself down the page as you scroll. Each card is built by assets/js/main.js from the JSON below — edit that, not the cards: couple the couple's names (kept for later use) id a short name; also the alt text ("Haldi ceremony …") name shown in script on the car
  - **&lt;section> id="functions" class="functions"**
    - **&lt;header> class="functions__head reveal"**
        - H2: The Celebrations
- 💬 5. Counting down ===================================================== The days, hours, minutes and seconds to the wedding, in the four sage windows of a pearl-and-rose plaque (countdown-plaque.webp). The numbers are text set over the windows; main.js counts down to data-target (ISO time with the +05:30 offset), and only while the section is on screen. Once the moment has passed it rests on zeros 
  - **&lt;section> id="countdown" class="countdown"**
    - **&lt;header> class="countdown__head reveal"**
        - H2: Our Forever
- 💬 6. Our moments ======================================================== As in template-4's gallery: one photo at a time inside the scalloped sage-and-pearl frame (gallery-frame-rect.webp), arrows either side, its caption, dots, and a row of small arched frames (gallery-frame-arch.webp) to jump to. A new photo bleeds in like watercolour; it moves on by itself every 5 seconds while on screen (a line
  - **&lt;section> id="gallery" class="gallery"**
    - **&lt;header> class="gallery__head reveal"**
        - H2: Our Moments
- 💬 7. RSVP ============================================================== An arched soft blush card with the reply form: name, phone, coming or not, how many (only when coming) and a message. Like every sample here it sends nothing anywhere: assets/js/rsvp.js gathers the reply, logs it and thanks the guest. To collect real replies, POST its `reply` to the couple's own endpoint. The two answers end on
  - **&lt;section> id="rsvp" class="rsvp"**
    - **&lt;header> class="rsvp__head reveal"**
        - H2: Will You Join Us?
    - 💬 hidden unless the guest is coming
    - 💬 after "Joyfully accept"
      - H3: Thank you, friend!
    - 💬 after "Regretfully decline"
      - H3: You will be missed, friend
- 💬 8. Thank you ========================================================== The last page: the rose terrace and its fountain, a screen tall, with the closing words in the open sky above the trees. Its top melts into the wallpaper above. A phone or a tablet held upright gets the tall picture (thanks-garden.webp, 941 × 1672); a laptop or any screen wider than it is tall gets the wide one (thanks-garden-
  - **&lt;section> id="thanks" class="thanks"**
      - H2: Thank You
  - 💬 rose petals falling over the terrace, and a few motes of gold light drifting up
  - 💬 two butterflies wandering round the fountain (main.js adds them)
  - 💬 The blessings "Send a blessing" (in the footer below) sends, in turn, round and round. Add or reword them freely.
- 💬 The foot of the page: the walkway that runs on from the terrace (thanks-walk.webp, 1671 × 521, the lower part of "Peach Rose Garden Pathway"), with everything standing on its path. "Send a blessing": a butterfly lifts off the button and carries the next blessing up over the terrace and away, while the blessing shows in the note below.
  - **&lt;footer> class="foot"**
  - 💬 the butterflies carrying blessings, over the whole screen

**Buttons:** Open the invitation · Skip intro · Turn music on · Joyfully accept · Regretfully decline · One fewer guest · One more guest · Send RSVP · Change my reply · Send a blessing

### Media files

assets/media/gallery-bleed.webp, assets/media/gallery-photo-01.webp, assets/media/gallery-photo-02.webp, assets/media/gallery-photo-03.webp, assets/media/gallery-photo-04.webp, assets/media/gallery-window-arch.png, assets/media/gallery-window-rect.png

**Shared files used:** /shared/media/template-6/, /shared/media/template-6/butterfly-pink, /shared/media/template-6/countdown-plaque.webp, /shared/media/template-6/divider-pearl-rose.webp, /shared/media/template-6/function-haldi.webp, /shared/media/template-6/function-mehendi.webp, /shared/media/template-6/function-sangeet.webp, /shared/media/template-6/function-wedding.webp, /shared/media/template-6/functions-frame.webp, /shared/media/template-6/intro-end.webp, /shared/media/template-6/intro-poster.webp, /shared/media/template-6/invite-arch.webp, /shared/media/template-6/invite-jhumar.webp, /shared/media/template-6/paper-vine.webp, /shared/media/template-6/template-6-intro-preview.mp4, /shared/media/template-6/template-6-intro.mp4, /shared/media/template-6/thanks-garden-wide.webp, /shared/media/template-6/thanks-garden.webp, /shared/media/template-6/thanks-walk.webp, /shared/media/videos/sunehra.mp3
