# Shubh Weds templates: a closer look

← [All templates](../README.md) · [Dreamy Vibes](../dreamyvibes/README.md) · [Mangal Weds](../mangalweds/README.md)

The Shubh Weds brand site had seven numbered designs: three in English, Gujarati and Hindi, and four in English only. That makes 13 folders, now in `public/templates/shubhweds/<name>/`, served at `/templates/shubhweds/<name>/`. The old URLs `/shubhweds/demo/template-N[-guj|-hin]` and `/templates/<name>/` redirect to them (`src/index.js`).

| Old URL | Folder | Design name (from its CSS header) | Couple in demo | Pattern | Detail |
|---|---|---|---|---|---|
| template-1 | [grand-entrance](grand-entrance.md) | Mayank & Shreya wedding invitation | Mayank & Shreya, Taj Mumbai, 25 Nov 2026 | B | 9 sections |
| template-1-guj | [grand-entrance-guj](grand-entrance-guj.md) | Gujarati edition of template-1 | મયંક અને શ્રેયા | B | + ટહુકો children's invitation, no thank-you postcard |
| template-1-hin | [grand-entrance-hin](grand-entrance-hin.md) | Hindi edition of template-1 | मयंक और श्रेया | B | "चि." before names, no thank-you postcard |
| template-2 | [palace-story](palace-story.md) | Ever After Bloom | Anushka & Shivam, Jaipur, 14 Feb 2027 | B | 8 sections |
| template-2-guj | [palace-story-guj](palace-story-guj.md) | Gujarati edition | અનુષ્કા અને શિવમ | B | + 6a ટહુકો |
| template-2-hin | [palace-story-hin](palace-story-hin.md) | Hindi edition | अनुष्का और शिवम | B | + 6a बाल मनुहार |
| template-3 | [golden-journey](golden-journey.md) | Golden Journey | Aayush & Nikita, Ahmedabad → Udaipur, 14 Feb 2027 | B | 11 sections |
| template-3-guj | [golden-journey-guj](golden-journey-guj.md) | Gujarati edition | આયુષ અને નિકિતા | B | + 12a ટહુકો |
| template-3-hin | [golden-journey-hin](golden-journey-hin.md) | Hindi edition | आयुष और निकिता | B | + 12a बाल मनुहार |
| template-4 | [fairytale-shaadi](fairytale-shaadi.md) | Fairytale Shaadi | Arjun & Kiara, Udaipur, 21 Feb 2027 | D | 6 sections |
| template-5 | [anand-karaj](anand-karaj.md) | Anand Karaj | Karanveer & Harleen | D | twin of template-4 |
| template-6 | [garden-doors](garden-doors.md) | (Vihaan & Anaya) | Vihaan & Anaya, Oberoi Udaivilas, 13 Feb 2027 | D | 8 sections |
| template-7 | [moonlight-mahal](moonlight-mahal.md) | Blue Pottery Palace | Aarav & Meera, Leela Udaipur, 7 Feb 2027 | D | 8 sections |

None of the 13 is linked from the home page today.

---

## 1. How they are built

### Two code generations

**Templates 1–3 (Pattern B): one JS file per feature.**

```
index.html                 every word of the invitation is written here
assets/css/style.css       one stylesheet in page order (1,870–2,210 lines)
assets/fonts/fonts.css     self-hosted woff2 subsets (+ Devanagari/Gujarati faces in hin/guj)
assets/js/config.js        window.WEDDING = timings and a few settings (see below)
assets/js/main.js          boots the modules
assets/js/<feature>.js     one per feature
assets/media/              this couple's photos, music, posters
/shared/media/videos/      haldi.mp4, mehendi.mp4, sangeet.mp4, wedding.mp4 (shared by all)
/shared/media/images/      shared ornaments and art
```

| Template | JS modules |
|---|---|
| template-1 grand-entrance | opening, effects, scratch-card, carousels, sections, countdown, network, config, main |
| template-2 palace-story | envelope, music, scroll, reveal, effects, gallery, wishes, rsvp, countdown, config, main |
| template-3 golden-journey | hero, music, reveal, effects, scratch-card, countdown, carousel, event-videos, journey, rsvp, config, main |

**Templates 4–7 (Pattern D): one `main.js` and JSON data.**

```
index.html                 the static words (invitation, headings, RSVP form)
                           + <script type="application/json" class="…-config"> blocks for every list
assets/css/style.css       1,750–3,240 lines; everything over the film is sized in --u (1/100 of the film width)
assets/js/main.js          builds events / gallery / finale from the JSON blocks
assets/js/rsvp.js          (templates 6, 7) gathers the reply, logs it and thanks the guest
assets/media/              the couple's gallery photos
/shared/media/template-N/  the painted art for design N (doors, arches, frames, plaques, butterflies…)
```

