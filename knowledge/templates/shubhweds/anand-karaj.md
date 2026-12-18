# anand-karaj

| | |
|---|---|
| Occasion | Wedding (Sikh) |
| Theme | Template-5: Harmandir Sahib, mustard fields, phulkari |
| Opening | Film: closed storybook opens |
| Came from | Shubh Weds (`/shubhweds/demo/template-5`) |
| Build pattern | D · index.html + assets/js/main.js (minified); content in &lt;script type="application/json"> blocks |
| RSVP | WhatsApp |
| Music | song file |
| On home page | no |
| URL | `/templates/shubhweds/anand-karaj/` (old `/templates/anand-karaj/` redirects here) |
| Folder | `public/templates/shubhweds/anand-karaj/` |

## The guest's journey, step by step

1. Film: storybook opens → couple at Harmandir Sahib under an empty plaque → names written on the plaque
2. Invitation: mustard fields + Gurdwara behind, ivory arch, jhumars
3. Our events: storybooks per event on a gold vine
4. Gallery in phulkari frame with kalira
5. RSVP → WhatsApp
6. Counting down to forever + Send a blessing + footer

**Notes:** Twin of fairytale-shaadi (Gurmukhi font, different art from /shared/media/template-5).

> **Note:** this template's JS is minified and starts with a guard that blocks right-click and dev tools and redirects to sweetevents.in on any other domain. Read the CSS and index.html comments; there is no readable JS source here.

## Content blocks (`<script type="application/json">` in index.html)

### book-config

```json
{
        "images": "/shared/media/template-5/",
        "introTitle": "Our Celebrations",
        "introSubtitle": "A story in four chapters",
        "introImage": "book-intro.webp",
        "outroText": "...and the story continues",
        "outroImage": "book-outro.webp",
        "events": [
          {
            "name": "Maiya",
            "date": "20th Feb 2027",
            "time": "11:00 AM",
            "venue": "Gill Residence, Model Town, Ludhiana",
            "note": "Wear yellow · Haldi & vatna for the groom",
            "mapUrl": "https://www.google.com/maps/search/?api=1&query=Model+Town+Ludhiana",
            "image": "event-maiya.webp"
          },
          {
            "name": "Jago",
            "date": "20th Feb 2027",
            "time": "9:00 PM",
            "venue": "Gill Residence, Model Town, Ludhiana",
            "note": "Dhol, gagar and bhangra till late",
            "mapUrl": "https://www.google.com/maps/search/?api=1&query=Model+Town+Ludhiana",
            "image": "event-jago.webp"
          },
          {
            "name": "Anand Karaj",
            "date": "21st Feb 2027",
            "time": "10:00 AM",
            "venue": "Gurdwara Sahib, Sarabha Nagar",
            "note": "Heads to be covered · Langar to follow",
            "mapUrl": "https://www.google.com/maps/search/?api=1&query=Gurdwara+Sarabha+Nagar+Ludhiana",
            "image": "event-anand-karaj.webp"
          },
          {
            "name": "Reception",
            "date": "21st Feb 2027",
            "time": "7:30 PM",
            "venue": "The Grand Ballroom, Ludhiana",
            "note": "An evening of dinner and dancing",
            "mapUrl": "https://www.google.com/maps/search/?api=1&query=Pakhowal+Road+Ludhiana",
            "image": "event-reception.webp"
          }
        ]
      }
```

### gallery-config

```json
{
        "images": "assets/media/",
        "artwork": "/shared/media/template-5/",
        "title": "Painted Moments",
        "subtitle": "A few pages from our album",
        "photos": [
          { "src": "gallery-photo-01.webp", "thumb": "gallery-thumb-01.webp", "caption": "A tender embrace", "focus": "50% 40%" },
          { "src": "gallery-photo-02.webp", "thumb": "gallery-thumb-02.webp", "caption": "Sailing into the sunset", "focus": "50% 55%" },
          { "src": "gallery-photo-03.webp", "thumb": "gallery-thumb-03.webp", "caption": "On the palace steps", "focus": "50% 62%" },
          { "src": "gallery-photo-04.webp", "thumb": "gallery-thumb-04.webp", "caption": "The beginning of forever", "focus": "38% 50%" }
        ]
      }
```

### finale-config

```json
{
      "images": "/shared/media/template-5/",
      "weddingDateTime": "2027-02-21T10:00:00+05:30",
      "heading": "Counting Down to",
      "headingScript": "Forever",
      "line1": "Come early. Stay late.",
      "line2": "Dance badly with us.",
      "coupleNames": "Karanveer & Harleen",
      "families": "& Our Families",
      "dateText": "Sunday, 21 February 2027",
      "venueText": "Gurdwara Sahib, Sarabha Nagar, Ludhiana",
      "blessings": [
        "May you keep choosing each other.",
        "Wishing you a lifetime of laughter.",
        "May your home always be full of love and dhol beats.",
        "Two hearts, one beautiful story.",
        "May every day feel like your wedding day.",
        "Here's to forever, and then some.",
        "May your love grow like mustard fields in spring.",
        "Blessings, light and endless happiness."
      ]
    }
```


---

## Extracted reference

_Generated from the template's files: page sections and their code comments in order, the content/config the family edits, and the media list._


