export const LEAD_UNDELIVERED_MESSAGE =
  'Your message could not be delivered automatically. Please call (805) 307-7600 or email info@sbmc.io directly.';

export function crmConfigured(): boolean {
  return Boolean(
    process.env.GHL_PRIVATE_TOKEN?.trim() && process.env.GHL_LOCATION_ID?.trim(),
  );
}
