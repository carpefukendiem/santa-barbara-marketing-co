import type { DemoData } from './types';

const slug = 'qf-and-supplies' as const;

/**
 * External redesign (hosted on Vercel). Thumbnails live at
 * public/demos/qf-and-supplies/thumb-{desktop,mobile}.webp (1440x900 / 390x844).
 * Facts from qfandsupplies.com and the redesign preview; no invented claims.
 */
export const qfAndSuppliesDemo: DemoData = {
  slug,
  name: 'Quality Fabrics & Supplies',
  crmName: 'Quality Fabrics & Supplies',
  title: 'Quality Fabrics & Supplies · Upholstery supplies in Oxnard',
  description:
    'Homepage redesign concept for Quality Fabrics & Supplies, an upholstery supply shop at 648 Pacific Ave, Oxnard. Call (805) 385-3222.',
  listingDescription:
    'Homepage redesign concept for an upholstery supply shop.',
  category: 'Upholstery supplies',
  city: 'Oxnard, CA',
  statusNote: 'Concept. Placeholder logo.',
  externalUrl: 'https://qfandsupplies-redesign.vercel.app',
  address: '648 Pacific Ave, Oxnard, CA 93030',
  phone: '(805) 385-3222',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Quality+Fabrics+%26+Supplies%2C+648+Pacific+Ave%2C+Oxnard%2C+CA+93030',
  logo: null,
  showWarrantyLine: false,
  chromeLocale: 'en',
  hours: [
    {
      day: 'Mon',
      label: 'Monday',
      hours: '8 AM to 5 PM',
      hoursText: 'Mon 8 AM to 5 PM',
    },
    {
      day: 'Tue',
      label: 'Tuesday',
      hours: '8 AM to 5 PM',
      hoursText: 'Tue 8 AM to 5 PM',
    },
    {
      day: 'Wed',
      label: 'Wednesday',
      hours: '8 AM to 5 PM',
      hoursText: 'Wed 8 AM to 5 PM',
    },
    {
      day: 'Thu',
      label: 'Thursday',
      hours: '8 AM to 5 PM',
      hoursText: 'Thu 8 AM to 5 PM',
    },
    {
      day: 'Fri',
      label: 'Friday',
      hours: '8 AM to 5 PM',
      hoursText: 'Fri 8 AM to 5 PM',
    },
    {
      day: 'Sat',
      label: 'Saturday',
      hours: '10 AM to 1 PM',
      hoursText: 'Sat 10 AM to 1 PM',
    },
    {
      day: 'Sun',
      label: 'Sunday',
      hours: 'Closed',
      hoursText: 'Sun Closed',
      closed: true,
    },
  ],
};
