# deepak

| | |
|---|---|
| Occasion | Wedding (Gujarati) |
| Theme | One diya lights the haveli |
| Opening | Hero film: diya ignites → haveli → names |
| Came from | Mangal Weds (`/mangalweds/demo/deepak`) |
| Build pattern | E · one self-contained index.html: inline CSS + JS + `const CONFIG = {…}` |
| RSVP | WhatsApp |
| Music | song file |
| On home page | no |
| URL | `/templates/mangalweds/deepak/` (old `/templates/deepak/` redirects here) |
| Folder | `public/templates/mangalweds/deepak/` |

## The guest's journey, step by step

1. Hero: the diya ignites → the haveli is revealed → names (fixed haveli video backdrop)
2. Invitation with toran, lamps, the pair
3. Our story
4. Shubh prasango heading, then one section per ceremony (its own film; diyas light up)
5. Countdown in Gujarati numerals
6. Family
7. RSVP → WhatsApp (an RSVP diya)
8. Closing: stepwell film, floating diyas on a pond

**Notes:** Fully Gujarati text; only one video plays at a time.

---

## Extracted reference

_Generated from the template's files: page sections and their code comments in order, the content/config the family edits, and the media list._


- **Page title:** રાહુલ & પ્રિયા · Wedding Invitation
- **Description:** You are invited to celebrate the wedding of રાહુલ & પ્રિયા — 12 February 2027, અમદાવાદ.
- **Build pattern:** E · single self-contained index.html (inline CSS + JS) + assets/ media
- **Code size:** index.html 1363 lines (inline JS ~847, inline CSS ~477); JS files: none
- **Fonts:** Hind+Vadodara, Rasa
- **Features detected:** Opening film (video intro), Countdown timer, Event schedule / timeline, Couple / family section, RSVP form, Add to calendar (.ics), Map / directions, Background music + toggle, Personal guest name (?to= / ?guest=), Particles (petals/sparkles/diyas), Reveal-on-scroll, Share / WhatsApp, Language: Gujarati

### What the family edits (inline const CONFIG in index.html)

```js
const CONFIG = {
  "hero": {
    "img": "assets/photos/reveal-end.jpg",
    "alt": "સેંકડો દીવાઓથી ઝળહળતું હવેલીનું આંગણું"
  },
  "groom": {
    "name": "રાહુલ",
    "parents": "શ્રીમતી મીનાબેન તથા શ્રી હસમુખભાઈ પટેલના સુપુત્ર"
  },
  "bride": {
    "name": "પ્રિયા",
    "parents": "શ્રીમતી ભાવનાબેન તથા શ્રી કિરીટભાઈ શાહની સુપુત્રી"
  },
  "weddingDate": "2027-02-12T18:30:00+05:30",
  "to": {
    "city": "અમદાવાદ"
  },
  "rsvpBy": "૩૧ જાન્યુઆરી ૨૦૨૭ સુધીમાં જણાવવા વિનંતી",
  "whatsapp": "",
  "story": [
    {
      "tag": "૨૦૧૯ · લૉ ગાર્ડન",
      "title": "પહેલી મુલાકાત",
      "text": "મિત્રના જન્મદિવસે, એક જ પ્લેટ પાણીપુરી માટે બંનેએ સાથે હાથ લંબાવ્યો. હસતાં હસતાં શરૂ થયેલી એ વાતો આજ સુધી પૂરી નથી થઈ.",
      "img": "assets/photos/story-1.jpg"
    },
    {
      "tag": "૨૦૨૨ · નવરાત્રિ",
      "title": "ગરબાની એક રાત",
      "text": "આઠમની રાતે, ઢોલના તાલે ફરતાં ફરતાં ફરી એ જ ચહેરો સામે આવ્યો. એ રાતે બંનેએ નક્કી કર્યું કે હવે આ તાલ સાથે જ ઝીલવો છે.",
      "img": "assets/photos/story-2.jpg"
    },
    {
      "tag": "૨૦૨૬ · દિવાળી",
      "title": "એક દીવો, એક વચન",
      "text": "દિવાળીની સાંજે આંગણામાં દીવા મૂકતાં રાહુલે પૂછ્યું, અને પ્રિયાએ દીવાની જ્યોત જેવા સ્મિત સાથે હા પાડી.",
      "img": "assets/photos/story-3.jpg"
    }
  ],
  "events": [
    {
      "name": "મામેરું",
      "img": "assets/photos/event-mameru.jpg",
      "start": "2027-02-09T10:30:00+05:30",
      "end": "2027-02-09T13:30:00+05:30",
      "venue": "શાહ નિવાસ",
      "address": "નારણપુરા, અમદાવાદ",
      "dress": "પરંપરાગત, લાલ અને લીલો"
    },
    {
      "name": "પીઠી",
      "img": "assets/photos/event-pithi.jpg",
      "start": "2027-02-10T09:30:00+05:30",
      "end": "2027-02-10T12:30:00+05:30",
      "venue": "પટેલ નિવાસનું આંગણું",
      "address": "સેટેલાઇટ, અમદાવાદ",
      "dress": "પીળો અને સફેદ"
    },
    {
      "name": "મહેંદી",
      "img": "assets/photos/event-mehndi.jpg",
      "start": "2027-02-10T16:30:00+05:30",
      "end": "2027-02-10T20:30:00+05:30",
      "venue": "હવેલી ગાર્ડન",
      "address": "ખાડિયા, અમદાવાદ",
      "dress": "લીલો અને ફૂલોની ભાત"
    },
    {
      "name": "ગરબા",
      "img": "assets/photos/event-garba.jpg",
      "start": "2027-02-11T20:30:00+05:30",
      "end": "2027-02-11T23:59:00+05:30",
      "venue": "શુભ લૉન્સ",
      "address": "એસ. જી. હાઈવે, અમદાવાદ",
      "dress": "ચણિયાચોળી અને કેડિયું"
    },
    {
      "name": "હસ્તમેળાપ",
      "img": "assets/photos/event-hast-melap.jpg",
      "start": "2027-02-12T18:30:00+05:30",
      "end": "2027-02-12T22:30:00+05:30",
      "venue": "હેરિટેજ હવેલી",
      "address": "ખાડિયા, અમદાવાદ",
      "dress": "ઘરચોળું, પાનેતર અને સાફો"
    },
    {
      "name": "રિસેપ્શન",
      "img": "assets/photos/event-reception.jpg",
      "start": "2027-02-13T19:30:00+05:30",
      "end": "2027-02-13T23:00:00+05:30",
      "venue": "ધ ગ્રાન્ડ બૅન્ક્વેટ",
      "address": "સિંધુ ભવન રોડ, અમદાવાદ",
      "dress": "ઇન્ડો-વેસ્ટર્ન"
    }
  ],
  "family": [
    {
      "role": "દાદા-દાદી",
      "names": "શ્રીમતી શાંતાબેન તથા શ્રી રમણલાલ પટેલ"
    },
    {
      "role": "નાના-નાની",
      "names": "શ્રીમતી કમળાબેન તથા શ્રી ચીમનલાલ શાહ"
    },
    {
      "role": "કાકા-કાકી",
      "names": "શ્રી દિનેશભાઈ તથા શ્રીમતી રેખાબેન પટેલ"
    },
    {
      "role": "મામા-મામી",
      "names": "શ્રી પ્રવીણભાઈ તથા શ્રીમતી હેતલબેન શાહ"
    },
    {
      "role": "ભાઈ-ભાભી",
      "names": "શ્રી કૃણાલ તથા શ્રીમતી નેહા પટેલ"
    },
    {
      "role": "બહેન-બનેવી",
      "names": "શ્રીમતી ઝંખના તથા શ્રી મિહિર દેસાઈ"
    }
  ],
  "credits": [],
  "song": "assets/music/song.m4a"
};
```

