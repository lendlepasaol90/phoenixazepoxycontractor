// Central business details — every page, schema block and form reads from
// this file.
export const site = {
  // Business name used in the header, page titles and copy.
  name: 'Phoenix Epoxy Flooring Contractor',
  // Same name, as used on business listings (Google Business Profile,
  // directories). Keep identical to `name`.
  // Shown with the address and used as the LocalBusiness schema name so the
  // name / address / phone match those listings exactly.
  listingName: 'Phoenix Epoxy Flooring Contractor',
  shortName: 'Phoenix Epoxy Flooring',
  domain: 'https://phoenixazepoxycontractor.com',
  locale: 'en_US',
  city: 'Phoenix',
  region: 'AZ',
  category: 'Flooring Contractor',
  owner: 'Chance Arnold',

  description:
    'Phoenix Epoxy Flooring Contractor transforms ordinary concrete into attractive, durable flooring for homes and businesses throughout Phoenix and the surrounding Valley. We specialize in garage epoxy flooring, metallic epoxy, decorative flake flooring, polyaspartic coatings, polyurea coatings, and commercial and industrial flooring systems. Our preparation-first approach includes diamond grinding, concrete crack repair, and coating selection tailored to Arizona\u2019s extreme heat and demanding conditions. From residential garages and outdoor patios to retail showrooms, automotive shops, and warehouses, we deliver customized flooring solutions that enhance appearance, simplify maintenance, and protect concrete surfaces.',

  keywords: [
    'Phoenix Epoxy Flooring',
    'Epoxy flooring contractor in Phoenix, AZ',
    'Phoenix Epoxy Flooring Contractor',
    'Epoxy Flooring company in Phoenix, AZ',
    'Phoenix Epoxy Flooring Company',
  ],

  phone: {
    display: '(520) 317-6765',
    href: 'tel:+15203176765',
    e164: '+15203176765',
    isPlaceholder: false,
  },
  email: {
    display: 'info@phoenixazepoxycontractor.com',
    href: 'mailto:info@phoenixazepoxycontractor.com',
    isPlaceholder: false,
  },

  // Short form for the footer, long form for the contact page, structured
  // form for the schema. Keep all three in step.
  hours: 'Mon\u2013Sat 7am\u20136pm \u00b7 Sun closed',
  hoursTable: [
    ['Monday', '7am \u2013 6pm'],
    ['Tuesday', '7am \u2013 6pm'],
    ['Wednesday', '7am \u2013 6pm'],
    ['Thursday', '7am \u2013 6pm'],
    ['Friday', '7am \u2013 6pm'],
    ['Saturday', '7am \u2013 6pm'],
    ['Sunday', 'Closed'],
  ],
  openingHours: {
    days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    opens: '07:00',
    closes: '18:00',
  },

  address: {
    street: '4833 E Washington St #155',
    city: 'Phoenix',
    region: 'AZ',
    postalCode: '85034',
    country: 'US',
  },

  // Add profile URLs here (Facebook, Instagram, Google Business Profile…).
  // They are added to the schema as sameAs once present.
  social: [],

  mapEmbed: 'https://www.google.com/maps?q=4833+E+Washington+St+%23155,+Phoenix,+AZ+85034&z=14&output=embed',
  ogImage: '/images/garage-flake-gym-1600.webp',
};

export const projectTypes = [
  'Garage floor',
  'Residential interior floor',
  'Metallic epoxy floor',
  'Decorative flake floor',
  'Polyaspartic coating',
  'Polyurea coating',
  'Patio or outdoor concrete',
  'Commercial space',
  'Industrial or warehouse floor',
  'Concrete grinding or repair',
  'Not sure yet',
];

export const areas = [
  { name: 'Phoenix', slug: 'phoenix' },
  { name: 'Scottsdale', slug: 'scottsdale' },
  { name: 'Tempe', slug: 'tempe' },
  { name: 'Mesa', slug: 'mesa' },
  { name: 'Chandler', slug: 'chandler' },
  { name: 'Gilbert', slug: 'gilbert' },
  { name: 'Glendale', slug: 'glendale' },
  { name: 'Peoria', slug: 'peoria' },
  { name: 'Paradise Valley', slug: 'paradise-valley' },
  { name: 'Avondale', slug: 'avondale' },
  { name: 'Goodyear', slug: 'goodyear' },
  { name: 'Surprise', slug: 'surprise' },
  { name: 'Fountain Hills', slug: 'fountain-hills' },
  { name: 'Queen Creek', slug: 'queen-creek' },
  { name: 'Apache Junction', slug: 'apache-junction' },
];
