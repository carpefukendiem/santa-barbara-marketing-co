// Active SBMC Discovery Call calendar on the branded booking host.
const ORIGIN = 'https://link.sbmc.io';
const DEFAULT_CALENDAR_ID = 'uWQ1f6dLxRJidjeDn7Cx';
const DEFAULT_EMBED_PATH = `/widget/booking/${DEFAULT_CALENDAR_ID}`;

export const booking = {
  calendarId: process.env.NEXT_PUBLIC_GHL_CALENDAR_ID || DEFAULT_CALENDAR_ID,
  origin: ORIGIN,
  embedSrc: `${ORIGIN}/widget/booking/${process.env.NEXT_PUBLIC_GHL_CALENDAR_ID || DEFAULT_CALENDAR_ID}`,
  schedulingUrl:
    process.env.NEXT_PUBLIC_GHL_BOOKING_URL || `${ORIGIN}${DEFAULT_EMBED_PATH}`,
  scriptSrc: `${ORIGIN}/js/form_embed.js`,
} as const;
