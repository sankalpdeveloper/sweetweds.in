/*
  Cloud Cradle – a baby shower invitation.
  ----------------------------------------
  Tap the glowing peach bow: it unties, the cloud it was holding together drifts apart, and the
  sky opens onto a little cradle and a toy bunny among roses and peonies. The words are written in
  the clear peach sky while the film is still playing, and it stays on its last frame with them in
  place, while a few tiny hearts and stars float up like balloons.
  Scroll on: the clouds melt into peach paper with knitted booties, with the date, the programme
  and the venue.

  Edit the text between the quotes. Keep the commas and brackets as they are.
  Anything left as '' is simply left out of the invitation.
*/
window.INVITE = {
  /* the parents-to-be, in the order they are shown ('mom' first here) */
  parents: {
    mom: 'Ananya',
    dad: 'Rohan'
  },
  order: ['mom', 'dad'],

  /* ---------- page 1: written in the open sky after the clouds part ---------- */
  welcome: 'Please join us for the',
  title: 'Baby Shower',
  /* the small line between the title and the names: 'in honour of', 'of', 'celebrating'… */
  honouring: 'in honour of',
  /* a line under the names; '' leaves it out */
  note: 'A little blessing is on the way',

  /* ---------- page 2: the details, on peach paper with knitted booties ---------- */
  details: {
    kicker: 'Save the date',
    heading: 'Celebrate with us',
    text: 'Come shower the mom-to-be with love, laughter and blessings before our little one arrives.',
    /* the parents-to-be's photo, under the words, with this line and their names under it;
       set photo to '' to leave it out */
    photo: 'media/parents.webp',
    photoAlt: 'Ananya, expecting, smiles up at Rohan from a cream armchair as he leans over her shoulders',
    photoLabel: 'Mom & Dad to be',
    closing: 'Your blessings are the sweetest gift for our little one',
    hosts: 'With love, the Sharma & Kapoor families'
  },
  date: {
    weekday: 'Sunday',
    day: '14',
    month: 'March',
    year: '2027',
    time: '11:00 in the morning onwards',
    /* when the celebration starts, for the countdown on page 3 (India time: +05:30) */
    start: '2027-03-14T11:00:00+05:30'
  },
  /* what happens, in order: each line is a time and what happens then. Leave [] for none. */
  programme: [
    { time: '11:00 AM', what: 'Godh Bharai ceremony' },
    { time: '12:30 PM', what: 'Games & fun with the mom-to-be' },
    { time: '1:30 PM', what: 'Lunch' }
  ],
  venue: {
    label: 'Venue',
    name: 'The Rosewood Garden',
    address: 'Bandra West, Mumbai',
    /* the Directions button opens this link (Google Maps); '' hides the button */
    map: 'https://maps.google.com/?q=Bandra+West+Mumbai',
    button: 'Directions'
  },

  /* ---------- page 3: the countdown, in four little gold frames ---------- */
  countdown: {
    kicker: 'Counting down',
    heading: 'Waiting for You',
    text: 'Every day brings us a little closer to holding our little one, and to celebrating with you.',
    until: 'Until we celebrate',
    /* shown in place of the countdown once the day has come */
    arrived: 'The day is here! We can’t wait to see you.'
  },

  /* ---------- page 4: thank you, among teddy bears and presents on the clouds ---------- */
  thanks: {
    kicker: 'With love & gratitude',
    heading: 'Thank You',
    text: 'Thank you for being part of our little miracle. Your love and blessings mean the world to us as we wait to welcome our baby.'
    /* the parents-to-be's names are written under these words */
  },

  /*
    The song: "Love Story" (Indila), the violin instrumental by ViOLiNiA. It starts as the bow is
    tapped and loops; a round heart button at the bottom right pauses it or plays it again.
    Leave src '' for no song.
  */
  music: {
    src: 'media/music.mp3',
    startAt: 0,      // the file already begins at 0:12 of the song, with a 3 s fade-in built in (iPhones ignore volume changes)
    volume: 0.7,
    fadeIn: 0.1      // seconds: the fade is already in the file
  },

  /* the date in the browser tab's title */
  dateLong: 'Sunday, 14 March 2027',

  /* the opening film (7.9 s): tap the bow. Its files (media/film.*) are named in index.html. */
  film: {
    /* tall phones crop the film's sides. This is the point across the frame (0 = left, 1 = right)
       kept in the middle of the screen, at the start and at the end: the bow and the cradle are
       in the middle */
    focusX: 0.5,
    focusEndX: 0.5,
    /* both in seconds from the start of the film, which plays on to its end:
       openAt: the cloud has drifted apart, and from here the page can be scrolled
       writeAt: the words start to fade in, once the middle of the sky is clear of cloud (about
                5.0 s); the last gold stars twinkle out above them by about 6.5 s */
    openAt: 4.3,
    writeAt: 5.0
  }
};
