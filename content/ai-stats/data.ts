/**
 * Local Business AI Search Statistics: figures, labels, sources, years, URLs.
 *
 * Every outside figure is copied from content/ai-stats/studies.csv.
 * Every SBMC figure is copied from content/ai-stats/first-party.csv.
 * Do not invent, round, or guess any statistic, label, source, year, or origin URL.
 */

export const AI_STATS_PATH = '/local-ai-search-statistics'
export const AI_STATS_CANONICAL = 'https://www.sbmc.io/local-ai-search-statistics'

/** One-line CTA swap. */
export const AI_STATS_CTA = {
  href: '/get-started',
  label: 'Get started',
} as const

export const AI_STATS_META = {
  titleBase: 'Local Business AI Search Statistics & Verified Data',
  renderedTitle: 'Local Business AI Search Statistics & Verified Data | SBMC',
  h1: 'Local Business AI Search Statistics: Verified Local Data',
  subheadline:
    'How local customers find, compare, and contact service businesses across Google, ChatGPT, Perplexity, maps, and mobile websites.',
  description:
    'Verified local business AI search statistics on Google, ChatGPT, Perplexity, GBP reviews, citations, mobile sites, and lead response. Source-checked by SBMC.',
  canonical: AI_STATS_CANONICAL,
} as const

export const lastUpdated = 'December 28, 2026'
export const datasetDateModified = '2026-12-28'

export type StudyRow = {
  id: string
  chapter: string
  figure: string
  label: string
  source: string
  date: string
  sampleSize: string
  country: string
  originUrl: string
  displayYear: string
}

export type FirstPartyRow = {
  id: string
  chapter: string
  figure: string
  label: string
  caseCount: string
  dateRange: string
  source: string
  method: string
}

export type SourceLink = {
  name: string
  year: string
  originUrl: string
}

export type StatCard = {
  id: string
  figure: string
  label: string
  sources: readonly SourceLink[]
  sampleSize?: string
  country?: string
  secondaryFigure?: string
  secondaryLabel?: string
}

