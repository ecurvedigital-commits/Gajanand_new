// Single source of truth for the whole site: contact info, rooms, FAQs, facilities.
// Prices / phone numbers are taken from the current live homepage - confirm before launch.

export const SITE = {
  url: 'https://omkashwarhotel.com',
  name: 'Shri Gajanan Maharaj Sansthan Bhakt Niwas',
  short: 'Bhakt Niwas Omkareshwar',
  // Primary keyword / brand used in titles and schema.
  brand: 'Shri Gajanan Maharaj Sansthan Omkareshwar',
  keywords:
    'Shri Gajanan Maharaj Sansthan Omkareshwar, Gajanan Maharaj Sansthan Omkareshwar, Shri Gajanan Maharaj Sansthan Bhakt Niwas, Gajanan Maharaj Sansthan Bhakt Niwas Omkareshwar, Shri Gajanan Maharaj Sansthan Omkareshwar booking, Shri Gajanan Maharaj Sansthan Omkareshwar contact number, Shri Gajanan Maharaj Sansthan Omkareshwar room booking, Bhakt Niwas Omkareshwar, Bhakt Niwas Omkareshwar online booking, hotel in Omkareshwar, rooms in Omkareshwar, AC rooms in Omkareshwar, budget hotel in Omkareshwar, dharamshala in Omkareshwar, Omkareshwar Jyotirlinga stay, hotel near Omkareshwar temple, stay near Omkareshwar Jyotirlinga, Omkareshwar pilgrim stay, Omkareshwar Madhya Pradesh, Mamleshwar Road Omkareshwar',
  phone: '+917374012691',
  phoneDisplay: '+91 73740 12691',
  whatsapp: '917374012691',
  address: {
    street: 'Mamleshwar Rd, Brahmapuri',
    locality: 'Omkareshwar',
    region: 'Madhya Pradesh',
    postalCode: '450554',
    country: 'IN',
  },
  geo: { lat: 22.2464, lng: 76.1517 },
  mapEmbed:
    'https://www.google.com/maps?q=Mamleshwar+Rd+Omkareshwar+Madhya+Pradesh+450554&output=embed',
  mapLink:
    'https://www.google.com/maps/search/?api=1&query=Mamleshwar+Rd+Omkareshwar+Madhya+Pradesh+450554',
  ogImage: '/og-image.jpg',
  // Real walking distances. Fill these in (e.g. '10 min walk / 0.8 km') and they appear on the Home, Travel Guide and Hotel-near-temple pages.
  distances: { jyotirlinga: '', mamleshwar: '' },
  lastmod: '2026-12-19',
}

export const NAV = [
  { to: '/room/', label: 'Rooms' },
  { to: '/about-us/', label: 'About' },
  { to: '/omkareshwar-travel-guide/', label: 'Travel Guide' },
  { to: '/gallery/', label: 'Gallery' },
  { to: '/contact-us/', label: 'Contact' },
]

