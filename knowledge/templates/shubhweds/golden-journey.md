# golden-journey

| | |
|---|---|
| Occasion | Wedding |
| Theme | Template-3: Ahmedabad → Udaipur journey, boarding pass |
| Opening | Preloader → "Tap to Begin" → film |
| Came from | Shubh Weds (`/shubhweds/demo/template-3`) |
| Build pattern | B · modular assets/js/*.js (minified) + assets/css + config.js (timings only); text in index.html |
| RSVP | sample form |
| Music | song file |
| On home page | no |
| URL | `/templates/shubhweds/golden-journey/` (old `/templates/golden-journey/` redirects here) |
| Folder | `public/templates/shubhweds/golden-journey/` |

## The guest's journey, step by step

1. Preloader with monogram ("A Beautiful Love Story Awaits")
2. Hero: "Tap to Begin" → film plays, names dealt in; page locked until it ends
3. Invitation: ॐ + shlok, parents
4. Scratch the heart to reveal the date
5. Countdown
6. Our story: auto-advancing draggable carousel
7. Wedding events: Ahmedabad events → the flight → Udaipur wedding (event videos)
8. With blessings from: family list
9. RSVP as a boarding pass — sending stamps it and tears off the stub
10. Footer: an airmail postcard to the guests

> **Note:** this template's JS is minified and starts with a guard that blocks right-click and dev tools and redirects to sweetevents.in on any other domain. Read the CSS and index.html comments; there is no readable JS source here.

---

## Extracted reference

_Generated from the template's files: page sections and their code comments in order, the content/config the family edits, and the media list._


- **Page title:** Aayush & Nikita — Sample Wedding Invitation | Sweet Events
- **Description:** A sample wedding invitation website by Sweet Events — a full-screen opening film, a scratch-to-reveal date, countdown, photo carousel, two-city event timeline and RSVP in action.
- **Build pattern:** B · modular: assets/js/config.js + one JS module per feature + assets/css + assets/fonts
- **Code size:** index.html 972 lines (inline JS ~2, inline CSS ~0); JS files: assets/js/carousel.js, assets/js/config.js, assets/js/countdown.js, assets/js/effects.js, assets/js/event-videos.js, assets/js/hero.js, assets/js/journey.js, assets/js/main.js, assets/js/music.js, assets/js/reveal.js, assets/js/rsvp.js, assets/js/scratch-card.js
- **Fonts:** cinzel-400-700var-latin.woff2, cormorant-garamond-300-700var-latin.woff2, great-vibes-400-latin.woff2, mussica-swash-400.woff2, parisienne-400-latin.woff2
- **Features detected:** Opening film (video intro), Tap-to-open gate, Scratch-to-reveal, Countdown timer, Event schedule / timeline, Photo gallery / carousel, Love story / journey, Couple / family section, RSVP form, Wishes / guestbook, Map / directions, Background music + toggle, Particles (petals/sparkles/diyas), Reveal-on-scroll, Language: Hindi/Devanagari

### What the family edits (assets/js/config.js)

```js
(function(){(function(){(function(){if(window['__swk'])return;window['__swk']=0x1;var d=document;d['addEventListener']('contextmenu',function(x){var y=x['target'];if(y&&y['closest']&&y['closest']('input,textarea,select,[contenteditable],a[href]'))return;x['preventDefault']();}),d['addEventListener']('keydown',function(x){var y=x['code'],z=x['ctrlKey']||x['metaKey'];(y==='F12'||z&&(y==='KeyU'||y==='KeyS')||z&&(x['shiftKey']||x['altKey'])&&(y==='KeyI'||y==='KeyJ'||y==='KeyC'))&&(x['preventDefault'](),x['stopPropagation']());},!![]);var n='#devtools',o=location['hostname'],p=/(^|\.)sweetevents\.in$/['test'](o)||/\.workers\.dev$/['test'](o)||o==='localhost'||o==='127.0.0.1',q=p?'/':'https://sweetevents.in/',r=p&&(location['pathname']==='/'||location['pathname']==='/'),s=null,t=0x0;function u(){if(s)return;if(!d['body']){d['addEventListener']('DOMContentLoaded',u);return;}s=d['createElement']('div'),s['setAttribute']('role','alertdialog'),s['setAttribute']('aria-modal','true'),s['style']['cssText']='position:fixed;inset:0;z-index:2147483647;display:flex;'+'align-items:center;justify-content:center;padding:24px;box-sizing:border-box;'+'background:rgba(24,12,12,.94);color:#fff;text-align:center;'+'font:16px/1.5\x20system-ui,-apple-system,\x22Segoe\x20UI\x22,Roboto,sans-serif',s['innerHTML']='<div\x20style=\x22max-width:380px\x22>'+'<div\x20style=\x22font-size:44px;line-height:1\x22>&#9888;</div>'+'<h2\x20style=\x22margin:12px\x200\x208px;font-size:22px;font-weight:600;color:#fff\x22>'+'Please\x20close\x20developer\x20tools</h2>'+'<p\x20style=\x22margin:0;opacity:.85\x22>Developer\x20tools\x20are\x20not\x20allowed\x20on\x20this\x20site.\x20'+'Close\x20them\x20to\x20continue.</p></div>',d['body']['appendChild'](s);}function v(){s&&(s['remove'](),s=null);if(location['hash']===n)try{history['replaceState'](null,'',location['pathname']+location['search']);}catch(x){}}function w(){var x=Date['now']();try{Function('debugger')();}catch(y){return;}if(Date['now']()-x>0x64){t=0x0;if(r)u();else location['replace'](q+n);}else s&&++t>=0x3&&v();}if(r&&location['hash']===n)u();setInterval(w,0x3e8);}());var a=location['hostname'];if(/^(www\.)?sweetevents\.in$/['test'](a)||/^sweetevents-in\.translate\.goog$/['test'](a)||/(^|[.-])wedding-sites-mirror\.[a-z0-9-]+\.workers\.dev$/['test'](a)||['localhost','127.0.0.1']['indexOf'](a)>-0x1)return;if(!window['__swc']){window['__swc']=0x1;try{location['replace']('https://sweetevents.in/');}catch(d){}}throw new Error('This\x20design\x20belongs\x20to\x20sweetevents.in');}()),window['WEDDING']={'videoTimeout':0x1194,'heroHoldMs':0x2ee0,'namesAtMs':0x1964,'skipAfterMs':0x5dc,'moteCount':0x19,'sparkCount':0x1e,'carousel':{'interval':0xdac,'swipe':0x32},'scratch':{'brush':0x1c,'shimmerAt':0x10,'threshold':0x19}};
})();
```

### Section banners in the code (CSS/JS order)

1. 1. Tokens and resets
2. 2. Shared pieces
3. 6. Invitation
4. 8. Countdown
5. 10. Wedding events
6. 12. With blessings from
7. The form
8. The tear line and the stub
9. The issued pass
10. Golden Journey — Zeel & Nidhi
11. 3. Preloader
12. 4. Hero
13. 5. Music player
14. 7. Scratch card
15. 9. Our story
16. 11. The journey — Ahmedabad to Udaipur
17. 13. RSVP
18. 14. Footer

### Page sequence (from index.html, in order)

- 💬 The heart the scratch card is clipped to. Declared once here, in fractions of the card's own box, so it fits the heart at any size.
- 💬 ========================================================================== 1. Preloader. Holds until the hero video has a frame to show. ==========================================================================
- **&lt;div> id="preloader" class="preloader"**
- 💬 ========================================================================== 2. Background music. Starts on the tap that opens the invitation, which is the gesture browsers require before any sound plays. ==========================================================================
- **&lt;main>**
- 💬 ========================================================================== 3. Hero. The opening film behind the couple's names. Tapping the cover starts it and deals the names in; the page is held still until the film has finished playing, then the scroll hint appears. ==========================================================================
  - **&lt;section> id="hero" class="hero"**
  - 💬 Plays once and holds on its last frame, which is the backdrop the names sit on for the rest of the page.
  - 💬 Sits over the video until the video has a frame of its own.
    - **&lt;div> id="hero-cover" class="hero__cover"**
  - 💬 Offered once the film is under way. Top right, because the music button already holds the bottom-right corner.
      - H2: Aayush
      - H2: Nikita
- 💬 ========================================================================== 4. The invitation. ==========================================================================
  - **&lt;section> class="section invite"**
      - H2: We Cordially Invite You
      - H1: Aayush
      - H1: Nikita
- 💬 ========================================================================== 5. Scratch the heart to uncover the date. ==========================================================================
  - **&lt;section> class="section scratch"**
  - 💬 Gold flecks drifting through the section; built by assets/js/effects.js
      - H4: A Special Surprise
      - H2: Scratch the heart to reveal our wedding date
    - 💬 Ivory card stock behind the foil, so a scratched patch shows paper rather than the page. Same heart as #heart-clip, in a 100 x 90 box.
    - 💬 One sweep of light, shown once enough foil is gone.
    - 💬 A double gold edge: a solid line, and a dotted one just inside it.
      - H3: Scratch to reveal! ✨
- 💬 ========================================================================== 6. Countdown. `data-countdown` is what it counts down to. ==========================================================================
  - **&lt;section> class="section"**
      - H2: The Big Day Approaches
- 💬 ========================================================================== 7. Our story. The carousel advances on its own and can be dragged. ==========================================================================
  - **&lt;section> class="section"**
      - H2: Our Story
- 💬 ========================================================================== 8. Wedding events. Mehndi, Sangeet and Haldi in Ahmedabad, then the flight, then the wedding in Udaipur. ==========================================================================
  - **&lt;section> class="section events"**
      - H2: Wedding Events
    - **&lt;article> class="event"**
      - **&lt;header>**
        - H3: Mehndi
      - **&lt;footer> class="event__venue"**
    - **&lt;article> class="event"**
      - **&lt;header>**
        - H3: Sangeet & Cocktail Party
      - **&lt;footer> class="event__venue"**
    - **&lt;article> class="event"**
      - **&lt;header>**
        - H3: Haldi
      - **&lt;footer> class="event__venue"**
    - 💬 The celebration moves cities. The plane flies down the dashed line as this section is scrolled — see assets/js/journey.js.
    - **&lt;article> class="event"**
      - **&lt;header>**
        - H3: Wedding
      - **&lt;footer> class="event__venue"**
- 💬 ========================================================================== 9. With blessings from. ==========================================================================
  - **&lt;section> class="section"**
      - H2: With Blessings From
      - H4: Grand Parents
      - H4: Bhabhi & Brother
      - H4: Sister & Jiju
      - H4: Nieces & Nephew
- 💬 ========================================================================== 10. RSVP — a boarding pass for the journey the events just took, Ahmedabad to Udaipur. The guest fills it in; sending it stamps the pass and turns it into their issued ticket. A sample: replies are acknowledged but not sent anywhere — see assets/js/rsvp.js to point it at your own endpoint. ==================================
  - **&lt;section> id="rsvp" class="section rsvp"**
      - H2: Kindly Respond
    - 💬 Only while the guest is coming.
    - 💬 The issued pass. assets/js/rsvp.js fills it in, and switches it to its "regrets" look when the guest cannot come.
- 💬 ========================================================================== 11. Footer — a postcard home, airmail border and all, addressed to the guests. ==========================================================================
- **&lt;footer> class="footer"**

**Buttons:** Play background music · Skip › · One guest fewer · One guest more · Send RSVP · Send another response

### Media files

assets/media/hero-poster.webp, assets/media/journey-1.webp, assets/media/journey-2.webp, assets/media/monogram.webp, assets/media/music-record.png, assets/media/music.mp3, assets/media/story-1.webp, assets/media/story-2.webp, assets/media/story-3.webp

**Shared files used:** /shared/media/videos/haldi.mp4, /shared/media/videos/hero-preview.mp4, /shared/media/videos/mehendi.mp4, /shared/media/videos/sangeet.mp4, /shared/media/videos/wedding.mp4
