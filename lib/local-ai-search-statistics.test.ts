import assert from 'node:assert/strict'
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { describe, it } from 'node:test'
import {
  AI_STATS_FAQS,
  AI_STATS_META,
  AI_STATS_PATH,
  buildAiStatsDatasetSchema,
  datasetDateModified,
  firstPartyDisplay,
  firstPartyRows,
  studies,
  topSixStats,
  visibleFaqs,
} from '@/content/ai-stats/data'
import { sourceYearSuffix } from '@/components/ai-stats/sourceYear'
import { faqPageSchema } from '@/lib/schema'
import sitemap from '@/app/sitemap'

const ROOT = process.cwd()
const PAGE_URL = 'https://www.sbmc.io/local-ai-search-statistics'

const FORBIDDEN = [
  /GoHighLevel/i,
  /\bGHL\b/,
  /HighLevel/i,
  /805 System/,
  /Ranking SB/i,
  /self-serve/i,
]

const DASHES = [/\u2014/, /\u2013/]

const WORD_FAQ_SCHEMA = [
  {
    question: 'What is local business AI search?',
    answer:
      'Local business AI search is the practice of using AI tools such as ChatGPT, Perplexity, and Google AI Overviews to find and compare nearby service providers. Instead of browsing a long list of links, customers ask plain-language questions and review a short set of recommended local businesses.',
  },
  {
    question:
      'How do ChatGPT, Perplexity, and Google AI Overviews pick which local businesses to mention?',
    answer:
      'AI answer engines pull signals from your website structure, clear service and location pages, Google Business Profile details, customer reviews, and consistent listings across trusted directories. Businesses with clear, verifiable information across the web are far easier for AI systems to recommend with confidence. According to SOCi (2026), 32.5% of local AI citations come from Google Maps, more than any other source.',
  },
  {
    question: 'Do traditional local SEO basics still matter in AI search?',
    answer:
      'Yes. Strong local SEO fundamentals, including an accurate Google Business Profile, consistent NAP citations, fast mobile pages, and helpful service content, feed the exact data sources that search engines and AI models rely on when generating local recommendations. In a study by BrightLocal (2026), 42% of all AI citations from ChatGPT, Google AI Mode, and Google AI Overviews came from business websites.',
  },
  {
    question: 'How does Santa Barbara Marketing Co verify the statistics on this page?',
    answer:
      'Every external number is traced to its primary source rather than copied from a blog roundup. We reopen each origin page to confirm the figure, its exact definition, the publication date, and the sample size, and we exclude any source that is dead, paywalled without the number visible, or inaccurate. For this page, we kept 30 outside statistics and rejected 10.',
  },
  {
    question: 'Can writers, researchers, or marketers cite this page?',
    answer:
      'Yes. Every statistic on this page includes its original source, year, and a direct link to the primary study, alongside clearly labeled SBMC first-party metrics when available. You are welcome to cite Santa Barbara Marketing Co and link back to this page as a verified reference hub.',
  },
  {
    question: 'Why does lead response time belong on a local search statistics page?',
    answer:
      "Search visibility only produces revenue when incoming calls and web inquiries get answered quickly. When a local business misses calls or waits too long to follow up, prospects move on to the next recommended provider in Google Maps or AI results. According to BrightLocal (2026), 22% of consumers placed 'They responded quickly after I made an initial enquiry' among their top three reasons for which business they decided to contact or visit.",
  },
  {
    question: 'How can a local business improve its visibility in both Google and AI search?',
    answer:
      'Start by auditing your Google Business Profile, cleaning up inconsistent directory citations, adding clear question-and-answer service pages to your mobile website, and putting fast lead follow-up in place. Santa Barbara Marketing Co handles this end to end as a done-for-you partner so local owners do not have to piece tools together alone. Get started',
  },
] as const

