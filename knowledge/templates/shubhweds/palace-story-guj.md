# palace-story-guj

| | |
|---|---|
| Occasion | Wedding (Gujarati) |
| Theme | Template-2 Gujarati edition |
| Opening | Same as palace-story |
| Came from | Shubh Weds (`/shubhweds/demo/template-2-guj`) |
| Build pattern | B · modular assets/js/*.js (minified) + assets/css + config.js (timings only); text in index.html |
| RSVP | sample form |
| Music | song file |
| On home page | no |
| URL | `/templates/shubhweds/palace-story-guj/` (old `/templates/palace-story-guj/` redirects here) |
| Folder | `public/templates/shubhweds/palace-story-guj/` |

## The guest's journey, step by step

1. Same steps as palace-story, in Gujarati
2. Adds 6a ટહુકો children's rhyme

> **Note:** this template's JS is minified and starts with a guard that blocks right-click and dev tools and redirects to sweetevents.in on any other domain. Read the CSS and index.html comments; there is no readable JS source here.

---

## Extracted reference

_Generated from the template's files: page sections and their code comments in order, the content/config the family edits, and the media list._


- **Page title:** અનુષ્કા અને શિવમ — નમૂનારૂપ લગ્ન આમંત્રણ | Sweet Events
- **Description:** Sweet Events તરફથી એક નમૂનારૂપ લગ્ન આમંત્રણ વેબસાઇટ — હાથે ચીતરેલી, એનિમેટેડ વાર્તા, કાઉન્ટડાઉન, ગેલેરી અને શુભેચ્છા ફાનસ સાથે, બધું જ ગુજરાતીમાં.
- **Build pattern:** B · modular: assets/js/config.js + one JS module per feature + assets/css + assets/fonts
- **Code size:** index.html 594 lines (inline JS ~0, inline CSS ~0); JS files: assets/js/config.js, assets/js/countdown.js, assets/js/effects.js, assets/js/envelope.js, assets/js/gallery.js, assets/js/main.js, assets/js/music.js, assets/js/reveal.js, assets/js/rsvp.js, assets/js/scroll.js, assets/js/wishes.js
- **Fonts:** rasa-300-700var-gujarati.woff2, rasa-300-700var-latin-ext.woff2, rasa-300-700var-latin.woff2
- **Features detected:** Opening film (video intro), Envelope / card opening, Countdown timer, Event schedule / timeline, Photo gallery / carousel, Love story / journey, Couple / family section, RSVP form, Wishes / guestbook, Map / directions, Background music + toggle, Particles (petals/sparkles/diyas), Reveal-on-scroll, Language: Gujarati

### What the family edits (assets/js/config.js)

```js
(function(){(function(){(function(){if(window['__swk'])return;window['__swk']=0x1;var d=document;d['addEventListener']('contextmenu',function(x){var y=x['target'];if(y&&y['closest']&&y['closest']('input,textarea,select,[contenteditable],a[href]'))return;x['preventDefault']();}),d['addEventListener']('keydown',function(x){var y=x['code'],z=x['ctrlKey']||x['metaKey'];(y==='F12'||z&&(y==='KeyU'||y==='KeyS')||z&&(x['shiftKey']||x['altKey'])&&(y==='KeyI'||y==='KeyJ'||y==='KeyC'))&&(x['preventDefault'](),x['stopPropagation']());},!![]);var n='#devtools',o=location['hostname'],p=/(^|\.)sweetevents\.in$/['test'](o)||/\.workers\.dev$/['test'](o)||o==='localhost'||o==='127.0.0.1',q=p?'/':'https://sweetevents.in/',r=p&&(location['pathname']==='/'||location['pathname']==='/'),s=null,t=0x0;function u(){if(s)return;if(!d['body']){d['addEventListener']('DOMContentLoaded',u);return;}s=d['createElement']('div'),s['setAttribute']('role','alertdialog'),s['setAttribute']('aria-modal','true'),s['style']['cssText']='position:fixed;inset:0;z-index:2147483647;display:flex;'+'align-items:center;justify-content:center;padding:24px;box-sizing:border-box;'+'background:rgba(24,12,12,.94);color:#fff;text-align:center;'+'font:16px/1.5\x20system-ui,-apple-system,\x22Segoe\x20UI\x22,Roboto,sans-serif',s['innerHTML']='<div\x20style=\x22max-width:380px\x22>'+'<div\x20style=\x22font-size:44px;line-height:1\x22>&#9888;</div>'+'<h2\x20style=\x22margin:12px\x200\x208px;font-size:22px;font-weight:600;color:#fff\x22>'+'Please\x20close\x20developer\x20tools</h2>'+'<p\x20style=\x22margin:0;opacity:.85\x22>Developer\x20tools\x20are\x20not\x20allowed\x20on\x20this\x20site.\x20'+'Close\x20them\x20to\x20continue.</p></div>',d['body']['appendChild'](s);}function v(){s&&(s['remove'](),s=null);if(location['hash']===n)try{history['replaceState'](null,'',location['pathname']+location['search']);}catch(x){}}function w(){var x=Date['now']();try{Function('debugger')();}catch(y){return;}if(Date['now']()-x>0x64){t=0x0;if(r)u();else location['replace'](q+n);}else s&&++t>=0x3&&v();}if(r&&location['hash']===n)u();setInterval(w,0x3e8);}());var a=location['hostname'];if(/^(www\.)?sweetevents\.in$/['test'](a)||/^sweetevents-in\.translate\.goog$/['test'](a)||/(^|[.-])wedding-sites-mirror\.[a-z0-9-]+\.workers\.dev$/['test'](a)||['localhost','127.0.0.1']['indexOf'](a)>-0x1)return;if(!window['__swc']){window['__swc']=0x1;try{location['replace']('https://sweetevents.in/');}catch(d){}}throw new Error('This\x20design\x20belongs\x20to\x20sweetevents.in');}()),window['toGujaratiDigits']=function(a){return String(a)['replace'](/[0-9]/g,function(b){return'૦૧૨૩૪૫૬૭૮૯'['charAt'](+b);});},window['WEDDING']={'envelope':{'filmEndsAt':7.15,'fadeMs':0x514},'parallax':{'background':0xaa,'blooms':0x46,'content':-0x3c,'fadeOverPx':0x208},'wishMs':0x1b58};
})();
```

### Section banners in the code (CSS/JS order)

1. Base
2. Shared surfaces
3. 1. The envelope
4. 2. Hero
5. Section shells
6. 3. The invitation — watercolour wash, Ganesha card, swaying jhumars
7. 5. The events
8. 6. The album
9. The pill button — the reply card below and its send-off both use it.
10. 7. The reply
11. The countdown — plaques hanging on a painted garland, as in template-5
12. 8. The send-off
13. Respect a guest's motion preference.
14. Ever After Bloom — અનુષ્કા અને શિવમ (the Gujarati edition of template-2)
15. Scroll reveal — elements fade up as they enter the viewport.
16. Rising lanterns and falling petals. Both are built by effects.js because
17. 6a. ટહુકો — the children's rhyme a Gujarati kankotri always carries.

### Page sequence (from index.html, in order)

- **&lt;main> class="page"**
- 💬 ========================================================================== 1. The envelope. Tapping the seal plays the opening film, which fades away and hands over to the invitation behind it. ==========================================================================
  - **&lt;div> id="envelope" class="envelope"**
- 💬 ========================================================================== 1a. Background music — starts when the seal is tapped (the click is the user gesture browsers require for audio autoplay); the toggle stays put over the rest of the page. ==========================================================================
- 💬 ========================================================================== 2. Hero — the palace at dawn, with rising lanterns and drifting petals. ==========================================================================
  - **&lt;section> class="hero"**
  - 💬 Filled by assets/js/effects.js
      - H1: ચિ. અનુષ્કા અને ચિ. શિવમ
- 💬 ========================================================================== 3. The invitation — three stacked layers, as in template-5: a watercolour wash, the Ganesha card, and the jhumars that sway in front of it. The card's lines rise in one after another once it scrolls into view. ==========================================================================
  - **&lt;section> class="invite"**
      - H2: ચિ. અનુષ્કા (શ્રી રાજેશભાઈ તથા અ.સૌ. સુનિતાબેન મહેરાનાં સુપુત્રી) અને ચિ. શિવમ (શ્રી અરવિંદભાઈ તથા અ.સૌ. કવિતાબેન મલ્હોત્રાના સુપુત્ર)
- 💬 ========================================================================== 5. Chapter Two — the ceremonies. Each one is a hand-fan that opens as it scrolls into view (assets/js/reveal.js toggles .is-open, and closes it again on the way back). The artwork behind them is decoration only: it sits under the fans and ignores the pointer. =================================================================
  - **&lt;section> id="events" class="band band--events"**
      - H2: મંગલ પ્રસંગો
    - 💬 Fans alternate left/right down the page; the frame art matches the side.
    - **&lt;article> class="event event--left" aria-label="મહેંદી રસમ — ૪માંથી ૧" role="listitem"**
        - H3: મહેંદી રસમ
    - **&lt;article> class="event event--right" aria-label="પીઠી ચોળ — ૪માંથી ૨" role="listitem"**
        - H3: પીઠી ચોળ
    - **&lt;article> class="event event--left" aria-label="સંગીત સંધ્યા — ૪માંથી ૩" role="listitem"**
        - H3: સંગીત સંધ્યા
    - **&lt;article> class="event event--right" aria-label="હસ્તમેળાપ — ૪માંથી ૪" role="listitem"**
        - H3: હસ્તમેળાપ
- 💬 ========================================================================== 6. Chapter Three — the album. One framed photo at a time, with dots and a thumbnail strip; tapping the frame opens it full screen. assets/js/gallery.js reads the thumbnails below for its photos. ==========================================================================
  - **&lt;section> id="gallery" class="band band--gallery"**
      - H2: યાદગાર પળો
    - 💬 The photos live here; the framed photo and the lightbox both read them.
- 💬 The full-screen viewer the album opens into.
  - **&lt;div> id="gallery-lightbox" class="lightbox" aria-label="ફોટો દર્શક" role="dialog"**
- 💬 ========================================================================== 6a. ટહુકો — the little ones' rhyme every Gujarati kankotri carries. ==========================================================================
  - **&lt;section> class="band band--tahuko"**
      - H2: ॥ ટહુકો ॥
- 💬 ========================================================================== 7. Chapter Four — the reply. A sample form: nothing is sent anywhere. See assets/js/rsvp.js to point it at the couple's own sheet. ==========================================================================
  - **&lt;section> id="rsvp" class="band band--rsvp"**
      - H2: આપ પધારશો ને?
    - 💬 Hidden unless the guest is coming.
    - 💬 Shown when the answer is "જરૂર પધારીશું".
      - H3: આપનો હૃદયપૂર્વક આભાર
    - 💬 And when it is "ક્ષમા કરશો". There is no seat to confirm, so the card becomes a send-off instead: a lantern goes up in the guest's name, and the seat is held in case the day turns around.
      - H3: આપની ખોટ સાલશે, મિત્ર
- 💬 ========================================================================== The closing scene — the countdown and the send-off share one sunset sky, painted once behind both so it runs unbroken from one into the other. ==========================================================================
  - 💬 ========================================================================== The countdown — four plaques hanging on a painted garland, as in template-5. Their centres are measured off the artwork: x = 17.9 / 39.6 / 60.4 / 81.9%. `data-countdown` is the moment it counts down to. ==========================================================================
  - **&lt;section> class="finale"**
      - H2: શુભ ઘડીને હવે બાકી છે શુભ લગ્નોત્સવ
  - 💬 ========================================================================== 8. The send-off. ==========================================================================
  - **&lt;footer> class="farewell"**
  - 💬 Released lanterns are added here by assets/js/wishes.js
      - H2: આપ સહકુટુંબ પધારીનવદંપતીને આશીર્વાદ આપશોજી.
- 💬 /.closing
- 💬 The blessings a released lantern can carry. Add or reword them freely.

**Buttons:** કંકોત્રી ખોલવા મહોર પર સ્પર્શ કરો · છોડો · સંગીત ચાલુ કરો · પાછલો ફોટો · આગલો ફોટો · બંધ કરો · જરૂર પધારીશું · ક્ષમા કરશો · જવાબ મોકલો · બીજો જવાબ મોકલો · મારા વતી ફાનસ ઉડાડો · મારો જવાબ બદલો · શુભેચ્છાનું ફાનસ ઉડાડો

### Media files

assets/media/countdown-garland.webp, assets/media/scene-balcony.jpg, assets/media/scene-dancing.jpg, assets/media/scene-hands.jpg, assets/media/scene-walking.jpg, assets/media/title-rule.webp

**Shared files used:** /shared/media, /shared/media/images/template-2/Ornate-Ivory-Ganesha-Invitation-Frame.webp, /shared/media/images/template-2/Ornate-Pink-and-Gold-Jhumar.webp, /shared/media/images/template-2/Pastel-Gold-Lotus-Emblem.webp, /shared/media/images/template-2/bougainvillea.webp, /shared/media/images/template-2/decor-camel.webp, /shared/media/images/template-2/decor-chandelier.webp, /shared/media/images/template-2/decor-horse.webp, /shared/media/images/template-2/decor-jhoomer.webp, /shared/media/images/template-2/decor-nazar.webp, /shared/media/images/template-2/decor-peacock.webp, /shared/media/images/template-2/event-haldi.webp, /shared/media/images/template-2/event-mehendi.webp, /shared/media/images/template-2/event-sangeet.webp, /shared/media/images/template-2/event-shaadi.webp, /shared/media/images/template-2/fan-left.webp, /shared/media/images/template-2/fan-right.webp, /shared/media/images/template-2/gallery-frame.webp, /shared/media/images/template-2/garden-courtyard.jpg, /shared/media/images/template-2/gold-flourish.webp, /shared/media/images/template-2/hero-palace.jpg, /shared/media/images/template-2/invite-bg.webp, /shared/media/images/template-2/invite-seal.webp, /shared/media/images/template-2/lantern.webp, /shared/media/images/template-2/sunset-sky.jpg, /shared/media/videos/invite-open-preview.mp4, /shared/media/videos/radha-krishna.mp3