/** All 30 fact-checked outside rows from studies.csv, in CSV order. */
export const studies: readonly StudyRow[] = [
  {
    id: "study-1",
    chapter: "How do customers find local businesses?",
    figure: "84%",
    label: "Share of consumers who searched online for a local business in the last three months",
    source: "BrightLocal, Consumer Search Behavior 2026 (Part 1: Speed)",
    date: "Jul 9, 2026",
    sampleSize: "1,227 US consumers who had searched online for a local business in the last three months (the 84% is stated for consumers overall)",
    country: "US",
    originUrl: "https://www.brightlocal.com/research/consumer-search-behavior-speed/",
    displayYear: "2026",
  },
  {
    id: "study-2",
    chapter: "How do customers find local businesses?",
    figure: "52%",
    label: "Share of consumers who started their most recent local business search on Google Search (a further 9% started on Google Maps)",
    source: "BrightLocal, Consumer Search Behavior 2026 (Channels)",
    date: "Sep 10, 2026",
    sampleSize: "1,227 US consumers who had searched online for a local business in the last three months",
    country: "US",
    originUrl: "https://www.brightlocal.com/research/consumer-search-behavior-channels/",
    displayYear: "2026",
  },
  {
    id: "study-3",
    chapter: "How do customers find local businesses?",
    figure: "75%",
    label: "Share of consumers who used more than one channel during their most recent local business search",
    source: "BrightLocal, Consumer Search Behavior 2026 (Channels)",
    date: "Sep 10, 2026",
    sampleSize: "1,227 US consumers who had searched online for a local business in the last three months",
    country: "US",
    originUrl: "https://www.brightlocal.com/research/consumer-search-behavior-channels/",
    displayYear: "2026",
  },
  {
    id: "study-4",
    chapter: "How do customers find local businesses?",
    figure: "75%",
    label: "Share of consumers who take less than 30 minutes to decide which local business to use (28% decide in under five minutes)",
    source: "BrightLocal, Consumer Search Behavior 2026 (Part 1: Speed)",
    date: "Jul 9, 2026",
    sampleSize: "1,227 US consumers who had searched online for a local business in the last three months",
    country: "US",
    originUrl: "https://www.brightlocal.com/research/consumer-search-behavior-speed/",
    displayYear: "2026",
  },
  {
    id: "study-5",
    chapter: "Are customers using AI search (ChatGPT, Perplexity, Google AI Overviews) to find businesses?",
    figure: "45%",
    label: "Share of consumers who used ChatGPT or other generative AI tools for local business recommendations, up from 6% the year before",
    source: "BrightLocal, Local Consumer Review Survey 2026",
    date: "Oct 21, 2026",
    sampleSize: "1,002 US adult consumers",
    country: "US",
    originUrl: "https://www.brightlocal.com/research/local-consumer-review-survey/",
    displayYear: "2026",
  },
  {
    id: "study-6",
    chapter: "Are customers using AI search (ChatGPT, Perplexity, Google AI Overviews) to find businesses?",
    figure: "47%",
    label: "Share of US adults who used an AI tool to find a local business in the past month",
    source: "Yext, 2026 Consumer Search Behaviors Report",
    date: "Surveyed March 2026",
    sampleSize: "1,120 US adults",
    country: "US",
    originUrl: "https://www.yext.com/resources/consumer-search-behaviors-findings",
    displayYear: "2026",
  },
  {
    id: "study-7",
    chapter: "Are customers using AI search (ChatGPT, Perplexity, Google AI Overviews) to find businesses?",
    figure: "23%",
    label: "Share of consumers who used AI tools during their most recent local business search",
    source: "BrightLocal, Consumer Search Behavior 2026 (Channels)",
    date: "Sep 10, 2026",
    sampleSize: "1,227 US consumers who had searched online for a local business in the last three months",
    country: "US",
    originUrl: "https://www.brightlocal.com/research/consumer-search-behavior-channels/",
    displayYear: "2026",
  },
  {
    id: "study-8",
    chapter: "Are customers using AI search (ChatGPT, Perplexity, Google AI Overviews) to find businesses?",
    figure: "18%",
    label: "Share of consumers who use AI for local searches who felt ready to contact the business an AI tool recommended; the rest kept researching on Google and other channels",
    source: "BrightLocal, Consumer Search Behavior 2026 (Channels)",
    date: "Sep 10, 2026",
    sampleSize: "1,227 US consumers who had searched online for a local business in the last three months; figure is among those who use AI for local searches",
    country: "US",
    originUrl: "https://www.brightlocal.com/research/consumer-search-behavior-channels/",
    displayYear: "2026",
  },
  {
    id: "study-9",
    chapter: "How do AI Overviews/AI answers affect clicks and traffic?",
    figure: "8% vs 15%",
    label: "Share of visits to Google results pages where users clicked a traditional search result: 8% when an AI summary appeared vs 15% when it did not",
    source: "Pew Research Center, Google users are less likely to click on links when an AI summary appears in the results",
    date: "Jul 22, 2025 (browsing data March 2025)",
    sampleSize: "900 US adults; 68,879 Google searches, 12,593 with an AI summary",
    country: "US",
    originUrl: "https://www.pewresearch.org/short-reads/2025/07/22/google-users-are-less-likely-to-click-on-links-when-an-ai-summary-appears-in-the-results/",
    displayYear: "2025",
  },
  {
    id: "study-10",
    chapter: "How do AI Overviews/AI answers affect clicks and traffic?",
    figure: "1%",
    label: "Share of visits to Google pages with an AI summary in which users clicked a link inside the summary itself",
    source: "Pew Research Center, Google users are less likely to click on links when an AI summary appears in the results",
    date: "Jul 22, 2025 (browsing data March 2025)",
    sampleSize: "900 US adults; 68,879 Google searches, 12,593 with an AI summary",
    country: "US",
    originUrl: "https://www.pewresearch.org/short-reads/2025/07/22/google-users-are-less-likely-to-click-on-links-when-an-ai-summary-appears-in-the-results/",
    displayYear: "2025",
  },
  {
    id: "study-11",
    chapter: "How do AI Overviews/AI answers affect clicks and traffic?",
    figure: "58%",
    label: "Lower average clickthrough rate for the top-ranking page when an AI Overview is present (December 2025 data)",
    source: "Ahrefs, Update: AI Overviews Reduce Clicks by 58%",
    date: "Feb 4, 2026",
    sampleSize: "300,000 keywords (150,000 with an AI Overview, 150,000 informational without)",
    country: "Not stated (Google Search Console aggregate)",
    originUrl: "https://ahrefs.com/blog/ai-overviews-reduce-clicks-update/",
    displayYear: "2026",
  },
  {
    id: "study-12",
    chapter: "How do AI Overviews/AI answers affect clicks and traffic?",
    figure: "68.01%",
    label: "Share of US Google searches in January-April 2026 that ended without a click to any destination",
    source: "SparkToro (Similarweb clickstream data), In 2026, Less than One Third of Google Searches Still Send a Click",
    date: "Jun 8, 2026",
    sampleSize: "Similarweb US desktop and mobile web panel, January-April 2026 (panel size not stated)",
    country: "US",
    originUrl: "https://sparktoro.com/blog/in-2026-less-than-one-third-of-google-searches-still-send-a-click/",
    displayYear: "2026",
  },
  {
    id: "study-13",
    chapter: "How do AI Overviews/AI answers affect clicks and traffic?",
    figure: "35%",
    label: "More organic clicks on queries with an AI Overview when the brand is cited in the AI Overview, compared with when it is not cited (correlation, not proven causation)",
    source: "Seer Interactive, AIO Impact on Google CTR: September 2025 Update",
    date: "Nov 4, 2025",
    sampleSize: "3,119 informational search terms across 42 client organizations; 25.1M organic impressions",
    country: "Not stated",
    originUrl: "https://seerinteractive.com/insights/aio-impact-on-google-ctr-september-2025-update",
    displayYear: "2025",
  },
  {
    id: "study-14",
    chapter: "How much do Google Business Profile and reviews matter?",
    figure: "97%",
    label: "Share of consumers who read online reviews for local businesses",
    source: "BrightLocal, Local Consumer Review Survey 2026",
    date: "Oct 21, 2026",
    sampleSize: "1,002 US adult consumers",
    country: "US",
    originUrl: "https://www.brightlocal.com/research/local-consumer-review-survey/",
    displayYear: "2026",
  },
  {
    id: "study-15",
    chapter: "How much do Google Business Profile and reviews matter?",
    figure: "31%",
    label: "Share of consumers who will only use a business with 4.5 stars or more, up from 17% the year before",
    source: "BrightLocal, Local Consumer Review Survey 2026",
    date: "Oct 21, 2026",
    sampleSize: "1,002 US adult consumers",
    country: "US",
    originUrl: "https://www.brightlocal.com/research/local-consumer-review-survey/",
    displayYear: "2026",
  },
  {
    id: "study-16",
    chapter: "How much do Google Business Profile and reviews matter?",
    figure: "47%",
    label: "Share of consumers who won't use a business that has fewer than 20 reviews",
    source: "BrightLocal, Local Consumer Review Survey 2026",
    date: "Oct 21, 2026",
    sampleSize: "1,002 US adult consumers",
    country: "US",
    originUrl: "https://www.brightlocal.com/research/local-consumer-review-survey/",
    displayYear: "2026",
  },
  {
    id: "study-17",
    chapter: "How much do Google Business Profile and reviews matter?",
    figure: "47%",
    label: "Share of small businesses that have fewer than 20 Google reviews",
    source: "BrightLocal, Small Business Marketing Report 2026 (Chapter 2)",
    date: "Oct 22, 2026",
    sampleSize: "1,002 US owners of locally operating businesses with 1-50 employees",
    country: "US",
    originUrl: "https://www.brightlocal.com/research/smb-report-enough-reviews/",
    displayYear: "2026",
  },
  {
    id: "study-18",
    chapter: "How much do Google Business Profile and reviews matter?",
    figure: "85%",
    label: "Share of small businesses that have a Google Business Profile, while only 35% say they keep it active",
    source: "BrightLocal, Small Business Marketing Report 2026 (Chapter 3)",
    date: "Nov 12, 2026",
    sampleSize: "1,002 US owners of locally operating businesses with 1-50 employees",
    country: "US",
    originUrl: "https://www.brightlocal.com/research/smb-report-confident-visibility/",
    displayYear: "2026",
  },
  {
    id: "study-19",
    chapter: "Do citations and NAP consistency still matter?",
    figure: "85%",
    label: "Share of consumers who consider the presence of business contact information and opening hours an important factor when researching local businesses",
    source: "BrightLocal, Consumer Search Behavior",
    date: "Page dated Jul 23, 2026 (survey described as 2025)",
    sampleSize: "1,000 US adult consumers",
    country: "US",
    originUrl: "https://www.brightlocal.com/research/consumer-search-behavior/",
    displayYear: "2026 (survey described as 2025)",
  },
  {
    id: "study-20",
    chapter: "Do citations and NAP consistency still matter?",
    figure: "20%",
    label: "Share citing missing or incorrect information as a reason they looked at a local business and chose not to contact it",
    source: "BrightLocal, Consumer Search Behavior 2026 (Decisions)",
    date: "Jul 15, 2026",
    sampleSize: "1,227 US consumers who had searched online for a local business in the last three months",
    country: "US",
    originUrl: "https://www.brightlocal.com/research/consumer-search-behavior-decisions/",
    displayYear: "2026",
  },
  {
    id: "study-21",
    chapter: "Do citations and NAP consistency still matter?",
    figure: "32.5%",
    label: "Share of local AI citations that come from Google Maps, more than any other source",
    source: "SOCi, AI visibility hub (2026 Local Visibility Index)",
    date: "2026",
    sampleSize: "About 350,000 business locations",
    country: "US",
    originUrl: "https://www.soci.ai/ai-visibility/",
    displayYear: "2026",
  },
  {
    id: "study-22",
    chapter: "Do citations and NAP consistency still matter?",
    figure: "about 68%",
    label: "Accuracy of business profile details shown by ChatGPT (Perplexity's were also about 68% accurate)",
    source: "SOCi, AI visibility hub (2026 Local Visibility Index)",
    date: "2026",
    sampleSize: "About 350,000 business locations",
    country: "US",
    originUrl: "https://www.soci.ai/ai-visibility/",
    displayYear: "2026",
  },
  {
    id: "study-23",
    chapter: "How important are websites and mobile experience?",
    figure: "73%",
    label: "Share of consumers whose most recent local business search started on a mobile device (19% computer, 8% tablet)",
    source: "BrightLocal, Consumer Search Behavior 2026 (Channels)",
    date: "Sep 10, 2026",
    sampleSize: "1,227 US consumers who had searched online for a local business in the last three months",
    country: "US",
    originUrl: "https://www.brightlocal.com/research/consumer-search-behavior-channels/",
    displayYear: "2026",
  },
  {
    id: "study-24",
    chapter: "How important are websites and mobile experience?",
    figure: "54%",
    label: "Share of consumers who visit a business's website after reading positive reviews, up from 32% in 2019",
    source: "BrightLocal, Local Consumer Review Survey 2026",
    date: "Oct 21, 2026",
    sampleSize: "1,002 US adult consumers",
    country: "US",
    originUrl: "https://www.brightlocal.com/research/local-consumer-review-survey/",
    displayYear: "2026",
  },
  {
    id: "study-25",
    chapter: "How important are websites and mobile experience?",
    figure: "42%",
    label: "Share of all AI citations (ChatGPT, Google AI Mode, Google AI Overviews) that came from business websites",
    source: "BrightLocal, Local AI Visibility Study",
    date: "Nov 13, 2026",
    sampleSize: "1,342 business locations; 1,967,762 citations",
    country: "Not stated",
    originUrl: "https://www.brightlocal.com/research/local-ai-visibility-study/",
    displayYear: "2026",
  },
  {
    id: "study-26",
    chapter: "How important are websites and mobile experience?",
    figure: "53%",
    label: "Share of mobile site visitors who leave a page that takes longer than three seconds to load",
    source: "Google / Think with Google, Find Out How You Stack Up to New Industry Benchmarks for Mobile Page Speed",
    date: "Feb 2017",
    sampleSize: "n=3,700 aggregated, anonymized Google Analytics mobile sites (March 2016 data)",
    country: "Global",
    originUrl: "https://www.thinkwithgoogle.com/_qs/documents/2453/64237_mobile-page-speed-new-industry-benchmarks_D2QxHYw.pdf",
    displayYear: "(2017 study)",
  },
  {
    id: "study-27",
    chapter: "How fast do you need to respond to leads?",
    figure: "21 times",
    label: "Drop in the odds of qualifying a web lead when the first call is made at 30 minutes instead of within 5 minutes (odds of contacting drop 100 times)",
    source: "InsideSales.com / MIT (James Oldroyd), Lead Response Management study",
    date: "2007",
    sampleSize: "Six companies; 3 years of data; over 15,000 leads and over 100,000 call attempts",
    country: "North America",
    originUrl: "http://www.marketingsherpa.com/DG07SFSlides/LeadResponseManagementReport.pdf",
    displayYear: "(2007 study)",
  },
  {
    id: "study-28",
    chapter: "How fast do you need to respond to leads?",
    figure: "89%",
    label: "Share of consumers who expect business owners to respond to their reviews",
    source: "BrightLocal, Local Consumer Review Survey 2026",
    date: "Oct 21, 2026",
    sampleSize: "1,002 US adult consumers",
    country: "US",
    originUrl: "https://www.brightlocal.com/research/local-consumer-review-survey/",
    displayYear: "2026",
  },
  {
    id: "study-29",
    chapter: "How fast do you need to respond to leads?",
    figure: "19%",
    label: "Share of consumers who expect a response to their review on the same day, up from 6% the year before (81% expect a response within a week)",
    source: "BrightLocal, Local Consumer Review Survey 2026",
    date: "Oct 21, 2026",
    sampleSize: "1,002 US adult consumers",
    country: "US",
    originUrl: "https://www.brightlocal.com/research/local-consumer-review-survey/",
    displayYear: "2026",
  },
  {
    id: "study-30",
    chapter: "How fast do you need to respond to leads?",
    figure: "22%",
    label: "Share of consumers who placed 'They responded quickly after I made an initial enquiry' among their top three reasons for which business they decided to contact or visit",
    source: "BrightLocal, Consumer Search Behavior 2026 (Decisions)",
    date: "Jul 15, 2026",
    sampleSize: "1,227 US consumers who had searched online for a local business in the last three months",
    country: "US",
    originUrl: "https://www.brightlocal.com/research/consumer-search-behavior-decisions/",
    displayYear: "2026",
  },
]

