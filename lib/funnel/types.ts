export const FUNNEL_EVENTS = [
  'page_view',
  'cta_click',
  'nav_click',
  'outbound_click',
  'tel_click',
  'mailto_click',
  'scroll_depth',
  'form_start',
  'form_step',
  'form_submit',
  'booking_click',
  'pricing_click',
  'checkout_click',
] as const

export type FunnelEventName = (typeof FUNNEL_EVENTS)[number]

export type DeviceClass = 'mobile' | 'tablet' | 'desktop' | ''

export type FunnelEventRow = {
  created_at: string
  session_id: string
  event: FunnelEventName
  path: string
  label: string
  destination: string
  ab_variant: '' | 'a' | 'b'
  utm_source: string
  utm_medium: string
  utm_campaign: string
  gclid: string
  device: DeviceClass
  form_name: string
  step_name: string
  step_index: number | null
  percent_scrolled: number | null
}

export const FUNNEL_STEPS: ReadonlyArray<{ event: FunnelEventName; label: string }> = [
  { event: 'page_view', label: 'Visit' },
  { event: 'cta_click', label: 'CTA click' },
  { event: 'form_start', label: 'Form start' },
  { event: 'form_step', label: 'Form step' },
  { event: 'form_submit', label: 'Form submit' },
]
