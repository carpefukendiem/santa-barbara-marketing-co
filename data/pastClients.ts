/**
 * Named clients approved for the public strip. Each name links to /work.
 */
export type PastClient = {
  name: string
  /** Existing /work/<slug> when a work page exists. */
  workSlug: string | null
}

export const pastClients: PastClient[] = [
  { name: 'Enso MMA', workSlug: 'enso-mma' },
  { name: '101 Jiu Jitsu & Kickboxing', workSlug: '101-jiu-jitsu-kickboxing' },
  { name: 'Donahue Inspection', workSlug: 'donahue-inspection' },
  { name: "Fred's Upholstery", workSlug: 'freds-upholstery' },
  { name: 'Mission Sanitation', workSlug: 'mission-sanitation' },
  { name: 'Montecito Electric', workSlug: 'montecito-electric' },
  { name: 'Junk Dogs', workSlug: 'junk-dogs' },
  { name: 'Royal Latin Dance Cup', workSlug: 'royal-latin-dance-cup' },
  { name: 'Glow Installations', workSlug: 'glow-installations' },
  { name: 'Eagle Demolition', workSlug: 'eagle-demolition' },
  { name: 'Mastercraft Motors', workSlug: 'mastercraft-motors' },
  { name: 'The Tint Factory', workSlug: 'the-tint-factory' },
  { name: "Happy's Collision Center", workSlug: 'happys-collision-center' },
  { name: 'Bright Delivery and Install', workSlug: 'bright-delivery-and-install' },
  { name: 'Paragon Jiu Jitsu', workSlug: 'paragon-jiu-jitsu' },
  { name: 'Montecito Executive', workSlug: 'montecito-executive' },
]
