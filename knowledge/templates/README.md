# Sweet Events templates: how they are made

This folder holds what was extracted from each of the 49 templates in `public/templates/<site>/<name>/` (served at `/templates/<site>/<name>/`): the order of steps a guest goes through, the content each step shows, and how the code is put together. Use it as reference when designing new templates.

Arranged by the site each template came from:

```
knowledge/templates/
├── README.md            ← this overview: the shared journey, build patterns, content model, recipe
├── dreamyvibes/         17 templates + README.md (site overview)
├── mangalweds/          19 templates + README.md (site overview)
└── shubhweds/           13 templates + README.md (a closer look: modules, JSON blocks, the JS guard, real content)
```

- **One file per template** (`<site>/<name>.md`): a short summary, the guest's journey step by step, the editable content (the full `content.js` / `CONFIG` / JSON blocks), the page sections in order with their code comments, and the media list.
- **[All templates](#all-templates)** at the bottom: every template on one row, grouped by site.

The templates came from three older brand sites. Both the code and these notes are grouped by site: `public/templates/{dreamyvibes,mangalweds,shubhweds}/<name>/`. `src/index.js` 301-redirects the old brand URLs and the earlier flat `/templates/<name>/` URLs to the new ones:

| Brand | Templates | Build style |
|---|---|---|
| [Dreamy Vibes](dreamyvibes/README.md) (`/dreamyvibes/templates/…`) | 17 | Newest. An opening **film** with a tap-gate, then painted pages. All content in `content.js`. |
| [Mangal Weds](mangalweds/README.md) (`/mangalweds/demo/…`) | 19 | One self-contained `index.html` per design: art drawn in SVG/canvas, music often synthesised live, RSVP via WhatsApp. |
| [Shubh Weds](shubhweds/README.md) (`/shubhweds/demo/template-N`) | 13 | Modular CSS/JS, minified and guarded JS, text written in the HTML. 3 designs × EN/GUJ/HIN + 4 single designs. |

Only 20 of the 49 are linked from the home page (`public/index.html`). The rest can be reached only by URL.

---

## 1. The guest journey every template follows

Almost every template has the same backbone. The designs differ in how each step looks and moves, not in which steps they contain.

| # | Step | What it holds | Common variations |
|---|---|---|---|
| 0 | **Cover / gate** | Closed doors, curtains, an envelope, a book or a bow, with "Tap to open" and Skip | Film first frame (DV, SW), SVG drawn doors (MW), envelope seal (palace-story, pastel), preloader (golden-journey) |
| 1 | **Opening reveal** | The tap starts the music (browsers allow sound only after a tap) and the reveal plays | A muted MP4/WebM film that stops on its last frame, with names "written" onto it; or a CSS/SVG animation (doors part, leaves part, box opens) |
| 2 | **Names / hero** | Couple names, date, city, `?to=Guest%20Name` greeting | Names written on the film's last frame, in the sky, in a gold circle, on a plaque |
| 3 | **Blessing + invitation** | Shlok / "॥ श्री गणेशाय नमः ॥", "With the blessings of…", formal wording | In an arch, niche, silk hall, scroll, card. Kankotri-style wording in the Gujarati editions |
| 4 | **Families** | Bride's and groom's parents (S/o, D/o), places, order | Two columns, two river banks, brass nameplates, a "With blessings from" list |
| 5 | **Save the date** | Long date + Add to calendar (.ics) | **Scratch to reveal** (heart, medallion, locket), swipe curtains apart, swipe the swing, break the matki |
| 6 | **Countdown** | Days / hours / minutes / seconds | 4 frames, plaques, plates, pendants, bangles, split-flap board, moon filling |
| 7 | **Story** (optional) | 2–4 dated memories with photos | Carousel, polaroids, a tree of memories, chapters |
| 8 | **Celebrations / events** | One card per function: name, date, time, venue, map, dress code, image/film | Cards, banners, hand-fans, books that open, luggage tags, sideways track |
| 9 | **Venue / travel** | Address + Get directions (Google Maps) | Paper plane, swans, a "Travel & stay" page |
| 10 | **Album / gallery** | 4–8 photos | One-at-a-time with neighbours peeking, coverflow, a pile of prints, a page-turning book, a lightbox |
| 11 | **RSVP** | Name, phone, attending yes/no, guests count, message | `rsvp-client.js` API (DV) · WhatsApp message (MW, template-4/5) · sample form that only logs (SW) |
| 12 | **Thank you / closing** | Thanks line, names, date, hashtag, "Sweet Events" credit | A painted closing scene (sunset, pond, courtyard), lanterns rising, doors closing, "send a blessing" |

Present on every page throughout: a music toggle button (themed: bell, conch, tilak, ring, moon), reveal-on-scroll, low-end-phone tiers (`DV.lite` / `DV.mid` from `/shared/lib/dv.js`) and reduced-motion support.

Occasions: 41 weddings (counting the 6 Gujarati/Hindi editions), 3 engagements (ring-box, ringbox, vintage-garden), 3 baby showers (blessings, cloud-cradle, pichwai), 2 house warmings (house-warming, grihapravesh). Engagement and house-warming templates use a shorter version of the same backbone (4–8 steps).

---

## 2. The five build patterns

| Pattern | Files | Where the content is | Templates |
|---|---|---|---|
| **A** | `index.html` · `content.js` · `script.js` · `style.css` · `media/` | `window.INVITE = {…}` in `content.js`, filled in by `script.js` through `data-text="path.to.key"` | All Dreamy Vibes except emerald-jharokha and moonlit-vows (15) |
| **B** | `index.html` · `assets/css/style.css` · `assets/js/*.js` (one per feature) · `assets/fonts/` | Text written directly in `index.html`; `config.js` only holds timings (`window.WEDDING`) | grand-entrance, palace-story, golden-journey (+ guj/hin) |
| **C** | `index.html` · `content.js` · `css/` · `js/` · `images/` · `audio/` · `fonts/` | `content.js`; rendering in `js/<name>.js` with GSAP + ScrollTrigger + Lenis | emerald-jharokha, moonlit-vows |
| **D** | `index.html` · `assets/css/style.css` · `assets/js/main.js` (+ `rsvp.js`) | `<script type="application/json" class="…-config">` blocks inside `index.html` | fairytale-shaadi, anand-karaj, garden-doors, moonlight-mahal |
| **E** | One `index.html` (≈1,000–2,800 lines: inline `<style>` + `<script>`) + `assets/` media | `const CONFIG = {…}` near the bottom, marked "EDIT EVERYTHING HERE". Sections are built with `` S.push(`<section …>`) `` | All Mangal Weds (19) |

### Pattern A in detail (the cleanest to copy)

Source: [house-warming](dreamyvibes/house-warming.md) (the smallest, 826 lines) and [ring-box](dreamyvibes/ring-box.md).

1. **`index.html`**: static markup for every section. Text nodes are empty with `data-text="details.heading"`. SVG symbols (gold rules, ornaments) sit in a hidden `<svg>` and are reused with `<use>`. Scripts load in this order: `content.js` → `/shared/lib/dv.js` → `/shared/lib/vendor/lenis.min.js` → (`/shared/lib/rsvp-client.js`) → `script.js`. **No inline scripts**: the site's CSP blocks them.
2. **`content.js`**: a single `window.INVITE` object with a plain-English comment above every field. `''` or `[]` hides that line or section.
3. **The opening film** (`section#home.film`): `film-first.webp` (closed state) → `<video id="film" muted playsinline>` with mp4 + webm → `film-last.webp`. `#gate` holds the tap ring and the hint, and `#skip` skips. `film.writeAt` (seconds before the end) controls when the names begin to be written onto the last frame. `film.focusX` sets which part stays in view when phones crop the sides.
4. **The pages after the film**: each is one painted picture (usually **941 × 1672**, i.e. 9:16, or cut into top/mid/bottom slices so it can grow). Text is laid over the picture using `--u` (1/1000 of the column). The top rows of each picture are blended into the bottom of the one before, so the scroll reads as one continuous scene.
5. **`script.js`**: `fill()` (data-text → text, `?to=` greeting, script initials), builders for lists (programme, events, gallery, families), film control, a countdown that ticks only while on screen, `.ics` via `DV.calendar`, a Google Maps link from the address, the music button (fades in on the tap), and reveal-on-scroll via `IntersectionObserver`.
6. **`media/`**: `film.mp4` / `film.webm` / `film-first.webp` / `film-last.webp`, one `.webp` per page, event images, `music-*.mp3` (pre-cut with a fade-in).

### Pattern E in detail (Mangal Weds)

One file, in this order: `<style>` (banner comments name each section: `/* ===== 3. INVITATION ===== */`) → shared SVG defs → `#intro` cover dialog → `#app` / `#main` → `<script>` with `const CONFIG = {…}` → helpers → `build the page` (`S.push` per section, skipped when its data is empty) → FX canvas (petals/sparks) → music (a WebAudio synth, or `CONFIG.song` mp3) → `.ics` → RSVP → WhatsApp → countdown → reveal → `open` (the cover animation) → finale.

Three sub-families:
- **Classic scroll** (beach, bengali, minimal, pastel, temple, royal): cover → hero → invite/couple → countdown → story → events → journey → family → RSVP → thanks, with a side nav and a progress bar.
- **Scene book** (blessings, pichwai, storybook): full-screen scenes with progress dots and autoplay.
- **One-of-a-kind walk** (kitaab, rajmahal, rosegarden, safarnama, shivshakti, vrindavan, deepak, madhuban, grihapravesh): a story-specific sequence (pull-cord curtain, a walk through a palace, pheras around a fire, the wish tree).

---

## 3. The content model (what a family fills in)

Merged across the templates, the fields are:

```
meta:        title, description, og image
couple:      bride, groom, order (who is named first), joined ("weds" / "&")
blessing:    shlok / invocation line (any script)
invitation:  intro line, heading, body text
families:    bride{relation, parents, place}, groom{…}; optional grandparents / siblings list
date:        dateLong, weddingDate (ISO with +05:30), timeZone, rsvpBy
saveDate:    title, hint ("Scratch the heart…"), calendar event key
events[]:    key/id, name, start, end, venue, address, mapUrl, dress, note, image/video, accent colour
story[]:     tag ("2019 · Mathura"), title, text, img
gallery[]:   src, thumb, alt, caption, focus ("50% 40%")
venue:       name, address, maps query/link
rsvp:        endpoint ('/api/rsvp/<slug>'), whatsapp number, deadline text
closing:     thanks text, hosts, hashtag, blessings[] (random wishes)
music:       src, startAt, volume, fadeIn
film:        mp4, webm, first, last, focusX, writeAt
```

Conventions: dates are ISO strings with the `+05:30` offset; `''` hides a line; event keys must stay stable once RSVPs come in; `?to=The%20Shah%20Family` personalises a link.

---

## 4. Recipe for a new template (based on Pattern A)

1. **Pick a story and an opening object**: what the guest taps (doors, curtains, bow, box, book, seal) and what it opens onto (a deity, the couple, a place). This idea runs through every page.
2. **Make the opening film**: 6–10 s, 9:16, muted. Export `film.mp4` + `film.webm`, plus `film-first.webp` (closed) and `film-last.webp` (open). Leave **empty sky or wall** in the last frame for the names.
3. **Paint the pages** at 941 × 1672 (or as top/mid/bottom slices so a page can grow). Leave an empty area for text. Blend each page's top rows into the previous page's bottom.
4. **Copy `house-warming/`** (smallest) or `ring-box/` (has scratch + RSVP + countdown) as a skeleton. Rename the sections to match the steps in §1 you want.
5. **Write `content.js`**: the fields from §3, with a plain-English comment above each.
6. **Wire `script.js`**: `fill()`, the lists, the film, countdown, calendar, maps, music, and RSVP via `rsvp-client.js`.
7. **Choose one signature interaction** for save-the-date (scratch, swipe, drag, tap) and one for the celebrations (cards, banners, books).
8. **Check**: `?lite` / `?mid` / `?full`, reduced motion, long names, empty optional fields, a slow network (the film guard presses Skip), and no inline scripts.
9. **Register it**: add a card to `public/index.html` (filter: wedding / baby / home) and a preview in `public/shared/previews/`.

---

## 5. Things to know

- **Shubh Weds JS is obfuscated and guarded.** Every `.js` file in the 13 SW templates is minified to 2 lines. It blocks right-click, F12 and view-source, shows a "close developer tools" overlay, and **redirects to sweetevents.in when served from any other host**. Allowed hosts: sweetevents.in, its Google Translate proxy, `wedding-sites-mirror.*.workers.dev` (this repo's Worker name in `wrangler.jsonc`), localhost and 127.0.0.1. Renaming the Worker, adding another custom domain, or opening the site from a phone over a LAN IP (192.168.x.x) will redirect these 13 templates. The readable source for those templates is not in this repo. See [shubhweds/README.md](shubhweds/README.md).
- **Duplicates:** `ring-box` (A) and `ringbox` (E) are the same design. `fairytale-shaadi` and `anand-karaj` share the same CSS and JS with different art and fonts. Template-4's comments still describe template-5's Gurdwara art.
- **`mogra-jhula`, `neel-kamal`, `resham-safar`** share one compact script skeleton (the newest generation of Pattern A).
- **Music:** DV uses real song files (`media/music-*.mp3`; the comments warn that commercial songs need permission). Many MW templates synthesise music live with WebAudio and play `CONFIG.song` only when it is set.
- **RSVP differs by brand:** DV uses `/shared/lib/rsvp-client.js` (POST to `/api/rsvp/<slug>`, remembers the reply, edit link, optional Turnstile). MW and template-4/5 compose a WhatsApp message. SW templates 1–3, 6 and 7 are sample forms that send nothing.

---

## All templates

### [Dreamy Vibes](dreamyvibes/README.md) (17)

| Template | Occasion | Pattern | Opening | Steps | Scratch | Countdown | Gallery / album | RSVP | Music | Home page |
|---|---|---|---|---|---|---|---|---|---|---|
| [ambari](dreamyvibes/ambari.md) | Wedding | A | Film: palace doors open | 9 |  | ✓ | ✓ | API (rsvp-client) | song file | ✓ |
| [blossom-palace](dreamyvibes/blossom-palace.md) | Wedding | A | Film: cherry trees part | 9 | ✓ |  | ✓ | API (rsvp-client) | song file | ✓ |
| [cloud-cradle](dreamyvibes/cloud-cradle.md) | Baby shower | A | Film: bow unties, clouds part | 5 |  | ✓ |  | — | song file |  |
| [dwarkadhish](dreamyvibes/dwarkadhish.md) | Wedding | A | Film: teal curtains part | 9 |  | ✓ | ✓ | API (rsvp-client) | song file | ✓ |
| [emerald-jharokha](dreamyvibes/emerald-jharokha.md) | Wedding | C | Animated lotus medallion opens into a portal | 12 |  | ✓ | ✓ | API (rsvp-client) | song file + synthesised | ✓ |
| [gauri-shankar](dreamyvibes/gauri-shankar.md) | Wedding | A | Film: velvet curtains draw apart | 9 |  | ✓ | ✓ | API (rsvp-client) | song file | ✓ |
| [house-warming](dreamyvibes/house-warming.md) | House warming | A | Film: front door swings open | 4 |  |  |  | — | song file | ✓ |
| [ivory-pavilion](dreamyvibes/ivory-pavilion.md) | Wedding | A | Film: ivory curtains part | 10 | ✓ |  | ✓ | API (rsvp-client) | song file |  |
| [mogra-jhula](dreamyvibes/mogra-jhula.md) | Wedding | A | Still image + tap → film | 8 |  | ✓ | ✓ | API (rsvp-client) | song file |  |
| [moonlit-vows](dreamyvibes/moonlit-vows.md) | Wedding | C | Break the seal, doors swing open | 10 |  | ✓ | ✓ | API (rsvp-client) | song file + synthesised | ✓ |
| [neel-kamal](dreamyvibes/neel-kamal.md) | Wedding | A | Still image + tap → film | 8 |  |  | ✓ | API (rsvp-client) | song file |  |
| [padharo-sa](dreamyvibes/padharo-sa.md) | Wedding | A | Video: palace doors open, then pauses as backdrop | 8 |  | ✓ | ✓ | API (rsvp-client) | song file + synthesised | ✓ |
| [resham-safar](dreamyvibes/resham-safar.md) | Wedding | A | Still image + tap → film | 8 | ✓ |  | ✓ | API (rsvp-client) | song file |  |
| [ring-box](dreamyvibes/ring-box.md) | Engagement | A | Film: ring box opens | 7 | ✓ | ✓ |  | API (rsvp-client) | song file | ✓ |
| [shahi-dwaar](dreamyvibes/shahi-dwaar.md) | Wedding | A | Film: carved palace doors open | 9 |  |  | ✓ | API (rsvp-client) | song file |  |
| [srinivasa-kalyanam](dreamyvibes/srinivasa-kalyanam.md) | Wedding | A | Film: temple doors open | 11 |  | ✓ | ✓ | API (rsvp-client) | song file | ✓ |
| [vintage-garden](dreamyvibes/vintage-garden.md) | Engagement | A | Film: garden doors open, couple dance | 8 | ✓ | ✓ |  | API (rsvp-client) | song file |  |

### [Mangal Weds](mangalweds/README.md) (19)

| Template | Occasion | Pattern | Opening | Steps | Scratch | Countdown | Gallery / album | RSVP | Music | Home page |
|---|---|---|---|---|---|---|---|---|---|---|
| [beach](mangalweds/beach.md) | Wedding | E | Postcard flips, a wave washes it away | 11 |  | ✓ |  | WhatsApp | song file + synthesised |  |
| [bengali](mangalweds/bengali.md) | Wedding | E | Paan leaves part | 10 |  | ✓ |  | WhatsApp | song file + synthesised | ✓ |
| [blessings](mangalweds/blessings.md) | Baby shower | E | Doors open | 8 |  | ✓ |  | WhatsApp | song file + synthesised | ✓ |
| [deepak](mangalweds/deepak.md) | Wedding (Gujarati) | E | Hero film: diya ignites → haveli → names | 8 |  | ✓ |  | WhatsApp | song file |  |
| [grihapravesh](mangalweds/grihapravesh.md) | House warming | E | Painted doors open | 9 |  | ✓ |  | WhatsApp | synthesised |  |
| [kitaab](mangalweds/kitaab.md) | Wedding | E | Closed book opens | 8 |  | ✓ |  | WhatsApp | song file | ✓ |
| [madhuban](mangalweds/madhuban.md) | Wedding | E | Gate opens | 11 |  | ✓ | ✓ | WhatsApp | song file |  |
| [minimal](mangalweds/minimal.md) | Wedding | E | Monogram draws, box opens | 11 |  | ✓ |  | WhatsApp | synthesised |  |
| [pastel](mangalweds/pastel.md) | Wedding | E | Envelope opens | 10 |  | ✓ |  | WhatsApp | song file + synthesised | ✓ |
| [pichwai](mangalweds/pichwai.md) | Baby shower (Seemantham) | E | Temple doors open | 9 |  | ✓ |  | WhatsApp | song file + synthesised | ✓ |
| [rajmahal](mangalweds/rajmahal.md) | Wedding | E | Video: untie the silk bow, palace gates open | 8 |  | ✓ | ✓ | WhatsApp | song file | ✓ |
| [ringbox](mangalweds/ringbox.md) | Engagement | E | Film: ring box opens | 1 | ✓ | ✓ |  | API (rsvp-client) | song file |  |
| [rosegarden](mangalweds/rosegarden.md) | Wedding | E | Garden gate opens | 9 |  | ✓ |  | WhatsApp | song file | ✓ |
| [royal](mangalweds/royal.md) | Wedding | E | Carved palace gate opens | 14 | ✓ | ✓ | ✓ | WhatsApp | song file + synthesised | ✓ |
| [safarnama](mangalweds/safarnama.md) | Wedding | E | Two leafy curtains part | 10 | ✓ | ✓ | ✓ | WhatsApp | song file |  |
| [shivshakti](mangalweds/shivshakti.md) | Wedding | E | Two hands reach for each other | 10 |  | ✓ | ✓ | WhatsApp | song file |  |
| [storybook](mangalweds/storybook.md) | Wedding | E | Painted doors in a marble jharokha | 10 |  | ✓ |  | WhatsApp | song file + synthesised |  |
| [temple](mangalweds/temple.md) | Wedding | E | Temple doors open | 11 |  | ✓ |  | WhatsApp | synthesised | ✓ |
| [vrindavan](mangalweds/vrindavan.md) | Wedding | E | Hero film: bansuri → reveal → jhula | 9 |  | ✓ |  | WhatsApp | song file + synthesised | ✓ |

### [Shubh Weds](shubhweds/README.md) (13)

| Template | Occasion | Pattern | Opening | Steps | Scratch | Countdown | Gallery / album | RSVP | Music | Home page |
|---|---|---|---|---|---|---|---|---|---|---|
| [anand-karaj](shubhweds/anand-karaj.md) | Wedding (Sikh) | D | Film: closed storybook opens | 6 |  | ✓ | ✓ | WhatsApp | song file |  |
| [fairytale-shaadi](shubhweds/fairytale-shaadi.md) | Wedding | D | Film: closed storybook opens | 6 |  | ✓ | ✓ | WhatsApp | song file |  |
| [garden-doors](shubhweds/garden-doors.md) | Wedding | D | Film: carved sage doors open | 8 | ✓ | ✓ | ✓ | sample form | song file |  |
| [golden-journey](shubhweds/golden-journey.md) | Wedding | B | Preloader → "Tap to Begin" → film | 10 | ✓ | ✓ | ✓ | sample form | song file |  |
| [golden-journey-guj](shubhweds/golden-journey-guj.md) | Wedding (Gujarati) | B | Same as golden-journey | 2 | ✓ | ✓ | ✓ | sample form | song file |  |
| [golden-journey-hin](shubhweds/golden-journey-hin.md) | Wedding (Hindi) | B | Same as golden-journey | 2 | ✓ | ✓ | ✓ | sample form | song file |  |
| [grand-entrance](shubhweds/grand-entrance.md) | Wedding | B | Opening door → full-screen intro video | 9 | ✓ | ✓ | ✓ | sample form | song file |  |
| [grand-entrance-guj](shubhweds/grand-entrance-guj.md) | Wedding (Gujarati) | B | Same as grand-entrance | 3 | ✓ | ✓ | ✓ | sample form | song file |  |
| [grand-entrance-hin](shubhweds/grand-entrance-hin.md) | Wedding (Hindi) | B | Same as grand-entrance | 3 | ✓ | ✓ | ✓ | sample form | song file |  |
| [moonlight-mahal](shubhweds/moonlight-mahal.md) | Wedding | D | Film: marble doors open | 8 | ✓ | ✓ | ✓ | sample form | song file |  |
| [palace-story](shubhweds/palace-story.md) | Wedding | B | Envelope seal → film | 8 |  | ✓ | ✓ | sample form | song file |  |
| [palace-story-guj](shubhweds/palace-story-guj.md) | Wedding (Gujarati) | B | Same as palace-story | 2 |  | ✓ | ✓ | sample form | song file |  |
| [palace-story-hin](shubhweds/palace-story-hin.md) | Wedding (Hindi) | B | Same as palace-story | 2 |  | ✓ | ✓ | sample form | song file |  |
