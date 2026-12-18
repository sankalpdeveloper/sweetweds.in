/*
  Gauri Shankar (Shiv–Parvati, velvet curtains, lotus) – the couple's details.
  Edit the text between the quotes. Keep the commas and brackets as they are.
  Anything left as '' (or a list left as []) is simply left out of the invitation.

  The invitation, top to bottom – one continuous scroll:
    1. the closed velvet curtains – a welcome, and "tap to open"
    2. the curtains open onto Shiv ji and Parvati ji – the couple's names and their parents
    3. the sacred union – as the guest scrolls, Parvati ji's hand and Shiv ji's hand reach
       for each other until their fingertips almost touch, and light blooms between them
    4. the lotus – the date, tithi, muhurat and a countdown
    5. the celebrations – each in a gold lotus arch, along a golden thread
    6. the venue, and the RSVP
    7. the lotus pond at dusk – the closing words
*/
window.INVITE = {
  // which name comes first on the card
  order: ['groom', 'bride'],
  couple: { groom: 'Arjun', bride: 'Siya' },
  // the small line under each name; '' leaves that line out
  parents: {
    groom: 'S/O Shri Rajendra Singh Rathore & Smt. Sunita Rathore',
    bride: 'D/O Shri Vikram Singh Shekhawat & Smt. Neha Shekhawat',
  },

  /* ---------- 1. at the closed curtains ---------- */
  // a guest's personal link (…/?to=The%20Sharma%20Family) shows their name instead of the greeting
  curtainGreeting: 'Shubh Vivah',
  curtainHint: 'Tap to open the curtains',

  /* ---------- 2. the first page, over the parchment ---------- */
  om: 'ॐ',
  // salutation to Uma–Maheshwara (Parvati ji and Shiv ji)
  invocation: '॥ ॐ उमामहेश्वराभ्यां नमः ॥',
  blessing: 'With the divine blessings of Shiv & Parvati',

  /* ---------- 3. the couple ---------- */
  unionHindi: '॥ शिव पार्वती ॥',
  // the couple's portrait in the frame: put the photo in the media folder (square works best)
  couplePhoto: 'media/couple.webp',
  unionLine: 'As Shiv is to Shakti, two souls become one',
  unionNote: 'Together with our families, we invite you to bless our union',

  /* ---------- 4. the lotus: the date ---------- */
  dateTitle: 'शुभ विवाह',
  dateLabel: 'Save the date',
  // 'YYYY-MM-DD'
  date: '2027-02-13',
  // the date in words (used when the invitation is registered with `npm run invite`)
  dateLong: 'Saturday, 13 February 2027',
  // the Hindu calendar date – check it with your family pandit; '' hides it
  tithi: 'Magh Shukla Saptami · Vikram Samvat 2083',
  // the muhurat, 24-hour 'HH:MM', India time. The countdown counts down to it. '' hides both.
  time: '19:00',
  timeLabel: 'Shubh Muhurat',
  // the words over the dial that counts down to the muhurat
  countLabel: 'until the saat phere',

  /* ---------- 5. the celebrations ----------
     key: short id, lowercase letters only (the RSVP uses it)
     hindi: the name in Devanagari · date 'YYYY-MM-DD' · time 24-hour 'HH:MM'
     image: the painting on its page (square), in the media folder · note: optional line (e.g. a dress code) */
  eventsIntro: 'two days of',
  eventsTitle: 'Mangal Utsav',
  events: [
    { key: 'haldi',   name: 'Haldi',   hindi: 'हल्दी',    date: '2027-02-12', time: '10:00', place: 'Kunj Garden', image: 'media/scene-haldi.webp' },
    { key: 'mehendi', name: 'Mehendi', hindi: 'मेहंदी',   date: '2027-02-12', time: '15:00', place: 'Zenana Mahal Courtyard', image: 'media/scene-mehendi.webp' },
    { key: 'sangeet', name: 'Sangeet', hindi: 'संगीत',    date: '2027-02-12', time: '20:00', place: 'Durbar Hall', image: 'media/scene-sangeet.webp' },
    { key: 'wedding', name: 'Wedding', hindi: 'शुभ विवाह', date: '2027-02-13', time: '19:00', place: 'Jag Mandir Island Palace', image: 'media/scene-wedding.webp' },
  ],

  /* ---------- 5b. the album, in a tall gold frame ----------
     Put your photos in the media folder (portrait, about 4 : 5, e.g. 960 x 1200) and list them
     here in order; caption is optional. Leave photos as [] to leave the album out. */
  album: {
    title: 'Our Album',
    subtitle: 'a few of our favourite moments',
    photos: [
      { image: 'media/album-1.webp', caption: 'By the lotus pond' },
      { image: 'media/album-2.webp', caption: 'Under the blossoms' },
      { image: 'media/album-3.webp', caption: 'Lighting the diyas' },
      { image: 'media/album-4.webp', caption: 'On the mountain path' },
    ],
  },

  /* ---------- 6. the venue and the RSVP ---------- */
  venueLabel: 'the sacred venue',
  venue: 'Jag Mandir Island Palace',
  venueNote: 'Lake Pichola, Udaipur',
  // the map button under the venue; '' hides it
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=Jag+Mandir+Udaipur',
  mapLabel: 'Show us the way',

  rsvp: {
    // 'YYYY-MM-DD'; shown as "Kindly reply by …" ('' hides it)
    deadline: '2027-01-15',
    // the most guests (including the guest themself) one reply can bring
    maxGuests: 6,
    // `npm run invite` fills this in as '/dreamyvibes/api/rsvp/<slug>'. Empty = demo (replies stay on the guest's phone).
    endpoint: '',
    /* Cloudflare Turnstile site key: a quiet "not a robot" check */
    turnstileSiteKey: '0x4AAAAAAGC43kqgWQOCSh1z',
  },

  /* ---------- the song ----------
     Starts (from startAt) when the guest taps the curtains, fades in and loops; the round
     trishul button pauses it or plays it again. Remove this block for no music.
     src: the music file (in the media folder) · startAt: seconds into the song · volume: 0 to 1
     "Jab Zid Pe Aa Gayi Parvati" is a commercially released song: make sure it may be used
     before publishing an invitation with it. */
  music: {
    src: 'media/song.mp3',
    // the file already begins at 0:14 of the original song (trimmed), so it starts there and loops from there
    startAt: 0,
    volume: 0.7,
  },

  /* ---------- 7. the lotus pond at dusk ---------- */
  closing: 'Your presence is our greatest blessing',
  closingFrom: 'with love, the Rathore & Shekhawat families',
  hashtag: '#ArjunWedsSiya',
};
