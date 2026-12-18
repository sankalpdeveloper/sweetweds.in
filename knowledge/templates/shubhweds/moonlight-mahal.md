# moonlight-mahal

| | |
|---|---|
| Occasion | Wedding |
| Theme | Template-7: white marble + cobalt blue pottery, moonlit courtyard |
| Opening | Film: marble doors open |
| Came from | Shubh Weds (`/shubhweds/demo/template-7`) |
| Build pattern | D · index.html + assets/js/main.js (minified); content in &lt;script type="application/json"> blocks |
| RSVP | sample form |
| Music | song file |
| On home page | no |
| URL | `/templates/shubhweds/moonlight-mahal/` (old `/templates/moonlight-mahal/` redirects here) |
| Folder | `public/templates/shubhweds/moonlight-mahal/` |

## The guest's journey, step by step

1. Film: white marble doors with cobalt jaali → camera glides through the arch → moonlit courtyard; names
2. Invitation in a marble arch with cobalt inlay, blue-pottery jhumars
3. Scratch the cobalt heart → date → .ics
4. Celebrations: marble card per function with its film in a blue-pottery window; tile line draws itself
5. Countdown in four blue-pottery plates
6. Our moments: coverflow
7. RSVP: pearl card (sample)
8. Thank you: marble courtyard in daylight, lanterns rise, jasmine

**Notes:** JSON blocks: functions-config, gallery-config, thanks-config.

> **Note:** this template's JS is minified and starts with a guard that blocks right-click and dev tools and redirects to sweetevents.in on any other domain. Read the CSS and index.html comments; there is no readable JS source here.

## Content blocks (`<script type="application/json">` in index.html)

### functions-config

```json
{
  "functions": [
    {
      "id": "haldi",
      "name": "Haldi",
      "subtitle": "",
      "start": "2027-02-05T10:00:00+05:30",
      "end": "2027-02-05T13:00:00+05:30",
      "venueName": "Poolside Lawn",
      "venueAddress": "The Leela Palace, Udaipur",
      "mapUrl": "",
      "dressCode": "Shades of yellow",
      "accent": "#F2C14E",
      "video": "/shared/media/videos/haldi.mp4"
    },
    {
      "id": "mehendi",
      "name": "Mehendi",
      "subtitle": "",
      "start": "2027-02-05T16:00:00+05:30",
      "end": "2027-02-05T20:00:00+05:30",
      "venueName": "Garden Courtyard",
      "venueAddress": "The Leela Palace, Udaipur",
      "mapUrl": "",
      "dressCode": "Greens & pastels",
      "accent": "#8FB996",
      "video": "/shared/media/videos/mehendi.mp4"
    },
    {
      "id": "sangeet",
      "name": "Sangeet",
      "subtitle": "",
      "start": "2027-02-06T19:30:00+05:30",
      "end": "2027-02-06T23:30:00+05:30",
      "venueName": "Grand Durbar Hall",
      "venueAddress": "The Leela Palace, Udaipur",
      "mapUrl": "",
      "dressCode": "Indo-western glam",
      "accent": "#7FA7E8",
      "video": "/shared/media/videos/sangeet.mp4"
    },
    {
      "id": "wedding",
      "name": "Wedding",
      "subtitle": "",
      "start": "2027-02-07T19:00:00+05:30",
      "end": "2027-02-07T23:59:00+05:30",
      "venueName": "Lakeside Lawns",
      "venueAddress": "The Leela Palace, Udaipur",
      "mapUrl": "",
      "dressCode": "Traditional ethnic",
      "accent": "#3D6FD6",
      "video": "/shared/media/videos/wedding.mp4"
    }
  ]
}
```

### gallery-config

