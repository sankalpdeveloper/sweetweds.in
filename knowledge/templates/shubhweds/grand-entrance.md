# grand-entrance

| | |
|---|---|
| Occasion | Wedding |
| Theme | Template-1: door + full-screen intro film, Taj Mumbai |
| Opening | Opening door → full-screen intro video |
| Came from | Shubh Weds (`/shubhweds/demo/template-1`) |
| Build pattern | B · modular assets/js/*.js (minified) + assets/css + config.js (timings only); text in index.html |
| RSVP | sample form |
| Music | song file |
| On home page | no |
| URL | `/templates/shubhweds/grand-entrance/` (old `/templates/grand-entrance/` redirects here) |
| Folder | `public/templates/shubhweds/grand-entrance/` |

## The guest's journey, step by step

1. Opening door: "You are invited" — the tap bursts hearts and lifts the curtain
2. Intro video full-screen, muted, then fades into the invitation (Skip ›)
3. Invitation: "We are thrilled to announce that" — names with S/o, D/o, date
4. Save the date: scratch the golden card (petals fall)
5. Memories: coverflow carousel
6. Wedding functions: video cards dragged sideways
7. Venue: map + a paper plane that flies off to Google Maps
8. RSVP: sample form (not sent)
9. Thank you: a postcard home

> **Note:** this template's JS is minified and starts with a guard that blocks right-click and dev tools and redirects to sweetevents.in on any other domain. Read the CSS and index.html comments; there is no readable JS source here.

---

## Extracted reference

_Generated from the template's files: page sections and their code comments in order, the content/config the family edits, and the media list._


- **Page title:** Mayank & Shreya — Sample Wedding Invitation | Sweet Events
- **Description:** A sample wedding invitation website by Sweet Events — opening doors, an intro film, a scratch-to-reveal date, photo carousel and RSVP in action.
- **Build pattern:** B · modular: assets/js/config.js + one JS module per feature + assets/css + assets/fonts
- **Code size:** index.html 540 lines (inline JS ~33, inline CSS ~0); JS files: assets/js/carousels.js, assets/js/config.js, assets/js/countdown.js, assets/js/effects.js, assets/js/main.js, assets/js/network.js, assets/js/opening.js, assets/js/scratch-card.js, assets/js/sections.js
- **Fonts:** great-vibes-400-latin-ext.woff2, great-vibes-400-latin.woff2, playfair-display-400-600var-latin-ext.woff2, playfair-display-400-600var-latin.woff2
- **Features detected:** Opening film (video intro), Doors / curtain opening, Scratch-to-reveal, Countdown timer, Photo gallery / carousel, Couple / family section, RSVP form, Wishes / guestbook, Map / directions, Background music + toggle, Particles (petals/sparkles/diyas), Scroll-driven animation (pinned/scrub), Reveal-on-scroll

### What the family edits (assets/js/config.js)

```js
(function(){(function(){(function(){if(window['__swk'])return;window['__swk']=0x1;var d=document;d['addEventListener']('contextmenu',function(x){var y=x['target'];if(y&&y['closest']&&y['closest']('input,textarea,select,[contenteditable],a[href]'))return;x['preventDefault']();}),d['addEventListener']('keydown',function(x){var y=x['code'],z=x['ctrlKey']||x['metaKey'];(y==='F12'||z&&(y==='KeyU'||y==='KeyS')||z&&(x['shiftKey']||x['altKey'])&&(y==='KeyI'||y==='KeyJ'||y==='KeyC'))&&(x['preventDefault'](),x['stopPropagation']());},!![]);var n='#devtools',o=location['hostname'],p=/(^|\.)sweetevents\.in$/['test'](o)||/\.workers\.dev$/['test'](o)||o==='localhost'||o==='127.0.0.1',q=p?'/':'https://sweetevents.in/',r=p&&(location['pathname']==='/'||location['pathname']==='/'),s=null,t=0x0;function u(){if(s)return;if(!d['body']){d['addEventListener']('DOMContentLoaded',u);return;}s=d['createElement']('div'),s['setAttribute']('role','alertdialog'),s['setAttribute']('aria-modal','true'),s['style']['cssText']='position:fixed;inset:0;z-index:2147483647;display:flex;'+'align-items:center;justify-content:center;padding:24px;box-sizing:border-box;'+'background:rgba(24,12,12,.94);color:#fff;text-align:center;'+'font:16px/1.5\x20system-ui,-apple-system,\x22Segoe\x20UI\x22,Roboto,sans-serif',s['innerHTML']='<div\x20style=\x22max-width:380px\x22>'+'<div\x20style=\x22font-size:44px;line-height:1\x22>&#9888;</div>'+'<h2\x20style=\x22margin:12px\x200\x208px;font-size:22px;font-weight:600;color:#fff\x22>'+'Please\x20close\x20developer\x20tools</h2>'+'<p\x20style=\x22margin:0;opacity:.85\x22>Developer\x20tools\x20are\x20not\x20allowed\x20on\x20this\x20site.\x20'+'Close\x20them\x20to\x20continue.</p></div>',d['body']['appendChild'](s);}function v(){s&&(s['remove'](),s=null);if(location['hash']===n)try{history['replaceState'](null,'',location['pathname']+location['search']);}catch(x){}}function w(){var x=Date['now']();try{Function('debugger')();}catch(y){return;}if(Date['now']()-x>0x64){t=0x0;if(r)u();else location['replace'](q+n);}else s&&++t>=0x3&&v();}if(r&&location['hash']===n)u();setInterval(w,0x3e8);}());var a=location['hostname'];if(/^(www\.)?sweetevents\.in$/['test'](a)||/^sweetevents-in\.translate\.goog$/['test'](a)||/(^|[.-])wedding-sites-mirror\.[a-z0-9-]+\.workers\.dev$/['test'](a)||['localhost','127.0.0.1']['indexOf'](a)>-0x1)return;if(!window['__swc']){window['__swc']=0x1;try{location['replace']('https://sweetevents.in/');}catch(d){}}throw new Error('This\x20design\x20belongs\x20to\x20sweetevents.in');}()),window['WEDDING']={'weddingDate':new Date('2026-11-25T00:00:00'),'mapsLink':'https://www.google.com/maps/search/?api=1&query=The+Taj+Mahal+Palace,+Apollo+Bunder,+Colaba,+Mumbai','petals':{'scratching':0xc,'revealed':0x18},'music':{'src':'/shared/media/videos/sunehra.mp3','volume':0.55,'fadeMs':0x9c4},'intro':{'burstMs':0x258,'fadeMs':0x4b0,'tailMs':0x258,'maxMs':0x7530,'skipAfterMs':0x9c4,'stalledMs':0x2ee0,'errorMs':0x320}};
})();
```

### Section banners in the code (CSS/JS order)

1. Design tokens
2. Base
3. Particles — floating hearts, the click burst, falling petals
4. 1. Opening door
5. 2. Intro video
6. 3. The invitation
7. 4. Save the date
8. 5. Memories carousel
9. 6. Wedding functions
10. 7. Venue
11. 8. RSVP
12. Keyframes
13. Mayank & Shreya — wedding invitation
14. 0a. Sealed page — held still until the invitation is opened
15. 2a. Background music toggle — fixed bottom-right for the whole visit; sits
16. 9. Thank you
17. Render cost
18. Reduced motion

### Page sequence (from index.html, in order)

- 💬 ========================================================================== 1. Opening door — the first thing a guest sees. Tapping the button bursts hearts, lifts the curtain and hands over to the intro video. ==========================================================================
- **&lt;div> id="door" class="door"**
- 💬 Floating hearts, generated by js/effects.js
- 💬 Bursting hearts are injected here on click
- 💬 ========================================================================== 2. Intro video — full-screen, muted, plays then fades into the invite. The `src` is written here rather than attached by script on purpose. The browser's preload scanner reads ahead of the parser and starts this download while the stylesheet and the door image are still arriving — seconds earlier than any script could ask f
- **&lt;div> id="intro" class="intro"**
- **&lt;div> id="intro-loader" class="intro__loader"**
- 💬 ========================================================================== 2a. Background music toggle — floating bottom-right for the whole visit. assets/js/sections.js owns the actual &lt;audio> and fades it in as soon as the guest taps the opening button, alongside the intro video; this button mirrors and controls its state from then on. ============================================================
- 💬 ========================================================================== 3. The invitation itself. Hidden until the video finishes. ==========================================================================
- **&lt;main> id="invite" class="invite"**
    - H1: Mayank
    - H1: Shreya
  - 💬 Cells are filled by js/countdown.js
- 💬 ========================================================================== 4. Save the date — scratch the golden card to reveal the wedding date. ==========================================================================
- **&lt;section> class="save-date"**
- 💬 Falling petals, generated by js/effects.js once scratching starts
    - H1: Mayank & Shreya
  - 💬 The gesture to make. The foil already says "Scratch here", but a painted instruction is a thing to read; a hand sweeping across the card is a thing to copy. assets/js/scratch-card.js decides when it is on screen — it is never up while a finger is on the card.
- 💬 ========================================================================== 5. Memories — a coverflow carousel; the centred photo scales up. ==========================================================================
- **&lt;section> class="memories"**
    - H2: Our memories before we create more memories
- 💬 ========================================================================== 6. Wedding functions — drag or scroll the video cards sideways. ==========================================================================
- **&lt;section> class="functions"**
    - H2: Our wedding functions
- 💬 ========================================================================== 7. Venue — map plus a paper plane that flies off to Google Maps. ==========================================================================
- **&lt;section> class="venue"**
    - H2: We are waiting for you atTaj Palace, Mumbai
- 💬 ========================================================================== 8. RSVP — a sample form, revealed on scroll. Replies are acknowledged but not sent anywhere; assets/js/sections.js is where to wire up your own endpoint. ==========================================================================
- **&lt;section> id="rsvp" class="rsvp"**
    - H2: Kindly respond
  - 💬 A sample form: nothing is sent anywhere. On a real invitation this posts to the couple's own RSVP inbox — see assets/js/sections.js.
  - 💬 Hidden unless the guest is coming.
  - 💬 Shown when the answer is "Joyfully yes".
    - H3: Thank you!
  - 💬 And when it is "Regretfully no" — there is no seat to confirm, so the card says something else instead.
    - H3: You will be missed, friend
- 💬 ========================================================================== 9. Thank you — a postcard home, sliding up once it scrolls into view. ==========================================================================
- **&lt;section> id="thanks" class="thanks"**
- **&lt;footer> class="design-credit" aria-label="Design credit"**

**Buttons:** You are invited · Skip › · Turn music on · Scroll left · Scroll right · Get directions · Joyfully yes · Regretfully no · Send RSVP · Send another response · Change my answer

### Media files

assets/media/gallery-1.jpg, assets/media/gallery-2.jpg, assets/media/gallery-3.jpg, assets/media/gallery-4.jpg, assets/media/gallery-5.jpg

**Shared files used:** /shared/media/images/dance-night.webp, /shared/media/images/invite-door.webp, /shared/media/images/invite-floral-vine.png, /shared/media/images/og-preview.webp, /shared/media/images/taj-palace.webp, /shared/media/videos/haldi.mp4, /shared/media/videos/intro-video.mp4, /shared/media/videos/mehendi.mp4, /shared/media/videos/sangeet.mp4, /shared/media/videos/sunehra.mp3, /shared/media/videos/wedding.mp4