// slug, name, price (per room per night), image, short note, beds, ac
export const ROOMS = [
  {
    slug: 'single-bed-ac-room',
    cap: 2,
    name: 'Single Bed AC Room',
    price: 1550,
    img: '/img/single-ac.webp',
    w: 700,
    h: 526,
    note: 'AC · 1 bed',
    beds: 1,
    ac: true,
    sleeps: '1 to 2 guests',
    blurb:
      'A compact, quiet air-conditioned room for a solo pilgrim or a couple who want a clean bed and a hot shower after darshan.',
  },
  {
    slug: 'ac-room',
    cap: 3,
    name: 'AC Room (2 Bed)',
    price: 1950,
    img: '/img/ac-2bed.webp',
    w: 640,
    h: 480,
    note: 'AC · 2 beds',
    beds: 2,
    ac: true,
    sleeps: '2 to 3 guests',
    blurb:
      'Our most booked room: two comfortable beds, air-conditioning and an attached bathroom, ideal for small families.',
  },
  {
    slug: 'ac-room-style-b',
    cap: 3,
    name: 'AC Room (2 Bed, Style B)',
    price: 1950,
    img: '/img/ac-2bed-b.webp',
    w: 550,
    h: 330,
    note: 'AC · 2 beds',
    beds: 2,
    ac: true,
    sleeps: '2 to 3 guests',
    blurb:
      'The same two-bed AC comfort in a different layout, so you can choose the room that suits your group.',
  },
  {
    slug: 'dual-bed-room',
    cap: 3,
    name: 'Dual Bed Room',
    price: 1850,
    img: '/img/dual.webp',
    w: 399,
    h: 502,
    note: '2 beds',
    beds: 2,
    ac: false,
    sleeps: '2 to 3 guests',
    blurb:
      'A simple twin-bed room for guests who want an economical, clean stay close to the temple.',
  },
  {
    slug: 'deluxe-room',
    cap: 3,
    name: 'Deluxe Room',
    price: 2250,
    img: '/img/deluxe.webp',
    w: 700,
    h: 526,
    note: 'AC · double bed',
    beds: 1,
    ac: true,
    sleeps: '2 to 3 guests',
    blurb:
      'More space and a double bed in an air-conditioned room, a good fit for couples and elders who like extra comfort.',
  },
  {
    slug: 'super-deluxe-room',
    cap: 5,
    name: 'Super Deluxe Room (4 Bed)',
    price: 2550,
    img: '/img/super-deluxe.webp',
    w: 700,
    h: 526,
    note: 'AC · 4 beds',
    beds: 4,
    ac: true,
    sleeps: '4 to 5 guests',
    blurb:
      'A roomy four-bed AC room so the whole family can stay together under one roof.',
  },
  {
    slug: 'ac-room-4-bed',
    cap: 5,
    name: 'AC Room (4 Bed, Style B)',
    price: 2550,
    img: '/img/ac-4bed-b.webp',
    w: 631,
    h: 472,
    note: 'AC · 4 beds',
    beds: 4,
    ac: true,
    sleeps: '4 to 5 guests',
    blurb:
      'Four beds, air-conditioning and an attached bathroom, an easy choice for a group of friends or relatives.',
  },
  {
    slug: 'family-room',
    cap: 8,
    name: 'Family Room',
    price: 3150,
    img: '/img/family.webp',
    w: 500,
    h: 320,
    note: 'For large groups',
    beds: 5,
    ac: true,
    sleeps: 'Large families and groups',
    blurb:
      'Our largest room, made for big families and small pilgrim groups travelling together.',
  },
]

export const ROOM_FEATURES = [
  'Attached bathroom with hot and cold water',
  '24x7 check-in and check-out',
  'Free Wi-Fi in public areas',
  'Safe vehicle parking',
  'Power backup',
  '24-hour security',
]

export const FACILITIES = [
  { icon: '🕐', title: '24x7 check-in', text: 'Arriving on a late train or an early bus? We are open.' },
  { icon: '🚿', title: 'Attached bathrooms', text: 'Hot and cold water for your early morning snan.' },
  { icon: '❄️', title: 'AC and non-AC', text: 'Choose what suits the season and your budget.' },
  { icon: '🅿️', title: 'Vehicle parking', text: 'Safe parking if you drive from Indore or Ujjain.' },
  { icon: '🔌', title: 'Power backup', text: 'Fans, lights and AC stay on through outages.' },
  { icon: '📶', title: 'Free Wi-Fi', text: 'Available in public areas.' },
  { icon: '🛡️', title: '24-hour security', text: 'Rest easy with round-the-clock watch.' },
  { icon: '♿', title: 'Accessible', text: 'Wheelchair accessibility for elders and those who need it.' },
]

