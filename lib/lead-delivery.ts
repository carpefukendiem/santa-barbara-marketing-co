export const FALLBACK_PHONE = '(805) 307-7600'

export const LEAD_DELIVERY_ERROR = `Could not send your request. Call or text ${FALLBACK_PHONE}.`

export type LeadFormType =
  | 'contact'
  | 'demo-claim'
  | 'launch-details'
  | 'gizzmovest-demo-questions'

export type LeadDeliveryResult = { ok: true } | { ok: false; error: string }