/** All SBMC first-party rows from first-party.csv, in CSV order. */
export const firstPartyRows: readonly FirstPartyRow[] = [
  {
    id: "first-party-1",
    chapter: "How customers find local businesses",
    figure: "11,836 impressions; 6 clicks",
    label: "Google web search impressions and clicks for sbmc.io",
    caseCount: "1 website (SBMC); 185 page URLs with impressions",
    dateRange: "2026-11-14 to 2026-12-27",
    source: "Google Search Console, https://www.sbmc.io/ (final web search data, pulled 2026-12-28)",
    method: "Sum of daily property-level impressions and clicks; checked against the ungrouped total. This describes SBMC only.",
  },
  {
    id: "first-party-2",
    chapter: "How customers find local businesses",
    figure: "0.051%",
    label: "Google web search click-through rate for sbmc.io, which averaged position 58.2",
    caseCount: "1 website (SBMC); 11,836 impressions",
    dateRange: "2026-11-14 to 2026-12-27",
    source: "Google Search Console, https://www.sbmc.io/ (final web search data, pulled 2026-12-28)",
    method: "Clicks / impressions x 100 = 6 / 11,836 x 100. Average position is Google's impression-weighted average; 58.18 rounded to 1 decimal.",
  },
  {
    id: "first-party-3",
    chapter: "How customers find local businesses",
    figure: "81.5% (8,367 of 10,270)",
    label: "Share of disclosed Google search impressions for sbmc.io queries naming Santa Barbara County or Ventura County area places",
    caseCount: "1 website (SBMC); 884 disclosed queries, of which 541 matched",
    dateRange: "2026-11-14 to 2026-12-27",
    source: "Google Search Console, https://www.sbmc.io/ (final web search data, pulled 2026-12-28)",
    method: "Sum impressions for queries matching the case-insensitive regex \\b(?:santa barbara|goleta|carpinteria|montecito|santa maria|santa ynez|lompoc|solvang|ventura|oxnard|orcutt|buellton)\\b; divide by impressions across all queries returned by Search Console. Formula: 8,367 / 10,270 x 100.",
  },
  {
    id: "first-party-4",
    chapter: "How customers find local businesses",
    figure: "94.3% (9,687 of 10,270)",
    label: "Share of disclosed sbmc.io Google impressions from queries where the site had an average position worse than 20",
    caseCount: "1 website (SBMC); 884 disclosed queries, of which 773 had an average position worse than 20",
    dateRange: "2026-11-14 to 2026-12-27",
    source: "Google Search Console, https://www.sbmc.io/ (final web search data, pulled 2026-12-28)",
    method: "Sum impressions of queries with average position greater than 20; divide by impressions across all disclosed queries. Formula: 9,687 / 10,270 x 100.",
  },
  {
    id: "first-party-5",
    chapter: "How customers find local businesses",
    figure: "73.3% (7,525 of 10,270)",
    label: "Share of disclosed sbmc.io Google impressions from search queries of four or more words",
    caseCount: "1 website (SBMC); 884 disclosed queries, of which 666 had four or more words",
    dateRange: "2026-11-14 to 2026-12-27",
    source: "Google Search Console, https://www.sbmc.io/ (final web search data, pulled 2026-12-28)",
    method: "Split each query on whitespace; sum impressions where word count >= 4; divide by impressions across all disclosed queries. Formula: 7,525 / 10,270 x 100.",
  },
  {
    id: "first-party-6",
    chapter: "How customers find local businesses",
    figure: "97.2% (11,499 of 11,836)",
    label: "Share of sbmc.io Google web search impressions shown to searchers in the United States",
    caseCount: "1 website (SBMC); 11,836 impressions",
    dateRange: "2026-11-14 to 2026-12-27",
    source: "Google Search Console, https://www.sbmc.io/ (final web search data, pulled 2026-12-28)",
    method: "Country = usa impressions / total property impressions. Formula: 11,499 / 11,836 x 100.",
  },
  {
    id: "first-party-7",
    chapter: "AI search visibility",
    figure: "1.0% (106 of 10,270)",
    label: "Share of disclosed Google web search impressions for sbmc.io queries about AI or AI search; measures Google searches about AI, not visits from AI assistants",
    caseCount: "1 website (SBMC); 884 disclosed queries, of which 13 matched",
    dateRange: "2026-11-14 to 2026-12-27",
    source: "Google Search Console, https://www.sbmc.io/ (final web search data, pulled 2026-12-28)",
    method: "Sum impressions for queries matching the case-insensitive regex \\b(?:ai|aeo|geo|chatgpt|chat gpt|perplexity|gemini|llm|llms|openai|artificial intelligence|copilot|claude)\\b; divide by impressions across all disclosed queries. Formula: 106 / 10,270 x 100.",
  },
  {
    id: "first-party-8",
    chapter: "AI search visibility",
    figure: "2.3% (85 of 3,734)",
    label: "SUPPLEMENTARY, single e-commerce client: share of website sessions referred by AI assistants (ChatGPT, Perplexity, Claude)",
    caseCount: "1 US e-commerce website; 3,734 sessions",
    dateRange: "2026-11-11 to 2026-12-27",
    source: "Google Analytics 4, production hostname of the anonymized US e-commerce client site listed in the AEO & SEO Tracking Hub (pulled 2026-12-28)",
    method: "Count sessions in GA4 channel AI Assistant (79) plus Perplexity sessions classified as Unassigned (6); divide by the sum of all sessions in the same channel/source/device report. Formula: 85 / 3,734 x 100.",
  },
  {
    id: "first-party-9",
    chapter: "AI search visibility",
    figure: "91.8% (78 of 85)",
    label: "SUPPLEMENTARY, single e-commerce client: share of AI assistant referral sessions that came from ChatGPT",
    caseCount: "1 US e-commerce website; 85 AI referral sessions",
    dateRange: "2026-11-11 to 2026-12-27",
    source: "Google Analytics 4, production hostname of the anonymized US e-commerce client site listed in the AEO & SEO Tracking Hub (pulled 2026-12-28)",
    method: "Sessions with source chatgpt.com / all identified AI assistant referral sessions. Formula: 78 / 85 x 100.",
  },
  {
    id: "first-party-10",
    chapter: "AI search visibility",
    figure: "67.1% AI (57 of 85); 68.5% organic (1,148 of 1,677)",
    label: "SUPPLEMENTARY, single e-commerce client: engagement rate of AI assistant referral sessions compared with organic search sessions",
    caseCount: "1 US e-commerce website; 85 AI referral sessions and 1,677 organic search sessions",
    dateRange: "2026-11-11 to 2026-12-27",
    source: "Google Analytics 4, production hostname of the anonymized US e-commerce client site listed in the AEO & SEO Tracking Hub (pulled 2026-12-28)",
    method: "AI engaged sessions (52 in AI Assistant + 5 Perplexity) / AI referral sessions; organic engaged sessions / Organic Search sessions. GA4 engaged sessions as reported by GA4.",
  },
  {
    id: "first-party-11",
    chapter: "Citations and NAP consistency",
    figure: "100.0% (91 of 91)",
    label: "Share of pre-existing business listings that the initial SBMC audit recorded as not an exact match to the reference business details (includes name variants, partial matches, address differences, and hours)",
    caseCount: "4 local client businesses; 91 listing records",
    dateRange: "2026-12-22 to 2026-12-28",
    source: "SBMC local citation campaign files: initial audit snapshots and dated baseline audit for four local clients (/workspace/citations/)",
    method: "Count baseline listing records with an assessed NAP status of No, Partial, or Mostly; divide by all assessed baseline listing records. Counts by business: client A 18/18; client B 32/32; client C 29/29; client D 12/12. Multiple listings on one directory count separately. Formula: 91 / 91 x 100.",
  },
  {
    id: "first-party-12",
    chapter: "Citations and NAP consistency",
    figure: "93.4% (85 of 91)",
    label: "Share of pre-existing business listings whose address differed from the reference address, including an old street address, an omitted suite, a different ZIP code, or no displayed street address",
    caseCount: "4 local client businesses; 91 listing records",
    dateRange: "2026-12-22 to 2026-12-28",
    source: "SBMC local citation campaign files: initial audit snapshots and dated baseline audit for four local clients (/workspace/citations/)",
    method: "Review each baseline record against that business's reference address and count any of those address differences. Counts by business: client A 18/18; client B 31/32; client C 28/29; client D 8/12. The portable restroom audit recorded 17 wrong or legacy addresses and 1 Google profile with no street address. Formula: 85 / 91 x 100.",
  },
  {
    id: "first-party-13",
    chapter: "Citations and NAP consistency",
    figure: "37.2% (32 of 86)",
    label: "Share of pre-existing business listings with a recorded phone number that displayed at least one phone or fax number different from the reference phone",
    caseCount: "4 local client businesses; 86 listing records with a phone number",
    dateRange: "2026-12-22 to 2026-12-28",
    source: "SBMC local citation campaign files: initial audit snapshots and dated baseline audit for four local clients (/workspace/citations/)",
    method: "Extract 805 phone numbers from each baseline NAP record. For the portable restroom business, use its dated baseline audit, which states all 18 records used the phone that was then correct. Count a listing if any recorded number differs from the reference. Exclude listings with no recorded phone. Counts by business: client A 0/18; client B 4/30; client C 22/26; client D 6/12. Formula: 32 / 86 x 100.",
  },
  {
    id: "first-party-14",
    chapter: "Citations and NAP consistency",
    figure: "23.5% (16 of 68)",
    label: "Share of business-and-platform combinations where the same client business had two or more listing records on that platform",
    caseCount: "4 local client businesses; 68 business-platform combinations; 91 listing records",
    dateRange: "2026-12-22 to 2026-12-28",
    source: "SBMC local citation campaign files: initial audit snapshots and dated baseline audit for four local clients (/workspace/citations/)",
    method: "Group baseline listing records by business and platform (listing URL hostname with www removed; platform name for the portable restroom baseline audit). Count groups with 2 or more records / all groups. These 16 groups contain 39 listing records. Some groups may be a separate location or a legacy business, so this is not a count of confirmed removable duplicates. Formula: 16 / 68 x 100.",
  },
  {
    id: "first-party-15",
    chapter: "Websites and mobile",
    figure: "12.6% (1,486 of 11,836)",
    label: "Share of sbmc.io Google web search impressions on mobile phones",
    caseCount: "1 website (SBMC); 11,836 impressions",
    dateRange: "2026-11-14 to 2026-12-27",
    source: "Google Search Console, https://www.sbmc.io/ (final web search data, pulled 2026-12-28)",
    method: "Device = MOBILE impressions / total property impressions. Tablets are counted separately. Formula: 1,486 / 11,836 x 100.",
  },
  {
    id: "first-party-16",
    chapter: "Websites and mobile",
    figure: "64.4% (66,423 of 103,069)",
    label: "SUPPLEMENTARY, single e-commerce client: share of Google web search impressions on mobile phones",
    caseCount: "1 US e-commerce website; 579 page URLs with impressions; 103,069 impressions",
    dateRange: "2026-11-14 to 2026-12-27",
    source: "Google Search Console, anonymized US e-commerce client site listed in the AEO & SEO Tracking Hub (final web search data, pulled 2026-12-28)",
    method: "Device = MOBILE impressions / total property impressions. Formula: 66,423 / 103,069 x 100.",
  },
  {
    id: "first-party-17",
    chapter: "Websites and mobile",
    figure: "60.8% (634 of 1,043)",
    label: "SUPPLEMENTARY, single e-commerce client: share of Google web search clicks from mobile phones",
    caseCount: "1 US e-commerce website; 579 page URLs with impressions; 1,043 clicks",
    dateRange: "2026-11-14 to 2026-12-27",
    source: "Google Search Console, anonymized US e-commerce client site listed in the AEO & SEO Tracking Hub (final web search data, pulled 2026-12-28)",
    method: "Device = MOBILE clicks / total property clicks. Formula: 634 / 1,043 x 100.",
  },
  {
    id: "first-party-18",
    chapter: "Websites and mobile",
    figure: "96.8% (179 of 185)",
    label: "Share of sbmc.io page URLs that received Google web search impressions but no Google clicks",
    caseCount: "1 website (SBMC); 185 page URLs with impressions",
    dateRange: "2026-11-14 to 2026-12-27",
    source: "Google Search Console, https://www.sbmc.io/ (final web search data, pulled 2026-12-28)",
    method: "Count page URLs with impressions > 0 and clicks = 0 / count page URLs with impressions > 0. Formula: 179 / 185 x 100.",
  },
  {
    id: "first-party-19",
    chapter: "Websites and mobile",
    figure: "39.5% (6,391 of 16,171)",
    label: "Share of sbmc.io page-level Google search impressions concentrated on its 10 most-shown page URLs",
    caseCount: "1 website (SBMC); 185 page URLs with impressions",
    dateRange: "2026-11-14 to 2026-12-27",
    source: "Google Search Console, https://www.sbmc.io/ (final web search data, pulled 2026-12-28)",
    method: "Sort page URLs by impressions; sum the top 10 / sum of all page-level impressions. Page-level impressions can exceed property-level impressions because several pages of one site can appear in the same search. Formula: 6,391 / 16,171 x 100.",
  },
]

