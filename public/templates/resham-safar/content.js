// Resham Safar · demonstration content. Personalise the greeting with ?to=The%20Rao%20Family.
window.INVITE = {
  meta: {
    title: 'Tara & Vihaan · 12 December 2027',
    description: 'Come up to Coonoor for the wedding of Tara and Vihaan in the Nilgiri hills.',
    image: 'media/film-last.webp'
  },
  couple: { bride: 'Tara', groom: 'Vihaan' },
  order: ['bride', 'groom'],
  welcome: 'The wedding of',
  dateLong: '12 December 2027',
  invitation: {
    blessing: 'With the blessings of our families',
    heading: 'Come to the hills',
    text: 'The first time we took the little train to Coonoor, we missed our stop. This December, we’re going back to get married. We’d love you to come along.',
    joined: 'weds'
  },
  families: {
    bride: { relation: 'Daughter of', parents: 'Anita & Rohan Rao', place: 'Bengaluru' },
    groom: { relation: 'Son of', parents: 'Leela & Sanjay Kapoor', place: 'Mumbai' }
  },
  saveDate: { title: 'Save the Date', event: 'wedding', destination: 'Coonoor', region: 'The Nilgiris' },
  timeZone: 'Asia/Kolkata',
  celebrations: { heading: 'The Celebrations', text: 'Drag the train or tap a stop' },
  // Keep keys stable after the first replies come in.
  events: [
    { key: 'haldi', name: 'Haldi', start: '2027-12-11T10:00:00+05:30', place: 'The Rose Lawn',
      image: 'media/haldi.webp', alt: 'Tara dabs haldi on Vihaan’s cheek under strings of marigolds.',
      text: 'Wear a little yellow and stay for a long lunch in the garden.' },
    { key: 'mehndi', name: 'Mehndi', start: '2027-12-11T15:30:00+05:30', place: 'The Verandah',
      image: 'media/mehndi.webp', alt: 'Tara shows Vihaan her mehndi as the hill train passes behind the veranda.',
      text: 'Fresh henna, a pot of Nilgiri tea and songs from our grandmothers.' },
    { key: 'sangeet', name: 'Sangeet', start: '2027-12-11T19:00:00+05:30', place: 'The Glasshouse',
      image: 'media/sangeet.webp', alt: 'Vihaan raises their joined hands as Tara twirls on the lantern-lit terrace.',
      text: 'Bring a favourite song. Our families have been rehearsing for weeks.' },
    { key: 'wedding', name: 'Wedding', start: '2027-12-12T16:00:00+05:30', place: 'The Tea Terrace',
      image: 'media/wedding.webp', alt: 'Tara and Vihaan hold hands under a floral canopy overlooking the tea gardens at sunset.',
      text: 'Join us for the pheras in the afternoon sun and dinner as the hills turn blue.' }
  ],
  album: 'Along the Way',
  gallery: [
    { photo: 'media/tea.webp', alt: 'Tara and Vihaan walking among tea bushes', caption: 'A walk through the tea gardens' },
    { photo: 'media/window.webp', alt: 'Sharing a quiet moment on the hill train', caption: 'Two window seats' },
    { photo: 'media/laughter.webp', alt: 'The couple laughing together in the hills', caption: 'The way you make me laugh' }
  ],
  venue: {
    heading: 'The venue', name: 'The Tea Estate', address: 'Coonoor, Tamil Nadu',
    note: 'All four gatherings are here. Bring a shawl for the cool evenings.',
    maps: 'Coonoor, Tamil Nadu', image: 'media/estate.webp'
  },
  rsvp: {
    eyebrow: 'RSVP', title: 'Coming along?', maxGuests: 6,
    accept: 'Joyfully accept', decline: 'Regretfully decline',
    yes: 'We’ll see you in the hills!', no: 'We’ll miss you. Thank you for sending your love.',
    endpoint: '', // Empty keeps demo replies on this device.
    turnstileSiteKey: '0x4AAAAAAGC43kqgWQOCSh1z'
  },
  closing: { heading: 'Thank You', text: 'Every journey that brought us here had a little of you in it.', signOff: 'With love' },
  film: { openAt: 6.4, writeAt: 6.65, ambience: 'media/railway.mp3' },
  music: { src: 'media/titli.mp3', startAt: 0 }
};
