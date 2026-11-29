// Every name, date, place and photo on the site lives here.
// Still placeholders: some gallery photos.

export const content = {
  groom: {
    first: 'Fawwad',
    full: 'Raja Fawwad Ismail Saqib',
    parents: 'Son of Raja Muneeb Saqib',
    photo: 'photos/groom.webp',
    photoAlt: 'Illustrated portrait of Raja Fawwad Ismail Saqib',
  },
  bride: {
    first: 'Amna',
    full: 'Amna Sohail',
    parents: 'Daughter of Qazi Sohail Ahmed',
    photo: 'photos/bride.webp',
    photoAlt: 'Illustrated portrait of Amna Sohail',
  },
  hashtag: '#FawwadWedsAmna',
  mainEvent: 'nikah', // the scratch card and the countdown use this event

  // Up to 6 photos for the gallery (paths inside public/)
  gallery: ['ref/muslim-gellery-1.webp', 'ref/muslim-gellery-2.webp', 'photos/groom.webp', 'photos/bride.webp', 'ref/muslim-gellery-3.webp'],

  // The weekday is worked out from the date. An event without lat/lng shows no map pin or directions button.
  // `maps` (optional) is the venue's own Google Maps link; otherwise the button searches Google Maps for the venue name.
  events: [
    {
      id: 'nikah',
      name: 'Nikah',
      line: 'The Nikah ceremony',
      date: '2026-12-12', // the card said 2027, but Saturday 12 Dec is 2026 (confirmed)
      start: '16:00',
      hours: 2,
      venue: 'NE 659, Dhoke Farman Ali',
      address: 'Chaklala Road, Rawalpindi',
      lat: 33.6105, // Dhoke Farman Ali area; replace with the house's exact pin from Google Maps
      lng: 73.0763,
    },
    {
      id: 'barat',
      name: 'Barat',
      line: 'The baraat, dinner and the rukhsati',
      date: '2026-12-19',
      start: '20:00',
      hours: 4,
      venue: 'Bukhara Royale Marquee',
      address: 'Main Expressway, Islamabad',
      lat: 33.5864137,
      lng: 73.1477471,
      maps: 'https://goo.gl/maps/Y9xD9j7k5ixdhFve7', // the marquee's own Google Maps link
    },
    {
      id: 'walima',
      name: 'Walima',
      line: 'Dinner hosted by the groom’s family',
      date: '2026-12-20',
      start: '19:30',
      hours: 3,
      venue: 'Marigold Marquee',
      address: 'GT Road, near Bahria Town, Rawalpindi',
      lat: 33.5283287,
      lng: 73.1328018,
    },
  ],

  music: { src: 'music/song.mp3', title: 'Ishq Hai' },
}