### Section banners in the code (CSS/JS order)

1. fixed backdrop: the lit haveli (one video, or its poster)
2. HERO: the diya and the haveli
3. sections
4. festive colour + motion layer
5. ===
6. Gujarati dates
7. fine gold line work
8. festive art: marigolds, mango leaves, rangoli, clay diyas (all vector, shaded)
9. build the page
10. long names: shrink to fit
11. music
12. the hero film: ignite → reveal → names
13. one video at a time: the backdrop, the closing stepwell, or a ceremony film
14. scroll: progress thread, video choice
15. sections fade in; ceremony diyas light up
16. .ics
17. RSVP → WhatsApp
18. festive layer: petals & embers, lamps, rangoli blooms, RSVP diya, floating diyas
19. countdown in Gujarati numerals
20. start
21. Photo focus: an img entry may have focus: "65%" (or "65% 30%")
22. Song: CONFIG.song (an mp3 file) plays when the guest opens the invitation
23. DEEPAK (દીપક) — one diya lights the haveli. Gujarati.

### Sections rendered by JavaScript (in source order)

1. id=hero label="${esc(G)} અને ${esc(B)}"
2. id=invite class=sec has-toran label="નિમંત્રણ"
3. id=story class=sec label="અમારી વાર્તા"
4. id=evHead class=sec has-toran label="શુભ પ્રસંગો"
5. id=ev${i + 1} class=ev label="${esc(e.name)}"
6. id=count class=sec label="શુભ ઘડીની રાહ"
7. id=family class=sec label="પરિવાર"
8. id=rsvp class=sec has-toran label="આપનો જવાબ"
9. id=closing label="આશીર્વાદ"

### Page sequence (from index.html, in order)


**Buttons:** સંગીત ચાલુ / બંધ

### Media files

assets/music/song.m4a, assets/photos/closing.jpg, assets/photos/cover-unlit.jpg, assets/photos/event-garba.jpg, assets/photos/event-hast-melap.jpg, assets/photos/event-mameru.jpg, assets/photos/event-mehndi.jpg, assets/photos/event-pithi.jpg, assets/photos/event-reception.jpg, assets/photos/haveli.jpg, assets/photos/reveal-end.jpg, assets/photos/story-1.jpg, assets/photos/story-2.jpg, assets/photos/story-3.jpg, assets/videos/closing-loop.mp4, assets/videos/haveli-loop.mp4, assets/videos/ignite.mp4, assets/videos/reveal.mp4