- **Page title:** Karanveer & Harleen — Sample Wedding Invitation | Sweet Events
- **Description:** A sample Anand Karaj invitation website by Sweet Events — a storybook film that opens onto Harmandir Sahib, then Ik Onkar, a shabad from Gurbani and the couple with their parents inside an ivory arch under swaying jhumars.
- **Build pattern:** D · index.html + assets/ (css/js split, no config file)
- **Code size:** index.html 367 lines (inline JS ~83, inline CSS ~0); JS files: assets/js/main.js
- **Fonts:** cinzel-400-700var-latin.woff2, cormorant-garamond-300-700var-latin.woff2, cormorant-garamond-400-italic-latin.woff2, great-vibes-400-latin.woff2, noto-serif-gurmukhi-400-700var-gurmukhi.woff2
- **Features detected:** Opening film (video intro), Tap-to-open gate, Envelope / card opening, Countdown timer, Event schedule / timeline, Photo gallery / carousel, Love story / journey, Couple / family section, RSVP form, Wishes / guestbook, Map / directions, Background music + toggle, Particles (petals/sparkles/diyas), Reveal-on-scroll, Share / WhatsApp

### Section banners in the code (CSS/JS order)

1. Template 5 — Anand Karaj

### Page sequence (from index.html, in order)

- 💬 One small ornament, drawn once and reused under every heading.
- 💬 1. Opening film ========================================================== The page opens on the film's first frame, the closed storybook, with a "Tap to open" button; a tap anywhere on the book plays the film. It plays once, muted, and stops on its last frame: the couple at Harmandir Sahib under an empty plaque. assets/js/main.js writes the names onto that plaque when the film reaches it, and gen
- **&lt;header> class="intro"**
  - 💬 the picture and the names zoom together, so the names stay on the plaque
    - H1: Karanveer & Harleen
- 💬 Background music: starts with the tap that opens the book (or Skip), the gesture browsers need before a page may play sound, and loops. The round button bottom-right turns it off and on; it appears once the film ends. To change the song, change the src.
- **&lt;main>**
- 💬 2. The invitation ===================================================== Three layers, as in template-2: misty mustard fields and a Gurdwara behind, the ivory arch with every word inside it, and jhumars swaying in front. The arch grows with its text — longer names simply add another flower to its sides — so edit the words freely.
  - **&lt;section> id="invitation" class="invitation"**
    - 💬 one jhumar, hung three times on chains of different lengths
    - 💬 one line each, so a narrow screen wraps within a line
      - H2: Karanveer S/O S. Gurdeep Singh Gill & Smt. Manjit Kaur Gill & Harleen D/O S. Harpal Singh Sandhu & Smt. Rajwinder Kaur Sandhu
- 💬 3. Our events ========================================================= One small closed storybook per event, stacked down the page and joined by a gold vine. As each book scrolls up the screen its cover swings open onto that event's page, and closes again on the way back. The books take turns: odd chapters open to the left, even ones to the right. assets/js/main.js builds the whole section from t
  - **&lt;section> id="events" class="tale" aria-label="Our events"**
  - 💬 petals drifting slowly behind the books
- 💬 4. Gallery ============================================================ One photo at a time inside the phulkari frame, a kalira hanging beneath it, with arrows, dots and a row of framed thumbnails; a tap opens it full screen. assets/js/main.js builds it from the JSON below. Each photo needs two copies in assets/media/: "src", 1200px on its long side, and "thumb", 240px. "focus" is where to crop it
  - **&lt;section> id="gallery" class="gallery section" aria-label="Gallery"**
- 💬 5. RSVP =============================================================== Nothing is submitted anywhere: the reply is composed into a WhatsApp message to data-whatsapp and the guest presses send themselves. Set data-whatsapp to the family's number, country code first.
  - **&lt;section> class="section rsvp-section"**
      - H2: Will you come?
    - 💬 Hidden unless the guest is coming.
- 💬 6. Counting down to forever ========================================== The close of the page, under one watercolour sky: the countdown on four pendants hanging from a toran, a closing line, "Send a blessing" — a paper dove carries a blessing to a string of notes — and the footer. assets/js/main.js builds it all from the JSON below. weddingDateTime is the moment it counts down to, with its time zon
- 💬 Rose and marigold petals drifting down over the paper, as they do in the film. Pure CSS; hidden for visitors who prefer reduced motion.

**Buttons:** Tap to open · Skip · Turn music on · Send RSVP

### Media files

assets/media/gallery-photo-01.webp, assets/media/gallery-photo-02.webp, assets/media/gallery-photo-03.webp, assets/media/gallery-photo-04.webp, assets/media/gallery-thumb-01.webp, assets/media/gallery-thumb-02.webp, assets/media/gallery-thumb-03.webp, assets/media/gallery-thumb-04.webp, assets/media/intro-end.webp

**Shared files used:** /shared/media, /shared/media/template-5/, /shared/media/template-5/book-cover.webp, /shared/media/template-5/book-lining.webp, /shared/media/template-5/book-page.webp, /shared/media/template-5/finale-bg.webp, /shared/media/template-5/finale-note.webp, /shared/media/template-5/gallery-divider.webp, /shared/media/template-5/intro-poster.webp, /shared/media/template-5/invite-bg-wide.webp, /shared/media/template-5/invite-bg.webp, /shared/media/template-5/invite-frame.webp, /shared/media/template-5/jhumar.webp, /shared/media/template-5/lotus.webp, /shared/media/template-5/og-preview.webp, /shared/media/template-5/paper.webp, /shared/media/template-5/template-5_intro-preview.mp4, /shared/media/videos/kudmayi.mp3
