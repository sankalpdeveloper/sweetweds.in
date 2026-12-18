// Mogra Jhula · demonstration invitation. Personalise a link with ?to=The%20Shah%20Family.
// Keep event keys stable after guests begin replying. Dates include the local time offset.
window.INVITE = {
  meta: {
    title: 'Meera & Arjun · 14 March 2027',
    description: 'Join us by Lake Pichola in Udaipur for the wedding of Meera and Arjun.',
    image: 'media/closing.webp'
  },
  couple: { bride: 'Meera', groom: 'Arjun' },
  order: ['bride', 'groom'],
  welcome: 'The wedding of',
  dateLong: '14 March 2027',
  invitation: {
    blessing: 'With the blessings of our elders',
    heading: "You’re Invited",
    text: 'We would love to have you with us as we exchange vows by the lake and celebrate with our families.',
    joined: 'weds'
  },
  families: {
    bride: { relation: 'Daughter of', parents: 'Nandini & Vivek Shah', place: 'Ahmedabad' },
    groom: { relation: 'Son of', parents: 'Kavita & Dev Mehta', place: 'Udaipur' }
  },
  saveDate: {
    title: 'Save the Date', event: 'wedding', onDay: 'Our wedding day', after: 'Just married',
    hint: 'Swipe the swing', tapHint: 'Tap the swing', reward: 'to reveal the countdown'
  },
  timeZone: 'Asia/Kolkata',
  celebrations: { heading: 'The Celebrations', text: 'Three days together in Udaipur' },
  events: [
    { key: 'haldi', name: 'Haldi', start: '2027-03-12T10:00:00+05:30', place: 'The Courtyard',
      image: 'media/scene-haldi.webp', alt: 'The bride playfully dabs turmeric on the groom’s cheek.',
      text: 'Come in yellow and stay for a family lunch.' },
    { key: 'mehndi', name: 'Mehndi', start: '2027-03-12T16:00:00+05:30', place: 'The Rose Garden',
      image: 'media/scene-mehndi.webp', alt: 'The bride shows her henna while the groom plays the dholak.',
      text: 'Henna, cups of chai and songs from home.' },
    { key: 'sangeet', name: 'Sangeet', start: '2027-03-13T19:00:00+05:30', place: 'The Garden Terrace',
      image: 'media/scene-sangeet.webp', alt: 'The couple dance together beneath strings of lights.',
      text: 'Our families have been rehearsing. Bring your dancing shoes!' },
    { key: 'wedding', name: 'The Wedding', start: '2027-03-14T17:00:00+05:30', place: 'The Lakeside Mandap',
      image: 'media/scene-wedding.webp', alt: 'The couple exchange smiles beside the sacred fire.',
      text: 'Join us for the pheras at sunset, followed by dinner under the stars.' }
  ],
  album: 'Our Moments',
  gallery: [
    { photo: 'media/couple-1-together.webp', alt: 'The couple standing arm in arm' },
    { photo: 'media/couple-2-laughter.webp', alt: 'The couple sharing a laugh' },
    { photo: 'media/couple-3-foreheads.webp', alt: 'The couple touching foreheads' }
  ],
  venue: {
    heading: 'The Venue', name: 'Lake Pichola', address: 'Udaipur, Rajasthan',
    note: 'All four celebrations take place by the lake.', image: 'media/venue.webp',
    maps: '' // Add a maps link to override the place search.
  },
  rsvp: {
    eyebrow: 'RSVP', title: 'Will you join us?', maxGuests: 6,
    accept: 'Joyfully accept', decline: 'Regretfully decline',
    yes: 'We look forward to celebrating with you in Udaipur.',
    no: 'We’ll miss you. Thank you for sending your love.',
    endpoint: '', // Leave blank to keep demo replies on this device.
    turnstileSiteKey: '0x4AAAAAAGC43kqgWQOCSh1z'
  },
  closing: { heading: 'Thank You', text: 'Of all the memories we’ll make, sharing this day with you will be our favourite.', signOff: 'With love' },
  // Seconds from the start of the edited film. Ring and text positions are fractions of the full image.
  film: { openAt: 3.45, writeAt: 3.8, ringX: 0.505, ringY: 0.563, ringSize: 0.323, textY: 0.37 },
  // Aarzu starts at 0:51 in the source. The cut and 3-second fades are in the MP3.
  music: { src: 'media/music.mp3', startAt: 0 }
};
