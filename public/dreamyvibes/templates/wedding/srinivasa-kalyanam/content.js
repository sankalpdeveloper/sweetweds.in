/*
  Srinivasa Kalyanam – the couple's details.
  ------------------------------------------
  1. Carved temple doors open on film onto Sri Venkateswara and Padmavathi Thayar. The film stops
     on its last frame and the couple's names, with their parents' names, are written above them.
  2. A golden lotus divider, then a burgundy silk hall with the blessing, the invitation and the
     two families.
  3. Save the date in a golden arch, and the countdown on four hanging plaques.
  4. The introduction to the celebrations, in a temple doorway under Sri Venkateswara.
  5. The events, each written on a silk banner; the two banners take turns.
  6. The venue, with a button for directions.
  7. The couple's photographs, in a golden temple arch.
  8. The RSVP.
  9. The thank you, running down into the canopy of the wedding hall, which ends the page.
  The order is the same as Ambari's (see docs/sequence.txt).

  Edit the text between the quotes. Keep the commas and brackets as they are.
  Anything left as '' is simply left out of the invitation.
  Paths are relative to this folder.

  Greet a guest by name with a link such as:  index.html?to=The%20Reddy%20Family
*/
window.INVITE = {
  couple: {
    groom: 'Aditya',
    bride: 'Sravani'
  },

  /* names are shown in this order on the page */
  order: ['groom', 'bride'],

  /* the parents, written under each name on page 1 and again, with `place`, in the burgundy hall.
     relation: 'son' or 'daughter' gives "Beloved son of". name: the full name for the hall (the
     first name above is used if left out). Leave a family out to hide it. */
  families: {
    groom: { parents: 'Smt. Padma & Sri Venkata Ramana', relation: 'son', place: 'Vijayawada' },
    bride: { parents: 'Smt. Lakshmi & Sri Satyanarayana', relation: 'daughter', place: 'Tirupati' }
  },

  /* ---------- the burgundy hall (the families above are written here too) ---------- */

  /* the line at the top: English, or the family's own script,
     e.g. Telugu 'శుభ ముహూర్తం', Tamil 'சுப முகூர்த்தம்', Sanskrit '॥ शुभ विवाह ॥' */
  blessing: 'Shubha Muhurtham',
  /* the formal invitation message */
  invitation: 'With the blessings of Lord Venkateswara and our elders and the love of our families, we cordially invite you and your family to celebrate the auspicious occasion of our wedding.',

  /* ---------- save the date ---------- */

  /* the line above the countdown, and what replaces it once the day has come */
  saveTheDate: {
    line: 'Counting down to our forever.',
    done: 'The muhurtham is here. Thank you for celebrating with us.'
  },

  /* the muhurtham itself, for the countdown (ISO format with the time zone). The big arch and the
     plaques are pictures, so weddingStart and dateLong are both needed: without either, the whole
     page is left out */
  weddingStart: '2027-02-21T10:42:00+05:30',
  dateLong: 'Sunday, 21 February 2027',
  muhurtham: 'Sumuhurtham · 10:42 AM',
  city: 'Tirupati',

  /* ---------- the temple doorway ---------- */

  /* the introduction before the individual ceremonies; leave both '' to leave the page out */
  celebrations: {
    heading: 'The Wedding Celebrations',
    text: 'Three days of rituals, music and feasting. We would love you to be with us for every one of them.'
  },

  /* ---------- the events, on the silk banners ---------- */

  /*
    Shown in date order from `start`, whatever their order here; the two banners take turns.
    key: short id, lowercase letters only (also used by `npm run invite` for the RSVP).
    vignette: the small picture above the name (optional).
    name, tagline, day, date, time and venue are written on the banner. The year and the end time
    come from `start` and `end` (ISO format with the time zone). Optional: endTime (else from `end`). Anything left as '' is left out; [] leaves out
    every banner. If the wedding's own time changes, change weddingStart above too.
  */
  events: [
    {
      vignette: 'media/vignette-thamboolam.webp',
      key: 'nichayathartham', name: 'Nichayathartham', tagline: 'The engagement, and the exchange of thamboolam',
      day: 'Friday', date: '19 February', time: '6:00 PM',
      start: '2027-02-19T18:00:00+05:30', end: '2027-02-19T21:00:00+05:30',
      venue: 'The Jasmine Hall'
    },
    {
      vignette: 'media/vignette-nalangu.webp',
      key: 'mehendi', name: 'Mehendi & Nalangu', tagline: 'Henna, folk songs and playful games',
      day: 'Saturday', date: '20 February', time: '11:00 AM',
      start: '2027-02-20T11:00:00+05:30', end: '2027-02-20T15:00:00+05:30',
      venue: 'The Banana Grove Courtyard'
    },
    {
      vignette: 'media/vignette-veena.webp',
      key: 'sangeet', name: 'Sangeet', tagline: 'Carnatic, film songs and both families on stage',
      day: 'Saturday', date: '20 February', time: '7:00 PM',
      start: '2027-02-20T19:00:00+05:30', end: '2027-02-20T23:00:00+05:30',
      venue: 'The Mandapam Lawns'
    },
    {
      vignette: 'media/vignette-vilakku.webp',
      key: 'muhurtham', name: 'Muhurtham', tagline: 'Kanyadanam, the mangalyam and the saptapadi',
      day: 'Sunday', date: '21 February', time: '10:42 AM',
      start: '2027-02-21T10:42:00+05:30', end: '2027-02-21T13:00:00+05:30',
      venue: 'The Main Mandapam'
    },
    {
      vignette: 'media/vignette-lanterns.webp',
      key: 'reception', name: 'Reception', tagline: 'Dinner on banana leaf, music under the lamps',
      day: 'Sunday', date: '21 February', time: '7:00 PM',
      start: '2027-02-21T19:00:00+05:30', end: '2027-02-21T23:00:00+05:30',
      venue: 'The Lamp-lit Terrace'
    }
  ],

  /* ---------- the venue, after the events ---------- */

  /* mapsQuery: what the "Get directions" button searches for in Google Maps (else the address or
     the name). Leave name and address both '' to leave the venue out. */
  venue: {
    name: 'Sri Padmavathi Kalyana Mandapam',
    address: 'Tiruchanoor Road, Tirupati 517503',
    mapsQuery: 'Sri Padmavathi Ammavari Temple, Tiruchanoor, Tirupati'
  },

  /* ---------- the photographs, in the golden arch ---------- */

  /*
    Any number of photographs; [] leaves the album out. The arch is tall (about 2 wide to 3 high)
    and round at the top, so an upright photograph with some space above the heads fits best.
    focus: the part of the photograph to keep in view when its sides (or its top and bottom) are
    cropped, across then down, e.g. '50% 50%' keeps the middle and '80% 50%' more of the right.
    Put the files in media/, about 1000 pixels wide. alt: a short description for guests who can't
    see the photograph. (These are demo photographs: replace them with the couple's own.)
  */
  gallery: [
    { photo: 'media/photo-1.webp', focus: '80% 50%', caption: 'Side by side', alt: 'The couple arm in arm, smiling at each other in the morning light' },
    { photo: 'media/photo-2.webp', focus: '62% 50%', caption: 'All the laughter', alt: 'She laughs behind her hand while he smiles beside her' },
    { photo: 'media/photo-3.webp', focus: '54% 50%', caption: 'Under the mandap', alt: 'The couple in garlands, seated under a flower-draped mandap' },
    { photo: 'media/photo-4.webp', focus: '60% 50%', caption: 'Forehead to forehead', alt: 'The couple forehead to forehead, both smiling' }
  ],

  /* ---------- the RSVP ---------- */

  rsvp: {
    maxGuests: 6,
    /*
      Where replies are sent. `npm run invite` fills this in as '/dreamyvibes/api/rsvp/<slug>', which saves
      replies for the couple's private dashboard. Leave empty for the demo (replies stay in the
      guest's own browser).
    */
    endpoint: '',
    /* Cloudflare Turnstile site key: a quiet "not a robot" check (see README.md) */
    turnstileSiteKey: '0x4AAAAAAGC43kqgWQOCSh1z'
  },

  /* ---------- the thank you ---------- */

  /* the names, dateLong and city (above) are written here too */
  closing: {
    heading: 'Thank You',
    text: 'Your presence, blessings and love will make our celebration truly special.',
    families: 'Along with our beloved families'
  },

  /* the opening film: tap the doors, they open, the names are written in as the camera comes to
     rest, and it stays on its last frame. Its files (media/film.*) are named in index.html. */
  film: {
    /* where the middle of the doors is across the frame (0 = left, 0.5 = middle, 1 = right):
       on phones the sides are cropped, and this point is kept in view */
    focusX: 0.5,
    /* both in seconds from the start of the film, which is 10 s long and plays on to its end:
       openAt: the doors are fully open, and from here the page can be scrolled
       writeAt: the names start to appear (any earlier and they land on the garlands) */
    openAt: 4.9,
    writeAt: 5.9
  },

  /*
    Background song (optional): it starts with the tap on the doors and loops. The tilak at the
    bottom right pauses it or plays it again; it moves only while the song plays, and fills with
    colour as the guest scrolls down. Put the file in media/ and its path in src. Leave src empty
    for no song (and no tilak).
    Track: "Othaiyadi Pathayila" (Anirudh Ravichander, Dhibu Ninan Thomas, Arunraja Kamaraj). This
    is a commercially released song: make sure it may be used before publishing.
    fadeIn: iPhones ignore volume changes made by a page, so this song's 4-second fade-in is in the
    file itself and fadeIn is 0. For a song without its own fade-in, use 4 (not heard on iPhones).
  */
  music: {
    src: 'media/music.mp3',
    startAt: 0,      // seconds skipped at the start of the song
    volume: 0.6,
    fadeIn: 0        // seconds it takes to rise to full volume
  }
};
