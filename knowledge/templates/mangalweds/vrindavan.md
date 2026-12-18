# vrindavan

| | |
|---|---|
| Occasion | Wedding |
| Theme | Krishna in Vrindavan: bansuri, dahi handi, peacock, Purnima |
| Opening | Hero film: bansuri → reveal → jhula |
| Came from | Mangal Weds (`/mangalweds/demo/vrindavan`) |
| Build pattern | E · one self-contained index.html: inline CSS + JS + `const CONFIG = {…}` |
| RSVP | WhatsApp |
| Music | song file + synthesised |
| On home page | no |
| URL | `/templates/mangalweds/vrindavan/` (old `/templates/vrindavan/` redirects here) |
| Folder | `public/templates/mangalweds/vrindavan/` |

## The guest's journey, step by step

1. Hero film: bansuri → reveal → jhula with names; cover card "You are invited"
2. Invitation (lotus)
3. Date: the dahi-handi matki + Save the date
4. Story: the kadamba tree of memories
5. Ceremonies: the peacock's tail fan
6. Countdown: the moon fills toward Purnima ("touch the water")
7. Family: two river banks joined by a bridge
8. RSVP: tie a wish on the wish tree
9. Closing: "Radhe Radhe"

**Notes:** Only one video plays at a time; 17 short MP4 clips.

---

## Extracted reference

_Generated from the template's files: page sections and their code comments in order, the content/config the family edits, and the media list._


- **Page title:** Aarav & Radhika · Wedding Invitation
- **Description:** You are invited to celebrate the wedding of Aarav & Radhika — 13 February 2027, Vrindavan.
- **Build pattern:** E · single self-contained index.html (inline CSS + JS) + assets/ media
- **Code size:** index.html 1540 lines (inline JS ~981, inline CSS ~519); JS files: none
- **Fonts:** Cormorant+Garamond, Manrope, Tiro+Devanagari+Hindi
- **Features detected:** Opening film (video intro), Tap-to-open gate, Countdown timer, Event schedule / timeline, Love story / journey, Couple / family section, RSVP form, Add to calendar (.ics), Map / directions, Background music + toggle, Personal guest name (?to= / ?guest=), Particles (petals/sparkles/diyas), Reveal-on-scroll, Dress code, Share / WhatsApp, Language: Hindi/Devanagari

### What the family edits (inline const CONFIG in index.html)

```js
const CONFIG = {
  "hero": {
    "img": "assets/photos/03-jhula-last.jpg",
    "alt": "A jasmine swing by the Yamuna at sunset, a peacock on the bank"
  },
  "groom": {
    "name": "Aarav",
    "parents": "Son of Smt. Meera & Shri Rajesh Agarwal"
  },
  "bride": {
    "name": "Radhika",
    "parents": "Daughter of Smt. Kavita & Shri Sunil Goyal"
  },
  "weddingDate": "2027-02-13T19:30:00+05:30",
  "to": {
    "city": "Vrindavan"
  },
  "rsvpBy": "Kindly reply by 25 January 2027",
  "whatsapp": "",
  "story": [
    {
      "tag": "2019 · Mathura",
      "title": "A Holi in Braj",
      "text": "In a lane full of colour, a stranger offered her a towel instead of more gulaal. They laughed all the way to the ghat, and kept talking long after the colours had dried.",
      "img": ""
    },
    {
      "tag": "2022 · Janmashtami",
      "title": "Midnight at the temple",
      "text": "The conch sounded at midnight, the crowd sang Nand ke anand bhayo, and somewhere in the rush their hands found each other. Neither let go.",
      "img": ""
    },
    {
      "tag": "2026 · Sharad Purnima",
      "title": "A yes under the full moon",
      "text": "On the brightest night of the year, by the Yamuna, he asked. She said yes before the moon had cleared the trees.",
      "img": ""
    }
  ],
  "events": [
    {
      "name": "Haldi",
      "video": "assets/videos/08-haldi.mp4",
      "img": "assets/photos/08-haldi.jpg",
      "start": "2027-02-12T10:00:00+05:30",
      "end": "2027-02-12T13:00:00+05:30",
      "venue": "Agarwal Niwas",
      "address": "Raman Reti Marg, Vrindavan",
      "dress": "Shades of yellow"
    },
    {
      "name": "Mehndi",
      "video": "assets/videos/09-mehndi.mp4",
      "img": "assets/photos/09-mehndi.jpg",
      "start": "2027-02-12T16:30:00+05:30",
      "end": "2027-02-12T20:30:00+05:30",
      "venue": "The Kadamb Garden",
      "address": "Chhatikara Road, Vrindavan",
      "dress": "Greens and florals"
    },
    {
      "name": "Sangeet",
      "video": "assets/videos/10-sangeet.mp4",
      "img": "assets/photos/10-sangeet.jpg",
      "start": "2027-02-12T20:30:00+05:30",
      "end": "2027-02-12T23:59:00+05:30",
      "venue": "Yamuna Kinare Lawns",
      "address": "Parikrama Marg, Vrindavan",
      "dress": "Peacock blues and festive sparkle"
    },
    {
      "name": "Wedding",
      "video": "assets/videos/11-wedding.mp4",
      "img": "assets/photos/11-wedding.jpg",
      "start": "2027-02-13T19:30:00+05:30",
      "end": "2027-02-14T01:00:00+05:30",
      "venue": "Shri Radha Vatika",
      "address": "Bhaktivedanta Swami Marg, Vrindavan",
      "dress": "Traditional Indian"
    },
    {
      "name": "Reception",
      "video": "assets/videos/12-reception.mp4",
      "img": "assets/photos/12-reception.jpg",
      "start": "2027-02-14T19:30:00+05:30",
      "end": "2027-02-14T23:00:00+05:30",
      "venue": "The Braj Grand",
      "address": "NH-19, Mathura",
      "dress": "Indo-western, evening elegance"
    }
  ],
  "family": [
    {
      "role": "Grandparents",
      "names": "Smt. Kamla & Shri Ramesh Agarwal",
      "side": "groom"
    },
    {
      "role": "Uncle & Aunt",
      "names": "Shri Vinod & Smt. Rekha Agarwal",
      "side": "groom"
    },
    {
      "role": "Brother & Bhabhi",
      "names": "Kabir & Neha Agarwal",
      "side": "groom"
    },
    {
      "role": "Sister",
      "names": "Ananya Agarwal",
      "side": "groom"
    },
    {
      "role": "Grandparents",
      "names": "Smt. Shanti & Shri Mohan Goyal",
      "side": "bride"
    },
    {
      "role": "Mama & Mami",
      "names": "Shri Alok & Smt. Pooja Bansal",
      "side": "bride"
    },
    {
      "role": "Sister & Jiju",
      "names": "Ishita & Varun Mittal",
      "side": "bride"
    },
    {
      "role": "Brother",
      "names": "Dhruv Goyal",
      "side": "bride"
    }
  ],
  "credits": [],
  "song": "assets/music/song.m4a"
};
```