function study(index: number): StudyRow {
  const row = studies[index]
  if (!row) throw new Error(`Missing study row ${index + 1}`)
  return row
}

function firstParty(figure: string): FirstPartyRow {
  const row = firstPartyRows.find((item) => item.figure === figure)
  if (!row) throw new Error(`Missing first-party figure ${figure}`)
  return row
}

function cardFromStudy(row: StudyRow, extras?: Partial<StatCard>): StatCard {
  return {
    id: row.id,
    figure: row.figure,
    label: row.label,
    sources: [{ name: row.source, year: row.displayYear, originUrl: row.originUrl }],
    sampleSize: row.sampleSize,
    country: row.country,
    ...extras,
  }
}

export const topSixStats: readonly StatCard[] = [
  cardFromStudy(study(4), {
    label:
      'Share of consumers who used ChatGPT or other generative AI tools for local business recommendations, up from 6% the year before.',
  }),
  cardFromStudy(study(5), {
    label: 'Share of US adults who used an AI tool to find a local business in the past month.',
  }),
  cardFromStudy(study(8), {
    label:
      'Share of visits to Google results pages where users clicked a traditional search result: 8% when an AI summary appeared vs 15% when it did not.',
  }),
  cardFromStudy(study(22), {
    label:
      'Share of consumers whose most recent local business search started on a mobile device.',
  }),
  {
    id: 'top-six-5',
    figure: '47%',
    label:
      "Share of consumers who won't use a business that has fewer than 20 reviews",
    secondaryFigure: '47%',
    secondaryLabel: 'share of small businesses that have fewer than 20 Google reviews',
    sources: [
      {
        name: 'BrightLocal, Local Consumer Review Survey 2026',
        year: '2026',
        originUrl: 'https://www.brightlocal.com/research/local-consumer-review-survey/',
      },
      {
        name: 'BrightLocal, Small Business Marketing Report 2026 (Chapter 2)',
        year: '2026',
        originUrl: 'https://www.brightlocal.com/research/smb-report-enough-reviews/',
      },
    ],
  },
  cardFromStudy(study(26), {
    label:
      'Drop in the odds of qualifying a web lead when the first call is made at 30 minutes instead of within 5 minutes (odds of contacting drop 100 times).',
  }),
]

