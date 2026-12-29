import type { AiWave2PhotoSlotId } from './types'

export type Wave2Photo = {
  src: string
  alt: string
  width: number
  height: number
}

export type Wave2PhotoSet = Record<AiWave2PhotoSlotId, Wave2Photo>

export const WAVE2_PHOTOS = {
  'ai-receptionist-home-services': {
    hero: {
      src: '/images/ai-wave2/ai-receptionist-home-services/hero.webp',
      alt: 'Plumber in work gloves tightening a pipe fitting with a wrench beneath exposed floor joists',
      width: 1800,
      height: 1200,
    },
    'body-1': {
      src: '/images/ai-wave2/ai-receptionist-home-services/body-1.webp',
      alt: 'Outdoor air conditioning condenser mounted on a bracket against a house wall',
      width: 1600,
      height: 1067,
    },
    'body-2': {
      src: '/images/ai-wave2/ai-receptionist-home-services/body-2.webp',
      alt: "Plumber's hands fitting a brass valve onto metal pipes above foil insulation",
      width: 1600,
      height: 1067,
    },
    'body-3': {
      src: '/images/ai-wave2/ai-receptionist-home-services/body-3.webp',
      alt: 'Electrician using a screwdriver inside an open electrical breaker panel',
      width: 1600,
      height: 1200,
    },
    'body-4': {
      src: '/images/ai-wave2/ai-receptionist-home-services/body-4.webp',
      alt: 'Technician checking a radiator and heating pipe beside a window',
      width: 1200,
      height: 1500,
    },
    'body-5': {
      src: '/images/ai-wave2/ai-receptionist-home-services/body-5.webp',
      alt: 'Technician reading manifold gauges while servicing an air conditioning unit',
      width: 1200,
      height: 1530,
    },
  },
  'ai-dental-med-spa': {
    hero: {
      src: '/images/ai-wave2/ai-dental-med-spa/hero.webp',
      alt: 'Front desk coordinator standing at a bright reception counter with a tablet',
      width: 1800,
      height: 1200,
    },
    'body-1': {
      src: '/images/ai-wave2/ai-dental-med-spa/body-1.webp',
      alt: 'Bright, open waiting lounge with orange seating and a styling area beyond',
      width: 1600,
      height: 1068,
    },
    'body-2': {
      src: '/images/ai-wave2/ai-dental-med-spa/body-2.webp',
      alt: 'Modern dental office reception desk with dark tile front and a staff member behind it',
      width: 1600,
      height: 1067,
    },
    'body-3': {
      src: '/images/ai-wave2/ai-dental-med-spa/body-3.webp',
      alt: 'Calm clinic lobby with a curved reception desk and soft ceiling lighting',
      width: 1200,
      height: 1404,
    },
    'body-4': {
      src: '/images/ai-wave2/ai-dental-med-spa/body-4.webp',
      alt: 'Quiet waiting area with a curved white reception counter, plants, and a round mirror',
      width: 1600,
      height: 1095,
    },
    'body-5': {
      src: '/images/ai-wave2/ai-dental-med-spa/body-5.webp',
      alt: 'Front desk staff member helping a client at a reception counter with a card terminal',
      width: 1600,
      height: 1067,
    },
  },
  'ai-law-firm-intake': {
    hero: {
      src: '/images/ai-wave2/ai-law-firm-intake/hero.webp',
      alt: 'Attorney seated at a desk in a calm office with bookshelves, plants, and pendant lights',
      width: 1800,
      height: 1201,
    },
    'body-1': {
      src: '/images/ai-wave2/ai-law-firm-intake/body-1.webp',
      alt: 'Two professionals talking across a wooden office table with a folder and phone',
      width: 1600,
      height: 1067,
    },
    'body-2': {
      src: '/images/ai-wave2/ai-law-firm-intake/body-2.webp',
      alt: 'Woman working on a laptop at a small table beside a bright window',
      width: 1200,
      height: 1440,
    },
    'body-3': {
      src: '/images/ai-wave2/ai-law-firm-intake/body-3.webp',
      alt: 'Staff member on the phone at a desk with a laptop in a plant-lined office',
      width: 1600,
      height: 1068,
    },
    'body-4': {
      src: '/images/ai-wave2/ai-law-firm-intake/body-4.webp',
      alt: 'Quiet executive office with a wood desk, bookshelves, and soft seating',
      width: 1600,
      height: 1143,
    },
    'body-5': {
      src: '/images/ai-wave2/ai-law-firm-intake/body-5.webp',
      alt: 'Attorney in a gray blazer and glasses talking with two clients holding folders in a wood-paneled office with bookshelves',
      width: 1600,
      height: 1067,
    },
  },
  'ai-auto-repair-shops': {
    hero: {
      src: '/images/ai-wave2/ai-auto-repair-shops/hero.webp',
      alt: 'Technician standing beside a white SUV raised on a lift in a bright repair shop',
      width: 1800,
      height: 1012,
    },
    'body-1': {
      src: '/images/ai-wave2/ai-auto-repair-shops/body-1.webp',
      alt: 'Technician in blue coveralls choosing a hand tool at a shop workbench, with a car hood in the foreground',
      width: 1200,
      height: 1800,
    },
    'body-2': {
      src: '/images/ai-wave2/ai-auto-repair-shops/body-2.webp',
      alt: 'Mechanic working beneath a vehicle raised in the shop',
      width: 1600,
      height: 1067,
    },
    'body-3': {
      src: '/images/ai-wave2/ai-auto-repair-shops/body-3.webp',
      alt: "Technician's gloved hands working on an engine cylinder head on a workbench",
      width: 1600,
      height: 900,
    },
    'body-4': {
      src: '/images/ai-wave2/ai-auto-repair-shops/body-4.webp',
      alt: 'Two body technicians masking and preparing a stripped car for paint in a collision booth',
      width: 1600,
      height: 1200,
    },
    'body-5': {
      src: '/images/ai-wave2/ai-auto-repair-shops/body-5.webp',
      alt: 'Painter in protective suit and respirator spraying a body panel in a paint booth',
      width: 1200,
      height: 1620,
    },
  },
  'ventura-ai-automation': {
    hero: {
      src: '/images/ai-wave2/ventura-ai-automation/hero.webp',
      alt: 'People walking and fishing along the wooden Ventura Pier with the hills of Ventura behind',
      width: 1800,
      height: 1192,
    },
    'body-1': {
      src: '/images/ai-wave2/ventura-ai-automation/body-1.webp',
      alt: 'Historic Bank of Italy building with arched windows and a palm tree on a downtown Ventura street',
      width: 1600,
      height: 1200,
    },
    'body-2': {
      src: '/images/ai-wave2/ventura-ai-automation/body-2.webp',
      alt: 'View back along the Ventura Pier toward the beach and hills from the end of the pier',
      width: 1600,
      height: 1200,
    },
    'body-3': {
      src: '/images/ai-wave2/ventura-ai-automation/body-3.webp',
      alt: 'Sailboats moored along the docks at Ventura Harbor',
      width: 1600,
      height: 1200,
    },
    'body-4': {
      src: '/images/ai-wave2/ventura-ai-automation/body-4.webp',
      alt: 'Palm-lined Ventura street with storefronts and low buildings under a clear sky',
      width: 1600,
      height: 1200,
    },
    'body-5': {
      src: '/images/ai-wave2/ventura-ai-automation/body-5.webp',
      alt: 'Small business owner in an apron talking on the phone outside a shop',
      width: 1600,
      height: 1068,
    },
  },
} as const satisfies Record<string, Wave2PhotoSet>

export type Wave2PhotoSlug = keyof typeof WAVE2_PHOTOS

export function wave2Photos(slug: string): Wave2PhotoSet | undefined {
  if (slug in WAVE2_PHOTOS) {
    return WAVE2_PHOTOS[slug as Wave2PhotoSlug]
  }
  return undefined
}

export const LAW_BODY5_CREDIT = 'Photo: August de Richelieu, Pexels, Lawyers in an Office.'

export const VENTURA_PHOTO_CREDIT =
  'Ventura photos: Tuxyso, Cbl62, Mountain Mike Johans, Ken Lund via Wikimedia Commons, CC BY / CC BY-SA. Tuxyso, CC BY-SA 3.0. Cbl62, CC BY-SA 4.0. Mountain Mike Johans (Panoramio), CC BY 3.0. Ken Lund, CC BY-SA 2.0.'
