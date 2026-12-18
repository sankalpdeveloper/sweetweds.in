# Dreamy Vibes templates

← [All templates](../README.md) · [Mangal Weds](../mangalweds/README.md) · [Shubh Weds](../shubhweds/README.md)

17 templates from the old Dreamy Vibes site (`/dreamyvibes/templates/<type>/<name>`, now `/templates/dreamyvibes/<name>/`, folder `public/templates/dreamyvibes/<name>/`). This is the **newest** generation, and the one to copy for new work.

## How a Dreamy Vibes template works

**Idea:** a short painted **film** opens the invitation. The guest taps an object (doors, curtains, a bow, a ring box, cherry trees), it opens on film, and the film stops on a last frame with empty sky or wall where the names are "written". The page then scrolls down through a series of **painted pages** (each about 941 × 1672, 9:16) that blend into one another, so it reads as one continuous scene.

**Files (Pattern A):** `index.html` · `content.js` (`window.INVITE`) · `script.js` · `style.css` · `media/`
(emerald-jharokha and moonlit-vows are Pattern C: `css/ js/ images/ audio/ fonts/`, GSAP + ScrollTrigger + Lenis.)

**The standard sequence** (ambari's comments call it "the standard order", sections 2–12):

| # | Step | Usual form |
|---|---|---|
| 1 | Opening film | `#gate` tap ring + Skip → muted mp4/webm → names written on the last frame (`film.writeAt`) |
| 2–4 | Couple, blessing, invitation, families | Inside one arch / niche / hall picture |
| 5 | Save the date + countdown + .ics | Often a **reveal**: scratch (medallion, emblem, locket), swipe curtains apart, swipe the swing |
| 6 | Celebrations intro | One painted scene ("the celebrations begin") |
| 7 | Ceremonies | One card / frame / banner per event, in date order, built from `events[]` |
| 8 | Venue | Address + Get directions |
| 9 | Album | One photo at a time, the neighbours peeking in, swipe |
| 11 | RSVP | `/shared/lib/rsvp-client.js` → `/api/rsvp/<slug>` (remembers the reply, edit link) |
| 12 | Thank you | A painted closing scene (sunset, pond, courtyard) + names and date |

Shared code: `/shared/lib/dv.js` (device tiers `lite`/`mid`, `onScreen`, `pauseOffscreen`, `calendar`, film guard), `/shared/lib/vendor/lenis.min.js`, `/shared/lib/rsvp-client.js`. No inline scripts (CSP).

Generations inside Dreamy Vibes:
- **Film + painted pages:** ambari, blossom-palace, dwarkadhish, ivory-pavilion, shahi-dwaar, srinivasa-kalyanam, gauri-shankar, padharo-sa
- **Short, for other occasions:** house-warming (4 steps, the smallest), cloud-cradle (baby shower), ring-box and vintage-garden (engagement)
- **Compact newest skeleton** (identical `script.js` shape, `meta / couple / order / invitation / families / saveDate / events`): mogra-jhula, neel-kamal, resham-safar
- **Pattern C:** emerald-jharokha, moonlit-vows

## Templates

| Template | Occasion | Pattern | Opening | Steps | Scratch | Countdown | Gallery / album | RSVP | Music | Home page |
|---|---|---|---|---|---|---|---|---|---|---|
| [ambari](ambari.md) | Wedding | A | Film: palace doors open | 9 |  | ✓ | ✓ | API (rsvp-client) | song file | ✓ |
| [blossom-palace](blossom-palace.md) | Wedding | A | Film: cherry trees part | 9 | ✓ |  | ✓ | API (rsvp-client) | song file | ✓ |
| [cloud-cradle](cloud-cradle.md) | Baby shower | A | Film: bow unties, clouds part | 5 |  | ✓ |  | — | song file |  |
| [dwarkadhish](dwarkadhish.md) | Wedding | A | Film: teal curtains part | 9 |  | ✓ | ✓ | API (rsvp-client) | song file | ✓ |
| [emerald-jharokha](emerald-jharokha.md) | Wedding | C | Animated lotus medallion opens into a portal | 12 |  | ✓ | ✓ | API (rsvp-client) | song file + synthesised | ✓ |
| [gauri-shankar](gauri-shankar.md) | Wedding | A | Film: velvet curtains draw apart | 9 |  | ✓ | ✓ | API (rsvp-client) | song file | ✓ |
| [house-warming](house-warming.md) | House warming | A | Film: front door swings open | 4 |  |  |  | — | song file | ✓ |
| [ivory-pavilion](ivory-pavilion.md) | Wedding | A | Film: ivory curtains part | 10 | ✓ |  | ✓ | API (rsvp-client) | song file |  |
| [mogra-jhula](mogra-jhula.md) | Wedding | A | Still image + tap → film | 8 |  | ✓ | ✓ | API (rsvp-client) | song file |  |
| [moonlit-vows](moonlit-vows.md) | Wedding | C | Break the seal, doors swing open | 10 |  | ✓ | ✓ | API (rsvp-client) | song file + synthesised | ✓ |
| [neel-kamal](neel-kamal.md) | Wedding | A | Still image + tap → film | 8 |  |  | ✓ | API (rsvp-client) | song file |  |
| [padharo-sa](padharo-sa.md) | Wedding | A | Video: palace doors open, then pauses as backdrop | 8 |  | ✓ | ✓ | API (rsvp-client) | song file + synthesised | ✓ |
| [resham-safar](resham-safar.md) | Wedding | A | Still image + tap → film | 8 | ✓ |  | ✓ | API (rsvp-client) | song file |  |
| [ring-box](ring-box.md) | Engagement | A | Film: ring box opens | 7 | ✓ | ✓ |  | API (rsvp-client) | song file | ✓ |
| [shahi-dwaar](shahi-dwaar.md) | Wedding | A | Film: carved palace doors open | 9 |  |  | ✓ | API (rsvp-client) | song file |  |
| [srinivasa-kalyanam](srinivasa-kalyanam.md) | Wedding | A | Film: temple doors open | 11 |  | ✓ | ✓ | API (rsvp-client) | song file | ✓ |
| [vintage-garden](vintage-garden.md) | Engagement | A | Film: garden doors open, couple dance | 8 | ✓ | ✓ |  | API (rsvp-client) | song file |  |