### config.js (templates 1–3) holds timings, not text

```js
// template-1
window.WEDDING = { weddingDate: new Date('2026-11-25T00:00:00'), mapsLink: '…Taj Mahal Palace…',
  petals: { scratching: 12, revealed: 24 },
  music: { src: '/shared/media/videos/sunehra.mp3', volume: 0.55, fadeMs: 2500 },
  intro: { burstMs: 600, fadeMs: 1200, tailMs: 600, maxMs: 30000, skipAfterMs: 2500, stalledMs: 12000, errorMs: 800 } };
// template-2
window.WEDDING = { envelope: { filmEndsAt: 7.15, fadeMs: 1300 },
  parallax: { background: 170, blooms: 70, content: -60, fadeOverPx: 520 }, wishMs: 7000 };
// template-3
window.WEDDING = { videoTimeout: 4500, heroHoldMs: 12000, namesAtMs: 6500, skipAfterMs: 1500, moteCount: 25, sparkCount: 30,
  carousel: { interval: 3500, swipe: 50 }, scratch: { brush: 28, shimmerAt: 16, threshold: 25 } };
```

Settings also sit in HTML attributes: `data-countdown="2027-02-14T18:30:00+05:30"`, `data-reveal="up|zoom|fade|left|short"`, `data-parallax`, `data-lanterns="7"`, `data-petals="12"`, `data-caption`, `data-src` (lazy video), `data-choice="attendingStatus"`.

> **Demo data is out of date:** template-1's countdown target is **25 Nov 2026**, which has already passed, so its countdown now sits at zero. Its three language editions share this one minified `config.js`, so all three are affected.

### JSON content blocks (templates 4–7)

| Template | Blocks | What each holds |
|---|---|---|
| 4 fairytale-shaadi, 5 anand-karaj | `book-config` | images path, introTitle "Our Celebrations", introSubtitle "A story in four chapters", intro/outro images, outroText, `events[]` {name, date, time, venue, note, mapUrl, image} |
| | `gallery-config` | title "Painted Moments", subtitle, `photos[]` {src, thumb, caption, focus} |
| | `finale-config` | weddingDateTime, heading "Counting Down to" + headingScript "Forever", line1/line2, coupleNames, families, dateText, venueText, `blessings[]` |
| 6 garden-doors | `functions-config` | couple, `functions[]` {id, name, subtitle, start, end, venueName, venueAddress, mapUrl, dressCode{text}, accent, image, butterfly} |
| | `gallery-config` | `photos[]` {src, alt, caption, focus} |
| | `thanks-config` | butterfly, `blessings[]` |
| 7 moonlight-mahal | `functions-config` | `functions[]` {id, name, subtitle, start, end, venueName, venueAddress, mapUrl, dressCode, accent, video} |
| | `gallery-config`, `thanks-config` | as in template-6 |

The full JSON is in each template's own file.

### The guard (in every Shubh Weds `.js` file)

Every JS file is minified to 2 lines and wrapped in the same code. It:
- blocks the context menu, F12, Ctrl/Cmd+U/S and Ctrl/Cmd+Shift+I/J/C;
- runs a `debugger` timing check every second, and when dev tools are open shows a "Please close developer tools" overlay (or jumps to `/#devtools`);
- **redirects to `https://sweetevents.in/` and throws** unless the host is sweetevents.in, `sweetevents-in.translate.goog`, `wedding-sites-mirror.*.workers.dev`, localhost or 127.0.0.1.

What this means for you:
1. **The JS cannot be edited or learned from here.** The readable sources (opening.js, envelope.js, scratch-card.js …) are not in this repo. To study the behaviour, read the HTML comments (they are detailed) and the CSS.
2. **Deployment is tied to the host name.** `wrangler.jsonc` names the Worker `wedding-sites-mirror`, which is allowed. Renaming the Worker, adding another domain, or testing on a phone over a LAN IP will make these 13 pages redirect away.
3. No other brand's templates use the guard.

---

## 2. The guest's journey with the real content

The content below is each demo's actual wording, so you can see what each step says.

### Template-1: grand-entrance ("door → film → scroll")