export const firstPartySampleTooThin = false

export const firstPartyDisplay = {
  citationAudit: [
    {
      row: firstParty('93.4% (85 of 91)'),
      pageLabel:
        'Share of pre-existing business listings whose address differed from the reference address, including an old street address, an omitted suite, a different ZIP code, or no displayed street address.',
      pageCases: '4 local client businesses; 91 listing records',
      pageRange: '2026-12-22 to 2026-12-28',
      pageSource: 'Santa Barbara Marketing Co client audits',
    },
    {
      row: firstParty('37.2% (32 of 86)'),
      pageLabel:
        'Share of pre-existing business listings with a recorded phone number that displayed at least one phone or fax number different from the reference phone.',
      pageCases: '4 local client businesses; 86 listing records with a phone number',
      pageRange: '2026-12-22 to 2026-12-28',
      pageSource: 'Santa Barbara Marketing Co client audits',
    },
    {
      row: firstParty('23.5% (16 of 68)'),
      pageLabel:
        'Share of business-and-platform combinations where the same client business had two or more listing records on that platform.',
      pageCases:
        '4 local client businesses; 68 business-platform combinations; 91 listing records',
      pageRange: '2026-12-22 to 2026-12-28',
      pageSource: 'Santa Barbara Marketing Co client audits',
    },
  ],
  searchConsole: [
    {
      row: firstParty('73.3% (7,525 of 10,270)'),
      pageLabel:
        'Share of disclosed sbmc.io Google impressions from search queries of four or more words.',
      pageCases:
        '1 website (SBMC); 884 disclosed queries, of which 666 had four or more words',
      pageRange: '2026-11-14 to 2026-12-27',
      pageSource: 'sbmc.io Google Search Console',
    },
    {
      row: firstParty('81.5% (8,367 of 10,270)'),
      pageLabel:
        'Share of disclosed Google search impressions for sbmc.io queries naming Santa Barbara County or Ventura County area places.',
      pageCases: '1 website (SBMC); 884 disclosed queries, of which 541 matched',
      pageRange: '2026-11-14 to 2026-12-27',
      pageSource: 'sbmc.io Google Search Console',
    },
  ],
  aiReferrals: [
    {
      row: firstParty('2.3% (85 of 3,734)'),
      pageLabel:
        'share of website sessions referred by AI assistants (ChatGPT, Perplexity, Claude).',
      pageCases: '1 US e-commerce website; 3,734 sessions',
      pageRange: '2026-11-11 to 2026-12-27',
      pageSource: 'Santa Barbara Marketing Co client Google Analytics 4',
    },
  ],
} as const

