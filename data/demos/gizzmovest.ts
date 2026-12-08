import type { DemoData } from './types';

const slug = 'gizzmovest' as const;

/**
 * Self-hosted site at /demos/gizzmovest (public/demos-static/gizzmovest).
 * Mirrored from the gizzmovest-site worker, the same homepage as the
 * redesign that used to load from Vercel. Already a client, so the
 * preview claim bar is not shown. Thumbnails live at
 * public/demos/gizzmovest/thumb-{desktop,mobile}.webp (1440x900 / 390x844).
 */
export const gizzMoVestDemo: DemoData = {
  slug,
  name: 'GizzMoVest',
  crmName: 'GizzMoVest',
  title: 'GizzMoVest · Molded cases in Goleta',
  description:
    'Homepage redesign concept for GizzMoVest, a maker of molded cases, covers and holsters at 6483 Calle Real, Suite E, Goleta. Call (805) 617-3616.',
  listingDescription:
    'Homepage redesign concept for a molded case maker.',
  category: 'Molded cases',
  city: 'Goleta, CA',
  statusNote: 'Concept. Client logo is low resolution.',
  address: '6483 Calle Real, Suite E, Goleta, CA 93117',
  phone: '(805) 617-3616',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=GizzMoVest%2C+6483+Calle+Real%2C+Suite+E%2C+Goleta%2C+CA+93117',
  logo: null,
  showWarrantyLine: false,
  chromeLocale: 'en',
  hours: [
    {
      day: 'Mon',
      label: 'Monday',
      hours: '9 AM to 5 PM',
      hoursText: 'Mon 9 AM to 5 PM',
    },
    {
      day: 'Tue',
      label: 'Tuesday',
      hours: '9 AM to 5 PM',
      hoursText: 'Tue 9 AM to 5 PM',
    },
    {
      day: 'Wed',
      label: 'Wednesday',
      hours: '9 AM to 5 PM',
      hoursText: 'Wed 9 AM to 5 PM',
    },
    {
      day: 'Thu',
      label: 'Thursday',
      hours: '9 AM to 5 PM',
      hoursText: 'Thu 9 AM to 5 PM',
    },
    {
      day: 'Fri',
      label: 'Friday',
      hours: '9 AM to 5 PM',
      hoursText: 'Fri 9 AM to 5 PM',
    },
    {
      day: 'Sat',
      label: 'Saturday',
      hours: 'Closed',
      hoursText: 'Sat Closed',
      closed: true,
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