### Section banners in the code (CSS/JS order)

1. 1-2. HERO: bansuri → reveal → jhula + names
2. 3. INVITATION
3. 4. DATE: dahi handi
4. 5. STORY: the kadamba of memories
5. 6. CEREMONIES: the peacock's tail
6. 7. COUNTDOWN: purnima tak
7. 8. FAMILY: two banks
8. 9. RSVP: the wish tree
9. 10. CLOSING
10. ===
11. Clips still being made: when a file arrives, write its path here (one line each)
12. dates (always in India time)
13. small line art
14. build the page
15. long names: shrink to fit
16. sound: a soft synthesized bansuri note
17. music
18. videos: only ONE plays at a time
19. 1-2. the opening film
20. 4. the matki
21. ambient backdrops (clips still to come drop in through CLIPS)
22. 5. story: the kadamba of memories
23. 6. ceremonies: the peacock's tail
24. .ics
25. 7. countdown: the moon fills towards Purnima
26. 9. RSVP: tie a wish
27. 10. closing: one last soft note
28. scroll: reveals, progress, video choice, family bridge, desktop backdrop
29. PDF / still pages
30. start
31. Photo focus: an img entry may have focus: "65%" (or "65% 30%")
32. Song: CONFIG.song (an mp3 file) plays when the guest opens the invitation
33. VRINDAVAN (वृंदावन) — Radha Krishna by the Yamuna.

### Sections rendered by JavaScript (in source order)

1. id=hero label="${esc(G)} & ${esc(B)}"
2. id=invite class=${CLIPS.blessing ? 'cream' : ''} label="Invitation"
3. id=date class=scr label="The wedding date"
4. id=story label="Our story"
5. id=fan class=scr label="Ceremonies"
6. class=evp label="${esc(e.name)}"
7. id=count class=scr label="Countdown"
8. id=family label="Family"
9. id=rsvp label="RSVP"
10. id=closing class=scr${CLIPS.closing ? ' film' : ''} label="Radhe Radhe"

### Page sequence (from index.html, in order)


**Buttons:** Music on / off

### Media files

assets/music/song.m4a, assets/photos/01-cover-first.jpg, assets/photos/02-reveal-last.jpg, assets/photos/03-jhula-first.jpg, assets/photos/03-jhula-last.jpg, assets/photos/04-matki-first.jpg, assets/photos/05-matki-break-last.jpg, assets/photos/06-kadamba.jpg, assets/photos/07-peacock.jpg, assets/photos/08-haldi.jpg, assets/photos/09-mehndi.jpg, assets/photos/10-sangeet.jpg, assets/photos/11-wedding.jpg, assets/photos/12-reception.jpg, assets/photos/13-yamuna-night.jpg, assets/photos/14-two-banks.jpg, assets/photos/15-wish-tree.jpg, assets/photos/16-blessing.jpg, assets/photos/17-closing.jpg, assets/photos/feather-sm.png, assets/photos/kadamba-blossom-sm.png, assets/videos/01-cover.mp4, assets/videos/02-reveal.mp4, assets/videos/03-jhula.mp4, assets/videos/04-matki.mp4, assets/videos/05-matki-break.mp4, assets/videos/06-kadamba.mp4, assets/videos/07-peacock.mp4, assets/videos/08-haldi.mp4, assets/videos/09-mehndi.mp4, assets/videos/10-sangeet.mp4, assets/videos/11-wedding.mp4, assets/videos/12-reception.mp4, assets/videos/13-yamuna-night.mp4, assets/videos/14-two-banks.mp4, assets/videos/15-wish-tree.mp4, assets/videos/16-blessing.mp4, assets/videos/17-closing.mp4
