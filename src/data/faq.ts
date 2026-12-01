// Questions and answers for the FAQ page. Edit the text here.
import { site } from './site';

export const faq: { q: string; a: string }[] = [
  {
    q: 'How do I order?',
    a: `Send us the design code or a screenshot on WhatsApp at ${site.phoneDisplay}. We confirm the price and availability, then you collect from the shop or we ship it to you.`,
  },
  {
    q: 'Do you deliver inside the UAE?',
    a: 'We do not offer home delivery inside the UAE at the moment. Customers in the UAE are welcome to visit the shop in Souk Somali, Deira.',
  },
  {
    q: 'Do you ship abroad?',
    a: `Yes. We ship by cargo. Air cargo takes about ${site.wholesale.air}, and sea cargo about ${site.wholesale.sea}. Shipping single pieces costs more per piece than wholesale orders, so ask us for a quote first.`,
  },
  {
    q: 'How do I pay?',
    a: 'In the shop, pay in person. For orders shipped abroad, pay by money transfer (hawala). Wholesale orders need a deposit first and the balance when the order is ready to ship.',
  },
  {
    q: 'What sizes do you have?',
    a: 'Our dirac are free size.',
  },
  {
    q: 'Can I buy the dirac, gorgorad and garbasaar together?',
    a: 'Yes. Buy a full set, or any piece on its own. Just tell us what you need.',
  },
  {
    q: 'Do you take custom or tailored orders?',
    a: 'Yes. Tell us the colour, design or tailoring you want, and we will tell you the price and how long it takes.',
  },
  {
    q: 'Can I return or exchange a dirac?',
    a: 'Yes, within the first week after you receive it. Message us on WhatsApp before sending anything back.',
  },
  {
    q: 'What is the minimum wholesale order?',
    a: `${site.wholesale.moq} pieces, and you can mix designs and colours. Prices go down as your quantity goes up.`,
  },
  {
    q: 'Can I see wholesale prices on the website?',
    a: 'We share wholesale prices directly with buyers. Message us on WhatsApp and we will send you the price list and our catalogue.',
  },
  {
    q: 'How often do you get new designs?',
    a: 'New prints arrive twice a week. Follow us on TikTok @sandheerefashion to see them first.',
  },
];
