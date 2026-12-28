// Santa Barbara Marketing Co. booking calendar on the SBMC widget host.
const ORIGIN = 'https://link.sbmc.io';
const DEFAULT_CALENDAR_ID = 'uWQ1f6dLxRJidjeDn7Cx';
const LEGACY_CALENDAR_ID = 'Zzp5TRRTwptdDEdra1wZ';
const ACTIVE_BOOKING_URL = `${ORIGIN}/widget/booking/${DEFAULT_CALENDAR_ID}`;

function resolvedCalendarId(): string {
  const fromEnv = process.env.NEXT_PUBLIC_GHL_CALENDAR_ID?.trim();
  if (!fromEnv || fromEnv === LEGACY_CALENDAR_ID) return DEFAULT_CALENDAR_ID;
  return fromEnv;
}

function resolvedSchedulingUrl(): string {
  const fromEnv = process.env.NEXT_PUBLIC_GHL_BOOKING_URL?.trim();
  if (!fromEnv) return ACTIVE_BOOKING_URL;
  try {
    if (new URL(fromEnv).hostname === 'link.sbmc.io') return fromEnv;
  } catch {
    return ACTIVE_BOOKING_URL;
  }
  return ACTIVE_BOOKING_URL;
}

export const booking = {
  calendarId: resolvedCalendarId(),
  origin: ORIGIN,
  embedSrc: `${ORIGIN}/widget/booking/${resolvedCalendarId()}`,
  schedulingUrl: resolvedSchedulingUrl(),
  scriptSrc: `${ORIGIN}/js/form_embed.js`,
} as const;