export const FAQS = [
  {
    q: 'How far is Omkareshwar from Indore?',
    a: 'Omkareshwar is roughly 80 km from Indore by road, usually a 2 to 3 hour drive.',
  },
  {
    q: 'Which is the nearest railway station to Omkareshwar?',
    a: 'Omkareshwar Road station at Mortakka, about 12 km away. Check current train services before you travel.',
  },
  {
    q: 'How do I reach Omkareshwar Jyotirlinga?',
    a: 'The temple is on Mandhata island in the Narmada. Pilgrims cross by footbridge or boat.',
  },
  {
    q: 'Is check-in available at any time?',
    a: 'Yes, we offer 24x7 check-in and check-out.',
  },
  {
    q: 'How do I book a room?',
    a: 'Fill the booking form and send it on WhatsApp. We confirm availability and the final tariff before you pay anything.',
  },
  {
    q: 'What is the starting price of a room?',
    a: 'Rooms start from ₹1,550 per night (single-bed AC room). Final tariff depends on the room and dates, and we confirm it on WhatsApp.',
  },
]

export const GALLERY = [
  { src: '/img/hero.webp', w: 1080, h: 812, alt: 'Bhakt Niwas stay near Omkareshwar Jyotirlinga', cat: 'Sansthan', caption: 'The Bhakt Niwas building, our home for pilgrims who come to Omkareshwar for darshan. Rooms, parking and 24x7 check-in are all on the premises.' },
  { src: '/img/about.webp', w: 640, h: 440, alt: 'Shri Gajanan Maharaj Sansthan premises', cat: 'Sansthan', caption: 'The Sansthan premises, a peaceful campus run in the spirit of Saint Gajanan Maharaj, with space to sit quietly after a long day of darshan.' },
  { src: '/img/temple.webp', w: 550, h: 316, alt: 'Sansthan temple at Omkareshwar', cat: 'Sansthan', caption: 'The Sansthan temple, where guests join bhajans and prayers and where the Sansthan marks festivals such as Prakatdin.' },
  { src: '/img/lake.webp', w: 900, h: 676, alt: 'Lake and temple at the Sansthan', cat: 'Surroundings', caption: 'The lake beside the temple on the Sansthan grounds, a calm spot for an evening walk with a boat resting on the water.' },
  { src: '/img/omkareshwar.webp', w: 900, h: 658, alt: 'Omkareshwar on the banks of the Narmada', cat: 'Surroundings', caption: 'Omkareshwar on the banks of the Narmada, with the river, the ghats and the island that holds the Jyotirlinga temple.' },
  { src: '/img/gallery/om1.webp', w: 1200, h: 900, alt: 'Omkareshwar temple town', cat: 'Surroundings', caption: 'The temple town of Omkareshwar, busy with pilgrims, shops selling prasad and the sound of bells from morning to night.' },
  { src: '/img/gallery/omkeshwar1.webp', w: 1080, h: 789, alt: 'Omkareshwar pilgrimage view', cat: 'Surroundings', caption: 'A view of the pilgrimage area at Omkareshwar, where thousands of devotees arrive each week to bathe in the Narmada and visit the Jyotirlinga.' },
  { src: '/img/gallery/omkeshwar2.webp', w: 1360, h: 1020, alt: 'Narmada river at Omkareshwar', cat: 'Surroundings', caption: 'The Narmada river at Omkareshwar, wide and slow here, which pilgrims cross by footbridge or boat to reach the island.' },
  ...ROOMS.map((r) => ({ src: r.img, w: r.w, h: r.h, alt: `${r.name} at Bhakt Niwas, Omkareshwar`, cat: 'Rooms', caption: `${r.name}, ${r.sleeps.toLowerCase()}, from ₹${r.price.toLocaleString('en-IN')} per night. ${r.blurb}` })),
]

// cap = approximate guests per room, used only to suggest how many rooms a group needs.
export const money = (n) => '₹' + n.toLocaleString('en-IN')
export const waLink = (text) =>
  `https://wa.me/${SITE.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ''}`

