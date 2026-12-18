# Mangal Weds templates

← [All templates](../README.md) · [Dreamy Vibes](../dreamyvibes/README.md) · [Shubh Weds](../shubhweds/README.md)

19 templates from the old Mangal Weds site (`/mangalweds/demo/<name>` and `/mangalweds/design/<name>`, now `/templates/mangalweds/<name>/`, folder `public/templates/mangalweds/<name>/`).

## How a Mangal Weds template works

**Files (Pattern E):** one self-contained `index.html` (≈900–2,800 lines) + `assets/photos|videos|music`. No separate CSS or JS files.

Inside the file, in order:
1. `<style>`: each section has a banner comment (`/* ===== 3. INVITATION ===== */`), then a "motion layer" (transform / opacity / stroke only), responsive rules and reduced motion
2. Shared SVG defs (gradients, ornaments)
3. `#intro` / `#cover` / `#gate`: the cover dialog (doors, envelope, book, leaves)
4. `#app` / `#main`: empty; filled by script
5. `<script>`: `const CONFIG = { … }` under an **"EDIT EVERYTHING HERE"** banner (`build.js` replaces this block with each customer's `wedding.json`)
6. Helpers → **build the page** (`` S.push(`<section …>`) ``; sections with no data are skipped) → FX canvas (petals, sparks, embers) → **music** (synthesised live with WebAudio, or `CONFIG.song` mp3) → `.ics` → **RSVP to WhatsApp** → countdown (rolling digits) → reveal on scroll → **open** (the cover animation) → finale

Art is mostly **drawn in code** (inline SVG: toran, diyas, kolam, alpana, peacocks, palaces), plus photos.

**Three layouts:**

| Layout | Templates | Sequence |
|---|---|---|
| Classic scroll | beach, bengali, minimal, pastel, temple, royal | cover → hero → invite/couple → countdown → story → events → journey → family → RSVP → thanks + footer; side nav + progress bar |
| Scene book | blessings, pichwai, storybook | full-screen scenes with progress dots and autoplay |
| One-of-a-kind walk | kitaab, rajmahal, rosegarden, safarnama, shivshakti, vrindavan, deepak, madhuban, grihapravesh | a story-specific sequence (pull-cord curtain, a walk through a palace, pheras around the fire, the wish tree…) |

Common CONFIG keys: `groom{name, parents}`, `bride{…}`, `weddingDate`, `to{city}`, `rsvpBy`, `whatsapp`, `story[]{tag, title, text, img}`, `events[]{name, video, img, start, end, venue, address, dress}`, `family[]{role, names}`, `song`, image `focus: "65% 30%"`.

`ringbox` is a single-file copy of Dreamy Vibes' `ring-box`, kept for the old URL.

## Templates

| Template | Occasion | Pattern | Opening | Steps | Scratch | Countdown | Gallery / album | RSVP | Music | Home page |
|---|---|---|---|---|---|---|---|---|---|---|
| [beach](beach.md) | Wedding | E | Postcard flips, a wave washes it away | 11 |  | ✓ |  | WhatsApp | song file + synthesised |  |
| [bengali](bengali.md) | Wedding | E | Paan leaves part | 10 |  | ✓ |  | WhatsApp | song file + synthesised | ✓ |
| [blessings](blessings.md) | Baby shower | E | Doors open | 8 |  | ✓ |  | WhatsApp | song file + synthesised | ✓ |
| [deepak](deepak.md) | Wedding (Gujarati) | E | Hero film: diya ignites → haveli → names | 8 |  | ✓ |  | WhatsApp | song file |  |
| [grihapravesh](grihapravesh.md) | House warming | E | Painted doors open | 9 |  | ✓ |  | WhatsApp | synthesised |  |
| [kitaab](kitaab.md) | Wedding | E | Closed book opens | 8 |  | ✓ |  | WhatsApp | song file | ✓ |
| [madhuban](madhuban.md) | Wedding | E | Gate opens | 11 |  | ✓ | ✓ | WhatsApp | song file |  |
| [minimal](minimal.md) | Wedding | E | Monogram draws, box opens | 11 |  | ✓ |  | WhatsApp | synthesised |  |
| [pastel](pastel.md) | Wedding | E | Envelope opens | 10 |  | ✓ |  | WhatsApp | song file + synthesised | ✓ |
| [pichwai](pichwai.md) | Baby shower (Seemantham) | E | Temple doors open | 9 |  | ✓ |  | WhatsApp | song file + synthesised | ✓ |
| [rajmahal](rajmahal.md) | Wedding | E | Video: untie the silk bow, palace gates open | 8 |  | ✓ | ✓ | WhatsApp | song file | ✓ |
| [ringbox](ringbox.md) | Engagement | E | Film: ring box opens | 1 | ✓ | ✓ |  | API (rsvp-client) | song file |  |
| [rosegarden](rosegarden.md) | Wedding | E | Garden gate opens | 9 |  | ✓ |  | WhatsApp | song file | ✓ |
| [royal](royal.md) | Wedding | E | Carved palace gate opens | 14 | ✓ | ✓ | ✓ | WhatsApp | song file + synthesised | ✓ |
| [safarnama](safarnama.md) | Wedding | E | Two leafy curtains part | 10 | ✓ | ✓ | ✓ | WhatsApp | song file |  |
| [shivshakti](shivshakti.md) | Wedding | E | Two hands reach for each other | 10 |  | ✓ | ✓ | WhatsApp | song file |  |
| [storybook](storybook.md) | Wedding | E | Painted doors in a marble jharokha | 10 |  | ✓ |  | WhatsApp | song file + synthesised |  |
| [temple](temple.md) | Wedding | E | Temple doors open | 11 |  | ✓ |  | WhatsApp | synthesised | ✓ |
| [vrindavan](vrindavan.md) | Wedding | E | Hero film: bansuri → reveal → jhula | 9 |  | ✓ |  | WhatsApp | song file + synthesised | ✓ |
