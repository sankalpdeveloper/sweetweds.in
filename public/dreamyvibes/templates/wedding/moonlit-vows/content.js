/*
  Moonlit Vows — invitation content
  ---------------------------------
  Everything that changes from couple to couple lives in this one file:
  names, dates, events, photos and the RSVP settings. The page reads it
  on load, so a new invitation is a copy of this folder with this file edited.

  Dates use ISO format with the time zone, e.g. 2027-12-11T17:30:00+05:30.
  Photos are paths relative to this folder.

  Guests can be greeted by name with a link such as:
    index.html?to=The%20Sharma%20Family
*/
window.INVITE = {
  couple: {
    bride: 'Ananya',
    groom: 'Vihaan',
    monogram: ['A', 'V'],
    hashtag: '#AnanyaWedsVihaan'
  },

  /* shown above the names; set to '' to hide */
  blessing: '॥ श्री गणेशाय नमः ॥',

  /* the wedding ceremony itself: drives the countdown */
  weddingStart: '2027-12-11T17:30:00+05:30',
  dateLong: 'Saturday, 11 December 2027',
  dateRoman: '12 · XII · MMXXVI',
  place: 'Lake Pichola, Udaipur',

  hero: {
    photo: 'images/hero-palace-walk.jpg',
    alt: 'A bride and groom walk hand in hand towards a palace gateway lined with flowers and candles'
  },

  /*
    Background song: it starts the moment the guest breaks the seal and the
    doors open (phones only allow sound after a tap), fades in, and loops.
    The moon button in the corner pauses and resumes it.
    audio/te-amo.mp3 is already cut to begin at 0:42 of the original track.
    start: seconds to skip into the file; volume: 0 to 1; fadeIn: seconds.
    Remove this block for an invitation without music.
  */
  music: {
    src: 'audio/te-amo.mp3',
    start: 0,
    volume: 0.7,
    fadeIn: 3
  },

  families: {
    bride: { parents: 'Mrs. Meera & Mr. Rajiv Sharma', relation: 'daughter' },
    groom: { parents: 'Mrs. Kavya & Mr. Arjun Mehta', relation: 'son' }
  },

  /* three chapters, drawn as three phases of the moon */
  story: [
    {
      when: 'Mumbai · Monsoon 2019',
      title: 'A shared umbrella',
      text: 'One umbrella, two strangers and a bus that never came. We talked until the rain stopped, and then kept talking.',
      photo: 'images/story-1-first-meeting.jpg',
      alt: 'Two hands reaching for each other at dusk'
    },
    {
      when: 'Udaipur · Sharad Purnima 2025',
      title: 'The question',
      text: 'Under the brightest moon of the year, by the same lake we will marry beside, he asked. She said yes before he finished.',
      photo: 'images/couple-beach.jpg',
      alt: 'The couple walking along the shore at sunset, foreheads close, both smiling',
      focus: '50% 30%'
    },
    {
      when: 'Udaipur · 11 December 2027',
      title: 'Forever, by moonlight',
      text: 'Seven steps around the sacred fire, and a lifetime after. It would mean the world to have you beside us.',
      photo: 'images/couple-aisle.jpg',
      alt: 'The bride in a navy lehenga and the groom in an ivory sherwani walking arm in arm down a candlelit aisle',
      focus: '45% 35%'
    }
  ],

  /* each event can be added to a guest's calendar; end is optional (3 hours by default) */
  events: [
    {
      key: 'haldi',
      name: 'Haldi',
      tagline: 'A morning of turmeric and laughter',
      day: 'Thursday',
      date: '9 December',
      time: '10:00 AM',
      start: '2027-12-09T10:00:00+05:30',
      end: '2027-12-09T13:00:00+05:30',
      venue: 'The Sun Courtyard',
      dress: 'Shades of yellow',
      swatches: ['#F2C14E', '#F8DE8F', '#FFF4D6'],
      photo: 'images/couple-cheek.jpg',
      alt: 'The groom playfully pinching the bride’s cheek as she laughs'
    },
    {
      key: 'mehendi',
      name: 'Mehendi',
      tagline: 'Henna, music and long stories',
      day: 'Thursday',
      date: '9 December',
      time: '4:00 PM',
      start: '2027-12-09T16:00:00+05:30',
      end: '2027-12-09T20:00:00+05:30',
      venue: 'The Garden Terrace',
      dress: 'Greens and florals',
      swatches: ['#3F6B4E', '#8DB596', '#E7D9B5'],
      photo: 'images/event-mehendi.jpg',
      alt: 'Henna being drawn onto a bride’s arm'
    },
    {
      key: 'sangeet',
      name: 'Sangeet',
      tagline: 'Both families take the stage',
      day: 'Friday',
      date: '10 December',
      time: '7:30 PM',
      start: '2027-12-10T19:30:00+05:30',
      end: '2027-12-10T23:30:00+05:30',
      venue: 'The Durbar Hall',
      dress: 'Indo-western glamour',
      swatches: ['#7A2E4F', '#C9A86A', '#1E2340'],
      photo: 'images/event-sangeet.jpg',
      alt: 'Strings of warm lights glowing in the dark'
    },
    {
      key: 'wedding',
      name: 'Wedding',
      tagline: 'The pheras, at golden hour',
      day: 'Saturday',
      date: '11 December',
      time: '5:30 PM',
      start: '2027-12-11T17:30:00+05:30',
      end: '2027-12-11T20:30:00+05:30',
      venue: 'The Lakeside Mandap',
      dress: 'Traditional finery',
      swatches: ['#A3222E', '#D9C49A', '#F4E9D8'],
      photo: 'images/couple-friends.jpg',
      alt: 'The couple beneath a floral mandap, surrounded by cheering friends and sparklers'
    },
    {
      key: 'reception',
      name: 'Reception',
      tagline: 'Dinner and dancing under the moon',
      day: 'Saturday',
      date: '11 December',
      time: '9:00 PM',
      start: '2027-12-11T21:00:00+05:30',
      end: '2027-12-12T01:00:00+05:30',
      venue: 'The Moonlit Terrace',
      dress: 'Midnight hues, black tie',
      swatches: ['#121A2A', '#3A4A6E', '#D9C49A'],
      photo: 'images/couple-dance.jpg',
      alt: 'The couple dancing on a marble floor, her starry navy gown swirling'
    }
  ],

  gallery: [
    { photo: 'images/couple-cheek.jpg', alt: 'The groom playfully pinching the bride’s cheek as she laughs', caption: 'That smile' },
    { photo: 'images/gallery-02-henna.jpg', alt: 'Hands covered in intricate henna', caption: 'Mehendi, the night before' },
    { photo: 'images/couple-aisle.jpg', alt: 'The couple walking arm in arm down a candlelit aisle lined with blue and white flowers', caption: 'Down the aisle' },
    { photo: 'images/gallery-04-rings.jpg', alt: 'A hennaed hand wearing rings', caption: 'The rings' },
    { photo: 'images/gallery-05-promise.jpg', alt: 'One hand placing a ring on another, softly lit', caption: 'A promise' },
    { photo: 'images/couple-friends.jpg', alt: 'Friends cheering and teasing the couple beneath the mandap', caption: 'Our people' },
    { photo: 'images/couple-dance.jpg', alt: 'The couple dancing on a marble floor, seen from above', caption: 'First dance' },
    { photo: 'images/couple-beach.jpg', alt: 'The couple on the beach at sunset', caption: 'Golden hour' }
  ],

  venue: {
    name: 'The Lakeside Palace',
    address: 'Lake Pichola, Udaipur, Rajasthan',
    mapsQuery: 'Lake Pichola, Udaipur',
    photo: 'images/venue-lake-palace.jpg',
    alt: 'A white palace lit up at night, reflected in the still lake',
    notes: [
      { label: 'Getting here', text: 'Maharana Pratap Airport (UDR) is about forty minutes away by car. We will arrange pickups for every flight on the 9th and 10th.' },
      { label: 'Staying', text: 'Rooms are held for our guests until 20 November. Mention our names when you book.' },
      { label: 'Weather', text: 'Warm afternoons and cool nights around 12°C. Bring a shawl for the moonlit reception.' }
    ]
  },

  rsvp: {
    deadline: '20 November 2027',
    maxGuests: 6,
    /*
      Where replies are sent. `npm run invite` fills this in as
      '/dreamyvibes/api/rsvp/<slug>', which saves replies for the couple's private
      dashboard. Leave empty for the demo (replies stay in the guest's browser).
      Any other endpoint that accepts a JSON POST (Formspree, Apps Script) also works.
    */
    endpoint: '',
    /* Cloudflare Turnstile site key: a quiet "not a robot" check (see README.md) */
    turnstileSiteKey: '0x4AAAAAAGC43kqgWQOCSh1z'
  }
};
