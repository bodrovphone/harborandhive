// Everything that ties this site to OhMyDesk lives in this one file.
// A real space copies the site, changes these values, and is done.

export const OHMYDESK = {
  // The script that puts OhMyDesk booking on any website.
  sdk: 'https://ohmydesk.app/embed/v1.js',
  // The space's slug in OhMyDesk (the part after /book/ in the booking link).
  org: 'harbor-hive-coworking',
  // Member portal: members sign in here to see bookings, invoices and plans.
  portal: 'https://ohmydesk.app/portal/login',
  // Full booking page, for a plain link (emails, Google Maps, Instagram bio).
  bookingPage: 'https://ohmydesk.app/book/harbor-hive-coworking',
  // Brand color passed to the embed, so the booking flow matches the site.
  accent: '#d99a1e',
};

// Meeting rooms and private offices.
// `id` is the OhMyDesk id (Booking page → Share & embed → What to embed → a room or an office).
// While `id` is empty, the button opens the full booking page and the guest picks the room there.
export const ROOMS: { name: string; seats: number; blurb: string; id: string }[] = [
  { name: 'The Boardroom', seats: 8, blurb: 'Big table, big screen, room for the whole team.', id: '' },
  { name: 'Quiet Room', seats: 0, blurb: 'Small and calm. Good for calls and 1:1s.', id: '' },
];

export const OFFICES: { name: string; size: string; blurb: string; id: string }[] = [
  { name: 'Lighthouse office', size: '2 to 3 people', blurb: 'Window office with a lockable door.', id: '' },
  { name: 'Dock office', size: '4 to 6 people', blurb: 'A home base for a small team.', id: '' },
];

// Fictional. This space does not exist.
export const SPACE = {
  name: 'Harbor & Hive Coworking',
  short: 'Harbor & Hive',
  city: 'Port City',
  address: '1 Example Quay, Port City (fictional address)',
  hours: 'Opening hours: see the booking calendar',
};