```json
{
  "photos": [
    { "src": "assets/media/gallery-photo-01.webp", "alt": "The couple standing close under a carved sandstone pavilion", "caption": "Where it all began", "focus": "57% 50%" },
    { "src": "assets/media/gallery-photo-02.webp", "alt": "The couple sitting side by side on old stone steps", "caption": "Hand in hand", "focus": "42% 50%" },
    { "src": "assets/media/gallery-photo-03.webp", "alt": "The couple embracing by a lake, her yellow lehenga flowing in the wind", "caption": "Our little world", "focus": "65% 50%" },
    { "src": "assets/media/gallery-photo-04.webp", "alt": "The couple sitting together on the grass under the trees", "caption": "Just us two", "focus": "60% 50%" },
    { "src": "assets/media/gallery-photo-05.webp", "alt": "The couple in silhouette against an orange sunset, he lifts her up", "caption": "Forever starts here", "focus": "55% 50%" }
  ]
}
```

### thanks-config

```json
{
  "blessings": [
    "May you keep choosing each other, every single day.",
    "Wishing you a lifetime of laughter and long talks.",
    "May your home always glow like this courtyard.",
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


- **Page title:** Aarav & Meera — Sample Wedding Invitation | Sweet Events
- **Description:** A sample wedding invitation website by Sweet Events — blue-pottery jaali doors open onto a moonlit white marble courtyard, where the couple's names appear in the night sky.
- **Build pattern:** D · index.html + assets/ (css/js split, no config file)
- **Code size:** index.html 576 lines (inline JS ~80, inline CSS ~6); JS files: assets/js/main.js, assets/js/rsvp.js
- **Fonts:** cinzel-400-700var-latin.woff2, cormorant-garamond-300-700var-latin.woff2, cormorant-garamond-400-italic-latin.woff2, parisienne-400-latin.woff2, tiro-devanagari-hindi-400-invite-subset.woff2
- **Features detected:** Opening film (video intro), Tap-to-open gate, Doors / curtain opening, Scratch-to-reveal, Countdown timer, Event schedule / timeline, Photo gallery / carousel, Couple / family section, RSVP form, Wishes / guestbook, Add to calendar (.ics), Map / directions, Background music + toggle, Particles (petals/sparkles/diyas), Reveal-on-scroll, Dress code, Language: Hindi/Devanagari

### Page sequence (from index.html, in order)

- 💬 Ornaments drawn once and reused.
- 💬 1. Opening film ========================================================== The page opens on the film's first frame: white marble doors with cobalt blue-pottery jaali, and "Tap to open" in the round medallion where they meet. A tap anywhere plays the film (muted; it has no sound of its own) and starts the song: the doors swing open, the camera glides through the arch, and it comes to rest on a moo
- **&lt;header> class="intro"**
  - 💬 The first frame, over the video until it is really moving.
  - 💬 The last frame, swapped in as the film ends.
  - 💬 The whole picture is the button; its words sit in the medallion.
  - 💬 What the night sky says once the film is over. Every line has its own --d, the moment it appears after the film ends.
    - H1: Aarav & Meera
  - 💬 a few stars twinkling in the sky
- 💬 Background music: starts with the tap that opens the doors (or Skip) and loops. The round button bottom-right turns it off and on.
- **&lt;main>**
- 💬 2. The invitation ===================================================== A white marble arch with cobalt inlay holds every word; two blue-pottery jhumars sway in front of its shoulders. The arch grows with its text (its straight sides repeat), so edit the words freely. Pictures carry data-src: main.js loads them once the film is over.
  - **&lt;section> id="invitation" class="invitation"**
      - H2: Aarav S/O Shri Rajesh Mehta & Smt. Sunita Mehta & Meera D/O Shri Vikram Desai & Smt. Anjali Desai
- 💬 3. Scratch to reveal ================================================== A heart of cobalt glitter, edged in cobalt (template-6's heart in blue), hides the date. Scratching it away (main.js paints the glaze on a canvas) reveals the date; once about a third is gone the rest melts, and "Save the Date" adds the wedding to the guest's calendar (an .ics built from the data- attributes on .save-btn). The
  - **&lt;section> id="save-date" class="save-date"**
    - **&lt;header> class="head reveal"**
        - H2: Scratch to Reveal
    - 💬 the heart's shadow and pale ground, drawn once behind everything
    - 💬 the double cobalt edge, over the glitter
- 💬 4. The celebrations =================================================== One marble card per function: its name, day and time, its film in a blue-pottery arch window, then the venue. A line of little blue tiles joins the cards and draws itself as you scroll. main.js builds the cards from the JSON below — edit that, not card HTML: id short, lower case name shown in script subtitle optional, small ca
  - **&lt;section> id="functions" class="functions"**
    - **&lt;header> class="head reveal"**
        - H2: The Celebrations
- 💬 5. Counting down ===================================================== The days, hours, minutes and seconds in the four blue-pottery plates of the marble plaque (countdown-plaque.webp). main.js counts to data-target (ISO time with +05:30) while the plaque is on screen; once the moment has passed it rests on zeros and the note becomes data-done.
  - **&lt;section> id="countdown" class="countdown"**
    - **&lt;header> class="head reveal"**
        - H2: Our Forever
- 💬 6. Our moments ======================================================== A coverflow strip, as in template-1: swipe sideways; the photo in the middle is full size, the others shrink and fade. Tap a side photo to bring it to the middle, the middle one to open it full screen. main.js builds it from the JSON below: photos any number, in order; each has src the photo (WebP, about 800–1200px on its long
  - **&lt;section> id="gallery" class="gallery"**
    - **&lt;header> class="head reveal"**
        - H2: Our Moments
- 💬 7. RSVP ============================================================== A pearl card with a silver hairline and the reply form. Like every sample it sends nothing anywhere: assets/js/rsvp.js gathers the reply, logs it and thanks the guest. POST its `reply` to the couple's own endpoint per client. {name} panels greet the guest by first name.
  - **&lt;section> id="rsvp" class="rsvp"**
    - **&lt;header> class="head reveal"**
        - H2: Will You Join Us?
      - H3: Thank you, friend!
      - H3: You will be missed, friend
- 💬 8. Thank you ========================================================== The last page: the closing words and the footer, then the marble courtyard in daylight, whose pale sky (melting into the wallpaper above) runs up behind the footer's last lines; the picture ends the page. Phones and upright tablets get the tall picture; anything wider than tall gets the wide one. Paper lanterns rise and jasmin
  - **&lt;section> id="thanks" class="thanks"**
      - H2: Thank You
  - 💬 The foot of the page, in the courtyard's sky under the closing words; the picture runs on below it and ends the page.
    - **&lt;footer> class="foot"**

**Buttons:** Open the invitation · Skip · Turn music on · Joyfully accept · Regretfully decline · One fewer guest · One more guest · Send RSVP · Change my reply · Send a blessing

### Media files

assets/media/gallery-photo-01.webp, assets/media/gallery-photo-02.webp, assets/media/gallery-photo-03.webp, assets/media/gallery-photo-04.webp, assets/media/gallery-photo-05.webp, assets/media/og-preview.jpg

**Shared files used:** /shared/media/template-7/, /shared/media/template-7/countdown-plaque.webp, /shared/media/template-7/divider.webp, /shared/media/template-7/intro-end.webp, /shared/media/template-7/intro-poster.webp, /shared/media/template-7/invite-arch.webp, /shared/media/template-7/invite-jhumar.webp, /shared/media/template-7/paper-lattice.webp, /shared/media/template-7/template-7-intro-preview.mp4, /shared/media/template-7/thanks-courtyard-wide.webp, /shared/media/template-7/thanks-courtyard.webp, /shared/media/videos/haldi.mp4, /shared/media/videos/mehendi.mp4, /shared/media/videos/sangeet.mp4, /shared/media/videos/sunehra.mp3, /shared/media/videos/wedding.mp4
