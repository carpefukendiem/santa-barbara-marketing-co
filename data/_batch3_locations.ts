import type { Location } from './locations';
import { photos, type SiteImage } from './images';

const valleyHero: SiteImage = {
  ...photos.localStreet,
  alt: 'White Spanish-colonial houses, palms, and the Santa Ynez Mountains.',
};

const northCountyHero: SiteImage = {
  ...photos.communitySantaMaria,
  alt: 'Crop rows and hills under a clear sky in northern Santa Barbara County.',
};

const coastHero: SiteImage = {
  ...photos.hero,
  alt: 'Santa Barbara coastline at sunset. Santa Barbara Marketing Co. is based here and also takes San Luis Obispo work.',
};

const courthouseHero: SiteImage = {
  ...photos.communitySantaBarbara,
  alt: 'Santa Barbara County Courthouse, with its clock tower, palms, and lawn.',
};

export const batch3Locations: Location[] = [
  {
    slug: 'santa-ynez-valley-web-design',
    city: 'Santa Ynez Valley',
    pageType: 'web-design',
    sketch: 'valley',
    workSlugs: ['mission-sanitation'],
    metaTitle: 'Santa Ynez Valley Web Design',
    metaDescription:
      'Web design for Solvang, Buellton, Los Olivos, and Santa Ynez. Visitor pages and resident pages on one site, built to load on a phone. Book a call.',
    h1: 'Web design for Solvang, Buellton, and the Santa Ynez Valley',
    answerFirst:
      'Santa Barbara Marketing Co. builds websites for Santa Ynez Valley businesses: tasting rooms, shops on Mission Drive, and trades that serve Solvang, Buellton, Los Olivos, and Santa Ynez. A marketing site is included in the Local Lead Plan at $297/mo or $2,970/yr and is typically live in 30 days once we have logins, photos, and content. We are based at 10 E Yanonali St, Santa Barbara.',
    heroLede:
      'A Solvang visitor, a Buellton commuter, and a Los Olivos tasting appointment are not the same person on the same page. The site has to say which town you are in, and what to do next, before the phone signal drops on Highway 246.',
    heroImage: valleyHero,
    dateModified: '2026-12-09',
    intro:
      'The Santa Ynez Valley is one wine country on a map and four different decisions on a phone. Solvang searchers are often visitors who have already parked. They want hours, a short walk, and a reason to step inside before the next Danish bakery. Buellton sits on the 101. A lot of those sessions are people passing through or living just off Avenue of the Flags, comparing a service they will use again. Los Olivos is appointment and tasting-room traffic: fewer sessions, longer consideration, and a page that has to look specific or it looks like a template. Santa Ynez and the horse properties around it search more like a small town than a tourist strip.\n\nWe design the website for that split. One brand, one phone number, and pages that do not pretend Mission Drive and a Buellton service bay are the same storefront. Santa Barbara Marketing Co. is based in Santa Barbara. Valley clients work with us by phone and shared logins. For a Solvang operator, we built the site for Mission Sanitation, a portable restroom rental company, with chat leads that reach the owner by text. That is a valley website with a real next step, not a brochure.',
    marketProfile:
      'Solvang web design fails when the first screen could belong to any coastal town. Visitors already know they are in Solvang. They need the offer, the hours, and whether you can take them today. A cinematic homepage that hides the phone number loses the person standing on Copenhagen Drive. Danish and visitor language can be a real page when you serve that crowd. It should not be the only page if residents in Santa Ynez hire you in January, when the sidewalks are quiet.\n\nBuellton is the practical town. Avenue of the Flags and the 101 frontage reward clear service lists, prices you are willing to publish, and a tap-to-call target. People comparing from a car will not pinch-zoom a desktop layout. Winery and tasting pages that live in Buellton still need club, allocation, and visit rules in plain language. We will not invent a wine club you do not run.\n\nLos Olivos and the smaller tasting rooms win on specificity. A page that names the road, the visit length, and how to book beats a regional "Santa Barbara wine" template. Santa Ynez village and Ballard are quieter. Home services, equine-adjacent trades, and professional offices there should say Santa Ynez, not only Solvang, or the resident who typed the village name bounces.\n\nPhotography is the other trap. Stock vines do not prove you have a counter in Solvang or a yard in Buellton. We use photos you own, compressed, with the town named in the page that matches the photo. The build is the same scope we use on client sites: keyword research, competitive analysis, graphic creation, the site itself, local SEO, in-depth schema, speed optimization, and full CRM integration when follow-up is part of the plan. The parent offer for the website is web design in Santa Barbara. This page is the valley version of that work.',
    neighborhoods: [
      {
        name: 'Solvang',
        context:
          'Visitor-first sidewalks. Hours, a map, and a tap have to sit in the first screen.',
      },
      {
        name: 'Buellton',
        context:
          '101 and Avenue of the Flags. Service lists and a phone number beat atmosphere.',
      },
      {
        name: 'Los Olivos',
        context:
          'Tasting rooms and appointments. The page should say how a visit actually works.',
      },
      {
        name: 'Santa Ynez',
        context:
          'Residents and property searches. Name the village or you look like a Solvang tourist site.',
      },
      {
        name: 'Ballard and Los Alamos',
        context:
          'Smaller places we cover from valley pages when the business truly serves them, not as cloned URLs.',
      },
    ],
    searchBehavior:
      'Valley website searches split by town name. People type web design plus Santa Ynez, or they type the business category plus Solvang, Buellton, or Los Olivos and then judge the site they open. Tourist queries want "open now," parking, and a short decision. Resident queries want a company they might hire again, with a service area that includes the village they live in. Winery queries add club and tasting language that a contractor site should never copy.\n\nA single homepage that only says Santa Ynez Valley is too vague for Solvang and too touristy for a Buellton plumber. We share navigation and a phone number, then let each town page carry the proof that town requires. We do not publish a doorway for every cross street. If the search behavior is the same, one page is the honest architecture.',
    dominantIndustries: [
      'wineries',
      'restaurants-hospitality',
      'home-services',
      'professional-services',
    ],
    serviceRelevance: [
      {
        service: 'web-design',
        why: 'The parent website offer. Valley pages are the local version: town-specific screens, not a second agency.',
      },
      {
        service: 'local-seo',
        why: 'The site has to agree with the Google Business Profile for the town where the pin actually sits.',
      },
      {
        service: 'google-business-profile',
        why: 'Maps drops visitors on a deep link. That URL has to name the town and show a working phone number.',
      },
      {
        service: 'ecommerce-websites',
        why: 'Wine clubs and valley shops that ship or take pickup need a store, not a brochure with a PayPal button.',
      },
    ],
    localChallenges: [
      {
        title: 'One homepage cannot speak for four towns',
        body: 'Solvang visitors and Santa Ynez residents bounce off copy written for the other. We split pages where the intent splits and keep one domain so you are not maintaining four brands.',
      },
      {
        title: 'Tourist photos on a resident service business',
        body: 'A tasting-room aesthetic on a Buellton contractor site makes the wrong promise. The first screen should match the job you want, in the town you want it.',
      },
      {
        title: 'Slow pages on 246 and inside thick-walled shops',
        body: 'Cellular in the valley is uneven. Heavy video and uncompressed galleries stall the decision. We treat first-load weight as part of the design.',
      },
    ],
    faqs: [
      {
        question: 'Can one website serve Solvang, Buellton, and Los Olivos?',
        answer:
          'Yes, if the pages are actually different. Shared brand, shared phone, separate proof for visitor Solvang and resident Buellton or Santa Ynez. Four thin copies of the same paragraph will not help. Call (805) 307-7600 or email info@sbmc.io if you want that outline.',
        category: 'websites',
      },
      {
        question: 'How fast can a valley marketing site go live?',
        answer:
          'Live in 30 days once we have your logins, photos, and content. Wine club rules, booking tools, or a large photo library add time, and we date that in writing. Cancel anytime with 30-day written notice on the Local Lead Plan.',
        category: 'websites',
      },
      {
        question: 'Do you have an office in Solvang?',
        answer:
          'No. Santa Barbara Marketing Co. is at 10 E Yanonali St, Ste 150, Santa Barbara, CA 93101. Valley work happens by phone, email, and shared logins. Founded in 2026.',
        category: 'getting-started',
      },
      {
        question: 'Is web design included in the monthly plan?',
        answer:
          'A marketing website is part of the Local Lead Plan at $297/mo or $2,970/yr. A full online store is scoped separately. We will say which one you need before you start.',
        category: 'homepage',
      },
    ],
    nearbyLinks: [
      { label: 'Winery website guide', href: '/resources/winery-website-guide-santa-ynez' },
      { label: 'Central Coast marketing', href: '/central-coast-marketing' },
      { label: 'Santa Ynez Valley marketing', href: '/santa-ynez-valley-digital-marketing' },
      { label: 'Santa Ynez Valley SEO', href: '/santa-ynez-valley-seo' },
      { label: 'Santa Barbara web design', href: '/santa-barbara-web-design' },
      { label: 'Winery marketing', href: '/industries/wineries' },
      { label: 'Lompoc SEO', href: '/lompoc-seo' },
      { label: 'Santa Maria web design', href: '/santa-maria-web-design' },
      { label: 'Online stores for Santa Barbara brands', href: '/services/ecommerce-websites' },
    ],
    relatedResources: ['web-design-cost-santa-barbara', 'small-business-website-guide'],
  },
  {
    slug: 'lompoc-seo',
    city: 'Lompoc',
    pageType: 'seo',
    sketch: 'lompoc',
    metaTitle: 'Lompoc SEO Agency',
    metaDescription:
      'Lompoc SEO for Old Town, H Street, and Vandenberg-area businesses. Map Pack, service pages, and a listing that matches the shop. Book a call.',
    h1: 'Lompoc SEO for Old Town, H Street, and Vandenberg',
    answerFirst:
      'Lompoc SEO at Santa Barbara Marketing Co. is local search for businesses in Lompoc: the Google Business Profile, service pages, and the calls those pages should produce. The Local Lead Plan is $297/mo or $2,970/yr. The primary Santa Barbara SEO offer stays on the Santa Barbara SEO page. This page is Lompoc only.',
    heroLede:
      'A Lompoc pin does not win Santa Maria, and a Santa Barbara agency page does not answer someone who typed Lompoc on purpose. Search here is H Street errands, Old Town walk-ins, and Vandenberg schedules.',
    heroImage: northCountyHero,
    dateModified: '2026-12-09',
    intro:
      'Lompoc is not a smaller Santa Barbara and it is not the Santa Ynez Valley with the name swapped. Old Town still has storefronts people walk to. H Street is the commercial strip where errands and "near me" searches happen from a car. Ocean Avenue and the west side mix residents with people tied to Vandenberg, whose hours follow shifts rather than a tasting-room calendar. Flower-field season brings visitors. It does not replace the year-round searches for dentists, auto repair, contractors, and food.\n\nSEO for this city means a listing and a site that can win the searches a Lompoc address can honestly enter. We will not promise the Santa Barbara Map Pack from an H Street pin. We will not publish a page for every block. The Lompoc digital marketing page is the city overview. This page is the search work: categories, pages, reviews, and whether the site agrees with the profile.',
    marketProfile:
      'Google Local still weighs proximity. If the customer is standing in Old Town, a pin on the edge of town is at a disadvantage for that pack, and a pin in Santa Maria is usually out of the conversation. Citywide Lompoc terms are winnable when the category, the reviews, and the website all describe the same business. Neighborhood-level "near me" from the other end of town is a different fight. We say which is which before anyone writes a page.\n\nBilingual search is part of Lompoc in a way a Solvang visitor page is not. If a real share of your customers look in Spanish, those pages should be written, not machine-toggled. That is scoped work. Flower season and base-related population swings change volume. They should not change your categories every Friday.\n\nThe practical SEO system here is short. Clean up the Google Business Profile so the category matches the job. Make the website say Lompoc in the places Lompoc customers land. Ask for reviews after real jobs. Earn mentions you would have earned anyway. Measure calls and direction requests. A blog about "things to do in Lompoc" is not the job unless you are in hospitality and the article answers a question guests actually have.\n\nSanta Barbara Marketing Co. was founded in 2026. The office is in Santa Barbara. Lompoc clients get the same build scope we use elsewhere: keyword research, competitive analysis, graphic creation, the site, local SEO, in-depth schema, speed optimization, and full CRM integration when that is part of the plan. Ad spend, if you want it, is separate from the $297/mo plan.',
    neighborhoods: [
      {
        name: 'Old Town',
        context:
          'Walk-in and repeat local. The listing needs hours and photos that match the block.',
      },
      {
        name: 'H Street',
        context:
          'Errand and near-me traffic. Service names should match what people type from the car.',
      },
      {
        name: 'Ocean Avenue',
        context:
          'Resident corridor. Pages should not read like a weekend visitor guide.',
      },
      {
        name: 'Vandenberg-adjacent',
        context:
          'Shift schedules and households tied to the base. Hours and "open now" matter more than slogans.',
      },
    ],
    searchBehavior:
      'Queries look like the trade plus Lompoc, or the trade plus "near me" while the person is already in town. SEO agency searches, including "seo agency lompoc," are a smaller set: owners comparing who will work on the listing and the site. We answer that search on this page. We do not stuff the city into every service label on the profile.\n\nVisitor intent spikes with flower season and weekend trips toward the valley. Hospitality and retail can use that. A plumber who buys tourist keywords will pay for clicks that never become a job on Laurel. We separate those intents in the keyword list and we will tell you which bucket a term belongs in.',
    dominantIndustries: [
      'home-services',
      'auto-repair',
      'restaurants-hospitality',
      'medical-wellness',
    ],
    serviceRelevance: [
      {
        service: 'seo',
        why: 'The Santa Barbara SEO page is the parent offer. Lompoc gets its own keyword set and its own pages.',
      },
      {
        service: 'local-seo',
        why: 'Map Pack work for a Lompoc pin: categories, reviews, and city pages that match the listing.',
      },
      {
        service: 'google-business-profile',
        why: 'Most Lompoc service searches are decided on the listing before the website gets a second click.',
      },
      {
        service: 'web-design',
        why: 'SEO on a slow or vague site leaks the clicks you earn. The page has to name Lompoc and take the call.',
      },
    ],
    localChallenges: [
      {
        title: 'A Santa Maria or Santa Barbara page answering a Lompoc query',
        body: 'People who add Lompoc to the search want a Lompoc business. County boilerplate does not do that. This page exists so the overview and the SEO offer are not the same URL.',
      },
      {
        title: 'Chasing valley tourist terms from an H Street pin',
        body: 'Solvang and Los Olivos searches have their own packs. A Lompoc contractor usually wants resident and base-area jobs. We will not spend the month on keywords the pin cannot win.',
      },
      {
        title: 'A listing that still describes 2018',
        body: 'Wrong hours, a generic category, and no recent photos make Google and the customer guess. The first SEO month is often the profile, not a pile of articles.',
      },
    ],
    faqs: [
      {
        question: 'How is Lompoc SEO different from the Lompoc marketing page?',
        answer:
          'The marketing page is the city overview: websites, ads, and follow-up. This page is search: the Map Pack, the pages, and the listing. If you only need the full plan, start with the overview and the Local Lead Plan at $297/mo or $2,970/yr.',
        category: 'seo',
      },
      {
        question: 'Can a Lompoc business rank in Santa Barbara?',
        answer:
          'Sometimes for broad terms, rarely for Santa Barbara near-me packs. Proximity is a real limit. We plan Lompoc and the west valley towns you actually serve, and we say when a keyword is out of range.',
        category: 'seo',
      },
      {
        question: 'Do you write a page for every Lompoc neighborhood?',
        answer:
          'No. Old Town, H Street, and Vandenberg-related demand are different enough to talk about. A cloned page per street is doorway spam. We write a URL when the searcher is different.',
        category: 'seo',
      },
      {
        question: 'How do we start?',
        answer:
          'Email info@sbmc.io or call (805) 307-7600. Cancel anytime with 30-day written notice. The office is 10 E Yanonali St, Ste 150, Santa Barbara, CA 93101. Founded in 2026.',
        category: 'getting-started',
      },
    ],
    nearbyLinks: [
      { label: 'Lompoc digital marketing', href: '/lompoc-digital-marketing' },
      { label: 'Santa Barbara SEO', href: '/santa-barbara-seo' },
      { label: 'Local SEO services', href: '/services/local-seo' },
      { label: 'Lompoc web design', href: '/lompoc-web-design' },
      { label: 'Santa Maria SEO', href: '/santa-maria-seo' },
      { label: 'Santa Ynez Valley websites', href: '/santa-ynez-valley-web-design' },
      { label: 'Google Maps optimization', href: '/services/google-business-profile' },
    ],
    relatedResources: ['local-seo-santa-barbara', 'how-to-rank-in-google-maps'],
  },
  {
    slug: 'san-luis-obispo-seo',
    city: 'San Luis Obispo',
    pageType: 'seo',
    sketch: 'slo',
    metaTitle: 'San Luis Obispo SEO',
    metaDescription:
      'San Luis Obispo SEO from a Santa Barbara agency. Separate county, separate Map Pack, honest radius. Local Lead Plan $297/mo. Book a 20-minute call.',
    h1: 'San Luis Obispo SEO for a different county than Santa Barbara',
    answerFirst:
      'San Luis Obispo SEO is search work for businesses whose customers are in SLO County. Santa Barbara Marketing Co. is based in Santa Barbara and does not pretend to have a San Luis Obispo office. The Local Lead Plan is $297/mo or $2,970/yr. Santa Barbara SEO stays on its own page.',
    heroLede:
      'San Luis Obispo is an hour up the 101 and a different map. Cal Poly, downtown Higuera, and the Madonna corridor do not share a pack with State Street. We will not paste Santa Barbara paragraphs onto this city.',
    heroImage: coastHero,
    dateModified: '2026-12-09',
    intro:
      'People searching "seo san luis obispo" are usually owners in SLO County who want the listing and the website fixed, not a tour of Santa Barbara neighborhoods. Downtown SLO, the Cal Poly edge, Los Osos, and the commercial strips toward Madonna are their own geography. A pin in San Luis Obispo competes with SLO businesses. Our pin in Santa Barbara does not need to rank there. Your pin does.\n\nThat is the whole point of a separate page. Santa Maria SEO is North Santa Barbara County. Lompoc SEO is the west side of that county. San Luis Obispo is the next county north. The drive is real, the competitors are different, and the queries are different. We take the work remotely: calls, shared logins, and a written plan. We do not invent an SLO storefront.',
    marketProfile:
      'Downtown Higuera and Garden Street behave like a walkable core. Restaurants, shops, and professional offices get searched by students, residents, and weekend visitors who already decided to be downtown. A site that leads with Santa Barbara wine country is the wrong first screen. Cal Poly adds a calendar Santa Barbara does not have: move-in, parents weekend, graduations, and summer slowdowns. Service businesses near campus should know which of those weeks they actually want.\n\nLos Osos, Morro Bay, and the Five Cities are close on a regional map and separate in Google Maps. A San Luis Obispo pin does not automatically own those packs. If you serve them, say so as a service area you will drive, and keep the landing page honest about where the shop is. Atascadero and Paso Robles are farther still. We will not draw a radius that covers the entire Central Coast unless that is how you already operate and the economics work.\n\nThe SEO itself is ordinary and specific. Categories and services on the Google Business Profile, pages that match the jobs you sell in this county, reviews you earned, and a site that loads on a phone. Keyword research and competitive analysis happen against SLO results, not against a Santa Barbara screenshot. Schema, speed, and full CRM follow-up are part of the build when the plan includes them. We measure calls and forms. We do not sell a rank guarantee for Higuera Street.',
    neighborhoods: [
      {
        name: 'Downtown Higuera and Garden',
        context:
          'Walkable core. Hours, a map, and a page that assumes the person is already in SLO.',
      },
      {
        name: 'Cal Poly edge',
        context:
          'Student and parent calendars. Offers should match the weeks you want that crowd.',
      },
      {
        name: 'Madonna and Los Osos Valley Road',
        context:
          'Errand and auto corridors. Near-me packs follow the pin, not the county line.',
      },
      {
        name: 'Los Osos and Morro Bay',
        context:
          'Separate packs. Only claim them if you will actually take the drive.',
      },
    ],
    searchBehavior:
      'SLO searches use San Luis Obispo, SLO, and sometimes a neighborhood or Cal Poly as the modifier. "Near me" still depends on where the phone is. A student on campus and a homeowner in Los Osos are not looking at the same three listings. Agency queries such as "seo san luis obispo" and "san luis obispo seo" are this page. They should not land on a Santa Maria article that happens to rank because the words are similar.\n\nWe keep Santa Barbara SEO and this SLO page on different URLs so they do not compete with each other. If your customers are in Santa Barbara, you do not belong here.',
    dominantIndustries: [
      'restaurants-hospitality',
      'professional-services',
      'home-services',
      'medical-wellness',
    ],
    serviceRelevance: [
      {
        service: 'seo',
        why: 'Parent SEO offer. This page is the San Luis Obispo county version, not a second Santa Barbara SEO page.',
      },
      {
        service: 'local-seo',
        why: 'Map Pack and Google Business Profile work use the client pin in SLO County, not our Santa Barbara address.',
      },
      {
        service: 'web-design',
        why: 'Search traffic still dies on a slow page. The site should read as San Luis Obispo if that is where you trade.',
      },
      {
        service: 'google-business-profile',
        why: 'Categories, hours, and photos are the first result for most local SLO queries.',
      },
    ],
    localChallenges: [
      {
        title: 'Treating SLO as a Santa Barbara suburb',
        body: 'It is a different county with different competitors. Copy that tours State Street and the Funk Zone tells an SLO owner you did not look at their market.',
      },
      {
        title: 'A radius that quietly includes half the Central Coast',
        body: 'Paso Robles, Santa Maria, and downtown SLO are not one pack. We write the service area you will staff, then stop.',
      },
      {
        title: 'Expecting our Santa Barbara listing to rank in SLO',
        body: 'Your customers find your listing. Our office stays in Santa Barbara. SEO work is done on your profile and your site.',
      },
    ],
    faqs: [
      {
        question: 'Do you have an office in San Luis Obispo?',
        answer:
          'No. The office is 10 E Yanonali St, Ste 150, Santa Barbara, CA 93101. Phone (805) 307-7600. Email info@sbmc.io. SLO work is remote: calls, logins, and a written plan. Founded in 2026.',
        category: 'getting-started',
      },
      {
        question: 'Will this page compete with your Santa Barbara SEO page?',
        answer:
          'It should not. Santa Barbara SEO terms stay on the Santa Barbara SEO page. This page targets San Luis Obispo searches only.',
        category: 'seo',
      },
      {
        question: 'Can you rank a Santa Barbara business in San Luis Obispo Maps?',
        answer:
          'Proximity makes that unlikely for near-me packs. If you have a real SLO location, that pin is what we optimize. If you drive up for jobs, we say what is realistic before we build pages.',
        category: 'seo',
      },
      {
        question: 'What does the monthly plan cost?',
        answer:
          'The Local Lead Plan is $297/mo or $2,970/yr. It includes the marketing site, local SEO, review requests, and follow-up. Cancel anytime with 30-day written notice. Ad spend is separate.',
        category: 'homepage',
      },
    ],
    nearbyLinks: [
      { label: 'Santa Barbara SEO', href: '/santa-barbara-seo' },
      { label: 'Local SEO for Google Maps', href: '/services/local-seo' },
      { label: 'Santa Maria SEO', href: '/santa-maria-seo' },
      { label: 'San Luis Obispo web design', href: '/san-luis-obispo-web-design' },
      { label: 'San Luis Obispo digital marketing', href: '/san-luis-obispo-digital-marketing' },
      { label: 'Lompoc SEO', href: '/lompoc-seo' },
      { label: 'Google Business Profile work', href: '/services/google-business-profile' },
      { label: 'Santa Barbara marketing agency', href: '/santa-barbara-digital-marketing' },
    ],
    relatedResources: ['how-much-does-seo-cost-santa-barbara', 'local-seo-santa-barbara'],
  },
  {
    slug: 'santa-barbara-advertising-agency',
    city: 'Santa Barbara',
    pageType: 'advertising',
    sketch: 'ads',
    workSlugs: ['101-jiu-jitsu-kickboxing'],
    metaTitle: 'Santa Barbara Advertising Agency',
    metaDescription:
      'Santa Barbara advertising agency for Google Ads and social ads. Google Ads management is $150/mo plus ad spend. Social ads are $200/mo plus ad spend, with custom graphics included.',
    h1: 'Santa Barbara advertising agency for Google Ads, Meta, and retargeting',
    answerFirst:
      'This is the paid advertising page: Google Ads management at $150/mo plus the budget you pay Google, and social ads at $200/mo plus the budget you pay Meta, with custom graphics included. The Santa Barbara marketing agency page is the broader offer (website, local SEO, and follow-up). Book a call at (805) 307-7600.',
    heroLede:
      'Advertising here means media you can pause: search ads, social ads, and retargeting for people who already visited. It is not the same job as building the website or earning the Map Pack.',
    heroImage: courthouseHero,
    dateModified: '2026-12-09',
    intro:
      'Owners searching for a Santa Barbara advertising agency are usually comparing who will run Google Ads or Meta, not who will rewrite the whole company. The marketing agency page on this site is that broader job: site, local search, reviews, and follow-up on the Local Lead Plan. This page is the media.\n\nGoogle Ads management is $150 a month. You pay Google for the clicks on your own card, and you own the account. Social ads, meaning Facebook and Instagram, are $200 a month plus the budget you pay Meta, with custom graphics included. There is no setup fee on either. Retargeting is not a third mystery product. It is how we spend part of that budget on people who already hit your site or your listing and did not call. If your category qualifies, Google Local Services Ads can sit beside Search. If they do not, we say so and run Search.',
    marketProfile:
      'Santa Barbara paid search mixes residents and visitors, and the auction changes with them. A State Street restaurant in July is not a Mesa plumber in February. Visitor clicks are short. Resident clicks for home services and professional firms are closer to a hire. We structure campaigns so those do not share one vague ad group.\n\nGoleta, Montecito, and Carpinteria can be in the geo when you actually serve them. A downtown pin advertising the entire county will buy clicks from people who will not drive. We set the radius from the jobs you want, including the ones you will decline. Fiesta, Solstice, and the summer peak change hospitality costs. They should be a calendar you approve, not a surprise invoice.\n\nRetargeting matters when the first visit is research: contractors, clinics, professional services, and shops with a considered purchase. It is a poor use of money when the searcher needed a same-hour plumber and already called someone else. We will say which you are.\n\nFor 101 Jiu Jitsu & Kickboxing in Goleta we built the site and then ran Google Ads for a summer membership special. That is an example of ads pointed at a real offer and a landing page, not a screenshot of a ranking. We do not publish cost-per-lead trophies from that work. Media math on your account uses your spend and your leads.',
    neighborhoods: [
      {
        name: 'Downtown and the Funk Zone',
        context:
          'Visitor and same-day intent. Ads need a page that can take the tap in a few minutes.',
      },
      {
        name: 'The Mesa and Upper State',
        context:
          'Resident services. Tight geos beat a countywide campaign that looks busy.',
      },
      {
        name: 'Goleta and Isla Vista',
        context:
          'A separate radius when the pin or the drive time is west. Campus calendars change social ads.',
      },
      {
        name: 'Montecito and Carpinteria',
        context:
          'Lower volume. Worth including only when you will take the job and the landing page says so.',
      },
    ],
    searchBehavior:
      'Advertising queries in this market use "advertising agency," "ad agency," "digital advertising," and "Google Ads" plus Santa Barbara. Those are this page and the Google Ads management page. "Marketing agency" and "Santa Barbara SEO" belong on their own URLs. We link to them. We do not try to rank this page for those phrases.\n\nPeople who click an ad still search the business name afterward. The site and the Google Business Profile have to match the ad. Sending paid traffic to a homepage that hides the phone number is how a $150 management fee rides on top of wasted media. We fix the destination or we do not scale the spend.',
    dominantIndustries: [
      'home-services',
      'restaurants-hospitality',
      'professional-services',
      'medical-wellness',
    ],
    serviceRelevance: [
      {
        service: 'google-ads',
        why: 'Primary paid search offer. $150/mo management, ad budget paid to Google, no setup fee.',
      },
      {
        service: 'meta-ads',
        why: 'Social ads at $200/mo plus the budget you pay Meta. Custom graphics included. Separate from the Google Ads fee.',
      },
      {
        service: 'local-service-ads',
        why: 'For trades Google allows in Local Services Ads. Included with Google Ads management when you qualify.',
      },
      {
        service: 'conversion-optimization',
        why: 'Retargeting and search ads both need a landing page that can take the call.',
      },
    ],
    localChallenges: [
      {
        title: 'Buying ads before the page can convert',
        body: 'Management is $150. The media can be much more. If the site is slow or the phone is buried, we pause the scale-up and fix the page.',
      },
      {
        title: 'One campaign for tourists and residents',
        body: 'They convert on different timelines. We split them when the offers are different, and we exclude the audience you do not want.',
      },
      {
        title: 'Treating retargeting as a guaranteed second chance',
        body: 'It reminds people who already showed interest. It does not invent demand. Frequency gets a cap so you are not following someone around the internet for a month.',
      },
    ],
    faqs: [
      {
        question: 'What does advertising management cost?',
        answer:
          'Google Ads management is $150/mo plus the ad budget you pay Google. Social ads are $200/mo plus the budget you pay Meta, with custom graphics included. You own the ad accounts. Cancel anytime with 30-day written notice.',
        category: 'ads',
      },
      {
        question: 'How is this different from the Santa Barbara marketing agency page?',
        answer:
          'That page is the full local system: website, local SEO, reviews, and follow-up on the Local Lead Plan at $297/mo or $2,970/yr. This page is paid advertising only. Many clients use both. They are not the same scope.',
        category: 'ads',
      },
      {
        question: 'Is retargeting included?',
        answer:
          'Yes, as part of the Google Ads or Meta budget we manage, when it fits the offer. It is not a third monthly fee. If retargeting would only annoy people who already called, we will not turn it on.',
        category: 'ads',
      },
      {
        question: 'Do you guarantee leads?',
        answer:
          'No. We control structure, tracking, and the landing page. We do not control the auction or whether the office answers. Email info@sbmc.io or call (805) 307-7600 to start. Founded in 2026.',
        category: 'ads',
      },
    ],
    nearbyLinks: [
      { label: 'Google Ads management for $150/mo', href: '/services/google-ads' },
      { label: 'Social ads management', href: '/services/social-ads' },
      { label: 'Santa Barbara Google Ads', href: '/santa-barbara-google-ads' },
      { label: 'Goleta Google Ads', href: '/goleta-google-ads' },
      { label: 'Full marketing for Santa Barbara businesses', href: '/santa-barbara-digital-marketing' },
      { label: 'Local Services Ads', href: '/services/local-service-ads' },
    ],
    relatedResources: ['google-ads-for-local-business', 'seo-vs-google-ads'],
  },
];
