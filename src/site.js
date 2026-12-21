import { headshot } from '../data/photos.js';

// Everything about Deva lives here. Edit this one file to update contact info site-wide.
export const site = {
  agent: {
    name: 'Deva Kane',
    fullName: 'Mandara "Deva" Kane',
    title: 'Realtor',
    tagline: 'Born and raised in Santa Cruz',
    brokerage: 'Coldwell Banker Realty',
    office: 'Coldwell Banker Realty, Santa Cruz',
    license: '02218487',
    phone: '(831) 706-1551',
    phoneHref: 'tel:+18317061551',
    officePhone: '(831) 469-8000',
    officePhoneHref: 'tel:+18314698000',
    email: 'deva.kane@cbrealty.com',
    // Shown under his title in the bio
    alsoKnownFor: 'Entrepreneur and local business owner',
    // Drop a portrait at /public/images/deva.jpg and set this to '/images/deva.jpg'
    portrait: headshot,
  },
  // Deva's bio, in his own words. The first paragraph also appears in Meet Deva on the home page.
  bio: [
    'I was born and raised in Santa Cruz and have called it home for more than 30 years. I\u2019m a Realtor with Coldwell Banker Realty, and when I\u2019m not working, you\u2019ll find me in the water or out on the trails. I\u2019ve been featured on the cover of Santa Cruz Waves, and I\u2019m one of the newest partners in Woodhouse Blending & Brewing, a local gathering place for beer, music and art.',
    'I love helping people find their place here. If you\u2019re buying, I\u2019ll help you get to know the neighborhoods and picture what daily life would really look like, from your commute to how quickly you can get to the beach or the trailhead. If you\u2019re selling, I\u2019ll help you decide what to do before listing, how to price your home and how to weigh the offers that come in.',
    'Whether you\u2019re buying your first home, moving within Santa Cruz County or selling a home you\u2019ve loved for years, you can count on candid advice, clear communication and steady support from our first conversation through closing.',
  ],

  // Deva's business outside real estate
  business: {
    name: 'Woodhouse Blending & Brewing',
    role: 'Partner',
    url: 'https://woodhousebrews.com',
    blurb: 'one of the newest partners in Woodhouse Blending & Brewing, the Santa Cruz craft brewery and event venue',
  },

  social: {
    facebook: '',
    instagram: '',
    linkedin: '',
  },
  // Brokerage pages linked from the About menu. Confirm these with Coldwell Banker before launch.
  brokerage: {
    about: 'https://www.coldwellbanker.com',
    luxury: 'https://www.coldwellbankerluxury.com',
  },
  // Mirrors the "Sample Mortgage Rates" table on Deva's current site. Update these by hand,
  // or wire them to a rates feed later. They are always shown as samples, never as offers.
  sampleRates: {
    asOf: '2026-11-22',
    rows: [
      { label: '30-year fixed', rate: 7.5, term: 30 },
      { label: '15-year fixed', rate: 7.04, term: 15 },
    ],
  },
  usefulLinks: [
    { label: 'About Coldwell Banker', href: 'https://www.coldwellbanker.com' },
    { label: 'Coldwell Banker Global Luxury', href: 'https://www.coldwellbankerluxury.com' },
    { label: 'California DRE license lookup', href: 'https://www.dre.ca.gov' },
  ],
  // Optional YouTube video ID for the "Featured video" tile. Leave empty to hide the tile.
  featuredVideo: '',
  // The Coldwell Banker home search shown inside the site when someone searches.
  // IMPORTANT: this lives on Deva's current Coldwell Banker agent site. If the
  // buyandsellsantacruz.com domain is moved to this new site, ask Coldwell Banker
  // for the agent site's other address (or an IDX search link) and paste it here.
  idx: {
    url: 'https://buyandsellsantacruz.com/search/#!/defaultsearch:true',
    // Optional: a search link where {q} is replaced by what the visitor typed,
    // e.g. 'https://example.com/search?location={q}'. Leave empty if there isn't one.
    queryUrl: '',
  },
};
