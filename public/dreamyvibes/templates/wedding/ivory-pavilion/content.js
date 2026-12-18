/*
  Ivory Pavilion – the couple's details.
  --------------------------------------
  1. Tap the seam of the ivory curtains: under a carved arch they part on film onto a garden with a
     white pavilion hung with roses. The names, each with their family, are written into the open
     cream sky while the film is still playing, and it stays on its last frame.
  2. The page scrolls on over cream floral wallpaper: the invitation in a gold frame, then the
     couple's names and families.
  3. Save the date: scratch a champagne gold five-petal emblem away and the date shows on ivory
     (the same scratch card as Blossom Palace's).
  4. The celebrations begin: an ivory and champagne-gold vine, the heading and a few words, and the
     bride and groom on an ivory and gold sofa under a garland of white roses.
  5. The ceremonies, each in an ivory and champagne-gold Jharokha frame with its own picture, then
     the venue (the same for all of them) with one Directions button.
  6. The couple's photographs, one at a time in an arched gold frame, the ones either side peeking in.
  7. RSVP, in a gold frame with a white rose (Ring Box's card).
  (The order is the same as Ambari's: see docs/sequence.txt. The thank-you comes next.)
  The fonts and colours are Ring Box's (templates/engagement/ring-box).

  Edit the text between the quotes. Keep the commas and brackets as they are.
  Anything left as '' is simply left out.
*/
window.INVITE = {
  couple: {
    bride: 'Myra',
    groom: 'Reyansh'
  },

  /* names are shown in this order, everywhere: the groom first */
  order: ['groom', 'bride'],

  /* the line under each name. relation: the words before the parents' names. */
  families: {
    bride: { relation: 'Daughter of', parents: 'Smt. Nisha Arora & Shri Rakesh Arora' },
    groom: { relation: 'Son of', parents: 'Smt. Kavita Bhatia & Shri Sunil Bhatia' }
  },

  /* ---------- page 2: inside the gold frame, above the names and families ---------- */
  invite: {
    heading: 'We Joyfully Invite You',
    intro: 'Together with our beloved families, we request the honour of your gracious presence as two hearts become one at the wedding of'
  },

  /* ---------- page 3: save the date, under a champagne gold emblem ----------
     The date lies under a gold cover: the guest scratches it away with a finger (or the mouse),
     the date shows on ivory, and a few petals spread out of it. */
  saveDate: {
    title: 'Save the Date',
    hint: 'Scratch to reveal the date',   // under the emblem, until the date shows
    after: 'Counting down to our forever'  // under the emblem, once it shows; '' leaves it out
  },
  date: {
    weekday: 'Saturday',
    day: '6',
    month: 'February',
    year: '2027',
    time: ''          // such as '7:00 PM onwards'; '' leaves it out
  },
  /* ---------- page 4: the celebrations begin ---------- */
  celebrations: {
    heading: 'The Celebrations',
    text: 'From the first haldi to the last dance, every ritual and every song is sweeter with you by our side.'
  },

  /* ---------- page 5: the ceremonies, one Jharokha frame each ----------
     Shown in the order they happen (by start). The venue is the same for all of them, so it is
     written once, after the last one (venue, below).
       key          a short name (letters only)
       name, tagline   what it is ('' leaves a line out)
       start        ISO format with the time zone: the day and the date (and the time) come from it
       time         such as '7:00 PM onwards', in place of the time from start
       programme    the parts of the day with their times, such as [['Sagai', '3:00 PM'], ['Ring Ceremony', '5:00 PM']];
                    shown in place of the time
       picture      the small painted picture at the top of the frame (media/event-*.webp: haldi, ring,
                    mehendi, wedding); '' or left out: none */
  events: [
    {
      key: 'haldi', name: 'Haldi', tagline: 'Turmeric, laughter and the blessings of our elders',
      start: '2027-02-05T11:00:00+05:30',
      picture: 'media/event-haldi.webp'
    },
    {
      key: 'sagai', name: 'Sagai & Ring Ceremony', tagline: 'Two families, one promise',
      start: '2027-02-05T15:00:00+05:30',
      programme: [['Sagai', '3:00 PM'], ['Ring Ceremony', '5:00 PM']],
      picture: 'media/event-ring.webp'
    },
    {
      key: 'sangeet', name: 'Sangeet & Mehendi', tagline: 'Henna, music and dancing all night',
      start: '2027-02-05T19:00:00+05:30',
      picture: 'media/event-mehendi.webp'
    },
    {
      key: 'wedding', name: 'The Wedding', tagline: 'Seven vows, one forever',
      start: '2027-02-06T18:00:00+05:30',
      programme: [['Baraat', '6:00 PM'], ['Varmala', '8:00 PM'], ['Pheras', '9:30 PM']],
      picture: 'media/event-wedding.webp'
    }
  ],

  /* the venue: one for all the ceremonies, after the last one, with a Directions button
     (maps: a Google Maps link; without it, the name and address are looked up) */
  venue: {
    kicker: 'All celebrations at',
    name: 'The Ivory Gardens',
    address: 'Chhatarpur, New Delhi 110074',
    maps: ''
  },

  /* ---------- page 6: the couple's photographs ---------- */
  album: {
    kicker: 'Captured with love',
    title: 'Our Moments',
    /* under the photos: the photo's own caption, or this one */
    caption: 'Our little world',
    hint: 'Swipe to explore'
  },
  /* photo, alt (what it shows), caption (optional), photoPos (which part to keep when cropped, such as
     '50% 20%'). Portrait photos look best. [] leaves the page out. It opens on the middle photo. */
  gallery: [
    { photo: 'media/couple-2-laughter.webp', alt: 'She laughs behind her hand while he smiles beside her', caption: 'All the laughter' },
    { photo: 'media/couple-1-together.webp', alt: 'The couple arm in arm, smiling in the morning light', caption: 'Side by side' },
    { photo: 'media/couple-3-foreheads.webp', alt: 'The couple forehead to forehead, both smiling', caption: 'Forehead to forehead' }
  ],

  /* ---------- page 7: RSVP (Ring Box's card) ----------
     deadline: such as '20 January 2027', written as "Kindly reply by …"; '' leaves it out.
     endpoint: where replies are sent; `npm run invite` fills it in as '/dreamyvibes/api/rsvp/<slug>'. Left
     empty (the demo), replies stay in the guest's own browser. */
  rsvp: {
    eyebrow: 'Kindly respond',
    title: 'Will you join us?',
    deadline: '',
    maxGuests: 6,
    endpoint: '',
    turnstileSiteKey: '0x4AAAAAAGC43kqgWQOCSh1z'
  },

  /* ---------- the ending: the thank-you, then the couple's names and the date (from dateLong) ---------- */
  closing: {
    heading: 'Thank You',
    text: 'Your presence and blessings will make our celebration truly special.',
    /* such as 'With love, the Arora & Bhatia families'; '' leaves it out */
    families: 'With love, the Arora & Bhatia families',
    /* the city, after the date; '' leaves it out */
    place: 'New Delhi'
  },

  /* the date in the browser tab's title */
  dateLong: 'Saturday, 6 February 2027',

  /*
    The song: "Mera Hua" (the same as Shahi Dwaar's). It starts as the curtains are tapped and loops;
    a round blossom button at the bottom right pauses it or plays it again. Leave src '' for no song.
  */
  music: {
    src: 'media/music.mp3',
    startAt: 0,      // the file already begins at 1:23 of the song, with a 3 s fade-in built in (iPhones ignore volume changes)
    volume: 0.7,
    fadeIn: 0.1      // seconds: the fade is already in the file
  },

  /* the opening film (7.9 s): tap the curtains. Its files (media/film.*) are named in index.html. */
  film: {
    /* true: the first page shows only the two names and "&" (the families are on the invitation card) */
    namesOnly: false,
    /* tall phones crop the film's sides. This is the point across the frame (0 = left, 1 = right)
       kept in the middle of the screen, at the start and at the end: the pavilion is in the middle */
    focusX: 0.5,
    focusEndX: 0.5,
    /* both in seconds from the start of the film, which plays on to its end:
       openAt: the curtains have opened, and from here the page can be scrolled
       writeAt: the names start to appear (any earlier and the curtains still cross the sky) */
    openAt: 4.4,
    writeAt: 5.0
  }
};