const TOUCHED = [
  'app/local-ai-search-statistics/page.tsx',
  'content/ai-stats/data.ts',
  'components/ai-stats/AiStatsPage.tsx',
  'components/ai-stats/AiStatsFaq.tsx',
  'components/ai-stats/ChapterRail.tsx',
  'components/ai-stats/ChapterStatCards.tsx',
  'components/ai-stats/ChapterStripChart.tsx',
  'components/ai-stats/HeroWaffle.tsx',
  'components/ai-stats/CtaLink.tsx',
  'components/ai-stats/FirstPartyBand.tsx',
  'components/ai-stats/MethodologyBox.tsx',
  'components/ai-stats/MobileStatBand.tsx',
  'components/ai-stats/NapTable.tsx',
  'components/ai-stats/ResponseTimeCallout.tsx',
  'components/ai-stats/ReviewSignalCard.tsx',
  'components/ai-stats/RichCopy.tsx',
  'components/ai-stats/SourceLink.tsx',
  'components/ai-stats/StatCardGrid.tsx',
  'components/ai-stats/StatSources.tsx',
  'components/ai-stats/sourceYear.ts',
  'components/ai-stats/ai-stats.module.css',
  'components/layout/PastClientsGate.tsx',
  'components/layout/SiteChrome.tsx',
  'app/sitemap.ts',
  'public/llms.txt',
  'public/llms-full.txt',
]

function read(relative: string): string {
  return readFileSync(join(ROOT, relative), 'utf8')
}

function walk(dir: string, files: string[] = []): string[] {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name)
    if (statSync(path).isDirectory()) walk(path, files)
    else if (/\.(tsx|ts|jsx|js|md)$/.test(name)) files.push(path)
  }
  return files
}

function parseCsv(text: string): Array<Record<string, string>> {
  const rows: string[][] = []
  let row: string[] = []
  let field = ''
  let inQuotes = false
  for (let i = 0; i < text.length; i++) {
    const ch = text[i]
    if (inQuotes) {
      if (ch === '"') {
        if (text[i + 1] === '"') {
          field += '"'
          i++
        } else {
          inQuotes = false
        }
      } else {
        field += ch
      }
    } else if (ch === '"') {
      inQuotes = true
    } else if (ch === ',') {
      row.push(field)
      field = ''
    } else if (ch === '\n') {
      row.push(field)
      if (row.some((cell) => cell.length > 0)) rows.push(row)
      row = []
      field = ''
    } else if (ch !== '\r') {
      field += ch
    }
  }
  if (field.length > 0 || row.length > 0) {
    row.push(field)
    if (row.some((cell) => cell.length > 0)) rows.push(row)
  }
  const header = rows[0]
  assert.ok(header)
  return rows.slice(1).map((cells) => {
    const obj: Record<string, string> = {}
    header.forEach((key, index) => {
      obj[key] = cells[index] ?? ''
    })
    return obj
  })
}