| # | Step | Interaction | Content in the demo |
|---|---|---|---|
| 1 | Opening door | Tap the button: hearts burst, the curtain lifts | "You are invited" |
| 2 | Intro video | Full-screen, muted; fades into the invite; "Skip ›"; a loader while it buffers | "Loading the film…" |
| 2a | Music toggle | Fixed bottom-right; fades in after the tap | `sunehra.mp3` |
| 3 | The invitation | Hidden until the video ends; "Scroll Down ↓" | "We are thrilled to announce that **Mayank** (S/o Vishesh & Radhika Agrawal) & **Shreya** (D/o Rajiv & Sanya Malhotra) are tying the knot on 25th November 2026" |
| 4 | Save the date | **Scratch the golden card**; petals fall while scratching and burst on reveal | "Save the date · Mayank & Shreya · Tying the knot on 25th November 2026" |
| 5 | Memories | Coverflow carousel; the centre photo scales up | "A glimpse of us · Our memories before we create more memories · Swipe to explore" |
| 6 | Wedding functions | Video cards (shared haldi/mehendi/sangeet/wedding mp4) dragged sideways | Mehendi 22 Nov 11 AM "Henna, laughter & music" · Sangeet 23 Nov 8 PM · Haldi 24 Nov 10 AM · Wedding 25 Nov 7 PM "The forever vow", all at Taj Palace, Mumbai |
| 7 | Venue | A map + a paper plane that flies off to Google Maps | "We are waiting for you at Taj Palace, Mumbai · Get directions" |
| 8 | RSVP | Sample form, revealed on scroll; yes/no states; "Change my answer" | name, phone, attend (Joyfully yes / Regretfully no), number of guests, message |
| 9 | Thank you | A postcard slides up (stamp, postmark, M&S monogram) | "Thank You for being part of our celebrations… With love, Mayank & Shreya · To our dear family & friends" |

