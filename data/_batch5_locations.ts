import type { Location } from './locations'
import { photos, type SiteImage } from './images'

const valleyHero: SiteImage = {
  ...photos.localStreet,
  alt: 'White Spanish-colonial houses, palms, and the Santa Ynez Mountains.',
}

const northCountyHero: SiteImage = {
  ...photos.communitySantaMaria,
  alt: 'Crop rows and hills under a clear sky in northern Santa Barbara County.',
}

const coastHero: SiteImage = {
  ...photos.hero,
  alt: 'Santa Barbara coastline at sunset. Santa Barbara Marketing Co. is based here and also takes San Luis Obispo work.',
}

export const batch5Locations: Location[] = [
  {
    slug: 'santa-ynez-valley-seo',
    city: 'Santa Ynez Valley',
    pageType: 'seo',
    sketch: 'valley',
    workSlugs: ['mission-sanitation'],
    metaTitle: 'Santa Ynez Valley SEO',
    metaDescription:
      'Santa Ynez Valley SEO for Solvang, Buellton, Santa Ynez, and Los Olivos. Wineries, tasting rooms, hospitality, estates, and local trades. Book a call.',
    h1: 'Santa Ynez Valley SEO',
    dateModified: '2026-12-22',
    heroLede:
      'A Solvang tasting room, a Buellton trade, and a Los Olivos estate do not share a Map Pack. Valley SEO has to name the town the customer typed.',
    heroImage: valleyHero,
    answerFirst:
      'Santa Ynez Valley SEO at Santa Barbara Marketing Co is local search for Solvang, Buellton, Santa Ynez, and Los Olivos: wineries, tasting rooms, hospitality, estates, and trades. The Local Lead Plan is $297/mo or $2,970/yr. Santa Barbara SEO stays on its own page. The office is 10 E Yanonali St Ste 150, Santa Barbara.',
    intro:
      'The Santa Ynez Valley is one wine-country name and four search markets. Solvang visitors decide on the sidewalk. Buellton searches often start from the 101. Los Olivos tasting traffic is appointment-heavy. Santa Ynez and the estates around it search like a small town with ranch roads, not a tourist strip.\n\nSEO here means a Google Business Profile that names the right town, pages that do not pretend Mission Drive and a Buellton service bay are the same storefront, and reviews from real visits or jobs. Santa Barbara Marketing Co is based in Santa Barbara. Valley work happens by phone and shared logins. We will not invent a Solvang office.',
    marketProfile:
      'Winery and tasting-room packs reward hours, reservation rules, and photos of the actual room. A cinematic homepage that hides the visit rules loses the person already parked on Copenhagen Drive or Grand Avenue. Hospitality listings fail when seasonal hours stay frozen after harvest. Estate and ranch properties need service-area honesty: say the towns you drive to, and do not invent a storefront on a dirt road.\n\nLocal trades in Buellton and Santa Ynez compete on proximity and reviews more than on wine-country adjectives. A plumber who only says Santa Barbara wine country will miss the resident who typed Buellton. We write the town into the page that matches the job.\n\nThe valley already has web design and digital marketing pages. This page is the search work: categories, citations, reviews, and landing pages. Santa Barbara SEO remains the city pillar for South Coast queries.',
    neighborhoods: [
      {
        name: 'Solvang',
        context: 'Visitor sidewalks. Hours, a map, and a tap have to sit in the first screen.',
      },
      {
        name: 'Buellton',
        context: '101 practical trade. Service names should match what people type from the car.',
      },
      {
        name: 'Los Olivos',
        context: 'Tasting and appointment traffic. Specific visit rules beat a regional wine template.',
      },
      {
        name: 'Santa Ynez and estates',
        context: 'Resident and ranch-adjacent search. Name the village when that is the job.',
      },
    ],
    searchBehavior:
      'Queries look like tasting room Solvang, winery Los Olivos, plumber Buellton, or a trade plus Santa Ynez. Agency searches for valley SEO belong on this page, not on a Santa Barbara paragraph with the town swapped.',
    dominantIndustries: ['wineries', 'restaurants-hospitality', 'home-services', 'real-estate'],
    serviceRelevance: [
      { service: 'local-seo', why: 'Map Pack work for the town the pin can actually win.' },
      { service: 'google-business-profile', why: 'Hours, categories, and photos that match the tasting room or the shop.' },
      { service: 'seo', why: 'Organic pages for visit planning and resident trades.' },
      { service: 'web-design', why: 'The site has to agree with the listing.' },
    ],
    localChallenges: [
      {
        title: 'One valley name, four packs',
        body: 'A Solvang pin does not inherit a Los Olivos ranking. We say which town the address can win before anyone writes a page.',
      },
      {
        title: 'Visitor hours versus resident trades',
        body: 'Harvest weekends and January weekdays are different calendars. The listing and the pages have to follow the one you actually keep.',
      },
    ],
    faqs: [
      {
        category: 'seo',
        question: 'Do you have a Santa Ynez Valley office?',
        answer:
          'No. The office is 10 E Yanonali St Ste 150, Santa Barbara, CA 93101. Valley SEO is done by phone, email, and shared logins. Call (805) 307-7600.',
      },
      {
        category: 'seo',
        question: 'Is this the same as Santa Ynez Valley web design?',
        answer:
          'No. Web design is the site. This page is search: Maps, the profile, and the pages that support ranking. Both can sit in one plan.',
      },
      {
        category: 'seo',
        question: 'Can a Santa Barbara pin rank in Solvang?',
        answer:
          'Usually not for Solvang Map Pack queries. Your pin has to be in the valley, or the work shifts to organic pages and honest service-area language.',
      },
      {
        category: 'getting-started',
        question: 'How do we start?',
        answer:
          'Get started or schedule a call. The Local Lead Plan is $297/mo or $2,970/yr when the fit is right.',
      },
    ],
    nearbyLinks: [
      { label: 'Santa Ynez Valley digital marketing', href: '/santa-ynez-valley-digital-marketing' },
      { label: 'Santa Ynez Valley web design', href: '/santa-ynez-valley-web-design' },
      { label: 'Winery marketing', href: '/industries/wineries' },
      { label: 'Santa Barbara SEO', href: '/santa-barbara-seo' },
      { label: 'Local SEO services', href: '/services/local-seo' },
    ],
    comparison: {
      caption: 'Which URL owns which valley search',
      columns: ['Search intent', 'Canonical page', 'Keep separate'],
      rows: [
        ['Santa Ynez Valley SEO', 'This page', 'Santa Barbara SEO stays the South Coast pillar'],
        ['Valley web design', '/santa-ynez-valley-web-design', 'The site build, not the ranking work'],
        ['Valley digital marketing', '/santa-ynez-valley-digital-marketing', 'The city overview'],
      ],
    },
    relatedResources: ['winery-website-guide-santa-ynez', 'how-to-rank-in-google-maps'],
  },
  {
    slug: 'carpinteria-web-design',
    city: 'Carpinteria',
    pageType: 'web-design',
    sketch: 'website',
    workSlugs: ['freds-upholstery'],
    metaTitle: 'Carpinteria Web Design',
    metaDescription:
      'Carpinteria web design for Linden Avenue, the state beach, and Summerland next door. Phone-first sites for a smaller South Coast town. Book a call.',
    h1: 'Carpinteria web design',
    dateModified: '2026-12-22',
    heroLede:
      'Carpinteria is not Santa Barbara with a cheaper rent. Linden, the campground, and Summerland each need a site that says where you are and what to do next.',
    heroImage: photos.communityCarpinteria,
    answerFirst:
      'Carpinteria web design at Santa Barbara Marketing Co is custom websites for businesses in Carpinteria, including Linden Avenue shops, beach-season operators, and trades that also serve Summerland. A marketing site is included in the Local Lead Plan at $297/mo or $2,970/yr. Carpinteria SEO and digital marketing stay on their own pages.',
    intro:
      'Someone on Linden Avenue is often deciding in a few minutes. Someone at the state beach wants hours, parking, and a reason to stop. A resident inland wants a trade that will actually come to the house. A Santa Barbara template with the city name swapped misses all three.\n\nWe design Carpinteria sites around that split. The page names Carpinteria. Summerland is named when you serve it. We do not invent a Summerland storefront. This page completes the Carpinteria set next to SEO and digital marketing.',
    marketProfile:
      'Linden Avenue is walkable and photo-driven. Hours, a map, and a tap-to-call target belong above the fold. Beach and campground season changes the visitor mix. January still has residents. Greenhouse and light-industrial businesses need practical pages, not a surf-town brochure.\n\nSpeed matters on coastal cellular. A homepage video that stalls loses the person who already found you on Maps. We build phone-first, with schema, local SEO, and full CRM follow-up when that is part of the plan.',
    neighborhoods: [
      { name: 'Linden Avenue', context: 'Walkable downtown. Hours and a map on the first screen.' },
      { name: 'Carpinteria State Beach', context: 'Seasonal visitors. Parking and open-now facts beat slogans.' },
      { name: 'Summerland', context: 'Name it when you serve it. Do not invent a pin.' },
      { name: 'Inland residential', context: 'Trades searched from home. Say Carpinteria, not only Santa Barbara.' },
    ],
    searchBehavior:
      'Queries look like web design Carpinteria, a trade plus Carpinteria, or a shop name after a walk down Linden. This page owns the Carpinteria web design search. Santa Barbara web design stays on its own URL.',
    dominantIndustries: ['restaurants-hospitality', 'home-services', 'salons'],
    serviceRelevance: [
      { service: 'web-design', why: 'The site build for a Carpinteria storefront or trade.' },
      { service: 'local-seo', why: 'The listing and the site have to agree.' },
      { service: 'website-redesign', why: 'When the current site cannot take a phone call.' },
    ],
    localChallenges: [
      {
        title: 'Visitor season versus year-round residents',
        body: 'A beach cafe and a plumber do not share a homepage. We write the job the business actually sells.',
      },
      {
        title: 'South Coast confusion',
        body: 'Calling every Carpinteria page Santa Barbara trains Google and customers to skip the town they typed.',
      },
    ],
    faqs: [
      {
        category: 'websites',
        question: 'Do you meet in Carpinteria?',
        answer:
          'Yes, when the project needs it. The office is 10 E Yanonali St Ste 150, Santa Barbara. Call (805) 307-7600.',
      },
      {
        category: 'websites',
        question: 'Is a website included in the Local Lead Plan?',
        answer:
          'Yes. The Local Lead Plan is $297/mo or $2,970/yr and includes a custom marketing site, typically live in 30 days once we have logins, photos, and content.',
      },
      {
        category: 'getting-started',
        question: 'How do we start?',
        answer: 'Get started or schedule a call. Bring photos you own and the services you want on the site.',
      },
    ],
    nearbyLinks: [
      { label: 'Carpinteria SEO', href: '/carpinteria-seo' },
      { label: 'Carpinteria digital marketing', href: '/carpinteria-digital-marketing' },
      { label: 'Santa Barbara web design', href: '/santa-barbara-web-design' },
      { label: 'Website design services', href: '/services/web-design' },
    ],
    relatedResources: ['web-design-cost-santa-barbara', 'small-business-website-guide'],
    comparison: {
      caption: 'Which URL owns which Carpinteria search',
      columns: ['Search intent', 'Canonical page', 'Keep separate'],
      rows: [
        ['Carpinteria web design', 'This page', 'Santa Barbara web design stays on its own URL'],
        ['Carpinteria SEO', '/carpinteria-seo', 'Search and Maps, not the site build'],
        ['Carpinteria digital marketing', '/carpinteria-digital-marketing', 'The city overview'],
      ],
    },
  },
  {
    slug: 'lompoc-web-design',
    city: 'Lompoc',
    pageType: 'web-design',
    sketch: 'lompoc',
    workSlugs: ['mastercraft-motors'],
    metaTitle: 'Lompoc Web Design',
    metaDescription:
      'Lompoc web design for Old Town, H Street, and Vandenberg-area businesses. Phone-first sites that say Lompoc. Book a call.',
    h1: 'Lompoc web design',
    dateModified: '2026-12-22',
    heroLede:
      'A Lompoc site that reads like Santa Barbara wine country loses the person running errands on H Street. The page has to say Lompoc and the next step.',
    heroImage: northCountyHero,
    answerFirst:
      'Lompoc web design at Santa Barbara Marketing Co is custom websites for Lompoc businesses: Old Town storefronts, H Street trades, and households tied to Vandenberg. The Local Lead Plan is $297/mo or $2,970/yr. Lompoc SEO and digital marketing stay on their own pages. The office is in Santa Barbara.',
    intro:
      'Lompoc is not a smaller Santa Barbara and it is not the Santa Ynez Valley with the name swapped. Old Town still has walk-in storefronts. H Street is errand traffic from a car. Vandenberg schedules change when people can call. Flower season brings visitors. It does not replace year-round searches for dentists, auto repair, and contractors.\n\nWe design the site for that city. Bilingual pages are scoped when a real share of customers look in Spanish. This page completes Lompoc next to SEO and digital marketing.',
    marketProfile:
      'Phone-first layout matters because a lot of Lompoc search happens from a car or a break on base-adjacent streets. Tap-to-call, hours, and a short service list beat a long brand film. Photos should show the actual shop or crew.\n\nThe build scope matches other client sites: keyword research, the site, local SEO, schema, speed, and full CRM integration when follow-up is part of the plan. We will not publish a page for every block.',
    neighborhoods: [
      { name: 'Old Town', context: 'Walk-in and repeat local. Hours and photos that match the block.' },
      { name: 'H Street', context: 'Errand traffic. Service names that match the search.' },
      { name: 'Ocean Avenue', context: 'Resident corridor. Not a weekend visitor guide.' },
      { name: 'Vandenberg-adjacent', context: 'Shift schedules. Open-now facts matter.' },
    ],
    searchBehavior:
      'Queries look like web design Lompoc or a trade plus Lompoc. This page owns the Lompoc web design search. Santa Maria web design stays next door, not cloned.',
    dominantIndustries: ['home-services', 'auto-repair', 'medical-wellness', 'restaurants-hospitality'],
    serviceRelevance: [
      { service: 'web-design', why: 'The Lompoc site build.' },
      { service: 'local-seo', why: 'The listing has to match the site.' },
      { service: 'spanish-language-marketing', why: 'When Spanish pages are a real customer need.' },
    ],
    localChallenges: [
      {
        title: 'North County is not one city',
        body: 'A Lompoc pin does not win Santa Maria. The site should not pretend otherwise.',
      },
      {
        title: 'Visitor season is not the whole economy',
        body: 'Flower fields matter for some businesses. Trades still need resident pages in January.',
      },
    ],
    faqs: [
      {
        category: 'websites',
        question: 'Do you have a Lompoc office?',
        answer:
          'No. The office is 10 E Yanonali St Ste 150, Santa Barbara, CA 93101. Lompoc work is remote plus visits when the project needs them.',
      },
      {
        category: 'websites',
        question: 'Can the site be in Spanish?',
        answer:
          'Yes, when Spanish-speaking customers are a real share of the work. Those pages are written, not machine-toggled.',
      },
      {
        category: 'getting-started',
        question: 'How do we start?',
        answer: 'Get started or schedule a call. The Local Lead Plan is $297/mo or $2,970/yr.',
      },
    ],
    nearbyLinks: [
      { label: 'Lompoc SEO', href: '/lompoc-seo' },
      { label: 'Lompoc digital marketing', href: '/lompoc-digital-marketing' },
      { label: 'Santa Maria web design', href: '/santa-maria-web-design' },
      { label: 'Santa Barbara web design', href: '/santa-barbara-web-design' },
    ],
    relatedResources: ['web-design-cost-santa-barbara', 'small-business-website-guide'],
    comparison: {
      caption: 'Which URL owns which Lompoc search',
      columns: ['Search intent', 'Canonical page', 'Keep separate'],
      rows: [
        ['Lompoc web design', 'This page', 'Santa Maria web design stays next door'],
        ['Lompoc SEO', '/lompoc-seo', 'Search and Maps, not the site build'],
        ['Lompoc digital marketing', '/lompoc-digital-marketing', 'The city overview'],
      ],
    },
  },
  {
    slug: 'san-luis-obispo-web-design',
    city: 'San Luis Obispo',
    pageType: 'web-design',
    sketch: 'slo',
    workSlugs: ['gizzmovest', 'cushion-foamz'],
    metaTitle: 'San Luis Obispo Web Design',
    metaDescription:
      'San Luis Obispo web design from a Santa Barbara agency. Separate county, honest radius, phone-first sites. Book a call.',
    h1: 'San Luis Obispo web design',
    dateModified: '2026-12-22',
    heroLede:
      'San Luis Obispo is an hour up the 101 and a different map. Downtown Higuera, Cal Poly, and the Madonna corridor do not share a homepage with State Street.',
    heroImage: coastHero,
    answerFirst:
      'San Luis Obispo web design at Santa Barbara Marketing Co is custom websites for businesses whose customers are in SLO County. We are based in Santa Barbara and do not pretend to have an SLO office. The Local Lead Plan is $297/mo or $2,970/yr. San Luis Obispo SEO stays on its own page.',
    intro:
      'People searching web design San Luis Obispo want a site that speaks to SLO customers, not a tour of Santa Barbara neighborhoods. Downtown, campus, and Los Osos Valley Road are their own geography. We take the work remotely: calls, shared logins, and a written plan. We do not invent an SLO storefront.\n\nThis page expands the SLO cluster next to San Luis Obispo SEO. Digital marketing for SLO is the sibling page.',
    marketProfile:
      'Downtown Higuera behaves like a walkable core. A site that leads with Santa Barbara wine country is the wrong first screen. Cal Poly adds move-in, parents weekend, and graduation weeks. Service businesses near campus should know which of those weeks they want.\n\nLos Osos and Morro Bay are close on a map and separate in search. If you serve them, say so as a drive you will make. The site still names San Luis Obispo as the home market when that is true.',
    neighborhoods: [
      { name: 'Downtown Higuera and Garden', context: 'Walkable core. Hours and a map on the first screen.' },
      { name: 'Cal Poly edge', context: 'Student and parent calendars.' },
      { name: 'Madonna corridor', context: 'Errand and auto traffic.' },
      { name: 'Los Osos and Morro Bay', context: 'Name them only if you will take the drive.' },
    ],
    searchBehavior:
      'Queries use San Luis Obispo, SLO, and sometimes Cal Poly. This page owns SLO web design. Santa Barbara web design stays on its own URL.',
    dominantIndustries: ['restaurants-hospitality', 'professional-services', 'home-services', 'medical-wellness'],
    serviceRelevance: [
      { service: 'web-design', why: 'The SLO site build.' },
      { service: 'seo', why: 'Pages that match SLO searches.' },
      { service: 'local-seo', why: 'The listing has to match the SLO door.' },
    ],
    localChallenges: [
      {
        title: 'County line is real',
        body: 'A Santa Barbara pin does not need to rank in SLO. Your pin does. The site should say San Luis Obispo.',
      },
      {
        title: 'No fake local office',
        body: 'We will not invent a suite on Higuera. Proximity theater is not a design strategy.',
      },
    ],
    faqs: [
      {
        category: 'websites',
        question: 'Do you have a San Luis Obispo office?',
        answer:
          'No. The office is 10 E Yanonali St Ste 150, Santa Barbara, CA 93101. SLO work is remote. Call (805) 307-7600.',
      },
      {
        category: 'websites',
        question: 'Is this the same as San Luis Obispo SEO?',
        answer: 'No. SEO is search. This page is the website. Both can sit in one plan.',
      },
      {
        category: 'getting-started',
        question: 'How do we start?',
        answer: 'Get started or schedule a call.',
      },
    ],
    nearbyLinks: [
      { label: 'San Luis Obispo SEO', href: '/san-luis-obispo-seo' },
      { label: 'San Luis Obispo digital marketing', href: '/san-luis-obispo-digital-marketing' },
      { label: 'Central Coast marketing', href: '/central-coast-marketing' },
      { label: 'Santa Barbara web design', href: '/santa-barbara-web-design' },
    ],
    relatedResources: ['web-design-cost-santa-barbara', 'small-business-website-guide'],
    comparison: {
      caption: 'Which URL owns which SLO search',
      columns: ['Search intent', 'Canonical page', 'Keep separate'],
      rows: [
        ['San Luis Obispo web design', 'This page', 'Santa Barbara web design stays on its own URL'],
        ['San Luis Obispo SEO', '/san-luis-obispo-seo', 'Search and Maps, not the site build'],
        ['SLO digital marketing', '/san-luis-obispo-digital-marketing', 'The city overview'],
      ],
    },
  },
  {
    slug: 'san-luis-obispo-digital-marketing',
    city: 'San Luis Obispo',
    pageType: 'overview',
    sketch: 'slo',
    workSlugs: ['gizzmovest', 'freds-upholstery'],
    metaTitle: 'San Luis Obispo Digital Marketing',
    metaDescription:
      'San Luis Obispo digital marketing from Santa Barbara: websites, local SEO, and Google Ads for SLO County businesses. Book a call.',
    h1: 'San Luis Obispo digital marketing',
    dateModified: '2026-12-22',
    heroLede:
      'SLO marketing is a county problem, not a Santa Barbara paragraph with the city swapped. Downtown, campus, and the coast towns next door search differently.',
    heroImage: coastHero,
    answerFirst:
      'San Luis Obispo digital marketing at Santa Barbara Marketing Co covers websites, local SEO, Google Business Profile work, and Google Ads for businesses in SLO County. We work from Santa Barbara. The Local Lead Plan is $297/mo or $2,970/yr. Google Ads management is $150/mo plus ad spend.',
    intro:
      'A restaurant on Higuera, a clinic near Cal Poly, and a contractor who drives to Los Osos are not buying the same campaign. Digital marketing for San Luis Obispo means choosing the channel that matches the job, then making the site and the listing able to take the call.\n\nThis page completes the SLO cluster: SEO, web design, and the city overview. Santa Barbara digital marketing stays on its own URL.',
    marketProfile:
      'Found and chosen still come first. Maps and organic search carry a lot of SLO local demand. Ads help when the phone needs to ring while organic work compounds. Follow-up on a full CRM keeps the lead from dying in voicemail.\n\nWe will not sell a Central Coast retainer that hides SLO inside a Santa Barbara report. If your customers are in Santa Barbara, you do not belong on this page.',
    neighborhoods: [
      { name: 'Downtown SLO', context: 'Visitor and resident mix. Hours and photos decide a lot of taps.' },
      { name: 'Cal Poly', context: 'Calendar-driven demand. Offers should match the weeks you want.' },
      { name: 'Madonna and LOVR', context: 'Errand searches from a car.' },
      { name: 'Nearby coast towns', context: 'Separate packs. Claim them only with an honest service area.' },
    ],
    searchBehavior:
      'Queries look like digital marketing San Luis Obispo, marketing agency SLO, or a trade plus SLO. This page is the city overview. SEO and web design keep their own URLs.',
    dominantIndustries: ['restaurants-hospitality', 'professional-services', 'home-services', 'medical-wellness'],
    serviceRelevance: [
      { service: 'local-seo', why: 'Maps and the listing for SLO searches.' },
      { service: 'web-design', why: 'The site that has to take the call.' },
      { service: 'google-ads', why: 'Paid search when the week can support the budget.' },
      { service: 'marketing-automation', why: 'Follow-up after the lead arrives.' },
    ],
    localChallenges: [
      {
        title: 'Do not fold SLO into Santa Barbara',
        body: 'Different county, different competitors, different queries. The overview page has to say San Luis Obispo.',
      },
      {
        title: 'Ads still need a budget',
        body: 'Management is $150/mo. Ad spend starts at $300/mo, with $500+ recommended for competitive trades.',
      },
    ],
    faqs: [
      {
        category: 'working-together',
        question: 'Are you a San Luis Obispo marketing agency with a local office?',
        answer:
          'We take SLO work. The office is in Santa Barbara at 10 E Yanonali St Ste 150. We will not invent an SLO suite.',
      },
      {
        category: 'working-together',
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
      { label: 'San Luis Obispo SEO', href: '/san-luis-obispo-seo' },
      { label: 'San Luis Obispo web design', href: '/san-luis-obispo-web-design' },
      { label: 'Central Coast marketing', href: '/central-coast-marketing' },
      { label: 'Central Coast Google Ads', href: '/central-coast-google-ads' },
      { label: 'Santa Barbara marketing agency', href: '/santa-barbara-digital-marketing' },
    ],
    relatedResources: ['marketing-agency-cost-santa-barbara', 'seo-vs-google-ads'],
    comparison: {
      caption: 'Which URL owns which SLO marketing search',
      columns: ['Search intent', 'Canonical page', 'Keep separate'],
      rows: [
        ['San Luis Obispo digital marketing', 'This page', 'Santa Barbara marketing agency stays on its own URL'],
        ['San Luis Obispo SEO', '/san-luis-obispo-seo', 'Search work only'],
        ['San Luis Obispo web design', '/san-luis-obispo-web-design', 'The site build only'],
      ],
    },
  },
]
