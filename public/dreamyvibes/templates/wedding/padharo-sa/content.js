/*
  Padharo Sa (the Traditional Rajasthan design) – the couple's details.
  Edit the text between the quotes. Keep the commas and brackets as they are.
  Anything left as '' (or a list left as []) is simply left out of the invitation.

  The invitation reads like a traditional Rajasthani nimantran patrika, top to bottom:
    1. the palace door          – a welcome, and "tap to enter"
    2. the first view           – Shri Ganesh, the couple's names and their parents
    3. the gold frame on the lake – the date, tithi, muhurat, countdown and venue
    4. the palace wall          – the celebrations (Mangal Utsav), each in a carved frame
    5. the pavilion             – the sacred fire, the couple's photo album, the RSVP (Manuhar)
    6. the ghat at evening      – the closing words
*/
window.INVITE = {
  // which name comes first on the card (also on the RSVP's lac seal)
  order: ['groom', 'bride'],
  couple: { groom: 'Arjun', bride: 'Siya' },
  // the small line under each name on the first view; '' leaves that line out
  parents: {
    groom: 'S/O Shri Rajendra Singh Rathore & Smt. Sunita Rathore',
    bride: 'D/O Shri Vikram Singh Shekhawat & Smt. Neha Shekhawat',
  },

  /* ---------- 1. at the palace door ---------- */
  // a guest's personal link (…/?to=The%20Sharma%20Family) shows their name instead of the greeting
  doorGreeting: 'Padharo Sa',
  doorHint: 'Tap the door to enter',

  /* ---------- 2. the first view, over the palace ---------- */
  invocation: '॥ श्री गणेशाय नमः ॥',

  /* ---------- 3. the gold frame on the lake ---------- */
  dateTitle: 'शुभ विवाह',
  dateLabel: 'Save the date',
  // 'YYYY-MM-DD'. Leave it as '' to show DAY · DD · MONTH · YEAR.
  date: '2027-02-13',
  // the date in words (used when the invitation is registered with `npm run invite`)
  dateLong: 'Saturday, 13 February 2027',
  // the Hindu calendar date – check it with your family pandit; '' hides it
  tithi: 'Magh Shukla Saptami · Vikram Samvat 2083',
  // the muhurat, 24-hour 'HH:MM', India time. The live countdown counts down to this moment.
  // Leave it as '' to hide the time and the countdown.
  time: '19:00',
  timeLabel: 'Shubh Muhurat',
  venueLabel: 'at the palace on the lake',
  venue: 'Jag Mandir Island Palace',
  venueNote: 'Lake Pichola, Udaipur',
  // the map button under the venue; leave mapUrl as '' to hide it
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=Jag+Mandir+Udaipur',
  mapLabel: 'Show us the way',

  /* ---------- 4. the celebrations, on the palace wall ----------
     In this order, one carved frame each (also used by `npm run invite` for the RSVP).
     key:    short id, lowercase letters only (the RSVP uses it)
     hindi:  the name in Devanagari, above the name
     date 'YYYY-MM-DD', time 24-hour 'HH:MM'
     image:  the picture in the frame */
  eventsIntro: 'two days of',
  eventsTitle: 'Mangal Utsav',
  events: [
    {
      key: 'haldi', name: 'Haldi', hindi: 'हल्दी',
      date: '2027-02-12', time: '10:00', place: 'Kunj Garden',
      image: 'media/event-haldi.webp',
    },
    {
      key: 'mehendi', name: 'Mehendi', hindi: 'मेहंदी',
      date: '2027-02-12', time: '15:00', place: 'Zenana Mahal Courtyard',
      image: 'media/event-mehendi.webp',
    },
    {
      key: 'sangeet', name: 'Sangeet', hindi: 'संगीत',
      date: '2027-02-12', time: '20:00', place: 'Durbar Hall',
      image: 'media/event-sangeet.webp',
    },
    {
      key: 'wedding', name: 'Wedding', hindi: 'शुभ विवाह',
      date: '2027-02-13', time: '19:00', place: 'Jag Mandir Island Palace',
      image: 'media/event-wedding.webp',
    },
  ],

  /* ---------- 5. in the pavilion, beneath the sacred fire ---------- */
  // the couple's photo album: a little pile of prints; swipe or tap for the next photo.
  // Put your photos in the media folder (portrait, about 4 : 5, e.g. 960 × 1200) and list them
  // here in order; caption is optional. Leave photos as [] to leave the album out.
  album: {
    title: 'Our Album',
    subtitle: 'a few of our favourite moments',
    photos: [
      { image: 'media/album-1.webp', caption: 'Where forever began' },
      { image: 'media/album-2.webp', caption: 'Our first dance' },
      { image: 'media/album-3.webp', caption: 'Laughter, always' },
      { image: 'media/album-4.webp', caption: 'Counting the days' },
    ],
  },

  // the RSVP – "Manuhar", a heartfelt Rajasthani request – under the album
  rsvp: {
    // 'YYYY-MM-DD'; shown as "Kindly reply by …" ('' hides it)
    deadline: '2027-01-15',
    // the most diyas (guests, including the guest themself) one reply can light
    maxGuests: 6,
    /*
      Where replies are sent. `npm run invite` fills this in as
      '/dreamyvibes/api/rsvp/<slug>', which saves replies for the couple's private
      dashboard. Leave empty for the demo (replies stay in the guest's browser).
    */
    endpoint: '',
    /* Cloudflare Turnstile site key: a quiet "not a robot" check */
    turnstileSiteKey: '0x4AAAAAAGC43kqgWQOCSh1z',
  },

  hashtag: '#ArjunWedsSiya',

  /* ---------- background music ----------
     Takes over as the door video's own music fades at 0:08, plays once and fades away; a
     small button lets guests pause it or play it again. Remove this block for no music.
     src:     the music file (in the media folder)
     startAt: second of the door video at which it starts fading in
     volume:  0 to 1 (0.5 sits just under the door video's music)
     Track: "Chaudhary / Lukk Chup Na Jao Ji", from 1:07 of the song (the file starts there),
     level-matched to the door's music, 128 kbps, with a short fade at its end. This is a
     commercially released song: make sure it may be used before publishing.
     (The original Raag Bhupali piece made by scripts/compose-rajasthan-raga.py can be put
     back by generating it again and pointing src at it.) */
  music: {
    src: 'media/music-chaudhary.mp3',
    startAt: 6.8,
    volume: 0.5,
  },

  /* ---------- 6. the ghat at evening ---------- */
  closing: 'Your presence is our good fortune',
  closingFrom: 'with love, the Rathore & Shekhawat families',
};
