// All business details live here. Change a value once and it updates everywhere on the site.
export const site = {
  name: 'Sandheere Fashion',
  legalName: 'Syed Pir Muhammad Trading LLC',
  url: 'https://sandheerefashion.com',
  description:
    'Somali dirac, gorgorad and garbasaar from Souk Somali in Deira, Dubai, since 2003. Visit the shop or order on WhatsApp. Wholesale shipping to Africa, the Gulf, Europe and North America.',
  founded: 2003,
  founder: 'Syed Pir Muhammad',
  // The person customers and wholesale buyers reach through the website.
  contact: { name: 'Muhammad Zahid', role: 'Client & Wholesale Contact' },

  phone: '+971521186492',
  phoneDisplay: '+971 52 118 6492',
  whatsapp: '971521186492', // digits only, with country code

  address: {
    shop: 'Shop 56, Souk Somali',
    area: 'Al Ras, Deira',
    city: 'Dubai',
    country: 'United Arab Emirates',
    countryCode: 'AE',
  },
  geo: { lat: 25.270198, lng: 55.297487 },
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=25.270198%2C55.297487',
  nearestMetro: 'Al Ras (Green Line)',

  hours: { label: 'Every day, 10 AM to 11 PM', opens: '10:00', closes: '23:00' },

  social: {
    tiktok: 'https://www.tiktok.com/@sandheerefashion',
  },

  wholesale: {
    moq: 10,
    mixDesigns: true,
    packing: 'Cartons',
    countries: [
      'Ethiopia', 'Kenya', 'Somalia', 'Tanzania', 'Burundi', 'Mali', 'Senegal',
      'Saudi Arabia', 'United Kingdom', 'Europe', 'United States', 'Canada', 'Australia',
    ],
  },
} as const;

export function whatsappLink(message: string): string {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const nav = [
  { href: '/collections/', label: 'Collections' },
  { href: '/wholesale/', label: 'Wholesale' },
  { href: '/about/', label: 'Our story' },
  { href: '/visit/', label: 'Visit the shop' },
  { href: '/faq/', label: 'FAQ' },
];