describe('local AI search statistics page', () => {
  it('keeps the rendered title and H1 at 60 characters or fewer', () => {
    assert.equal(
      AI_STATS_META.renderedTitle,
      'Local Business AI Search Statistics & Verified Data | SBMC',
    )
    assert.equal(AI_STATS_META.renderedTitle.length, 58)
    assert.equal(
      AI_STATS_META.h1,
      'Local Business AI Search Statistics: Verified Local Data',
    )
    assert.equal(AI_STATS_META.h1.length, 56)
    assert.ok(AI_STATS_META.renderedTitle.length <= 60)
    assert.ok(AI_STATS_META.h1.length <= 60)
    assert.equal(AI_STATS_META.description.length, 157)
    assert.equal(AI_STATS_META.canonical, PAGE_URL)

    const page = read('app/local-ai-search-statistics/page.tsx')
    assert.match(page, /AI_STATS_META\.titleBase/)
    const view = read('components/ai-stats/AiStatsPage.tsx')
    assert.match(view, /AI_STATS_META\.h1/)
    assert.equal((view.match(/<h1/g) ?? []).length, 1)
  })

  it('keeps banned words and em or en dashes out of the new copy', () => {
    for (const relative of TOUCHED) {
      const text = read(relative)
      for (const pattern of FORBIDDEN) {
        assert.equal(pattern.test(text), false, `${relative} contains ${pattern}`)
      }
      for (const pattern of DASHES) {
        assert.equal(pattern.test(text), false, `${relative} contains ${pattern}`)
      }
    }
  })

  it('lists the page in the sitemap, llms.txt, and llms-full.txt', async () => {
    const entries = await sitemap()
    assert.equal(
      entries.some((entry) => entry.url === PAGE_URL),
      true,
      'sitemap missing the statistics page',
    )
    assert.equal(read('public/llms.txt').includes(PAGE_URL), true)
    assert.equal(read('public/llms-full.txt').includes(PAGE_URL), true)
  })

  it('does not add inbound links from the homepage or nav', () => {
    for (const file of ['data/navigation.ts', 'app/page.tsx']) {
      const text = read(file)
      assert.equal(
        text.includes('/local-ai-search-statistics'),
        false,
        `${file} links to the statistics page`,
      )
    }
  })

  it('adds one in-body statistics link on each requested service page', () => {
    const pages = [
      {
        file: 'components/local-seo/LocalSeoFlagshipPage.tsx',
        anchor: 'local business AI search statistics',
        figure: '84%',
      },
      {
        file: 'app/services/ai-search-optimization/page.tsx',
        anchor: 'local AI search statistics',
        figure: '8%',
      },
      {
        file: 'components/a-la-carte/LocalCitationCampaignPage.tsx',
        anchor: 'local citation and AI search statistics',
        figure: '20%',
        href: '/local-ai-search-statistics#ch-4',
      },
      {
        file: 'data/services.ts',
        anchor: 'Google Business Profile and review statistics',
        figure: '97%',
        href: '/local-ai-search-statistics#ch-3',
      },
      {
        file: 'components/ai-wave1/AiReceptionistPage.tsx',
        anchor: 'lead response statistics',
        figure: '21 times',
        href: '/local-ai-search-statistics#ch-6',
      },
      {
        file: 'components/ai-wave1/AiAutomationPage.tsx',
        anchor: 'local search speed statistics',
        figure: '75%',
        href: '/local-ai-search-statistics#ch-1',
      },
    ]
    const figures = new Set([
      ...studies.map((row) => row.figure),
      ...firstPartyRows.map((row) => row.figure),
    ])
    for (const page of pages) {
      const text = read(page.file)
      const hits = text.split('/local-ai-search-statistics').length - 1
      assert.equal(hits, 1, `${page.file} should link once`)
      assert.match(text, new RegExp(page.anchor))
      assert.match(text, new RegExp(page.figure.replace('%', '\\%')))
      if ('href' in page) assert.match(text, new RegExp(page.href))
      assert.equal(
        [...figures].some((figure) => figure.includes(page.figure)),
        true,
        `${page.figure} is not on the statistics page`,
      )
    }
    assert.match(
      read('app/services/ai-search-optimization/page.tsx'),
      /In a 2025\s+Pew Research Center study/,
    )
  })

  it('keeps FAQ schema identical to Word and the visible FAQ copy', () => {
    const visible = visibleFaqs()
    assert.equal(visible.length, 7)
    assert.equal(AI_STATS_FAQS.length, 7)
    const schema = faqPageSchema(visible)
    const entities = schema.mainEntity as Array<{
      name: string
      acceptedAnswer: { text: string }
    }>
    visible.forEach((faq, index) => {
      const expected = WORD_FAQ_SCHEMA[index]
      const entity = entities[index]
      assert.ok(expected)
      assert.ok(entity)
      assert.equal(faq.question, expected.question)
      assert.equal(faq.answer, expected.answer)
      assert.equal(entity.name, expected.question)
      assert.equal(entity.acceptedAnswer.text, expected.answer)
    })
  })

  it('builds Dataset JSON-LD from studies and first-party figures', () => {
    const dataset = buildAiStatsDatasetSchema()
    assert.equal(dataset['@type'], 'Dataset')
    assert.equal(dataset.url, PAGE_URL)
    assert.equal(dataset.name, AI_STATS_META.h1)
    assert.equal(dataset.description, AI_STATS_META.description)
    assert.equal(dataset.dateModified, '2026-12-28')
    assert.equal(datasetDateModified, '2026-12-28')
    const creator = dataset.creator as { name: string }
    assert.equal(creator.name, 'Santa Barbara Marketing Co')
    const measured = dataset.variableMeasured as Array<{ value: string; url?: string }>
    assert.equal(measured.length, studies.length + firstPartyRows.length)
    studies.forEach((row, index) => {
      assert.equal(measured[index]?.value, row.figure)
      assert.equal(measured[index]?.url, row.originUrl)
    })
    firstPartyRows.forEach((row, index) => {
      assert.equal(measured[studies.length + index]?.value, row.figure)
    })
    const citation = dataset.citation as string[]
    for (const row of studies) {
      assert.equal(citation.includes(row.originUrl), true, row.originUrl)
    }
    assert.equal(
      citation.includes(
        'http://www.marketingsherpa.com/DG07SFSlides/LeadResponseManagementReport.pdf',
      ),
      true,
    )
  })

  it('cross-checks every data.ts figure against studies.csv and first-party.csv', () => {
    const studyCsv = parseCsv(read('content/ai-stats/studies.csv'))
    const firstPartyCsv = parseCsv(read('content/ai-stats/first-party.csv'))
    assert.equal(studyCsv.length, 30)
    assert.equal(studies.length, 30)
    assert.equal(firstPartyCsv.length, 19)
    assert.equal(firstPartyRows.length, 19)

    studyCsv.forEach((row, index) => {
      const wired = studies[index]
      assert.ok(wired)
      assert.equal(wired.chapter, row.chapter)
      assert.equal(wired.figure, row.number)
      assert.equal(wired.label, row['what it measures'])
      assert.equal(wired.source, row.source)
      assert.equal(wired.date, row.date)
      assert.equal(wired.sampleSize, row['sample size'])
      assert.equal(wired.country, row.country)
      assert.equal(wired.originUrl, row['origin URL'])
    })

    firstPartyCsv.forEach((row, index) => {
      const wired = firstPartyRows[index]
      assert.ok(wired)
      assert.equal(wired.chapter, row.chapter)
      assert.equal(wired.figure, row.number)
      assert.equal(wired.label, row['what it measures'])
      assert.equal(wired.caseCount, row['n cases'])
      assert.equal(wired.dateRange, row['date range'])
      assert.equal(wired.source, row.source)
      assert.equal(wired.method, row.method)
    })

    const data = read('content/ai-stats/data.ts')
    for (const row of studyCsv) {
      assert.equal(data.includes(row.number), true, `missing study figure ${row.number}`)
      assert.equal(data.includes(row['origin URL']), true, `missing origin ${row['origin URL']}`)
    }
    for (const row of firstPartyCsv) {
      assert.equal(
        data.includes(row.number),
        true,
        `missing first-party figure ${row.number}`,
      )
    }
    assert.equal(data.includes('rejected.md'), false)
  })

  it('wires top 6 card 5 as two BrightLocal figures with two source links', () => {
    const card = topSixStats[4]
    assert.ok(card)
    assert.equal(card.figure, '47%')
    assert.equal(card.secondaryFigure, '47%')
    assert.equal(card.sources.length, 2)
    assert.equal(
      card.sources[0]?.originUrl,
      'https://www.brightlocal.com/research/local-consumer-review-survey/',
    )
    assert.equal(
      card.sources[1]?.originUrl,
      'https://www.brightlocal.com/research/smb-report-enough-reviews/',
    )
    assert.equal(topSixStats[5]?.figure, '21 times')
    assert.equal(topSixStats[5]?.sources[0]?.year, '(2007 study)')
    assert.equal(
      topSixStats[5]?.sources[0]?.originUrl,
      'http://www.marketingsherpa.com/DG07SFSlides/LeadResponseManagementReport.pdf',
    )
  })

  it('renders source links with rel=noopener and keeps the required section order', () => {
    const sourceLink = read('components/ai-stats/SourceLink.tsx')
    assert.match(sourceLink, /rel="noopener"/)
    assert.match(sourceLink, /target="_blank"/)
    const view = read('components/ai-stats/AiStatsPage.tsx')
    const firstPartyAt = view.indexOf('<FirstPartyBand')
    const topSixAt = view.indexOf('top-six-heading')
    const chapter1At = view.indexOf('chapter-1-heading')
    assert.ok(firstPartyAt > 0 && firstPartyAt < topSixAt)
    assert.ok(topSixAt < chapter1At)
    assert.match(view, /chapter2ClicksHeading/)
    assert.match(read('content/ai-stats/data.ts'), /\(2017 study\)/)
    assert.match(read('components/ai-stats/MethodologyBox.tsx'), /methodologyRejectedCount/)
    assert.equal(AI_STATS_PATH, '/local-ai-search-statistics')
  })

  it('builds the hero waffle from the first-party address finding', () => {
    const item = firstPartyDisplay.citationAudit[0]
    assert.ok(item)
    assert.equal(item.row.figure, '93.4% (85 of 91)')
    assert.equal(item.pageCases, '4 local client businesses; 91 listing records')
    assert.equal(item.pageRange, '2026-12-22 to 2026-12-28')
    assert.equal(item.pageSource, 'Santa Barbara Marketing Co client audits')
    const waffle = read('components/ai-stats/HeroWaffle.tsx')
    assert.match(waffle, /firstPartyDisplay\.citationAudit/)
    assert.match(waffle, /View as table/)
    assert.match(waffle, /Selected sample; should not be generalized to all local businesses/)
    assert.match(waffle, /Source: SBMC client audits, December 2026\./)
    const view = read('components/ai-stats/AiStatsPage.tsx')
    assert.match(view, /HeroWaffle compact/)
    assert.match(view, /<HeroWaffle \/>/)
  })

  it('keeps chapter 1 citations with each bar and drops the image role', () => {
    const chart = read('components/ai-stats/ChapterStripChart.tsx')
    assert.equal(chart.includes('role="img"'), false)
    assert.match(chart, /<figure/)
    assert.match(chart, /<figcaption/)
    assert.match(chart, /View as table/)
    assert.match(chart, /<StatSources sources=\{stat\.sources\} \/>/)
    assert.match(chart, /data-label="Sample"/)
    assert.match(read('components/ai-stats/ChapterRail.tsx'), /requestAnimationFrame/)
    assert.equal(read('components/ai-stats/ChapterRail.tsx').includes('IntersectionObserver'), false)
  })

  it('does not repeat a source year that is already in the source name', () => {
    assert.equal(
      sourceYearSuffix('BrightLocal, Local Consumer Review Survey 2026', '2026'),
      '',
    )
    assert.equal(
      sourceYearSuffix(
        'InsideSales.com / MIT (James Oldroyd), Lead Response Management study',
        '(2007 study)',
      ),
      ', (2007 study)',
    )
    assert.equal(
      sourceYearSuffix(
        'Google / Think with Google, Find Out How You Stack Up to New Industry Benchmarks for Mobile Page Speed',
        '(2017 study)',
      ),
      ', (2017 study)',
    )
    assert.equal(
      sourceYearSuffix(
        'Pew Research Center, Google users are less likely to click on links when an AI summary appears in the results',
        '2025',
      ),
      ', 2025',
    )
  })

  it('hides the past-clients strip on this route and adds chapter navigation', () => {
    assert.match(read('components/layout/PastClientsGate.tsx'), /local-ai-search-statistics/)
    assert.match(read('components/layout/SiteChrome.tsx'), /PastClientsGate/)
    const view = read('components/ai-stats/AiStatsPage.tsx')
    assert.match(view, /id="quick-answer"/)
    assert.match(view, /id="ch-1"/)
    assert.match(view, /id="faq"/)
    assert.match(read('components/ai-stats/FirstPartyBand.tsx'), /id="sbmc-data"/)
    assert.match(read('components/ai-stats/MethodologyBox.tsx'), /id="methodology"/)
    assert.match(read('components/ai-stats/ChapterRail.tsx'), /On this page/)
    assert.match(read('components/ai-stats/AiStatsFaq.tsx'), /aria-expanded/)
    assert.match(read('components/ai-stats/ResponseTimeCallout.tsx'), /calloutLead/)
    assert.match(read('components/ai-stats/ChapterStatCards.tsx'), /when an AI summary appeared/)
  })
})
