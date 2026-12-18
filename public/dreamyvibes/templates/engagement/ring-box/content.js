/*
  Engagement – the couple's details.
  ----------------------------------
  Tap, the ring box opens, and the names are written into the gold circle of the film's last
  frame, each with their family underneath, while the film finishes.

  Edit the text between the quotes. Keep the commas and brackets as they are.
  Anything left as '' is simply left out.
*/
window.INVITE = {
  couple: {
    bride: 'Anannya',
    groom: 'Shivam'
  },

  /* the page after the film: inside the gold frame, above the names and families */
  invite: {
    heading: 'We Joyfully Invite You',
    intro: 'Together with our beloved families, we request the honour of your gracious presence as two hearts promise forever at the engagement ceremony of'
  },

  /* after the gold frame: a round gold medallion with a locket cover in it; scratch the cover
     away and the date shows */
  scratch: {
    eyebrow: '',
    title: 'Reveal the day',
    hint: 'Scratch the gold'
  },
  date: {
    weekday: 'Sunday',
    day: '14',
    month: 'February',
    year: '2027',
    time: '7:00 PM onwards'
  },

  /* the ring ceremony (after the date): the couple's film in the gold frame, then when and where,
     then the countdown. The day and time come from `date` above. mapsQuery: what "Get directions"
     searches for in Google Maps (the venue and its city is usually enough).
     video: a portrait film in media/ (it plays silently on a loop while it is on the screen);
     poster: its first frame, shown until it plays. */
  event: {
    eyebrow: 'Join us for',
    title: 'The Ring Ceremony',
    video: 'media/rings.mp4',
    poster: 'media/rings-first.webp',
    venue: 'The Rose Pavilion',
    address: 'S.G. Highway, Ahmedabad, Gujarat',
    mapsQuery: 'S.G. Highway, Ahmedabad'
  },

  /* the countdown in the four hanging gold frames, under "Get directions": to the start of the
     ceremony, in ISO format with the time zone. done: the line shown once the moment has come. */
  countdown: {
    to: '2027-02-14T19:00:00+05:30',
    labels: ['Days', 'Hours', 'Minutes', 'Seconds'],
    done: 'Today is the day'
  },

  /* RSVP (the last part of the page, in the gold frame with the rose).
     events / dateLong: also read by `npm run invite`, which sets up the couple's reply dashboard.
     endpoint: where replies are sent; `npm run invite` fills it in as '/dreamyvibes/api/rsvp/<slug>'. Left
     empty (the demo), a reply stays in the guest's own browser.
     turnstileSiteKey: Cloudflare Turnstile, a quiet "not a robot" check. */
  events: [{ key: 'ring-ceremony', name: 'Ring Ceremony' }],
  dateLong: 'Sunday, 14 February 2027',
  rsvp: {
    eyebrow: 'Kindly respond',
    title: 'Will you join us?',
    deadline: '31 January 2027',
    maxGuests: 6,
    endpoint: '',
    turnstileSiteKey: '0x4AAAAAAGC43kqgWQOCSh1z'
  },

  /* the song: starts with the tap that opens the ring box. media/song.mp3 is already cut to start
     at 0:23 of the song, with a 3-second fade-in and a soft fade-out (so it loops gently).
     volume: 0 to 1 (phones' own volume buttons still decide on iPhones). '' for src: no song. */
  music: {
    src: 'media/song.mp3',
    volume: 0.7
  },

  /* the ending: the words in the sky above the garden swing (the last picture on the page),
     then the couple's names, families and the date (from dateLong above) */
  closing: {
    heading: 'Thank You',
    text: 'Your presence, blessings and love will make our celebration truly special.',
    families: 'Along with our beloved families'
  },

  /* the names are written in this order (in the film and on the page after it), with "&" between them */
  order: ['bride', 'groom'],

  /* the line under each name. relation: the words before the parents' names. */
  families: {
    bride: { relation: 'Daughter of', parents: 'Smt. Bhavna Patel & Shri Mahesh Patel' },
    groom: { relation: 'Son of', parents: 'Smt. Hetal Mehta & Shri Rajesh Mehta' }
  }
};
