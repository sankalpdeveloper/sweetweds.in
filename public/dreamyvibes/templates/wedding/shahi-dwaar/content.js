/*
  Shahi Dwaar – the couple's details.
  -----------------------------------
  Tap the glow between the two brass knockers: the carved palace doors open on film, rose petals
  fall, and the camera walks through a scalloped arch into a courtyard where the bride and groom
  go hand in hand down the aisle to a flower-hung mandap. The names are written in the open sky
  while the film is still playing, and it stays on its last frame with the names in place.
  Scroll on: the red carpet from the film carries down into a cream Banarasi jharokha arch, hung
  with rose vines, with the invitation and the two families. Then the save the date: two red
  curtains in a sandstone jharokha window, which the guest swipes apart to find the date.

  Then the flower shower: the couple in a palace courtyard under a shower of rose petals, with a
  line asking for the guests' blessings. Then the celebrations, one page each: a silk dupatta on a
  brass rod over a carved shelf, with that ceremony's own things on it (the guest taps them for a
  little shower of petals, leaves or music notes). Then the couple's photographs, one at a time in
  a carved gold frame, the RSVP, and the thank-you on a haveli terrace at sunset, where a tap on
  the hanging lantern sends sky lanterns up into the evening.

  Edit the text between the quotes. Keep the commas and brackets as they are.
  Anything left as '' is simply left out of the invitation.

  Greet a guest by name with a link such as:  index.html?to=The%20Mehra%20Family
*/
window.INVITE = {
  couple: {
    groom: 'Aarav',
    bride: 'Kiara'
  },

  /* names are shown in this order */
  order: ['groom', 'bride'],

  /* page 1: the line above the names */
  welcome: 'The wedding of',

  /* The parents, written under each name on page 1 and again, with `place`, in the jharokha arch.
     relation: the words before the parents ('Son of', 'Daughter of', 'Beloved son of'…).
     Leave a family out to hide it. */
  families: {
    groom: { relation: 'Son of', parents: 'Mrs. Ritu & Mr. Anil Mehra', place: 'New Delhi' },
    bride: { relation: 'Daughter of', parents: 'Mrs. Pooja & Mr. Sameer Khanna', place: 'Mumbai' }
  },

  /* ---------- page 2: the cream Banarasi jharokha arch ---------- */
  invitation: {
    /* a small line at the top, such as '॥ Shri Ganeshaya Namah ॥'; '' leaves it out */
    blessing: 'With the blessings of our elders',
    heading: 'You\'re Invited',
    text: 'Together with our families, we joyfully invite you to celebrate the beginning of our forever, as we say our vows among the blossoms.',
    /* between the two families: 'weds', 'with' or '&' */
    joined: 'weds'
  },

  /* ---------- page 3: save the date, behind two red curtains in a sandstone jharokha ---------- */
  saveDate: {
    title: 'Save the Date',
    hint: 'Swipe the curtains to reveal the date',
    after: 'Counting down to our forever'
  },
  date: {
    weekday: 'Sunday',
    day: '14',
    month: 'March',
    year: '2027',
    time: 'Seven in the evening'
  },

  /* ---------- page 4: the flower shower ---------- */
  blessings: {
    title: 'Shower Your Blessings',
    text: 'Come, be a part of our happiest moments, and shower us with your love and blessings as we begin this beautiful journey together.'
  },

  /* ---------- page 5: the celebrations, one page each ----------
     They are shown in the order they happen (by start); add, remove or reorder freely.
       design       the page it is shown on: 'haldi', 'mehndi', 'sangeet', 'wedding' or 'reception'
                    (each has its own picture, colours and shower; a new ceremony, such as an
                    engagement, can borrow any of them)
       name, tagline   what it is ('' leaves a line out)
       start, end   ISO format with the time zone; the day, date and times are written from these
       venue, address  where it is (the main venue below is used if both are left out)
       maps         a Google Maps link for "Directions"; without it, the venue and address are
                    looked up instead */
  events: [
    {
      key: 'haldi', design: 'haldi', name: 'Haldi', tagline: 'Turmeric, sunshine and a lot of laughter',
      start: '2027-03-12T10:00:00+05:30', end: '2027-03-12T13:00:00+05:30',
      venue: 'The Mehra Residence', address: 'Vasant Vihar, New Delhi 110057'
    },
    {
      key: 'mehndi', design: 'mehndi', name: 'Mehndi', tagline: 'Henna, chai and songs from the bride\'s side',
      start: '2027-03-12T17:00:00+05:30', end: '2027-03-12T21:00:00+05:30'
    },
    {
      key: 'sangeet', design: 'sangeet', name: 'Sangeet', tagline: 'Two families, one dance floor',
      start: '2027-03-13T19:30:00+05:30', end: '2027-03-13T23:30:00+05:30'
    },
    {
      key: 'wedding', design: 'wedding', name: 'The Wedding', tagline: 'The varmala and seven vows',
      start: '2027-03-14T19:00:00+05:30', end: '2027-03-14T23:00:00+05:30'
    },
    {
      key: 'reception', design: 'reception', name: 'Reception', tagline: 'Dinner, music and a toast to the newlyweds',
      start: '2027-03-15T19:30:00+05:30', end: '2027-03-15T23:00:00+05:30'
    }
  ],

  /* the main venue: used for a ceremony with no venue or address of its own */
  venue: {
    name: 'The Sheesh Mahal Lawns',
    address: 'Chhattarpur, New Delhi 110074'
  },

  /* ---------- page 6: the couple's photographs, one at a time in a carved gold frame ----------
     The guest swipes (or taps the arrows) from one to the next; the ones either side peek in. */
  album: {
    kicker: 'Captured with love',
    title: 'Our Moments',
    hint: 'Swipe to see more'
  },
  /* Their photographs, in this order. Portrait photos fill the frame best (about 4 : 5).
       photo     the file, such as 'media/our-photo.webp'
       alt       a few words on what the photo shows, for guests who cannot see it
       caption   a short line under the shelf while it is shown ('' or left out: none)
       position  which part stays in the frame when the photo is cropped, such as 'center top' */
  gallery: [
    { photo: 'media/couple-1-together.webp', alt: 'The couple arm in arm, smiling at each other' },
    { photo: 'media/couple-2-laughter.webp', alt: 'She laughs behind her hand while he smiles beside her' },
    { photo: 'media/couple-3-foreheads.webp', alt: 'The couple forehead to forehead, both smiling' }
  ],

  /* ---------- page 7: RSVP ---------- */
  rsvp: {
    /* such as '1 March 2027': written above the title as "Kindly reply by …"; '' leaves it out */
    deadline: '',
    title: 'Will You Join Us?',
    line: 'Your presence would make our celebration complete.',
    /* shown in the card when the guest chooses "Regretfully decline"; {names} becomes the couple's names */
    missTitle: 'We will miss you',
    missText: 'Your presence would have made our day complete. Though you cannot be with us, your love and blessings will be with {names} as they begin their forever.',
    maxGuests: 6,
    /*
      Where replies are sent. `npm run invite` fills this in as
      '/dreamyvibes/api/rsvp/<slug>', which saves replies for the couple's private
      dashboard. Leave empty for the demo (replies stay in the guest's browser).
    */
    endpoint: '',
    /* Cloudflare Turnstile site key: a quiet "not a robot" check (see README.md) */
    turnstileSiteKey: '0x4AAAAAAGC43kqgWQOCSh1z'
  },

  /* ---------- the ending: the thank-you, in the sunset sky over a haveli terrace ---------- */
  closing: {
    heading: 'Thank You',
    text: 'Your presence, blessings and love will make our celebration truly special.',
    /* the line above the couple's names; '' leaves out the line and the names */
    signOff: 'With love',
    /* under the names, such as 'The Mehra & Khanna families'; '' leaves it out */
    families: 'Along with our beloved families',
    /* the line asking guests to tap the lantern hanging in the jharokha (it sends sky lanterns up),
       and what it says once they have; '' for bless leaves the lantern still */
    bless: 'Tap the glowing lantern to send your blessings',
    blessed: 'Your blessings are on their way'
  },

  /* the date in the browser tab's title */
  dateLong: 'Sunday, 14 March 2027',

  /*
    The song: it starts as the doors are tapped and loops. A round button at the bottom right
    pauses it or plays it again. Leave src '' for no song.
  */
  music: {
    src: 'media/music.mp3',
    startAt: 0,      // "Zaalima" (Raees) from its first note, with a 3 s fade-in built into the file (iPhones ignore volume changes)
    volume: 0.7,
    fadeIn: 0.1      // seconds: the fade is already in the file
  },

  /* the opening film (7.9 s): tap the glow between the doors. Its files (media/film.*) are named in
     index.html. */
  film: {
    /* tall phones crop the film's sides. This is the point across the frame (0 = left, 1 = right)
       kept in the middle of the screen, at the start and at the end: the couple are in the middle */
    focusX: 0.5,
    focusEndX: 0.5,
    /* both in seconds from the start of the film, which plays on to its end:
       openAt: the doors have opened, and from here the page can be scrolled while the film plays on
       writeAt: the names start to fade in, in the sky inside the arch as the camera walks through
                it (about 3.9 s); they are all there by the time the arch has passed (about 5.2 s),
                well before the film stops */
    openAt: 3.0,
    writeAt: 3.9
  }
};