export const chapter1DiscoveryStats: readonly StatCard[] = [
  cardFromStudy(study(0)),
  cardFromStudy(study(1)),
  cardFromStudy(study(2)),
  cardFromStudy(study(3)),
]

export const chapter2AiSearchStats: readonly StatCard[] = [
  cardFromStudy(study(4)),
  cardFromStudy(study(5)),
  cardFromStudy(study(6)),
  cardFromStudy(study(7)),
]

export const chapter2ClickStats: readonly StatCard[] = [
  cardFromStudy(study(8)),
  cardFromStudy(study(9)),
  cardFromStudy(study(10)),
  cardFromStudy(study(11)),
  cardFromStudy(study(12)),
]

export const chapter3ReviewStats: readonly StatCard[] = [
  cardFromStudy(study(13)),
  cardFromStudy(study(14)),
  cardFromStudy(study(15)),
  cardFromStudy(study(16)),
  cardFromStudy(study(17)),
]

export const chapter4NapStats: readonly StatCard[] = [
  cardFromStudy(study(18)),
  cardFromStudy(study(19)),
  cardFromStudy(study(20)),
  cardFromStudy(study(21)),
]

export const chapter5MobileStats: readonly StatCard[] = [
  cardFromStudy(study(22)),
  cardFromStudy(study(23)),
  cardFromStudy(study(24)),
  cardFromStudy(study(25)),
]

export const chapter6ResponseStats: readonly StatCard[] = [
  cardFromStudy(study(26)),
  cardFromStudy(study(27)),
  cardFromStudy(study(28)),
  cardFromStudy(study(29)),
]

export const methodologyKeptCount = '30'
export const methodologyRejectedCount = '10'
export const methodologyFirstPartyCoverage =
  '91 listing records for 4 local clients (Dec 22 to 28, 2026); 884 disclosed sbmc.io queries (Nov 14 to Dec 27, 2026); 3,734 sessions from 1 e-commerce client site (Nov 11 to Dec 27, 2026)'
export const methodologyLastVerificationPass = 'December 28, 2026'

