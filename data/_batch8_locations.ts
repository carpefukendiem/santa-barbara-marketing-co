import type { Location } from './locations'
import { heroes } from './images'

const office =
  'The office is 10 E Yanonali St Ste 150, Santa Barbara, CA 93101. Phone (805) 307-7600. Email info@sbmc.io. Hours 24/7.'

const plan =
  'The Local Lead Plan is $297/mo or $2,970/yr. Cancel anytime with 30-day written notice.'

export const batch8Locations: Location[] = [
  {
    slug: 'ventura-digital-marketing',
    city: 'Ventura',
    pageType: 'overview',
    sketch: 'coast',
    workSlugs: ['freds-upholstery', 'gizzmovest'],
    metaTitle: 'Ventura Digital Marketing',
    metaDescription:
      'Ventura digital marketing for Midtown, the Pier, the Harbor, and the East End. Websites, local SEO, and follow-up from a Santa Barbara office. Get started.',
    h1: 'Ventura digital marketing',
    dateModified: '2026-12-25',
    heroLede:
      'Ventura is a working coastal city, not a Santa Barbara suburb. Midtown, the Pier, the Harbor, and the East End each produce a different search, and a swapped city name will not win any of them.',
    heroImage: heroes.venturaDigitalMarketing,
    answerFirst:
      'Ventura digital marketing at Santa Barbara Marketing Co covers websites, local SEO, Google Business Profile work, and follow-up for businesses in Ventura: Midtown, the Pier, the Harbor, and the East End. The Local Lead Plan is $297/mo or $2,970/yr. Ventura SEO and Ventura web design stay on their own pages. The office is in Santa Barbara.',
    ownerH2: 'Ventura digital marketing',
    ownerH2Body:
      'This page is the Ventura digital marketing overview. It covers the mix of site, Maps, and follow-up a Ventura business actually needs. Ranking work lives on Ventura SEO. The site build lives on Ventura web design. We will not fold Ventura into a Santa Barbara paragraph.',
    intro:
      'Ventura sits on the 101 south of Carpinteria, with its own downtown, its own harbor, and a customer who often types Ventura on purpose. A shop on Main Street, a charter at the Harbor, and a trade working the East End are not buying the same campaign. Digital marketing here means choosing the channel that matches the job, then making the listing and the site able to take the call.\n\nSanta Barbara Marketing Co is based in Santa Barbara. Ventura work is done by phone, shared logins, and visits when the project needs them. We will not invent a Ventura suite. We will write pages that name Midtown, the Pier, the Harbor, and the East End when those places are the job.',
    marketProfile:
      'Midtown and Main Street still hold the densest mix of restaurants, shops, and professional offices. Someone walking downtown is often deciding in a few minutes. Hours, photos of the actual block, and a tap-to-call target do more than a brand film. The Pier and the beach pull visitors who searched from a hotel, a parking lot, or the promenade. Those queries are short: open now, dinner, rentals, something to do after the water. The Harbor is a third economy. Boats, charters, marine trades, and the restaurants that serve them search with practical words, not a tourism slogan.\n\nThe East End is resident and errand traffic. Clinics, auto shops, and home services get searched from a house, often with Ventura or a nearby street after the person has already decided they need the work. Ventura Avenue and the west side have their own commercial strip. A page that only says downtown Ventura will miss those jobs.\n\nThe 101 commute between Ventura, Carpinteria, and Santa Barbara is part of daily life. Drivers will click ads they never exit for. Radius targeting has to be paired with keywords that mean the person is in Ventura or lives here. County-wide searches still leak work toward the more famous city to the north. A Ventura firm that ranks for its own city name keeps the local jobs.\n\nCompetition is real, and it is not the same wall as State Street. A complete Google Business Profile, a fast site, and pages written about this city can still move a neglected listing. We will still tell you when a Ventura category is tighter than it looks.',
    neighborhoods: [
      {
        name: 'Midtown and Main Street',
        context:
          'Walkable downtown. Resident weekdays, mixed weekends, listings people open after they park.',
      },
      {
        name: 'Ventura Pier and beach',
        context:
          'Visitor search from the promenade. Hours, a map, and an open-now fact beat a slogan.',
      },
      {
        name: 'Ventura Harbor',
        context:
          'Charters, marine trades, and harbor restaurants. Practical pages, not a beach brochure.',
      },
      {
        name: 'East End',
        context:
          'Resident and errand searches. Say Ventura, and name the side of town you actually serve.',
      },
      {
        name: 'Ventura Avenue',
        context:
          'West-side commercial strip. A downtown-only page will miss these jobs.',
      },
    ],
    searchBehavior:
      'Residents search Ventura by name. They are trying to stay in town or to find someone who will actually drive here from Oxnard, Ojai, or Carpinteria. Visitor searches cluster around the Pier, the beach, and the Harbor, then thin out on a quiet weekday in January.\n\nAgency searches for Ventura digital marketing belong on this page. Ventura SEO company searches belong on the SEO page. Ventura web design searches belong on the web design page. Santa Barbara digital marketing stays on its own URL.',
    dominantIndustries: [
      'restaurants-hospitality',
      'home-services',
      'professional-services',
      'medical-wellness',
    ],
    serviceRelevance: [
      {
        service: 'local-seo',
        why: 'Map Pack work for the Ventura pin and the neighborhood the customer actually typed.',
      },
      {
        service: 'web-design',
        why: 'A phone-first site that can take the call from Midtown, the Pier, or the East End.',
      },
      {
        service: 'google-ads',
        why: 'Paid search when the week can support the budget, with 101 drive-by clicks filtered out.',
      },
      {
        service: 'marketing-automation',
        why: 'Follow-up in our CRM so a missed call does not die in voicemail.',
      },
    ],
    localChallenges: [
      {
        title: 'Ventura is not a Santa Barbara footnote',
        body: 'A county page that mentions Ventura once does not rank for it. Unique copy, local photos, and a profile city that says Ventura are still the opening.',
      },
      {
        title: 'Pier visitors and East End residents are different jobs',
        body: 'A beach cafe and a plumber do not share a homepage. We split the story when the buyer is different, and we keep one phone number.',
      },
      {
        title: '101 traffic is not local intent',
        body: 'Drivers between Santa Barbara and Los Angeles will tap ads they never exit for. Keywords and radius have to mean the person is actually in Ventura.',
      },
      {
        title: 'Harbor work does not fit a downtown template',
        body: 'Marine trades and charters need pages that talk about the job, the dock, and how to reach you. A Main Street restaurant layout wastes that visit.',
      },
    ],
    comparison: {
      caption: 'Which URL owns which Ventura search',
      columns: ['Search intent', 'Canonical page', 'Keep separate'],
      rows: [
        [
          'Ventura digital marketing',
          'This page',
          'Santa Barbara marketing agency stays on its own URL',
        ],
        ['Ventura SEO company', '/ventura-seo', 'Search and Maps, not the city overview'],
        ['Ventura web design', '/ventura-web-design', 'The site build, not the ranking work'],
      ],
    },
    pricingTitle: 'Ventura digital marketing pricing',
    pricingBody: `${plan} A la carte options include Google Ads management at $150/mo plus ad spend, a Local Citation Campaign at $300 for 3 months then $49/mo, and website hosting at $40/mo. Get started or schedule a call. ${office}`,
    nearbyCardSlugs: [
      'ventura-seo',
      'ventura-web-design',
      'carpinteria-digital-marketing',
      'ojai-digital-marketing',
      'santa-barbara-digital-marketing',
      'central-coast-marketing',
    ],
    faqs: [
      {
        category: 'working-together',
        question: 'Do you have a Ventura office?',
        answer: `No. ${office} Ventura work is remote plus visits when the project needs them.`,
      },
      {
        category: 'working-together',
        question: 'Is this the same as Ventura SEO or Ventura web design?',
        answer:
          'No. This page is the city overview. Ventura SEO company work lives on /ventura-seo. The site build lives on /ventura-web-design. All three can sit in one plan.',
      },
      {
        category: 'seo',
        question: 'Can a Santa Barbara pin rank in Ventura Maps?',
        answer:
          'Usually not for Ventura Map Pack queries. Your pin has to be in Ventura, or the work shifts to organic pages and honest service-area language.',
      },
      {
        category: 'homepage',
        question: 'What does the Local Lead Plan include?',
        answer:
          'A website, local SEO, Google Business Profile work, and a full CRM with follow-up, at $297/mo or $2,970/yr. Cancel anytime with 30-day written notice.',
      },
      {
        category: 'getting-started',
        question: 'How do we start?',
        answer: 'Get started or schedule a call. Bring the city you serve and the jobs you want more of.',
      },
    ],
    nearbyLinks: [
      { label: 'Ventura SEO company', href: '/ventura-seo' },
      { label: 'Ventura web design', href: '/ventura-web-design' },
      { label: 'Carpinteria digital marketing', href: '/carpinteria-digital-marketing' },
      { label: 'Ojai digital marketing', href: '/ojai-digital-marketing' },
      { label: 'Santa Barbara digital marketing', href: '/santa-barbara-digital-marketing' },
      { label: 'Central Coast marketing', href: '/central-coast-marketing' },
    ],
    relatedResources: ['marketing-agency-cost-santa-barbara', 'seo-vs-google-ads'],
  },
  {
    slug: 'ventura-seo',
    city: 'Ventura',
    pageType: 'seo',
    sketch: 'maps',
    workSlugs: ['101-jiu-jitsu-kickboxing', 'mastercraft-motors'],
    metaTitle: 'Ventura SEO Company for Map Pack and Organic Search',
    metaDescription:
      'Ventura SEO company for Midtown, the Pier, the Harbor, and the East End. Map Pack and organic work aimed at Ventura, not a borrowed Santa Barbara pin.',
    h1: 'Ventura SEO company for Map Pack and organic search',
    dateModified: '2026-12-25',
    heroLede:
      'Ventura SEO is a relevance fight against listings that only say the 805. Residents already type Ventura. Your categories, pages, and pin have to agree with that word.',
    heroImage: heroes.venturaSeo,
    answerFirst:
      'A Ventura SEO company at Santa Barbara Marketing Co does Map Pack and organic search for businesses that trade in Ventura: Midtown, the Pier, the Harbor, and the East End. The Local Lead Plan is $297/mo or $2,970/yr. Santa Barbara SEO stays on its own page. The office is 10 E Yanonali St Ste 150, Santa Barbara, CA 93101.',
    ownerH2: 'Ventura SEO company',
    ownerH2Body:
      'This page is the Ventura SEO company offer. Categories, reviews, proximity, and on-site relevance, with Ventura competition in view. We will not sell a downtown Santa Barbara pack from a Midtown pin. We will say which Ventura packs you can enter and which organic pages are worth writing.',
    intro:
      'If you sell in Ventura, the three-pack for a plumber Ventura or lunch Midtown query is often the whole game. Someone searching from the East End, the Harbor, or a hotel near the Pier is looking at Maps first. The blue links under that pack still matter for research-heavy work. They are the second screen for a same-day trade.\n\nThis page stays on ranking mechanics. Santa Barbara Marketing Co will not sell you a State Street pack from a Ventura pin. We will tell you which Ventura packs you can enter. Ventura digital marketing is the city overview. Ventura web design is the site build.',
    marketProfile:
      'Google Local is built from relevance, distance, and prominence. In Ventura, prominence can lean toward businesses that collect visitor reviews near the Pier, or toward Santa Barbara names that leak south on county searches. Distance still favors a Ventura pin when the searcher is in town and your profile is complete. Relevance is the lever you control every week: categories that say what you do, photos of the actual shop or yard, landing pages that mention Midtown, the Harbor, or the East End without turning into spam, and reviews that name where the work happened.\n\nMidtown packs for restaurants and local services are winnable for operators who keep hours and photos current. Harbor and marine categories need their own language. East End trades compete on proximity and reviews more than on beach adjectives. A plumber who only says Santa Barbara County will miss the resident who typed Ventura.\n\nOrganic SEO under the pack is where longer jobs get decided. Those searches want pages that name the work and the city. Review recency matters more than a frozen average from years ago. We set up a request process that is honest. We do not write reviews, buy them, or hide the unhappy ones.',
    neighborhoods: [
      {
        name: 'Midtown',
        context: 'Walkable packs. Distance helps local pins when the profile is complete.',
      },
      {
        name: 'Pier and beach',
        context: 'Visitor packs. Hours and a map decide a lot of taps.',
      },
      {
        name: 'Harbor',
        context: 'Marine and charter search. Category precision beats a generic coastal listing.',
      },
      {
        name: 'East End',
        context: 'Resident near-me search. People type Ventura, not Santa Barbara.',
      },
    ],
    searchBehavior:
      'Map Pack queries here are short: plumber Ventura, dentist near me, dinner on the Pier. Agency searches for a Ventura SEO company belong on this page, not on a Santa Barbara paragraph with the city swapped.',
    dominantIndustries: [
      'home-services',
      'professional-services',
      'medical-wellness',
      'restaurants-hospitality',
    ],
    serviceRelevance: [
      {
        service: 'local-seo',
        why: 'Pack eligibility, categories, and geo-pages that match where the Ventura pin actually sits.',
      },
      {
        service: 'seo',
        why: 'Organic coverage for Ventura modifiers the three-pack does not finish.',
      },
      {
        service: 'google-business-profile',
        why: 'The listing is the ranking unit. Photos, hours, and a review cadence Maps can see this quarter.',
      },
      {
        service: 'conversion-optimization',
        why: 'A pack win that lands on a slow page still loses the call.',
      },
    ],
    localChallenges: [
      {
        title: 'Santa Barbara prominence leaks south',
        body: 'County searches often prefer the more famous city. A Ventura listing that never says Ventura donates those jobs.',
      },
      {
        title: 'Visitor packs and resident packs are different fights',
        body: 'Pier dinner queries and East End HVAC queries do not share a landing page. We say which pack you can enter before anyone writes.',
      },
      {
        title: 'A borrowed pin is a policy risk',
        body: 'Listing Santa Barbara because it sounds larger confuses Maps and your neighbors. The profile city should match the premises.',
      },
    ],
    comparison: {
      caption: 'Ventura SEO versus nearby search pages',
      columns: ['Search', 'This page', 'Keep separate'],
      rows: [
        [
          'Ventura SEO company',
          'Map Pack and organic work for Ventura',
          'Santa Barbara SEO stays the South Coast pillar',
        ],
        [
          'Ventura web design',
          'Linked from here',
          'The site build, not the ranking work',
        ],
        [
          'Ventura digital marketing',
          'Linked from here',
          'The city overview',
        ],
      ],
    },
    pricingTitle: 'Ventura SEO pricing',
    pricingBody: `${plan} Local SEO technical optimization is $500 one-time when that report is the fit. There is no setup fee on the monthly plan. Get started or schedule a call. ${office}`,
    nearbyCardSlugs: [
      'ventura-digital-marketing',
      'ventura-web-design',
      'carpinteria-seo',
      'santa-barbara-seo',
      'ojai-digital-marketing',
      'central-coast-marketing',
    ],
    faqs: [
      {
        category: 'seo',
        question: 'How long does Ventura SEO take before rankings move?',
        answer:
          'Most neglected local profiles show Map Pack movement in a few months when the category is not already a wall of national brands. We will not sell a thirty-day first-page promise. We will say which surface we expect to move first.',
      },
      {
        category: 'seo',
        question: 'Can you get my Ventura business into the Santa Barbara Map Pack?',
        answer:
          'Usually no for busy downtown Santa Barbara terms. Distance is a primary input. We would rather win Midtown, the East End, and a set of organic Ventura pages than spend a year failing at State Street Maps.',
      },
      {
        category: 'getting-started',
        question: 'Should our Google Business Profile city be Ventura or Santa Barbara?',
        answer:
          'It should be the city of the premises. For a Ventura address that is Ventura. Listing Santa Barbara because it sounds better confuses the algorithm and your neighbors.',
      },
      {
        category: 'getting-started',
        question: 'Do you have a Ventura office?',
        answer: `No. ${office}`,
      },
      {
        category: 'getting-started',
        question: 'How do we start SEO work together?',
        answer: `Get started or schedule a call. ${plan}`,
      },
    ],
    nearbyLinks: [
      { label: 'Ventura digital marketing', href: '/ventura-digital-marketing' },
      { label: 'Ventura web design', href: '/ventura-web-design' },
      { label: 'Carpinteria SEO', href: '/carpinteria-seo' },
      { label: 'Santa Barbara SEO', href: '/santa-barbara-seo' },
      { label: 'Local SEO services', href: '/services/local-seo' },
      { label: 'Ojai digital marketing', href: '/ojai-digital-marketing' },
    ],
    relatedResources: ['local-seo-santa-barbara', 'how-to-rank-in-google-maps'],
  },
  {
    slug: 'ventura-web-design',
    city: 'Ventura',
    pageType: 'web-design',
    sketch: 'website',
    workSlugs: ['freds-upholstery', 'gizzmovest'],
    metaTitle: 'Ventura Web Design for Midtown, Pier, and Harbor',
    metaDescription:
      'Ventura web design for Midtown, the Pier, the Harbor, and the East End. Phone-first sites that say Ventura and earn the call. Get started with SBMC today.',
    h1: 'Ventura web design for local businesses',
    dateModified: '2026-12-25',
    heroLede:
      'A Ventura site that reads like Santa Barbara with the city swapped loses the person already parked on Main Street. The page has to say Ventura and the next step.',
    heroImage: heroes.venturaWebDesign,
    answerFirst:
      'Ventura web design at Santa Barbara Marketing Co is custom websites for businesses in Ventura, including Midtown shops, Pier and Harbor operators, and East End trades. A marketing site is included in the Local Lead Plan at $297/mo or $2,970/yr. Ventura SEO and digital marketing stay on their own pages.',
    ownerH2: 'Ventura web design',
    ownerH2Body:
      'This page is the Ventura web design offer. Phone-first layout, honest hours, and a call button a visitor or a resident can use. Ranking work lives on Ventura SEO. The city overview lives on Ventura digital marketing.',
    intro:
      'Someone on Main Street is often deciding in a few minutes. Someone at the Pier wants hours, parking, and a reason to stop. A Harbor operator needs a page that talks about the boat or the trade. An East End resident wants a company that will actually come to the house. A Santa Barbara template with the city name swapped misses all four.\n\nWe design Ventura sites around that split. The page names Ventura. Nearby cities are named when you serve them. We do not invent a Ventura office for ourselves. This page completes the Ventura set next to SEO and digital marketing.',
    marketProfile:
      'Midtown is walkable and photo-driven. Hours, a map, and a tap-to-call target belong above the fold. Pier and beach season changes the visitor mix. January still has residents. Harbor businesses need practical pages, not a surf-town brochure. East End trades need service lists that match what people type from a car.\n\nSpeed matters on coastal cellular. A homepage video that stalls loses the person who already found you on Maps. We build phone-first, with schema, local SEO, and full CRM follow-up when that is part of the plan.',
    neighborhoods: [
      { name: 'Midtown', context: 'Walkable downtown. Hours and a map on the first screen.' },
      { name: 'Pier and beach', context: 'Seasonal visitors. Parking and open-now facts beat slogans.' },
      { name: 'Harbor', context: 'Marine and charter pages. Name the dock when that is the job.' },
      { name: 'East End', context: 'Trades searched from home. Say Ventura, not only the 805.' },
    ],
    searchBehavior:
      'Queries look like web design Ventura, a trade plus Ventura, or a shop name after a walk down Main Street. This page owns the Ventura web design search. Santa Barbara web design stays on its own URL.',
    dominantIndustries: ['restaurants-hospitality', 'home-services', 'professional-services'],
    serviceRelevance: [
      { service: 'web-design', why: 'The site build for a Ventura storefront or trade.' },
      { service: 'local-seo', why: 'The listing and the site have to agree.' },
      { service: 'website-redesign', why: 'When the current site cannot take a phone call.' },
    ],
    localChallenges: [
      {
        title: 'Visitor season versus year-round residents',
        body: 'A Pier cafe and an East End plumber do not share a homepage. We write the job the business actually sells.',
      },
      {
        title: 'South Coast confusion',
        body: 'Calling every Ventura page Santa Barbara trains Google and customers to skip the city they typed.',
      },
    ],
    comparison: {
      caption: 'Which URL owns which Ventura search',
      columns: ['Search intent', 'Canonical page', 'Keep separate'],
      rows: [
        [
          'Ventura web design',
          'This page',
          'Santa Barbara web design stays on its own URL',
        ],
        ['Ventura SEO company', '/ventura-seo', 'Search and Maps, not the site build'],
        [
          'Ventura digital marketing',
          '/ventura-digital-marketing',
          'The city overview',
        ],
      ],
    },
    pricingTitle: 'Ventura web design pricing',
    pricingBody: `${plan} A marketing site is included and is typically live in 30 days once we have logins, photos, and content. Website hosting is $40/mo when that line is separate. Get started or schedule a call. ${office}`,
    nearbyCardSlugs: [
      'ventura-digital-marketing',
      'ventura-seo',
      'carpinteria-web-design',
      'santa-barbara-web-design',
      'ojai-digital-marketing',
      'central-coast-marketing',
    ],
    faqs: [
      {
        category: 'websites',
        question: 'Do you meet in Ventura?',
        answer: `Yes, when the project needs it. ${office}`,
      },
      {
        category: 'websites',
        question: 'Is a website included in the Local Lead Plan?',
        answer:
          'Yes. The Local Lead Plan is $297/mo or $2,970/yr and includes a custom marketing site, typically live in 30 days once we have logins, photos, and content.',
      },
      {
        category: 'websites',
        question: 'Is this the same as Ventura SEO?',
        answer:
          'No. SEO is search. This page is the website. Both can sit in one plan.',
      },
      {
        category: 'getting-started',
        question: 'How do we start?',
        answer:
          'Get started or schedule a call. Bring photos you own and the services you want on the site.',
      },
    ],
    nearbyLinks: [
      { label: 'Ventura SEO company', href: '/ventura-seo' },
      { label: 'Ventura digital marketing', href: '/ventura-digital-marketing' },
      { label: 'Carpinteria web design', href: '/carpinteria-web-design' },
      { label: 'Santa Barbara web design', href: '/santa-barbara-web-design' },
      { label: 'Website design services', href: '/services/web-design' },
      { label: 'Ojai digital marketing', href: '/ojai-digital-marketing' },
    ],
    relatedResources: ['web-design-cost-santa-barbara', 'small-business-website-guide'],
  },
  {
    slug: 'ojai-digital-marketing',
    city: 'Ojai',
    pageType: 'overview',
    sketch: 'valley',
    workSlugs: ['montecito-electric', 'freds-upholstery'],
    metaTitle: 'Ojai Digital Marketing for Hospitality and Trades',
    metaDescription:
      'Ojai digital marketing for the Arcade, boutique hospitality, wellness, and local trades. Websites, local SEO, and follow-up from a local team. Get started.',
    h1: 'Ojai digital marketing for local businesses',
    dateModified: '2026-12-25',
    heroLede:
      'Ojai is a valley town with an Arcade, a wellness calendar, and residents who still need a plumber in January. A Ventura or Santa Barbara template will miss all three.',
    heroImage: heroes.ojaiDigitalMarketing,
    answerFirst:
      'Ojai digital marketing at Santa Barbara Marketing Co covers websites, local SEO, Google Business Profile work, and follow-up for Ojai businesses: the Arcade, boutique inns, wellness studios, and local trades. The Local Lead Plan is $297/mo or $2,970/yr. The office is in Santa Barbara. We will not invent an Ojai suite.',
    ownerH2: 'Ojai digital marketing',
    ownerH2Body:
      'This page is the Ojai digital marketing overview. Visitor hospitality and resident trades do not share a campaign. We write the job the business actually sells, then make the listing and the site able to take the booking or the call.',
    intro:
      'Ojai sits inland from Ventura and Carpinteria, in a valley that visitors treat as a weekend and residents treat as home. The Arcade holds shops, galleries, and restaurants that live on foot traffic. Boutique inns and spas sell a stay, not a same-day oil change. Wellness studios fill on a calendar of retreats and weekday classes. Local trades still get searched from a house on a Tuesday.\n\nSanta Barbara Marketing Co is based in Santa Barbara. Ojai work happens by phone, shared logins, and visits when the project needs them. We will not invent an Ojai office. We will name the Arcade, the inn, or the trade when that is the job.',
    marketProfile:
      'The Arcade and Ojai Avenue are the visitor core. Someone already parked wants hours, a short walk, and a reason to step inside. A cinematic homepage that hides the phone number loses that person. Boutique hospitality is appointment and stay traffic: fewer sessions, longer consideration, and a booking path that has to work on a phone. Wellness searches add class times, retreat dates, and whether you can take them this weekend.\n\nResidents search like a small town. Dentists, contractors, auto repair, and home services get typed with Ojai or near me from a house, not from a tasting itinerary. Meiners Oaks and the east end of the valley are close on a map and separate in daily search. If you serve them, say so as a drive you will make.\n\nCasitas Pass and Highway 33 connect Ojai to Carpinteria and Ventura. Drive-time matters. A Ventura pin does not inherit an Ojai ranking. A Carpinteria firm that truly climbs the pass can say so. A page that only says serving the 805 helps no one standing under the Arcade.\n\nCompetition is lighter than Santa Barbara for many local categories, and tighter than it looks for inns and spas on a holiday weekend. A complete profile, a fast site, and pages that name Ojai can still be a durable advantage.',
    neighborhoods: [
      {
        name: 'The Arcade and Ojai Avenue',
        context:
          'Visitor sidewalks. Hours, a map, and a tap have to sit on the first screen.',
      },
      {
        name: 'Boutique inns and spas',
        context:
          'Stay and appointment traffic. Booking rules beat a generic hospitality slogan.',
      },
      {
        name: 'Wellness studios',
        context:
          'Class and retreat calendars. Say what is open this week.',
      },
      {
        name: 'Resident trades',
        context:
          'Home services searched from a house. January still has customers.',
      },
      {
        name: 'Meiners Oaks and the east valley',
        context:
          'Name the community when you serve it. Do not invent a second storefront.',
      },
    ],
    searchBehavior:
      'Queries look like ojai inn, massage Ojai, plumber Ojai, or digital marketing Ojai. Visitor searches spike on weekends and holidays. Resident searches stay on the calendar. This page is the city overview. Ventura and Carpinteria keep their own URLs.',
    dominantIndustries: [
      'restaurants-hospitality',
      'medical-wellness',
      'home-services',
      'real-estate',
    ],
    serviceRelevance: [
      {
        service: 'local-seo',
        why: 'Map Pack work for the Ojai pin, whether the searcher is under the Arcade or at home.',
      },
      {
        service: 'web-design',
        why: 'A phone-first site that can take a booking or a trade call.',
      },
      {
        service: 'google-business-profile',
        why: 'Hours, categories, and photos that match the inn, the studio, or the shop.',
      },
      {
        service: 'marketing-automation',
        why: 'Follow-up in our CRM so a booking request does not sit unanswered.',
      },
    ],
    localChallenges: [
      {
        title: 'Weekend visitors hide a resident economy',
        body: 'If the only story is the Arcade on Saturday, January trades will look like a collapse. We build a resident layer so the phone still rings.',
      },
      {
        title: 'Hospitality and trades do not share a homepage',
        body: 'An inn needs dates and a booking path. A plumber needs a service list and a tap-to-call target. We split the story when the buyer is different.',
      },
      {
        title: 'Ventura and Carpinteria are nearby, not the same pack',
        body: 'A pin in Ventura does not win Ojai Maps. We say which town the address can win before anyone writes a page.',
      },
      {
        title: 'Wellness copy goes generic fast',
        body: 'Stock spa language reads like every other valley listing. Real rooms, real hours, and a real next step earn the tap.',
      },
    ],
    comparison: {
      caption: 'Which URL owns which Ojai search',
      columns: ['Search intent', 'Canonical page', 'Keep separate'],
      rows: [
        [
          'Ojai digital marketing',
          'This page',
          'Ventura digital marketing stays on its own URL',
        ],
        [
          'Carpinteria digital marketing',
          '/carpinteria-digital-marketing',
          'The South Coast town on the other side of Casitas Pass',
        ],
        [
          'Santa Barbara marketing agency',
          '/santa-barbara-digital-marketing',
          'The Santa Barbara city pillar',
        ],
      ],
    },
    pricingTitle: 'Ojai digital marketing pricing',
    pricingBody: `${plan} A la carte options include Google Ads management at $150/mo plus ad spend and a Local Citation Campaign at $300 for 3 months then $49/mo. Get started or schedule a call. ${office}`,
    nearbyCardSlugs: [
      'ventura-digital-marketing',
      'carpinteria-digital-marketing',
      'santa-barbara-digital-marketing',
      'central-coast-marketing',
      'solvang-digital-marketing',
      'santa-ynez-valley-digital-marketing',
    ],
    faqs: [
      {
        category: 'working-together',
        question: 'Do you have an Ojai office?',
        answer: `No. ${office} Ojai work is remote plus visits when the project needs them.`,
      },
      {
        category: 'seo',
        question: 'Can a Ventura pin rank in Ojai Maps?',
        answer:
          'Usually not for Ojai Map Pack queries. Your pin has to be in Ojai, or the work shifts to organic pages and honest service-area language.',
      },
      {
        category: 'getting-started',
        question: 'Should an Ojai inn and an Ojai trade buy the same plan?',
        answer:
          'They can share the Local Lead Plan. They should not share the same pages or the same campaigns. The stay and the service call are different jobs.',
      },
      {
        category: 'homepage',
        question: 'What does the Local Lead Plan include?',
        answer:
          'A website, local SEO, Google Business Profile work, and a full CRM with follow-up, at $297/mo or $2,970/yr. Cancel anytime with 30-day written notice.',
      },
      {
        category: 'getting-started',
        question: 'How do we start?',
        answer: 'Get started or schedule a call. Phone (805) 307-7600. Email info@sbmc.io.',
      },
    ],
    nearbyLinks: [
      { label: 'Ventura digital marketing', href: '/ventura-digital-marketing' },
      { label: 'Carpinteria digital marketing', href: '/carpinteria-digital-marketing' },
      { label: 'Santa Barbara digital marketing', href: '/santa-barbara-digital-marketing' },
      { label: 'Central Coast marketing', href: '/central-coast-marketing' },
      { label: 'Solvang digital marketing', href: '/solvang-digital-marketing' },
    ],
    relatedResources: ['marketing-agency-cost-santa-barbara', 'seo-vs-google-ads'],
  },
  {
    slug: 'paso-robles-digital-marketing',
    city: 'Paso Robles',
    pageType: 'overview',
    sketch: 'winery',
    workSlugs: ['mission-sanitation', 'gizzmovest'],
    metaTitle: 'Paso Robles Digital Marketing for Wineries and Trades',
    metaDescription:
      'Paso Robles digital marketing for Highway 46 wine country, downtown, and local trades. Websites, local SEO, and lead follow-up. Get started today.',
    h1: 'Paso Robles digital marketing for local businesses',
    dateModified: '2026-12-25',
    heroLede:
      'Paso Robles is Highway 46 wine country and a working town. A tasting room, a downtown shop, and a local trade do not share a campaign.',
    heroImage: heroes.pasoRoblesDigitalMarketing,
    answerFirst:
      'Paso Robles digital marketing at Santa Barbara Marketing Co covers websites, local SEO, Google Business Profile work, and follow-up for Paso Robles businesses: Highway 46 wineries, downtown, and local trades. The Local Lead Plan is $297/mo or $2,970/yr. We work from Santa Barbara and do not invent a Paso Robles office.',
    ownerH2: 'Paso Robles digital marketing',
    ownerH2Body:
      'This page is the Paso Robles digital marketing overview. Wine-country visitor search and resident trade search stay distinct. San Luis Obispo digital marketing stays on its own URL. The office is in Santa Barbara.',
    intro:
      'Paso Robles sits on the 101 north of San Luis Obispo, with Highway 46 running east and west through wine country. A tasting room on the east side, a shop on Park Street, and a contractor who works the westside are not buying the same campaign. Digital marketing here means choosing the channel that matches the job, then making the listing and the site able to take the reservation or the call.\n\nSanta Barbara Marketing Co is based in Santa Barbara. Paso Robles work is remote: calls, shared logins, and a written plan. We will not invent a Paso Robles suite. We will name Highway 46, downtown, or the trade when that is the job.',
    marketProfile:
      'Highway 46 and the wine roads pull visitors who already decided to taste. They want hours, reservation rules, and a map. A cinematic homepage that hides whether you are open today loses the person already in the car. Downtown Paso Robles behaves more like a walkable core: restaurants, shops, and professional offices searched by residents and weekend visitors. Local trades compete on proximity and reviews more than on wine-country adjectives. A plumber who only says Central Coast wine country will miss the resident who typed Paso Robles.\n\nThe westside and the neighborhoods off Spring Street search like a town, not a tasting itinerary. Templeton and Atascadero are close on a regional map and separate in Google Maps. If you serve them, say so as a drive you will make. San Luis Obispo is the next city south. A Paso pin does not inherit an SLO ranking, and an SLO page should not pretend to be Paso.\n\nHarvest weekends and January weekdays are different calendars. A winery that lives on visitor traffic needs a winter plan. A trade that lives on residents should not spend the month on tasting-room keywords. We will not sell a Central Coast retainer that hides Paso Robles inside a Santa Barbara report.',
    neighborhoods: [
      {
        name: 'Downtown and Park Street',
        context:
          'Walkable core. Hours, photos, and a tap decide a lot of resident and visitor searches.',
      },
      {
        name: 'Highway 46 wine country',
        context:
          'Tasting rooms and visitor traffic. Reservation rules and open-today facts beat a slogan.',
      },
      {
        name: 'Westside and resident streets',
        context:
          'Trades and everyday services. Say Paso Robles, not only wine country.',
      },
      {
        name: 'Nearby North County towns',
        context:
          'Templeton and Atascadero are separate packs. Claim them only with an honest service area.',
      },
    ],
    searchBehavior:
      'Queries look like winery Paso Robles, plumber Paso Robles, or digital marketing Paso Robles. Visitor searches spike on tasting weekends. Resident searches stay on the weekday calendar. This page is the city overview. San Luis Obispo digital marketing stays next door, not cloned.',
    dominantIndustries: [
      'wineries',
      'restaurants-hospitality',
      'home-services',
      'professional-services',
    ],
    serviceRelevance: [
      {
        service: 'local-seo',
        why: 'Maps and the listing for Paso Robles searches, whether the pin is downtown or on Highway 46.',
      },
      {
        service: 'web-design',
        why: 'The site that has to take the tasting reservation or the trade call.',
      },
      {
        service: 'google-ads',
        why: 'Paid search when the week can support the budget.',
      },
      {
        service: 'marketing-automation',
        why: 'Follow-up in our CRM after the reservation or the quote request arrives.',
      },
    ],
    localChallenges: [
      {
        title: 'Wine country is not the whole economy',
        body: 'Tasting traffic matters for some businesses. Trades still need resident pages in January.',
      },
      {
        title: 'Do not fold Paso Robles into San Luis Obispo',
        body: 'Different city, different competitors, different queries. The overview page has to say Paso Robles.',
      },
      {
        title: 'No fake local office',
        body: 'We will not invent a suite on Park Street. The office is in Santa Barbara, and we say that.',
      },
      {
        title: 'Ads still need a budget',
        body: 'Management is $150/mo. Ad spend is separate. We will not hide that on a city page.',
      },
    ],
    comparison: {
      caption: 'Which URL owns which Paso Robles search',
      columns: ['Search intent', 'Canonical page', 'Keep separate'],
      rows: [
        [
          'Paso Robles digital marketing',
          'This page',
          'San Luis Obispo digital marketing stays on its own URL',
        ],
        [
          'Central Coast marketing',
          '/central-coast-marketing',
          'The regional hub, not the city page',
        ],
        [
          'Winery marketing',
          '/industries/wineries',
          'Industry offer, not the Paso Robles city overview',
        ],
      ],
    },
    pricingTitle: 'Paso Robles digital marketing pricing',
    pricingBody: `${plan} Google Ads management is $150/mo plus ad spend. Get started or schedule a call. ${office}`,
    nearbyCardSlugs: [
      'san-luis-obispo-digital-marketing',
      'central-coast-marketing',
      'solvang-digital-marketing',
      'santa-ynez-valley-digital-marketing',
      'santa-maria-digital-marketing',
      'santa-barbara-digital-marketing',
    ],
    faqs: [
      {
        category: 'working-together',
        question: 'Are you a Paso Robles marketing agency with a local office?',
        answer:
          'We take Paso Robles work. The office is in Santa Barbara at 10 E Yanonali St Ste 150. We will not invent a Paso Robles suite.',
      },
      {
        category: 'seo',
        question: 'Can a San Luis Obispo pin rank in Paso Robles Maps?',
        answer:
          'Usually not for Paso Robles Map Pack queries. Your pin has to be in Paso Robles, or the work shifts to organic pages and honest service-area language.',
      },
      {
        category: 'homepage',
        question: 'What does the Local Lead Plan include?',
        answer:
          'A website, local SEO, Google Business Profile work, and a full CRM with follow-up, at $297/mo or $2,970/yr.',
      },
      {
        category: 'getting-started',
        question: 'How do we start?',
        answer: 'Get started or schedule a call. Phone (805) 307-7600. Email info@sbmc.io.',
      },
    ],
    nearbyLinks: [
      { label: 'San Luis Obispo digital marketing', href: '/san-luis-obispo-digital-marketing' },
      { label: 'Central Coast marketing', href: '/central-coast-marketing' },
      { label: 'Solvang digital marketing', href: '/solvang-digital-marketing' },
      { label: 'Santa Ynez Valley digital marketing', href: '/santa-ynez-valley-digital-marketing' },
      { label: 'Winery marketing', href: '/industries/wineries' },
      { label: 'Santa Barbara digital marketing', href: '/santa-barbara-digital-marketing' },
    ],
    relatedResources: ['marketing-agency-cost-santa-barbara', 'seo-vs-google-ads'],
  },
  {
    slug: 'solvang-digital-marketing',
    city: 'Solvang',
    pageType: 'overview',
    sketch: 'valley',
    workSlugs: ['mission-sanitation'],
    metaTitle: 'Solvang Digital Marketing for Valley Tourism, Trades',
    metaDescription:
      'Solvang digital marketing for Santa Ynez Valley tourism and local services. Websites, local SEO, and follow-up for Mission Drive and local trades.',
    h1: 'Solvang digital marketing for local businesses',
    dateModified: '2026-12-25',
    heroLede:
      'Solvang visitors decide on the sidewalk. Solvang residents still hire trades in January. A valley paragraph with the town swapped will miss both.',
    heroImage: heroes.solvangDigitalMarketing,
    answerFirst:
      'Solvang digital marketing at Santa Barbara Marketing Co covers websites, local SEO, Google Business Profile work, and follow-up for Solvang businesses: visitor sidewalks, inns, shops, and local services. The Local Lead Plan is $297/mo or $2,970/yr. Santa Ynez Valley digital marketing stays the valley hub. The office is in Santa Barbara.',
    ownerH2: 'Solvang digital marketing',
    ownerH2Body:
      'This page is the Solvang digital marketing overview. It is the town page, not a second valley hub. Santa Ynez Valley digital marketing keeps the four-town story. Mission Sanitation in Solvang is a live client site we can show. We will not invent rankings or review counts.',
    intro:
      'Solvang is the visitor town in the Santa Ynez Valley. Mission Drive and Copenhagen Drive fill with people who have already parked. They want hours, a short walk, and a reason to step inside. Residents and local services still search Solvang on a weekday in January, when the sidewalks are quiet. A page that only speaks to Danish tourism will miss the plumber, the inn, and the shop that lives here year-round.\n\nSanta Barbara Marketing Co is based in Santa Barbara. We built the site for Mission Sanitation in Solvang. Valley work happens by phone and shared logins. We will not invent a Solvang office.',
    marketProfile:
      'Visitor search in Solvang is short. Open now, dinner, a place to stay, something to do with kids. The Map Pack does most of the work. Hours, photos of the actual room, and a tap-to-call target beat a brand story. Inns and shops that freeze seasonal hours after a holiday weekend lose the person already on the sidewalk.\n\nLocal services search like a small town. Residents type Solvang, not Santa Ynez Valley, when they want someone who will come to the house. Buellton sits on the 101. Santa Ynez and Los Olivos are nearby and separate. A Solvang pin does not inherit those packs. The valley hub page covers the four-town story. This page stays on Solvang.\n\nHighway 246 connects the towns. Drive-time is real. A Buellton trade that serves Solvang can say so. A Solvang inn should not pretend to be a Buellton service bay. We split pages where the intent splits and keep one phone number.\n\nMission Sanitation rents portable restrooms in Solvang and the Santa Ynez Valley. That is shipped work, not a mockup. Other proof on this site is Santa Barbara County work we can show without inventing Solvang rankings.',
    neighborhoods: [
      {
        name: 'Mission Drive and Copenhagen Drive',
        context:
          'Visitor sidewalks. Hours, a map, and a tap have to sit on the first screen.',
      },
      {
        name: 'Inns and places to stay',
        context:
          'Stay traffic. Open-today facts and a booking path beat a slogan.',
      },
      {
        name: 'Resident services',
        context:
          'Trades and everyday businesses. January still has customers.',
      },
      {
        name: 'Santa Ynez Valley next door',
        context:
          'Buellton, Santa Ynez, and Los Olivos stay on the valley pages unless the pin is in Solvang.',
      },
    ],
    searchBehavior:
      'Queries look like solvang inn, restaurant Solvang, plumber Solvang, or digital marketing Solvang. Visitor searches spike on weekends. Resident searches stay on the weekday calendar. Agency searches for Solvang digital marketing belong on this page. Santa Ynez Valley digital marketing stays the valley hub.',
    dominantIndustries: [
      'restaurants-hospitality',
      'wineries',
      'home-services',
      'real-estate',
    ],
    serviceRelevance: [
      {
        service: 'local-seo',
        why: 'Map Pack work for the Solvang pin the customer can actually walk to.',
      },
      {
        service: 'web-design',
        why: 'A phone-first site that agrees with the listing a visitor just opened.',
      },
      {
        service: 'google-business-profile',
        why: 'Hours, categories, and photos that match the inn, the shop, or the yard.',
      },
      {
        service: 'marketing-automation',
        why: 'Follow-up in our CRM so a visitor inquiry does not sit until Monday.',
      },
    ],
    localChallenges: [
      {
        title: 'Visitor Solvang and resident Solvang are different jobs',
        body: 'A sidewalk cafe and a local trade do not share a homepage. We split the story when the buyer is different.',
      },
      {
        title: 'The valley name is not a Solvang ranking',
        body: 'A page that only says Santa Ynez Valley is too vague for someone who typed Solvang. This URL owns the town search.',
      },
      {
        title: 'Seasonal hours go stale',
        body: 'A listing that still shows summer hours in January loses the tap. We keep the profile honest.',
      },
      {
        title: 'No fake Solvang office',
        body: 'The office is in Santa Barbara. We will not invent a suite on Mission Drive.',
      },
    ],
    comparison: {
      caption: 'Which URL owns which Solvang search',
      columns: ['Search intent', 'Canonical page', 'Keep separate'],
      rows: [
        [
          'Solvang digital marketing',
          'This page',
          'Santa Ynez Valley digital marketing stays the valley hub',
        ],
        [
          'Santa Ynez Valley SEO',
          '/santa-ynez-valley-seo',
          'Valley search work across four towns',
        ],
        [
          'Winery marketing',
          '/industries/wineries',
          'Industry offer, not the Solvang city overview',
        ],
      ],
    },
    pricingTitle: 'Solvang digital marketing pricing',
    pricingBody: `${plan} A la carte options include Google Ads management at $150/mo plus ad spend and social posting at $300/mo when that line is the fit. Get started or schedule a call. ${office}`,
    nearbyCardSlugs: [
      'santa-ynez-valley-digital-marketing',
      'santa-ynez-valley-seo',
      'santa-ynez-valley-web-design',
      'paso-robles-digital-marketing',
      'lompoc-digital-marketing',
      'central-coast-marketing',
    ],
    faqs: [
      {
        category: 'working-together',
        question: 'Do you have a Solvang office?',
        answer: `No. ${office} Solvang work is done by phone, email, and shared logins.`,
      },
      {
        category: 'getting-started',
        question: 'Is this the same as Santa Ynez Valley digital marketing?',
        answer:
          'No. The valley page is the four-town hub. This page is Solvang. Both can link to each other. They should not share one title tag.',
      },
      {
        category: 'seo',
        question: 'Can a Santa Barbara pin rank in Solvang Maps?',
        answer:
          'Usually not for Solvang Map Pack queries. Your pin has to be in Solvang, or the work shifts to organic pages and honest service-area language.',
      },
      {
        category: 'homepage',
        question: 'What does the Local Lead Plan include?',
        answer:
          'A website, local SEO, Google Business Profile work, and a full CRM with follow-up, at $297/mo or $2,970/yr. Cancel anytime with 30-day written notice.',
      },
      {
        category: 'getting-started',
        question: 'How do we start?',
        answer: 'Get started or schedule a call. Phone (805) 307-7600. Email info@sbmc.io.',
      },
    ],
    nearbyLinks: [
      { label: 'Santa Ynez Valley digital marketing', href: '/santa-ynez-valley-digital-marketing' },
      { label: 'Santa Ynez Valley SEO', href: '/santa-ynez-valley-seo' },
      { label: 'Santa Ynez Valley web design', href: '/santa-ynez-valley-web-design' },
      { label: 'Paso Robles digital marketing', href: '/paso-robles-digital-marketing' },
      { label: 'Winery marketing', href: '/industries/wineries' },
      { label: 'Mission Sanitation', href: '/work/mission-sanitation' },
    ],
    relatedResources: ['winery-website-guide-santa-ynez', 'marketing-agency-cost-santa-barbara'],
  },
]
