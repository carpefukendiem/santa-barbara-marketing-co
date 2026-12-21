export type ALaCarteProofItem = {
  title: string;
  body: string;
};

export type ALaCarteDeliverable = {
  title: string;
  body: string;
};

export type ALaCartePageContent = {
  slug: string;
  proofTitle: string;
  proofLead: string;
  proofItems: ALaCarteProofItem[];
  deliverablesTitle: string;
  deliverablesLead: string;
  deliverables: ALaCarteDeliverable[];
  processTitle: string;
  processLead: string;
  process: ALaCarteDeliverable[];
  closeTitle: string;
  closeLead: string;
};

export const aLaCartePageContent: Record<string, ALaCartePageContent> = {
  'google-ads': {
    slug: 'google-ads',
    proofTitle: 'Search intent, blocked waste, and tracked conversions.',
    proofLead:
      'A local Google Ads account should show which searches you want, which searches you refuse, and whether a call or form actually happened. That is the command view we manage for you.',
    proofItems: [
      {
        title: 'High-intent local match',
        body: 'Campaigns are mapped to hire-intent queries in Santa Barbara County, not broad curiosity clicks.',
      },
      {
        title: 'Negative keyword shield',
        body: 'Wasteful searches are marked BLOCKED so budget stays on people ready to call or book.',
      },
      {
        title: 'Call and form tracking',
        body: 'Conversion tracking is aligned so phone and form actions show as TRACKED, not guessed from clicks.',
      },
    ],
    deliverablesTitle: 'What white-glove management covers',
    deliverablesLead:
      'You pay $150/mo for the work. Google is paid separately for ad spend. Our team handles the account from mapping through the monthly report.',
    deliverables: [
      {
        title: 'Keyword and local intent mapping',
        body: 'We map the searches that mean someone nearby is ready to hire, then build the campaign around that list.',
      },
      {
        title: 'Ad copywriting and callouts',
        body: 'Headlines, descriptions, and callouts are written for the offer and the geography you actually serve.',
      },
      {
        title: 'Negative keyword pruning',
        body: 'We keep a living shield of searches that waste spend, including jobs, DIY, and out-of-area curiosity.',
      },
      {
        title: 'Conversion tracking alignment',
        body: 'Call and form conversions are set up so the account can show what happened after the click.',
      },
      {
        title: 'Monthly optimization',
        body: 'Each month we review search terms, prune waste, and adjust copy and bids around what the account is teaching us.',
      },
      {
        title: 'Plain-English reporting',
        body: 'You get a monthly report written so an owner can read it without a media degree.',
      },
    ],
    processTitle: 'How the account gets to work',
    processLead:
      'You own the Google Ads account. We get access, build the command structure, and keep watching it.',
    process: [
      {
        title: 'Access and ownership',
        body: 'The account stays in your name. You pay Google on your card. There is no setup fee and no percentage-of-spend markup.',
      },
      {
        title: 'Intent map and copy',
        body: 'We map local queries, write the ads and extensions, and set the negative keyword shield before spend scales.',
      },
      {
        title: 'Tracking first',
        body: 'Call and form conversions are aligned so later reports are based on tracked actions.',
      },
      {
        title: 'Monthly watch',
        body: 'We optimize, report in plain English, and tell you what changes next.',
      },
    ],
    closeTitle: 'Own the account. Let us run the command desk.',
    closeLead:
      'Santa Barbara Marketing Co manages Google Ads white-glove for $150/mo. Ad spend stays with Google. You keep the account.',
  },
  'social-ads': {
    slug: 'social-ads',
    proofTitle: 'Creative that looks designed, not boosted.',
    proofLead:
      'Facebook Feed and Instagram Story or Reel frames are designed in-house, aimed at a local radius, and refreshed so the same tired image does not run until people stop seeing it.',
    proofItems: [
      {
        title: 'Custom graphics included',
        body: 'The $200/mo fee includes custom ad graphics. There is no separate design invoice.',
      },
      {
        title: 'Local radius targeting',
        body: 'Audience and retargeting are set around Santa Barbara County, not a vague national interest pile.',
      },
      {
        title: 'Leads routed out of Ads Manager',
        body: 'Inquiries go straight into your CRM or inbox so a real person can follow up.',
      },
    ],
    deliverablesTitle: 'What the $200/mo studio fee covers',
    deliverablesLead:
      'Management and custom creative sit in one monthly fee. Meta is paid separately for ad spend.',
    deliverables: [
      {
        title: 'Custom ad graphics, in-house',
        body: 'Feed, Story, and Reel frames are designed by our team. Custom graphics are included, with no separate design fee.',
      },
      {
        title: 'Local audience and retargeting',
        body: 'We set who should see the ads, including people who already visited, when retargeting fits the offer.',
      },
      {
        title: 'Scroll-stopping ad copy',
        body: 'Primary text and headlines are written to name the offer and the next step, not to sound like a generic boost.',
      },
      {
        title: 'Creative refreshes',
        body: 'We rotate creative so the campaign does not stall on one image after the first week.',
      },
      {
        title: 'Lead capture routing',
        body: 'Form and message leads are routed into your CRM or inbox.',
      },
      {
        title: 'White-glove management',
        body: 'Our team watches the account, refreshes creative, and keeps the local targeting honest.',
      },
    ],
    processTitle: 'From studio board to live ads',
    processLead:
      'You pay Meta for media. We design, launch, and keep the creative moving.',
    process: [
      {
        title: 'Brand and offer intake',
        body: 'We collect the offer, photos, and geography, then design the first creative set.',
      },
      {
        title: 'Local targeting',
        body: 'Radius, audience, and retargeting are set for Santa Barbara County service areas.',
      },
      {
        title: 'Launch and route leads',
        body: 'Ads go live, and inquiries are pointed at the CRM or inbox you already use.',
      },
      {
        title: 'Refresh and report',
        body: 'Creative rotates, copy is tuned, and you hear what we changed in plain English.',
      },
    ],
    closeTitle: 'Custom creative. Local targeting. One monthly fee.',
    closeLead:
      'Social Ads is $200/mo white-glove management plus ad spend paid to Meta. The graphics are included.',
  },
  'local-seo-technical-optimization': {
    slug: 'local-seo-technical-optimization',
    proofTitle: 'A blueprint of crawl, speed, and local schema.',
    proofLead:
      'Technical SEO is easier to trust when you can see the checklist: index health, Core Web Vitals, and LocalBusiness plus Service schema, then a written report of what changed.',
    proofItems: [
      {
        title: 'Crawl and index health',
        body: 'We look at what search engines can fetch, index, and understand before we talk about rankings.',
      },
      {
        title: 'Speed and vitals',
        body: 'Images, weight, and Core Web Vitals issues are treated as conversion problems, not vanity scores.',
      },
      {
        title: 'Local schema tree',
        body: 'LocalBusiness and Service JSON-LD is verified so the site describes the business in machine-readable form.',
      },
    ],
    deliverablesTitle: 'What the $500 overhaul includes',
    deliverablesLead:
      'This is a one-time white-glove technical project with a written report, not a monthly SEO retainer.',
    deliverables: [
      {
        title: 'Full site crawl',
        body: 'We crawl the live site and inventory indexation, metadata, and structural issues.',
      },
      {
        title: 'Metadata, title, and H1 cleanup',
        body: 'Titles, descriptions, and H1s are cleaned so each important page says what it is.',
      },
      {
        title: 'Canonical, sitemap, and robots fixes',
        body: 'Canonical tags, XML sitemap, and robots rules are repaired so crawlers get a clear map.',
      },
      {
        title: 'Broken links and redirects',
        body: 'Dead URLs and messy redirect chains are cleaned up.',
      },
      {
        title: 'Image and speed optimization',
        body: 'Heavy images and obvious speed issues are reduced so pages can load cleanly on a phone.',
      },
      {
        title: 'Local JSON-LD and the written report',
        body: 'We add in-depth local schema and deliver a report of everything fixed plus prioritized next steps.',
      },
    ],
    processTitle: 'Crawl, fix, then write it down',
    processLead:
      'You get the technical work and a report you can hand to anyone who asks what changed.',
    process: [
      {
        title: 'Access and crawl',
        body: 'We take access, crawl the site, and mark the issues that actually affect indexation and speed.',
      },
      {
        title: 'Repair the foundation',
        body: 'Metadata, canonicals, sitemap, robots, links, redirects, images, and schema are fixed.',
      },
      {
        title: 'Verify the markup',
        body: 'LocalBusiness and Service JSON-LD is checked against the pages you offer.',
      },
      {
        title: 'Deliver the report',
        body: 'You receive the SBMC Executive Optimization Report with fixes and prioritized next steps.',
      },
    ],
    closeTitle: 'Fix the foundation. Keep the report.',
    closeLead:
      'The Local SEO Full Technical Optimization and Report is $500 one-time, white-glove, from our Santa Barbara team.',
  },
  'website-hosting': {
    slug: 'website-hosting',
    proofTitle: 'A hosting console you can read at a glance.',
    proofLead:
      'Managed hosting should show the quiet systems that keep a site available: edge delivery, SSL, backups, monitoring, and a local person to call.',
    proofItems: [
      {
        title: 'Global edge delivery',
        body: 'Pages are served from a global edge network so visitors are not waiting on a single distant box.',
      },
      {
        title: 'SSL locked in',
        body: 'HTTPS is part of the managed setup, so the browser is not warning people away.',
      },
      {
        title: 'Local support',
        body: 'If something needs a human, you reach Santa Barbara Marketing Co at (805) 307-7600.',
      },
    ],
    deliverablesTitle: 'What $40/mo managed hosting covers',
    deliverablesLead:
      'This is white-glove hosting care, not a mystery control panel you are left to operate alone.',
    deliverables: [
      {
        title: 'Fast global edge delivery',
        body: 'The site is delivered through a global edge network built for marketing pages that need to load cleanly.',
      },
      {
        title: 'SSL security',
        body: 'SSL/TLS is included and kept in place.',
      },
      {
        title: 'Automated backups',
        body: 'Backups run on a schedule so a bad change is not the end of the site.',
      },
      {
        title: 'Uptime monitoring',
        body: 'We watch the site and respond when monitoring shows a problem. We do not publish an invented uptime percentage.',
      },
      {
        title: 'DNS care',
        body: 'DNS records that point the domain at the site are handled as part of managed hosting.',
      },
      {
        title: 'Local Santa Barbara support',
        body: 'A real local team is available at (805) 307-7600 or info@sbmc.io.',
      },
    ],
    processTitle: 'Bring the site under care',
    processLead:
      'We confirm the stack, lock SSL, schedule backups, and put monitoring in place.',
    process: [
      {
        title: 'Review the site',
        body: 'We confirm we can host the stack responsibly. If we cannot, we will say so.',
      },
      {
        title: 'DNS and SSL',
        body: 'DNS is pointed cleanly and SSL is locked.',
      },
      {
        title: 'Backups and monitoring',
        body: 'Automated backups and uptime monitoring are scheduled.',
      },
      {
        title: 'Stay reachable',
        body: 'You keep a local contact if you ever need help.',
      },
    ],
    closeTitle: 'Hosted, watched, and backed by a local team.',
    closeLead:
      'Website Hosting is $40/mo white-glove managed care from Santa Barbara Marketing Co.',
  },
  'technical-setup': {
    slug: 'technical-setup',
    proofTitle: 'One verified path from the website to owner accounts.',
    proofLead:
      'Tracking only helps if events actually arrive. The Works installs the tags, then verifies the route from the website into GA4, Search Console, Meta Pixel, Google Ads, and phone or form conversions.',
    proofItems: [
      {
        title: 'Website events leave the page',
        body: 'Calls, forms, and key actions are tagged so they can leave the browser as real events.',
      },
      {
        title: 'Each platform receives its signal',
        body: 'GA4, Search Console, Meta Pixel, and Google Ads tags are installed and checked, not just pasted.',
      },
      {
        title: 'You own the accounts',
        body: 'The destination is a verified owner account, not a login that lives with a vendor.',
      },
    ],
    deliverablesTitle: 'What The Works installs',
    deliverablesLead:
      'This is a $400 one-time foundation. Measurement first, so later ads and SEO are not flying blind.',
    deliverables: [
      {
        title: 'Google Analytics 4',
        body: 'GA4 is installed and checked so page and conversion events can be seen.',
      },
      {
        title: 'Google Search Console',
        body: 'The property is connected so search performance and index coverage have a home.',
      },
      {
        title: 'Meta Pixel',
        body: 'The pixel is installed and verified for later Facebook and Instagram ads.',
      },
      {
        title: 'Google Ads conversion tags',
        body: 'Conversion tags are set so paid search can record calls and forms.',
      },
      {
        title: 'Phone and form tracking',
        body: 'Phone clicks and form submissions are tracked as conversions, not left as invisible taps.',
      },
      {
        title: 'Tag Manager',
        body: 'Tags are organized in Tag Manager so the setup can be maintained without editing the site by hand every time.',
      },
    ],
    processTitle: 'Install, verify, hand over ownership',
    processLead:
      'We do not stop at a snippet. We confirm the pipeline, then leave the accounts with you.',
    process: [
      {
        title: 'Access and audit',
        body: 'We review what is already installed and what is missing or duplicated.',
      },
      {
        title: 'Install the stack',
        body: 'GA4, Search Console, Meta Pixel, Ads tags, phone and form tracking, and Tag Manager go in.',
      },
      {
        title: 'Verify the events',
        body: 'We confirm the route from website actions to each platform.',
      },
      {
        title: 'Hand over owner accounts',
        body: 'You keep the logins. The setup lives in accounts you own.',
      },
    ],
    closeTitle: 'Stop flying blind on marketing spend.',
    closeLead:
      'Technical Setup (The Works) is $400 one-time, installed and verified by our Santa Barbara team.',
  },
  'social-posting': {
    slug: 'social-posting',
    proofTitle: 'A calendar, a feed, and captions that sound local.',
    proofLead:
      'Prospects check Facebook, Instagram, and Google Business Profile before they call. Weekly publishing with branded graphics and human-written captions keeps those profiles looking active.',
    proofItems: [
      {
        title: 'Weekly publishing schedule',
        body: 'The month is planned as a clean weekly cadence, not a burst of posts followed by silence.',
      },
      {
        title: 'Branded local graphics',
        body: 'Each tile is designed for your business, not a stock template with a logo slapped on.',
      },
      {
        title: 'Human-written captions',
        body: 'Captions are written by people and sound like your shop, office, or crew.',
      },
    ],
    deliverablesTitle: 'What $300/mo posting covers',
    deliverablesLead:
      'Graphics, captions, and publishing sit in one white-glove monthly service.',
    deliverables: [
      {
        title: 'Custom-designed branded graphics',
        body: 'Feed tiles are designed to look like your brand on a phone screen.',
      },
      {
        title: 'Human-written local captions',
        body: 'Copy is written for Santa Barbara County customers and never filled with generic filler.',
      },
      {
        title: 'Consistent weekly publishing',
        body: 'Posts go out on a weekly rhythm so profiles do not look abandoned.',
      },
      {
        title: 'Facebook publishing',
        body: 'The calendar includes Facebook so local customers who still live there see the same brand.',
      },
      {
        title: 'Instagram publishing',
        body: 'Instagram gets the same branded cadence, sized for the feed.',
      },
      {
        title: 'Google Business Profile posts',
        body: 'GBP updates keep the listing looking active next to the website and social profiles.',
      },
    ],
    processTitle: 'Voice, calendar, then publish',
    processLead:
      'We learn how you talk, design the month, and keep the profiles current.',
    process: [
      {
        title: 'Brand and voice intake',
        body: 'We collect photos, offers, and the way you actually talk to customers.',
      },
      {
        title: 'Build the calendar',
        body: 'The month is mapped as a weekly publishing schedule with graphic tiles and captions.',
      },
      {
        title: 'Design and write',
        body: 'Graphics and captions are produced in-house.',
      },
      {
        title: 'Publish on cadence',
        body: 'Posts go live on Facebook, Instagram, and Google Business Profile.',
      },
    ],
    closeTitle: 'Show up every week, in your own voice.',
    closeLead:
      'Social Posting is $300/mo white-glove publishing from Santa Barbara Marketing Co.',
  },
};

export function getALaCartePageContent(
  slug: string,
): ALaCartePageContent | undefined {
  return aLaCartePageContent[slug];
}
