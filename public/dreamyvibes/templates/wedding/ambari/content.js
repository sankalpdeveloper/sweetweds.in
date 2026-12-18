/*
  Ambari – the couple's details.
  ------------------------------
  The golden palace doors open on film onto the couple riding a decorated temple elephant
  (the "ambari" is the golden howdah on its back). The film stops on its last frame and the
  names are written into the empty cream sky above them. Then the page scrolls on, in the
  same cream, through the invitation in order: the couple, the blessings, the families, save
  the date, the celebrations, photographs, the schedule, guest information, RSVP and thank you.

  Edit the text between the quotes. Keep the commas and brackets as they are.
  Anything left as '' (or a list left as []) is simply left out of the invitation.
  Dates use ISO format with the time zone, e.g. 2027-01-28T09:15:00+05:30.
  Paths are relative to this folder.

  Greet a guest by name with a link such as:  index.html?to=The%20Iyer%20Family
*/
window.INVITE = {
  couple: {
    groom: 'Karthik',
    bride: 'Meenakshi',
    hashtag: '#KarthikWedsMeenakshi'
  },

  /* names are shown in this order on the page */
  order: ['groom', 'bride'],

  /* the line above the names, in the family's own script (Tamil here; change it freely,
     e.g. Telugu 'శుభ వివాహం', Kannada 'ಶುಭ ವಿವಾಹ', Malayalam 'ശുഭ വിവാഹം', Sanskrit '॥ शुभ विवाह ॥') */
  blessing: 'Shubha Muhurtham',
  /* a small invocation above the formal invitation; '' leaves it out */
  invocation: 'With the blessings of Lord Venkateswara and our elders',
  /* the formal invitation message */
  invitation: 'With the blessings of our elders and the love of our families, we cordially invite you and your family to celebrate the auspicious occasion of our wedding.',

  /* save the date: the line under the date, and what replaces the countdown once the day has come */
  saveTheDate: {
    line: 'Counting down to our forever.',
    done: 'The muhurtham is here. Thank you for celebrating with us.'
  },

  /* the introduction before the individual ceremonies */
  celebrations: {
    heading: 'The Wedding Celebrations',
    text: 'Three days of rituals, music and feasting. We would love you to be with us for every one of them.'
  },

  /* the muhurtham itself: drives the countdown and the "add to calendar" button */
  weddingStart: '2027-01-28T09:15:00+05:30',
  weddingEnd: '2027-01-28T12:00:00+05:30',
  dateLong: 'Thursday, 28 January 2027',
  dateShort: '28 · 01 · 2027',
  muhurtham: '9:15 AM to 10:30 AM',
  /* the Hindu calendar date – check it with your family priest; '' hides it */
  panchang: 'Thai 14 · Uthiradam Nakshatram',
  place: 'Sri Kapaleeshwarar Kalyana Mandapam, Chennai',
  city: 'Chennai',

  /* the opening film: tap the doors, they open, the names are written in as it ends, and it stays on its last frame */
  film: {
    mp4: 'media/film.mp4',
    webm: 'media/film.webm',
    first: 'media/film-first.webp', // the closed doors, shown before the tap
    last: 'media/film-last.webp',   // the last frame, where the details are written
    /* where the couple and elephant are across the frame (0 = left, 0.5 = middle, 1 = right):
       on phones the sides are cropped, and this point is kept in view */
    focusX: 0.52,
    startAt: 0.6,                   // seconds skipped at the start (the doors standing still); keep #t= in index.html the same
    writeAt: 1.7,                   // the names start writing this many seconds before the film ends
    line: 'request the honour of your presence'
  },

  /*
    Background song (optional): it fades in once the doors have opened and loops; a small round
    button at the bottom right pauses it or plays it again. Leave src empty for no song.
    Track: "Inkem Inkem" (Geetha Govindam, sung by Sid Sriram). This is a commercially released
    song: make sure it may be used before publishing.
  */
  music: {
    src: 'media/music-inkem.mp3',
    startAt: 4,      // seconds skipped at the start: the song's quiet intro, so it is heard as the doors open
    volume: 0.6,
    fadeIn: 0.8      // seconds it takes to rise to full volume
  },

  /* shown in the `order` above. name: the full name (the first name above is used if left out).
     relation: 'son' or 'daughter' gives "Beloved son of". Leave a family out to hide it. */
  families: {
    groom: { parents: 'Smt. Lakshmi & Shri. Ramanathan Iyer', relation: 'son', place: 'Mylapore, Chennai' },
    bride: { parents: 'Smt. Vasanthi & Shri. Sundaram Pillai', relation: 'daughter', place: 'Madurai' }
  },

  /*
    The ceremonies (also used by `npm run invite` for the RSVP). They are shown in date order
    from `start`, each in its golden arch on a lotus.
    key: short id, lowercase letters only. The end time comes from `end`.
    vignette: the small picture that floats beside the ceremony's card (optional).
    Optional: description, address and mapsQuery (else the main venue's), instructions, host.
    icon, swatches and photo were used by the old design and are kept for the new one.
  */
  events: [
    {
      vignette: 'media/vignette-thamboolam.webp',
      key: 'nichayathartham', name: 'Nichayathartham', tagline: 'The engagement, and the exchange of thamboolam',
      day: 'Tuesday', date: '26 January', time: '6:00 PM', icon: 'kalash',
      start: '2027-01-26T18:00:00+05:30', end: '2027-01-26T21:00:00+05:30',
      venue: 'The Jasmine Hall', dress: 'Silk sarees and veshtis',
      swatches: ['#8C1D2C', '#D9A441', '#F3E6CF'],
      photo: 'media/event-wedding.webp', alt: 'The couple in garlands seated under a flower-draped mandap'
    },
    {
      vignette: 'media/vignette-nalangu.webp',
      key: 'mehendi', name: 'Mehendi & Nalangu', tagline: 'Henna, folk songs and playful games',
      day: 'Wednesday', date: '27 January', time: '11:00 AM', icon: 'leaf',
      start: '2027-01-27T11:00:00+05:30', end: '2027-01-27T15:00:00+05:30',
      venue: 'The Banana Grove Courtyard', dress: 'Greens and turmeric yellows',
      swatches: ['#4F6B3A', '#E8B23D', '#F6EBD7'],
      photo: 'media/event-mehendi.webp', alt: 'The bride having mehndi applied, surrounded by laughing friends'
    },
    {
      vignette: 'media/vignette-veena.webp',
      key: 'sangeet', name: 'Sangeet', tagline: 'Carnatic, film songs and both families on stage',
      day: 'Wednesday', date: '27 January', time: '7:00 PM', icon: 'drum',
      start: '2027-01-27T19:00:00+05:30', end: '2027-01-27T23:00:00+05:30',
      venue: 'The Mandapam Lawns', dress: 'Jewel tones',
      swatches: ['#5B2A6E', '#B8323A', '#D9A441'],
      photo: 'media/event-haldi.webp', alt: 'The couple in yellow, smiling at each other among marigold strings'
    },
    {
      vignette: 'media/vignette-vilakku.webp',
      key: 'muhurtham', name: 'Muhurtham', tagline: 'Kanyadanam, the mangalyam and the saptapadi',
      day: 'Thursday', date: '28 January', time: '9:15 AM', icon: 'lamp',
      start: '2027-01-28T09:15:00+05:30', end: '2027-01-28T12:00:00+05:30',
      venue: 'The Main Mandapam', dress: 'Kanjeevaram silks, temple gold',
      swatches: ['#9B1B30', '#C9962E', '#EFDEC5'],
      photo: '', alt: ''
    },
    {
      vignette: 'media/vignette-lanterns.webp',
      key: 'reception', name: 'Reception', tagline: 'Dinner on banana leaf, music under the lamps',
      day: 'Thursday', date: '28 January', time: '7:00 PM', icon: 'flower',
      start: '2027-01-28T19:00:00+05:30', end: '2027-01-28T23:00:00+05:30',
      venue: 'The Lamp-lit Terrace', dress: 'Evening formal',
      swatches: ['#2E3B2A', '#C9962E', '#F6EBD7'],
      photo: 'media/event-reception.webp', alt: 'The couple at their reception, he in a black tuxedo and she in a wine lehenga'
    }
  ],

  /* the couple's photographs; [] hides the section */
  gallery: [
    { photo: 'media/couple-2-laughter.webp', alt: 'She laughs behind her hand while he smiles beside her', caption: 'All the laughter' },
    { photo: 'media/couple-1-together.webp', alt: 'The couple arm in arm, smiling in the morning light', caption: 'Side by side' },
    { photo: 'media/couple-3-foreheads.webp', alt: 'The couple forehead to forehead, both smiling', caption: 'Forehead to forehead' }
  ],

  venue: {
    name: 'Sri Kapaleeshwarar Kalyana Mandapam',
    address: 'North Mada Street, Mylapore, Chennai 600004',
    mapsQuery: 'Kapaleeshwarar Temple, Mylapore, Chennai',
    notes: [
      { label: 'Getting here', text: 'Chennai airport (MAA) is about forty minutes away. Cars will meet every flight on the 25th and 26th.' },
      { label: 'Staying', text: 'Rooms are held for our guests at two hotels on Luz Church Road until 10 January.' },
      { label: 'Weather', text: 'Warm, bright January days around 29°C. Cotton and silk, and comfortable footwear for the temple floor.' }
    ]
  },

  /* the thank-you at the end of the invitation */
  closing: {
    heading: 'Thank You',
    text: 'Your presence, blessings and love will make our celebration truly special.',
    families: 'Along with our beloved families'
  },

  rsvp: {
    deadline: '5 January 2027',
    maxGuests: 6,
    /*
      Where replies are sent. `npm run invite` fills this in as
      '/dreamyvibes/api/rsvp/<slug>', which saves replies for the couple's private
      dashboard. Leave empty for the demo (replies stay in the guest's browser).
    */
    endpoint: '',
    /* Cloudflare Turnstile site key: a quiet "not a robot" check (see README.md) */
    turnstileSiteKey: '0x4AAAAAAGC43kqgWQOCSh1z'
  }
};