export const AI_STATS_COPY = {
  heroBadge: 'Source-Verified Reference',
  intro:
    'Local search is no longer limited to ten blue links on Google. Today, nearby buyers also ask ChatGPT, Perplexity, and Google AI Overviews who to call, then check Google Business Profile reviews and mobile websites before making contact. Santa Barbara Marketing Co (SBMC) maintains this reference page so local business owners, marketers, and journalists can cite verified, primary-source data in one place.',
  quickAnswerHeading: 'Quick Answer',
  quickAnswerBody:
    'According to [BrightLocal](https://www.brightlocal.com/research/consumer-search-behavior-channels/) (2026), 52% of consumers started their most recent local business search on Google Search, and [BrightLocal](https://www.brightlocal.com/research/consumer-search-behavior-channels/) (2026) also found that 73% of consumers started that search on a mobile device. In a separate [BrightLocal](https://www.brightlocal.com/research/local-consumer-review-survey/) (2026) survey, 45% of consumers used ChatGPT or other generative AI tools for local business recommendations, and 97% of consumers read online reviews for local businesses. In a Santa Barbara Marketing Co audit of 91 listing records for 4 local clients (Dec 22 to 28, 2026), 93.4% (85 of 91) of pre-existing business listings had an address that differed from the reference address, a result from a selected sample that should not be generalized to all local businesses.',
  firstPartyHeading: 'What Santa Barbara Marketing Co Sees Across Local Business Data',
  firstPartyBody:
    'Santa Barbara Marketing Co combines anonymized client data with figures from its own website below. Each line gives the number of cases and the date range, and none of these findings is a representative survey of local businesses.',
  firstPartyAuditHeading: 'What did our initial citation audit find?',
  firstPartyAuditBody:
    'In an SBMC audit of 91 listings for 4 local clients from 2026-12-22 to 2026-12-28, 93.4% (85 of 91) had an address that differed from the reference address. We used initial audits recorded before corrections.',
  firstPartyAuditNote:
    'All 4 clients had moved, changed owners, or accumulated outdated listings, so these results should not be generalized to all local businesses. The multiple-listings figure does not prove that every extra record was a duplicate that should be removed.',
  firstPartySearchHeading: 'What searches show sbmc.io on Google?',
  firstPartySearchBody:
    "These figures come only from sbmc.io's own Google Search Console data for 2026-11-14 to 2026-12-27. They describe SBMC's marketing agency website, not how consumers find local businesses in general.",
  firstPartySearchNote:
    'Search Console withholds some queries for privacy, so both figures count only the queries it discloses. The location figure depends on matching keywords for local places.',
  firstPartyAiHeading: 'How much traffic did AI assistants send to one e-commerce website?',
  firstPartyAiBody:
    'In one SBMC e-commerce client account (single case, 2026-11-11 to 2026-12-27), AI assistants referred 2.3% (85 of 3,734) of website sessions. This client is a US e-commerce business, not a walk-in local service business.',
  firstPartyAiNote:
    'This count includes only visits that kept a referral record. It does not count AI answers that mentioned or cited the business without sending a tracked visit.',
  firstPartyCtaLead:
    'Want to see how your business appears in local search and AI answers today?',
  topSixHeading: 'The 6 Most Useful Numbers',
  topSixBody:
    'If you only bookmark a handful of benchmarks for local search and AI visibility planning, start with these verified findings. Each figure below links directly to its original source.',
  chapter1Heading: 'How Do Local Customers Find Businesses Today?',
  chapter1Body:
    'Most local buying journeys start with an immediate need and a quick search on a phone or desktop. Understanding where nearby customers look first helps local owners focus their budget on the channels that actually drive calls and booked jobs. For businesses building a stronger foundation across search and maps, explore our [local SEO services](/services/local-seo).',
  chapter2Heading:
    'How Are Customers Using ChatGPT, Perplexity, and Google AI Overviews?',
  chapter2Body:
    'More buyers now type full questions into ChatGPT, Perplexity, and Google AI Overviews instead of clicking through multiple search results. These platforms summarize answers directly and recommend a short list of local providers based on clear entity signals, structured website content, and third-party authority. Learn how we structure sites for answer engines on our [AI search optimization page](/services/ai-search-optimization) and our [Santa Barbara AI automation hub](/santa-barbara-ai-automation).',
  chapter2ClicksHeading: 'How do AI Overviews and AI answers affect clicks?',
  chapter3Heading:
    'How Much Do Google Business Profile and Reviews Matter for Local Search?',
  chapter3Body:
    'Your Google Business Profile is often the first impression a local customer sees, even before visiting your website. Complete profiles, steady customer reviews, and timely owner replies build trust with human buyers and give both Google Maps and AI tools concrete proof that your business is active and reliable. See how SBMC manages [Google Business Profile optimization](/services/google-business-profile) and [review management](/services/review-management).',
  chapter4Heading:
    'Do Business Directories and NAP Consistency Still Affect Rankings and AI Answers?',
  chapter4Body:
    'Consistent business name, address, and phone number (NAP) records across trusted directories help search engines and AI models confirm that your company is real and located where you claim. When listings conflict across major directories, both map rankings and AI recommendations suffer because automated systems lose confidence in your business data. Read more about our [local citation campaign service](/services/local-citation-campaign).',
  chapter5Heading: 'What Do Customers Expect From a Local Business Website on Mobile?',
  chapter5Body:
    'Even when a customer discovers you through Google Maps or an AI answer, they usually tap through to your website on a phone to confirm your services and credibility. Slow load times, cluttered layouts, or missing service details send ready-to-buy visitors straight back to the search results. See how we build fast, conversion-ready sites on our [web design page](/services/web-design).',
  chapter6Heading: 'How Fast Do Local Businesses Need to Answer Calls and Leads?',
  chapter6Body:
    'Winning the search click only pays off when someone answers the phone or replies to the inquiry right away. Local customers frequently call the next business on the list if they hit voicemail or wait hours for a callback, which is why done-for-you [AI receptionist systems](/services/ai-receptionist) and [missed-call text-back workflows](/services/missed-call-text-back) protect every lead you earn.',
  methodologyHeading: 'How We Checked These Numbers',
  methodologyBody1:
    'Santa Barbara Marketing Co compiled this page to give local business owners and writers numbers they can trust and verify. Every outside statistic quoted from a secondary article or roundup was traced back to its original university, government agency, trade association, or primary research survey.',
  methodologyBody2:
    'Our team reopened every origin URL directly to confirm the exact figure, what it measures, the publication date, and the sample size. Any page that returned an error, hid the figure behind a paywall, or failed to show the claimed statistic was rejected and recorded in our review log.',
  methodologyBody3:
    'Santa Barbara Marketing Co combined initial citation audits recorded before corrections for a selected group of local clients, counting each directory listing record once, with finalized Google Search Console data for sbmc.io and production website analytics from a single e-commerce client. None of these figures is a representative survey of local businesses, and all date ranges are inclusive and use Pacific Time.',
  methodologyKeptLabel: 'Verified outside statistics kept:',
  methodologyRejectedLabel: 'Outside statistics rejected:',
  methodologyCoverageLabel: 'SBMC first-party dataset coverage:',
  methodologyPassLabel: 'Last verification pass:',
  methodologySignoff: 'Santa Barbara Marketing Co · (805) 307-7600 · sbmc.io',
  methodologyNap:
    '10 E Yanonali St Ste 150, Santa Barbara, CA 93101 · (805) 307-7600 · info@sbmc.io · Open 24/7',
  methodologyCtaLead:
    'Ready to turn local search and AI visibility into booked customers?',
  faqHeading: 'Frequently Asked Questions',
} as const

export type FaqItem = {
  id: string
  question: string
  answerMarkdown: string
  schemaAnswer: string
  includeCta?: boolean
}