Gujarati edition: translated text and an extra **6a ટહુકો** (the children's invitation rhyme), with no thank-you postcard. Hindi edition: "चि." (Chi.) before the names, also with no thank-you postcard.

### Template-2: palace-story ("Ever After Bloom")

| # | Step | Interaction | Content |
|---|---|---|---|
| 1 | The envelope | Tap the wax seal: the film plays (`filmEndsAt 7.15 s`), then fades into the page; Skip | — |
| 1a | Music | Starts with the seal tap; the toggle stays fixed | — |
| 2 | Hero | The palace at dawn; rising lanterns (`data-lanterns`), drifting petals, 3-layer parallax | "Together with our families · Anushka & Shivam · Sunday, 14 February 2027 · Save the Date" |
| 3 | The invitation | Three layers: watercolour wash, Ganesha card, swaying jhumars | Vakratunda shlok · "With the blessings of the divine we request the honour of your presence…" · D/O Mr. Rajesh & Mrs. Sunita Mehra · S/O Mr. Arvind & Mrs. Kavita Malhotra · 14th Feb 2027, 6:30 PM, Amrit Mahal Palace, Jaipur · View on map |
| 5 | Chapter Two: the ceremonies | Each ceremony is a **hand-fan** that opens as it scrolls into view and closes on the way back | "Our Events · A celebration journey, in five ceremonies": Mehendi, Haldi, Sangeet, Shaadi, Reception (date, time, place, dress note, map) |
| 6 | Chapter Three: the album | Framed photo, dots, thumbnail strip, full-screen lightbox | "Painted moments · A few pages from the album" + captions |
| 6a | (guj/hin only) children's rhyme | — | ટહુકો / बाल मनुहार |
| 7 | Chapter Four: the reply | Sample RSVP form | "Will you come? · A seat at our table is already yours" |
| — | Countdown | Four plaques hanging on a painted garland, over a sunset sky shared with the send-off | "Counting Down to Forever" |
| 8 | The send-off | "Release a wish lantern" sends up a random wish (`wishMs 7000`) | "Come early. Stay late. Dance badly with us." · "With all our love Anushka & Shivam & Our Families" + 5 wishes |

### Template-3: golden-journey ("a love story that travels")

| # | Step | Interaction | Content |
|---|---|---|---|
| 1 | Preloader | Holds until the hero video has a frame; monogram | "✨ A Beautiful Love Story Awaits ✨" |
| 2 | Music | A record-style player; starts on the tap | `music.mp3`, `music-record.png` |
| 3 | Hero | "Tap to Begin" → the film plays; names dealt in at 6.5 s; page locked until it ends; Skip | "Aayush Weds Nikita · Scroll Down ↓" |
| 4 | The invitation | — | ॐ + Vakratunda shlok · "We Cordially Invite You… Aayush, Son of Smt. Hetal Mehta & Shri Rajesh Mehta & Nikita, Daughter of Smt. Bhavna Patel & Shri Mahesh Patel" |
| 5 | Scratch card | **Scratch the heart** (brush 28, reveals at 25%) | "A Special Surprise · Scratch the heart to reveal our wedding date → Sunday 14 February 2027" |
| 6 | Countdown | `data-countdown` | "The Big Day Approaches" |
| 7 | Our story | Auto-advancing carousel (3.5 s), draggable | 4 paragraphs: how they met in Vancouver… |
| 8 | Wedding events | Event cards with shared videos; a journey line **Ahmedabad → (flight) → Udaipur** | Mehndi · Sangeet & Cocktail · Haldi (Ahmedabad) → Wedding at The Leela Palace Udaipur |
| 9 | With blessings from | Family list | Grandparents, Bhabhi & Brother, Sister & Jiju… |
| 9a | (guj/hin only) children's rhyme | — | ટહુકો / बाल मनुहार |
| 10 | RSVP | A **boarding pass**: fill it in, sending stamps it, a tear line and stub, "the issued pass" | — |
| 11 | Footer | An airmail postcard home addressed to the guests | — |

### Template-4: fairytale-shaadi and Template-5: anand-karaj (twins)

| # | Step | Interaction | Content |
|---|---|---|---|
| 1 | Opening film | First frame: the closed storybook + "Tap to open"; plays once, muted; on the last frame `main.js` writes the names onto the empty banner (t4) or plaque at Harmandir Sahib (t5), then zooms in slowly | "Arjun & Kiara" |
| 2 | The invitation | Three layers: background scene, an ivory arch that grows with the text (longer names add another flower), swaying jhumars | ॥ श्री गणेशाय नमः ॥ + shlok · "With the blessings of Lord Ganesha we request the honour of your presence…" · S/O, D/O · Sunday, 21st February 2027 · Shubh Vivah · The Palace Lawns, Udaipur · View on map |
| 3 | Our events | `book-config`: one **small closed storybook per event** joined by a gold vine; each cover swings open as it scrolls in (odd ones to the left, even to the right) | "Our Celebrations · A story in four chapters": Mehndi, Haldi, Sangeet, Wedding · "…and the story continues" |
| 4 | Gallery | `gallery-config`: one photo in a phulkari frame with a kalira, arrows, dots, framed thumbnails, lightbox | "Painted Moments · A few pages from our album" |
| 5 | RSVP | Composed into a **WhatsApp message** to `data-whatsapp`; the guest presses send | "Will you come? · A seat at our table is already yours" |
| 6 | Counting down to forever | `finale-config`: countdown on 4 pendants from a toran, the closing line, **"Send a blessing"** (a paper dove carries a random blessing to a string of notes), footer | "Come early. Stay late. Dance badly with us." + 8 blessings |

The two differ only in art (`/shared/media/template-5/`), fonts (Gurmukhi vs Devanagari) and where the names sit on the last frame.

### Template-6: garden-doors

| # | Step | Interaction | Content |
|---|---|---|---|
| 1 | Opening film | Carved sage doors, "Tap to open" + initials in the cartouche; doors open, ivory curtains part, rose garden + fountain; words appear above the fountain; gold motes; Skip | "Together with their families · Vihaan & Anaya · are getting married" |
| 2 | The invitation | Pearl-edged ivory arch (the border repeats as it grows), jhumars, leaf-and-pearl wallpaper; lazy `data-src` images | Ganesh shlok · S/O Shri Rajiv & Smt. Meera Kapoor · D/O Shri Arvind & Smt. Kavita Shah · Saturday 13 Feb 2027 · The Oberoi Udaivilas |
| 3 | Scratch to reveal | A heart of sage glitter on a canvas; the rest melts away once enough is scratched; the heart beats, hearts burst; "Save the Date" → .ics | "Scratch the heart to reveal our date" |
| 4 | The celebrations | `functions-config`: one arched card per function on a string of pearls that draws itself as you scroll; accent colour + butterfly per card | Haldi, Mehendi, Sangeet, Wedding… with dress codes |
| 5 | Counting down | Numbers set in the 4 sage windows of a plaque; ticks only while on screen; rests on zeros once the moment has passed | "Counting down to Our Forever · until we say "I do"" |
| 6 | Our moments | `gallery-config`: one photo in a scalloped frame, watercolour bleed transition, auto every 5 s, arched thumbnails | "Captured with love" |
| 7 | RSVP | Blush arched card: name, phone, yes/no, guests (− / +), message; **logs only** | "Kindly reply by 10 January 2027 · Will You Join Us?" |
| 8 | Thank you | A tall rose-terrace picture (a wide one on laptops); "Leave us a blessing" carried up by a butterfly | "With love, Vihaan & Anaya & the Kapoor and Shah families · #VihaanWedsAnaya" |

### Template-7: moonlight-mahal ("Blue Pottery Palace")

Same 8-step structure as template-6, reskinned: white marble doors with cobalt jaali → the camera glides through the arch to a moonlit courtyard → marble arch with blue-pottery jhumars → a **cobalt** glitter heart to scratch → marble function cards, each with its **film** in a blue-pottery window, joined by a line of tiles that draws itself → countdown in 4 blue-pottery plates → a **coverflow** gallery → pearl RSVP card → thank you on a daylight marble courtyard with rising lanterns and jasmine.

---

## 3. What Shubh Weds does differently (ideas worth reusing)

- **Language editions as separate folders.** The same layout, with translated HTML, script fonts (Devanagari/Gujarati woff2), the "चि." prefix before names (Hindi template-1), and a regional extra: the **ટહુકો / बाल मनुहार** children's rhyme that a kankotri or patrika traditionally carries.
- **A numbered, documented section order.** Every section opens with a `===== N. Name =====` comment explaining the interaction and how to edit it. The CSS follows the same order.
- **Shared media across designs.** One set of function videos (`/shared/media/videos/haldi|mehendi|sangeet|wedding.mp4`) and per-design art folders (`/shared/media/template-5|6|7/`).
- **Signature interactions:** scratch heart or card, hand-fans, storybooks per event, a boarding-pass RSVP, a postcard footer, a wish lantern, a blessing carried by a dove or butterfly, a paper plane to Maps.
- **Weak spots to avoid in new work:** RSVP that sends nothing (templates 1–3, 6, 7), text written directly into HTML (templates 1–3; every customer needs HTML edits), obfuscated JS that cannot be maintained, and hard-coded demo dates that expire.

---

## Templates

| Template | Occasion | Pattern | Opening | Steps | Scratch | Countdown | Gallery / album | RSVP | Music | Home page |
|---|---|---|---|---|---|---|---|---|---|---|
| [anand-karaj](anand-karaj.md) | Wedding (Sikh) | D | Film: closed storybook opens | 6 |  | ✓ | ✓ | WhatsApp | song file |  |
| [fairytale-shaadi](fairytale-shaadi.md) | Wedding | D | Film: closed storybook opens | 6 |  | ✓ | ✓ | WhatsApp | song file |  |
| [garden-doors](garden-doors.md) | Wedding | D | Film: carved sage doors open | 8 | ✓ | ✓ | ✓ | sample form | song file |  |
| [golden-journey](golden-journey.md) | Wedding | B | Preloader → "Tap to Begin" → film | 10 | ✓ | ✓ | ✓ | sample form | song file |  |
| [golden-journey-guj](golden-journey-guj.md) | Wedding (Gujarati) | B | Same as golden-journey | 2 | ✓ | ✓ | ✓ | sample form | song file |  |
| [golden-journey-hin](golden-journey-hin.md) | Wedding (Hindi) | B | Same as golden-journey | 2 | ✓ | ✓ | ✓ | sample form | song file |  |
| [grand-entrance](grand-entrance.md) | Wedding | B | Opening door → full-screen intro video | 9 | ✓ | ✓ | ✓ | sample form | song file |  |
| [grand-entrance-guj](grand-entrance-guj.md) | Wedding (Gujarati) | B | Same as grand-entrance | 3 | ✓ | ✓ | ✓ | sample form | song file |  |
| [grand-entrance-hin](grand-entrance-hin.md) | Wedding (Hindi) | B | Same as grand-entrance | 3 | ✓ | ✓ | ✓ | sample form | song file |  |
| [moonlight-mahal](moonlight-mahal.md) | Wedding | D | Film: marble doors open | 8 | ✓ | ✓ | ✓ | sample form | song file |  |
| [palace-story](palace-story.md) | Wedding | B | Envelope seal → film | 8 |  | ✓ | ✓ | sample form | song file |  |
| [palace-story-guj](palace-story-guj.md) | Wedding (Gujarati) | B | Same as palace-story | 2 |  | ✓ | ✓ | sample form | song file |  |
| [palace-story-hin](palace-story-hin.md) | Wedding (Hindi) | B | Same as palace-story | 2 |  | ✓ | ✓ | sample form | song file |  |