export const TRUST = [
  { icon: '🔒', title: 'Pay only after confirmation', text: 'No online payment on this site. We confirm first.' },
  { icon: '🕐', title: '24x7 check-in', text: 'Late train or early bus, we are open.' },
  { icon: '🙏', title: 'Run by the Sansthan', text: 'Direct booking, no middlemen or hidden fees.' },
  { icon: 'wa', title: 'Book on WhatsApp', text: 'Send your plan in one tap and get a reply there.' },
]

export const YATRA = [
  { icon: '🚆', title: 'Arrive at any hour', text: 'Check in at 2 am or 2 pm. Our desk is open 24x7.' },
  { icon: '🚿', title: 'Freshen up', text: 'Hot water and a clean bed after the road.' },
  { icon: '🛕', title: 'Darshan', text: 'Cross to Mandhata island by footbridge or boat for Omkareshwar, then visit Mamleshwar.' },
  { icon: '🥾', title: 'Narmada parikrama', text: 'About 7 km around the island. Start early and carry water.' },
  { icon: '🌙', title: 'Rest peacefully', text: 'Return to a quiet room with power backup and 24-hour security.' },
]

// Full-screen hero carousel. Images are generated by `npm run images` (see scripts/images.mjs).
export const SLIDES = [
  { id: 'temple', alt: 'Shri Gajanan Maharaj Sansthan temple under a clear blue sky, Omkareshwar', title: 'The Sansthan temple', sub: 'A calm place of prayer beside the Narmada', cta: 'About the Sansthan', to: '/about-us/', pos: '50% 60%' },
  { id: 'lake', alt: 'Lake with a boat and the temple on the hill at the Sansthan, Omkareshwar', title: 'Lakeside serenity', sub: 'Quiet gardens and water, steps from your room', cta: 'See the gallery', to: '/gallery/', pos: '50% 55%' },
  { id: 'ghats', alt: 'Omkareshwar ghats and boats on the Narmada river', title: 'Omkareshwar and the Narmada', sub: 'Ghats, boats and the Jyotirlinga island close by', cta: 'Travel guide', to: '/omkareshwar-travel-guide/', pos: '50% 50%' },
  { id: 'room-orange', alt: 'Clean AC room with two double beds at Bhakt Niwas Omkareshwar', title: 'Rooms made for rest', sub: 'Clean AC rooms with attached bathrooms', cta: 'View rooms', to: '/room/', pos: '50% 55%' },
  { id: 'campus', alt: 'Palm-lined gardens and building of the Sansthan, Omkareshwar', title: 'Gardens and shaded paths', sub: 'Peaceful mornings before darshan', cta: 'Explore the premises', to: '/gallery/', pos: '50% 45%' },
  { id: 'room-red', alt: 'Spacious room with two large beds at Bhakt Niwas Omkareshwar', title: 'Comfort for the whole family', sub: 'Four-bed and family rooms for larger groups', cta: 'Family rooms', to: '/room/family-room/', pos: '50% 55%' },
  { id: 'temple-cloud', alt: 'White marble temple of the Sansthan with clouds, Omkareshwar', title: 'Marble, calm and devotion', sub: 'Bhajan, kirtan and quiet reflection', cta: 'About us', to: '/about-us/', pos: '50% 50%' },
]
export const slideSrc = (s, w) => `/img/slides/${s.id}-${w}.webp`
export const slideSet = (s) => `${slideSrc(s, 768)} 768w, ${slideSrc(s, 1280)} 1280w, ${slideSrc(s, 1920)} 1920w`

// Extra high-resolution photos appear in the gallery too.
GALLERY.unshift(
  ...SLIDES.map((s) => ({ src: slideSrc(s, 1280), w: 1280, h: 720, alt: s.alt, cat: s.id.startsWith('room') ? 'Rooms' : 'Surroundings', caption: `${s.title}. ${s.sub}. ${s.alt}.` })),
)
