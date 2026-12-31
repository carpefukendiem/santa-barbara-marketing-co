export function isDiscardedLeadResponse(payload: unknown): boolean {
  if (!payload || typeof payload !== 'object') return false;
  return (payload as { discarded?: unknown }).discarded === true;
}

export function shouldTrackLeadConversion(payload: unknown): boolean {
  return !isDiscardedLeadResponse(payload);
}