export const AI_STATS_FAQS: readonly FaqItem[] = [
  {
    id: 'faq-what-is',
    question: 'What is local business AI search?',
    answerMarkdown:
      'Local business AI search is the practice of using AI tools such as ChatGPT, Perplexity, and Google AI Overviews to find and compare nearby service providers. Instead of browsing a long list of links, customers ask plain-language questions and review a short set of recommended local businesses.',
    schemaAnswer:
      'Local business AI search is the practice of using AI tools such as ChatGPT, Perplexity, and Google AI Overviews to find and compare nearby service providers. Instead of browsing a long list of links, customers ask plain-language questions and review a short set of recommended local businesses.',
  },
  {
    id: 'faq-how-ai-picks',
    question:
      'How do ChatGPT, Perplexity, and Google AI Overviews pick which local businesses to mention?',
    answerMarkdown:
      'AI answer engines pull signals from your website structure, clear service and location pages, Google Business Profile details, customer reviews, and consistent listings across trusted directories. Businesses with clear, verifiable information across the web are far easier for AI systems to recommend with confidence. According to [SOCi](https://www.soci.ai/ai-visibility/) (2026), 32.5% of local AI citations come from Google Maps, more than any other source.',
    schemaAnswer:
      'AI answer engines pull signals from your website structure, clear service and location pages, Google Business Profile details, customer reviews, and consistent listings across trusted directories. Businesses with clear, verifiable information across the web are far easier for AI systems to recommend with confidence. According to SOCi (2026), 32.5% of local AI citations come from Google Maps, more than any other source.',
  },
  {
    id: 'faq-local-seo-basics',
    question: 'Do traditional local SEO basics still matter in AI search?',
    answerMarkdown:
      'Yes. Strong local SEO fundamentals, including an accurate Google Business Profile, consistent NAP citations, fast mobile pages, and helpful service content, feed the exact data sources that search engines and AI models rely on when generating local recommendations. In a study by [BrightLocal](https://www.brightlocal.com/research/local-ai-visibility-study/) (2026), 42% of all AI citations from ChatGPT, Google AI Mode, and Google AI Overviews came from business websites.',
    schemaAnswer:
      'Yes. Strong local SEO fundamentals, including an accurate Google Business Profile, consistent NAP citations, fast mobile pages, and helpful service content, feed the exact data sources that search engines and AI models rely on when generating local recommendations. In a study by BrightLocal (2026), 42% of all AI citations from ChatGPT, Google AI Mode, and Google AI Overviews came from business websites.',
  },
  {
    id: 'faq-how-verified',
    question: 'How does Santa Barbara Marketing Co verify the statistics on this page?',
    answerMarkdown:
      'Every external number is traced to its primary source rather than copied from a blog roundup. We reopen each origin page to confirm the figure, its exact definition, the publication date, and the sample size, and we exclude any source that is dead, paywalled without the number visible, or inaccurate. For this page, we kept 30 outside statistics and rejected 10.',
    schemaAnswer:
      'Every external number is traced to its primary source rather than copied from a blog roundup. We reopen each origin page to confirm the figure, its exact definition, the publication date, and the sample size, and we exclude any source that is dead, paywalled without the number visible, or inaccurate. For this page, we kept 30 outside statistics and rejected 10.',
  },
  {
    id: 'faq-cite',
    question: 'Can writers, researchers, or marketers cite this page?',
    answerMarkdown:
      'Yes. Every statistic on this page includes its original source, year, and a direct link to the primary study, alongside clearly labeled SBMC first-party metrics when available. You are welcome to cite Santa Barbara Marketing Co and link back to this page as a verified reference hub.',
    schemaAnswer:
      'Yes. Every statistic on this page includes its original source, year, and a direct link to the primary study, alongside clearly labeled SBMC first-party metrics when available. You are welcome to cite Santa Barbara Marketing Co and link back to this page as a verified reference hub.',
  },
  {
    id: 'faq-lead-response',
    question: 'Why does lead response time belong on a local search statistics page?',
    answerMarkdown:
      "Search visibility only produces revenue when incoming calls and web inquiries get answered quickly. When a local business misses calls or waits too long to follow up, prospects move on to the next recommended provider in Google Maps or AI results. According to [BrightLocal](https://www.brightlocal.com/research/consumer-search-behavior-decisions/) (2026), 22% of consumers placed 'They responded quickly after I made an initial enquiry' among their top three reasons for which business they decided to contact or visit.",
    schemaAnswer:
      "Search visibility only produces revenue when incoming calls and web inquiries get answered quickly. When a local business misses calls or waits too long to follow up, prospects move on to the next recommended provider in Google Maps or AI results. According to BrightLocal (2026), 22% of consumers placed 'They responded quickly after I made an initial enquiry' among their top three reasons for which business they decided to contact or visit.",
  },
  {
    id: 'faq-improve',
    question: 'How can a local business improve its visibility in both Google and AI search?',
    answerMarkdown:
      'Start by auditing your Google Business Profile, cleaning up inconsistent directory citations, adding clear question-and-answer service pages to your mobile website, and putting fast lead follow-up in place. Santa Barbara Marketing Co handles this end to end as a done-for-you partner so local owners do not have to piece tools together alone.',
    schemaAnswer:
      'Start by auditing your Google Business Profile, cleaning up inconsistent directory citations, adding clear question-and-answer service pages to your mobile website, and putting fast lead follow-up in place. Santa Barbara Marketing Co handles this end to end as a done-for-you partner so local owners do not have to piece tools together alone. Get started',
    includeCta: true,
  },
]

export function visibleFaqAnswer(faq: FaqItem): string {
  return faq.schemaAnswer
}

export function visibleFaqs(): Array<{ question: string; answer: string }> {
  return AI_STATS_FAQS.map((faq) => ({
    question: faq.question,
    answer: faq.schemaAnswer,
  }))
}

function omitEmpty<T extends Record<string, unknown>>(input: T): Record<string, unknown> {
  const output: Record<string, unknown> = {}
  for (const [key, value] of Object.entries(input)) {
    if (value === null || value === undefined) continue
    if (typeof value === 'string' && value.trim() === '') continue
    if (Array.isArray(value) && value.length === 0) continue
    output[key] = value
  }
  return output
}

/** Dataset JSON-LD built from studies.csv rows plus first-party.csv figures. */
export function buildAiStatsDatasetSchema(): Record<string, unknown> {
  const studyMeasured = studies.map((row) =>
    omitEmpty({
      '@type': 'PropertyValue',
      name: row.label,
      value: row.figure,
      measurementTechnique: row.source,
      url: row.originUrl,
      description: `Sample: ${row.sampleSize}. Country: ${row.country}. Date: ${row.date}.`,
    }),
  )

  const firstPartyMeasured = firstPartyRows.map((row) =>
    omitEmpty({
      '@type': 'PropertyValue',
      name: row.label,
      value: row.figure,
      description: `Cases: ${row.caseCount}. Date range: ${row.dateRange}. Source: ${row.source}.`,
    }),
  )

  const citation = [...new Set(studies.map((row) => row.originUrl))]

  return omitEmpty({
    '@context': 'https://schema.org',
    '@type': 'Dataset',
    '@id': `${AI_STATS_CANONICAL}#dataset`,
    name: AI_STATS_META.h1,
    description: AI_STATS_META.description,
    url: AI_STATS_CANONICAL,
    inLanguage: 'en-US',
    creator: {
      '@type': 'Organization',
      name: 'Santa Barbara Marketing Co',
      url: 'https://www.sbmc.io',
      telephone: '+1-805-307-7600',
      email: 'info@sbmc.io',
      address: {
        '@type': 'PostalAddress',
        streetAddress: '10 E Yanonali St Ste 150',
        addressLocality: 'Santa Barbara',
        addressRegion: 'CA',
        postalCode: '93101',
        addressCountry: 'US',
      },
    },
    publisher: {
      '@type': 'Organization',
      name: 'Santa Barbara Marketing Co',
      url: 'https://www.sbmc.io',
      telephone: '+1-805-307-7600',
      email: 'info@sbmc.io',
      address: {
        '@type': 'PostalAddress',
        streetAddress: '10 E Yanonali St Ste 150',
        addressLocality: 'Santa Barbara',
        addressRegion: 'CA',
        postalCode: '93101',
        addressCountry: 'US',
      },
    },
    dateModified: datasetDateModified,
    citation,
    variableMeasured: [...studyMeasured, ...firstPartyMeasured],
  })
}
