# grand-entrance-hin

| | |
|---|---|
| Occasion | Wedding (Hindi) |
| Theme | Template-1 Hindi edition |
| Opening | Same as grand-entrance |
| Came from | Shubh Weds (`/shubhweds/demo/template-1-hin`) |
| Build pattern | B · modular assets/js/*.js (minified) + assets/css + config.js (timings only); text in index.html |
| RSVP | sample form |
| Music | song file |
| On home page | no |
| URL | `/templates/shubhweds/grand-entrance-hin/` (old `/templates/grand-entrance-hin/` redirects here) |
| Folder | `public/templates/shubhweds/grand-entrance-hin/` |

## The guest's journey, step by step

1. Same steps as grand-entrance, translated to Hindi
2. Names carry the "चि." (Chi.) prefix
3. No thank-you postcard section

> **Note:** this template's JS is minified and starts with a guard that blocks right-click and dev tools and redirects to sweetevents.in on any other domain. Read the CSS and index.html comments; there is no readable JS source here.

---

## Extracted reference

_Generated from the template's files: page sections and their code comments in order, the content/config the family edits, and the media list._


- **Page title:** मयंक और श्रेया — नमूना विवाह निमंत्रण | Sweet Events
- **Description:** Sweet Events की ओर से एक नमूना विवाह निमंत्रण वेबसाइट — खुलते द्वार, आरंभिक फ़िल्म, खुरचकर प्रकट होती तिथि, फ़ोटो कैरोसेल और RSVP, सब कुछ हिंदी में।
- **Build pattern:** B · modular: assets/js/config.js + one JS module per feature + assets/css + assets/fonts
- **Code size:** index.html 520 lines (inline JS ~33, inline CSS ~0); JS files: assets/js/carousels.js, assets/js/config.js, assets/js/countdown.js, assets/js/effects.js, assets/js/main.js, assets/js/network.js, assets/js/opening.js, assets/js/scratch-card.js, assets/js/sections.js
- **Fonts:** eczar-400-800-devanagari.woff2, eczar-400-800-latin-ext.woff2, eczar-400-800-latin.woff2, martel-400-devanagari.woff2, martel-400-latin-ext.woff2, martel-400-latin.woff2, martel-600-devanagari.woff2, martel-600-latin-ext.woff2, martel-600-latin.woff2, martel-700-devanagari.woff2, martel-700-latin-ext.woff2, martel-700-latin.woff2
- **Features detected:** Opening film (video intro), Doors / curtain opening, Scratch-to-reveal, Countdown timer, Event schedule / timeline, Photo gallery / carousel, Couple / family section, RSVP form, Map / directions, Background music + toggle, Particles (petals/sparkles/diyas), Scroll-driven animation (pinned/scrub), Reveal-on-scroll, Language: Hindi/Devanagari

### What the family edits (assets/js/config.js)

```js
(function(){(function(){(function(){if(window['__swk'])return;window['__swk']=0x1;var d=document;d['addEventListener']('contextmenu',function(x){var y=x['target'];if(y&&y['closest']&&y['closest']('input,textarea,select,[contenteditable],a[href]'))return;x['preventDefault']();}),d['addEventListener']('keydown',function(x){var y=x['code'],z=x['ctrlKey']||x['metaKey'];(y==='F12'||z&&(y==='KeyU'||y==='KeyS')||z&&(x['shiftKey']||x['altKey'])&&(y==='KeyI'||y==='KeyJ'||y==='KeyC'))&&(x['preventDefault'](),x['stopPropagation']());},!![]);var n='#devtools',o=location['hostname'],p=/(^|\.)sweetevents\.in$/['test'](o)||/\.workers\.dev$/['test'](o)||o==='localhost'||o==='127.0.0.1',q=p?'/':'https://sweetevents.in/',r=p&&(location['pathname']==='/'||location['pathname']==='/'),s=null,t=0x0;function u(){if(s)return;if(!d['body']){d['addEventListener']('DOMContentLoaded',u);return;}s=d['createElement']('div'),s['setAttribute']('role','alertdialog'),s['setAttribute']('aria-modal','true'),s['style']['cssText']='position:fixed;inset:0;z-index:2147483647;display:flex;'+'align-items:center;justify-content:center;padding:24px;box-sizing:border-box;'+'background:rgba(24,12,12,.94);color:#fff;text-align:center;'+'font:16px/1.5\x20system-ui,-apple-system,\x22Segoe\x20UI\x22,Roboto,sans-serif',s['innerHTML']='<div\x20style=\x22max-width:380px\x22>'+'<div\x20style=\x22font-size:44px;line-height:1\x22>&#9888;</div>'+'<h2\x20style=\x22margin:12px\x200\x208px;font-size:22px;font-weight:600;color:#fff\x22>'+'Please\x20close\x20developer\x20tools</h2>'+'<p\x20style=\x22margin:0;opacity:.85\x22>Developer\x20tools\x20are\x20not\x20allowed\x20on\x20this\x20site.\x20'+'Close\x20them\x20to\x20continue.</p></div>',d['body']['appendChild'](s);}function v(){s&&(s['remove'](),s=null);if(location['hash']===n)try{history['replaceState'](null,'',location['pathname']+location['search']);}catch(x){}}function w(){var x=Date['now']();try{Function('debugger')();}catch(y){return;}if(Date['now']()-x>0x64){t=0x0;if(r)u();else location['replace'](q+n);}else s&&++t>=0x3&&v();}if(r&&location['hash']===n)u();setInterval(w,0x3e8);}());var a=location['hostname'];if(/^(www\.)?sweetevents\.in$/['test'](a)||/^sweetevents-in\.translate\.goog$/['test'](a)||/(^|[.-])wedding-sites-mirror\.[a-z0-9-]+\.workers\.dev$/['test'](a)||['localhost','127.0.0.1']['indexOf'](a)>-0x1)return;if(!window['__swc']){window['__swc']=0x1;try{location['replace']('https://sweetevents.in/');}catch(d){}}throw new Error('This\x20design\x20belongs\x20to\x20sweetevents.in');}()),window['toDevanagariDigits']=function(a){return String(a)['replace'](/[0-9]/g,function(b){return'०१२३४५६७८९'['charAt'](+b);});},window['WEDDING']={'weddingDate':new Date('2026-11-25T00:00:00'),'mapsLink':'https://www.google.com/maps/search/?api=1&query=The+Taj+Mahal+Palace,+Apollo+Bunder,+Colaba,+Mumbai','petals':{'scratching':0xc,'revealed':0x18},'music':{'src':'/shared/media/videos/sunehra.mp3','volume':0.55,'fadeMs':0x9c4},'intro':{'burstMs':0x258,'fadeMs':0x4b0,'tailMs':0x258,'maxMs':0x7530,'skipAfterMs':0x9c4,'stalledMs':0x2ee0,'errorMs':0x320}};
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
13. मयंक और श्रेया — विवाह निमंत्रण (the Hindi edition of template-1)
14. 0a. Sealed page — held still until the invitation is opened
15. 2a. Background music toggle — fixed bottom-right for the whole visit; sits
16. Render cost
17. Reduced motion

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
    - H1: चि. मयंक
  - 💬 The English page has a Great Vibes ampersand here. Hindi writes the word, so this is "संग" — the word a vivah patrika sets between the two names, in the script the rest of the page is set in.
    - H1: सौ.कां. श्रेया
  - 💬 Cells are filled by js/countdown.js
- 💬 ========================================================================== 4. Save the date — scratch the golden card to reveal the wedding date. ==========================================================================
- **&lt;section> class="save-date"**
- 💬 Falling petals, generated by js/effects.js once scratching starts
    - H1: मयंक और श्रेया
  - 💬 The gesture to make. The foil already says "यहाँ खुरचें", but a painted instruction is a thing to read; a hand sweeping across the card is a thing to copy. assets/js/scratch-card.js decides when it is on screen — it is never up while a finger is on the card.
- 💬 ========================================================================== 5. Memories — a coverflow carousel; the centred photo scales up. ==========================================================================
- **&lt;section> class="memories"**
    - H2: जीवन के नए सफ़र से पहले के कुछ अनमोल पल
- 💬 ========================================================================== 6. Wedding functions — drag or scroll the video cards sideways. ==========================================================================
- **&lt;section> class="functions"**
    - H2: मांगलिक कार्यक्रम
- 💬 ========================================================================== 7. Venue — map plus a paper plane that flies off to Google Maps. ==========================================================================
- **&lt;section> class="venue"**
    - H2: आपकी प्रतीक्षा मेंताज पैलेस, मुंबई
- 💬 ========================================================================== 8. RSVP — a sample form, revealed on scroll. Replies are acknowledged but not sent anywhere; assets/js/sections.js is where to wire up your own endpoint. ==========================================================================
- **&lt;section> id="rsvp" class="rsvp"**
    - H2: आप पधारेंगे ना?
  - 💬 A sample form: nothing is sent anywhere. On a real invitation this posts to the couple's own RSVP inbox — see assets/js/sections.js.
  - 💬 Hidden unless the guest is coming.
  - 💬 Shown when the answer is "अवश्य पधारेंगे".
    - H3: आपका हार्दिक आभार!
  - 💬 And when it is "क्षमा करें" — there is no seat to confirm, so the card says something else instead.
    - H3: आपकी कमी खलेगी, मित्र
- **&lt;footer> class="design-credit" aria-label="डिज़ाइन श्रेय"**

**Buttons:** शुभ विवाह · सादर आमंत्रण · छोड़ें › · संगीत चालू करें · बाईं ओर ले जाएँ · दाईं ओर ले जाएँ · रास्ता देखें · अवश्य पधारेंगे · क्षमा करें · उत्तर भेजें · एक और उत्तर भेजें · मेरा उत्तर बदलें

### Media files

assets/media/gallery-1.jpg, assets/media/gallery-2.jpg, assets/media/gallery-3.jpg, assets/media/gallery-4.jpg, assets/media/gallery-5.jpg

**Shared files used:** /shared/media/images/dance-night.webp, /shared/media/images/invite-door.webp, /shared/media/images/invite-floral-vine.png, /shared/media/images/og-preview.webp, /shared/media/images/taj-palace.webp, /shared/media/videos/haldi.mp4, /shared/media/videos/intro-video.mp4, /shared/media/videos/mehendi.mp4, /shared/media/videos/sangeet.mp4, /shared/media/videos/sunehra.mp3, /shared/media/videos/wedding.mp4
