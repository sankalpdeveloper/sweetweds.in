/*
  Housewarming · Template 1 – the family's details.
  -------------------------------------------------
  Page 1: a green front door under wisteria. Tap it, it swings open onto a cream courtyard with
  Shri Ganesh, and the invitation is written onto the empty wall of the film's last frame.
  Page 2: scroll down to a cream arch between lavender flowers, with the details inside it.

  Edit the text between the quotes. Keep the commas and brackets as they are.
  Anything left as '' (or a list left as []) is simply left out.

  Greet a guest by name with a link such as:  index.html?to=The%20Das%20Family
*/
window.INVITE = {
  /* ---------- page 1: on the wall above Shri Ganesh ---------- */

  /* the invocation at the top (any script: '॥ श्री गणेशाय नमः ॥', '|| Shree Ganeshay Namah ||', 'শ্রী গণেশায় নমঃ') */
  blessing: '॥ श्री गणेशाय नमः ॥',

  /* the heading: the small line above, and the big script title */
  family: "Sarkar Family's",
  title: 'House Warming',

  /* the invitation under the title */
  invite: 'invite you and your family to bless our new home',

  /* ---------- page 2: inside the arch ---------- */
  details: {
    intro: 'With the blessings of Shri Ganesh and our elders',
    heading: 'Griha Pravesh',
    dateLabel: 'Save the date',
    dateLong: 'Sunday, 14 February 2027',

    /* the day's programme, in order; [] leaves it out */
    programme: [
      { time: '10:30 AM', name: 'Griha Pravesh Puja' },
      { time: '12:30 PM', name: 'Satyanarayan Katha' },
      { time: '1:30 PM',  name: 'Lunch' }
    ],

    venueLabel: 'Our new home',
    address: '12, Lake View Road, Ballygunge, Kolkata 700029',
    /* what Google Maps searches for (or a full maps link); '' uses the address */
    maps: '',

    closing: 'With love and warm regards',
    hosts: 'Amit & Rina Sarkar'
  },

  /*
    Background song (optional): it starts with the tap on the door, fades in, and loops; a small
    round bell at the bottom right pauses it or plays it again. Leave src empty for no song.
    Track: "Sahiba" (Jasleen Royal). media/music-sahiba.mp3 is already cut to begin at 0:55 of the
    song with a soft fade-in, so startAt stays 0 (set it to skip further in).
    This is a commercially released song: make sure it may be used before publishing.
  */
  music: {
    src: 'media/music-sahiba.mp3',
    startAt: 0,      // seconds skipped at the start of the file
    volume: 0.6,
    fadeIn: 2.5      // seconds it takes to rise to full volume
  },

  /* the opening film: tap the door, it opens, page 1 is written in as it ends, and it stays on its last frame */
  film: {
    mp4: 'media/film.mp4',
    webm: 'media/film.webm',
    first: 'media/film-first.webp', // the closed door, shown before the tap
    last: 'media/film-last.webp',   // the last frame, where page 1 is written
    /* the point kept in view on phones, where the sides are cropped (0 = left, 0.5 = middle, 1 = right) */
    focusX: 0.5,
    writeAt: 1.3                    // page 1 starts writing this many seconds before the film ends
  }
};
