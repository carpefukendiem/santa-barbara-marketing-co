import assert from 'node:assert/strict'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, it } from 'node:test'
import {
  AI_WAVE1_PATHS,
  aiAgentsFaqs,
  aiAgentsMeta,
  aiAgentsServiceSchema,
  aiAutomationFaqs,
  aiAutomationMeta,
  aiAutomationServiceSchema,
  aiConsultingFaqs,
  aiConsultingMeta,
  aiConsultingServiceSchema,
  aiReceptionistFaqs,
  aiReceptionistMeta,
  aiReceptionistServiceSchema,
  aiWorkflowFaqs,
  aiWorkflowMeta,
  aiWorkflowServiceSchema,
  santaBarbaraAiFaqs,
  santaBarbaraAiMeta,
  santaBarbaraAiServiceSchema,
} from '@/data/aiWave1Pages'
import { breadcrumbSchema, faqPageSchema } from '@/lib/schema'

const ROOT = process.cwd()
const TITLE_SUFFIX = ' | SBMC'

const FORBIDDEN = [
  /Ranking SB/i,
  /self-serve/i,
  /GoHighLevel/i,
  /\bGHL\b/,
  /HighLevel/i,
  /805 System/,
  /\bGrok\b/,
  /\$99\/mo/,
  /\u2014/,
  /Illustrative layout/i,
]

const PAGE_FILES = [
  'app/services/ai-automation/page.tsx',
  'app/services/ai-receptionist/page.tsx',
  'app/services/ai-workflow-automation/page.tsx',
  'app/services/ai-agents/page.tsx',
  'app/services/ai-consulting/page.tsx',
  'app/santa-barbara-ai-automation/page.tsx',
  'data/aiWave1Pages.ts',
  'components/ai-wave1/AiAutomationPage.tsx',
  'components/ai-wave1/AiReceptionistPage.tsx',
  'components/ai-wave1/AiWorkflowPage.tsx',
  'components/ai-wave1/AiAgentsPage.tsx',
  'components/ai-wave1/AiConsultingPage.tsx',
  'components/ai-wave1/SantaBarbaraAiPage.tsx',
  'components/ai-wave1/HoursSavedEstimator.tsx',
  'components/ai-wave1/CallHandlingSimulator.tsx',
  'components/ai-wave1/WorkflowVisualizer.tsx',
  'components/ai-wave1/AgentPlaybookExplorer.tsx',
  'components/ai-wave1/ReadinessRoadmapPreviewer.tsx',
  'components/ai-wave1/LocalIndustryExplorer.tsx',
  'components/ai-wave1/AiWave1Faq.tsx',
  'components/ai-wave1/AiWave1Chrome.tsx',
  'components/ai-wave1/AiWave1Photo.tsx',
  'components/ai-wave1/ai-wave1.module.css',
  'components/ai-wave1/AiBatch2Photo.tsx',
  'components/site-audit/SiteAuditPhoto.tsx',
]

const METAS = [
  aiAutomationMeta,
  aiReceptionistMeta,
  aiWorkflowMeta,
  aiAgentsMeta,
  aiConsultingMeta,
  santaBarbaraAiMeta,
] as const

function read(relative: string): string {
  return readFileSync(join(ROOT, relative), 'utf8')
}

describe('wave 1 AI service pages', () => {
  it('ships dedicated routes, solid navy headers, and leaves the homepage alone', () => {
    for (const path of [
      'app/services/ai-automation/page.tsx',
      'app/services/ai-receptionist/page.tsx',
      'app/services/ai-workflow-automation/page.tsx',
      'app/services/ai-agents/page.tsx',
      'app/services/ai-consulting/page.tsx',
      'app/santa-barbara-ai-automation/page.tsx',
    ]) {
      assert.equal(existsSync(join(ROOT, path)), true, path)
    }

    const homepage = read('app/page.tsx')
    assert.equal(homepage.includes('ai-wave1'), false)
    assert.equal(homepage.includes('HoursSavedEstimator'), false)

    const header = read('components/layout/Header.tsx')
    assert.match(header, /const isHome = isHomepagePath\(pathname\)/)
    assert.match(header, /const solidNavy = !isHome/)
    assert.match(header, /pathname === '\/services\/ai-automation'/)
    assert.match(header, /pathname === '\/services\/ai-receptionist'/)
    assert.match(header, /pathname === '\/services\/ai-workflow-automation'/)
    assert.match(header, /pathname === '\/services\/ai-agents'/)
    assert.match(header, /pathname === '\/services\/ai-consulting'/)
    assert.match(header, /pathname === '\/santa-barbara-ai-automation'/)
    assert.match(header, /solidNavy \|\| !scrolled/)
    assert.match(header, /bg-navy text-cream/)

    const slugRoute = read('app/services/[slug]/page.tsx')
    assert.match(slugRoute, /service\.slug !== 'ai-automation'/)
    assert.match(slugRoute, /service\.slug !== 'ai-receptionist'/)
  })

  it('keeps rendered titles and H1s at 60 characters or fewer', () => {
    for (const meta of METAS) {
      const renderedTitle = `${meta.title}${TITLE_SUFFIX}`
      assert.ok(
        renderedTitle.length <= 60,
        `${renderedTitle} is ${renderedTitle.length} characters`,
      )
      assert.ok(meta.h1.length <= 60, `${meta.h1} is ${meta.h1.length} characters`)
      assert.ok(meta.title.length <= 53, meta.title)
      assert.ok(meta.description.length >= 140, meta.description)
      assert.ok(meta.description.length <= 158, meta.description)
    }

    const pages = [
      ['components/ai-wave1/AiAutomationPage.tsx', 'aiAutomationMeta.h1'],
      ['components/ai-wave1/AiReceptionistPage.tsx', 'aiReceptionistMeta.h1'],
      ['components/ai-wave1/AiWorkflowPage.tsx', 'aiWorkflowMeta.h1'],
      ['components/ai-wave1/AiAgentsPage.tsx', 'aiAgentsMeta.h1'],
      ['components/ai-wave1/AiConsultingPage.tsx', 'aiConsultingMeta.h1'],
      ['components/ai-wave1/SantaBarbaraAiPage.tsx', 'santaBarbaraAiMeta.h1'],
    ] as const
    for (const [file, token] of pages) {
      const text = read(file)
      assert.match(text, /<h1/)
      assert.match(text, new RegExp(token.replace('.', '\\.')))
      assert.equal((text.match(/<h1/g) ?? []).length, 1, file)
    }
  })

  it('keeps CTAs on book-a-call, NAP, and zero pricing', () => {
    for (const relative of PAGE_FILES) {
      const text = read(relative).replaceAll('${', '')
      assert.equal(text.includes('$'), false, `${relative} contains a dollar sign`)
      assert.equal(text.includes('/pricing'), false, `${relative} links to /pricing`)
      assert.equal(text.includes('/get-started'), false, `${relative} uses get-started`)
    }

    for (const relative of [
      'components/ai-wave1/AiAutomationPage.tsx',
      'components/ai-wave1/AiReceptionistPage.tsx',
      'components/ai-wave1/AiWorkflowPage.tsx',
      'components/ai-wave1/AiAgentsPage.tsx',
      'components/ai-wave1/AiConsultingPage.tsx',
      'components/ai-wave1/SantaBarbaraAiPage.tsx',
    ]) {
      const text = read(relative)
      assert.match(text, /Schedule a call/)
      assert.match(text, /\/book-a-call/)
      assert.match(text, /Breadcrumbs/)
      assert.equal(text.includes('category-label'), false)
    }

    const chrome = read('components/ai-wave1/AiWave1Chrome.tsx')
    assert.match(chrome, /officialNap/)
    assert.match(read('lib/pageNap.ts'), /10 E Yanonali St Ste 150/)
    assert.match(read('lib/pageNap.ts'), /\(805\) 307-7600/)
    assert.match(read('lib/pageNap.ts'), /info@sbmc.io/)
    assert.match(
      read('components/ai-wave1/SantaBarbaraAiPage.tsx'),
      /officialNap\.streetAddress/,
    )
    assert.equal(
      read('components/ai-wave1/SantaBarbaraAiPage.tsx').includes(
        'Based on E Yanonali Street',
      ),
      false,
    )
  })

  it('gives each page a unique interactive module and real photography', () => {
    const files = readdirSync(join(ROOT, 'components/ai-wave1'))
    assert.equal(files.includes('HoursSavedEstimator.tsx'), true)
    assert.equal(files.includes('CallHandlingSimulator.tsx'), true)
    assert.equal(files.includes('WorkflowVisualizer.tsx'), true)
    assert.equal(files.includes('AgentPlaybookExplorer.tsx'), true)
    assert.equal(files.includes('ReadinessRoadmapPreviewer.tsx'), true)
    assert.equal(files.includes('LocalIndustryExplorer.tsx'), true)

    assert.match(read('components/ai-wave1/HoursSavedEstimator.tsx'), /use client/)
    assert.match(
      read('components/ai-wave1/HoursSavedEstimator.tsx'),
      /customizable estimates, not/,
    )
    assert.match(read('components/ai-wave1/CallHandlingSimulator.tsx'), /after-hours/)
    assert.match(read('data/aiWave1Pages.ts'), /Intake logged in our CRM/)
    assert.equal(read('data/aiWave1Pages.ts').includes('Intake logged in Our CRM'), false)
    assert.match(read('data/aiWave1Pages.ts'), /Busy line/)
    assert.match(read('data/aiWave1Pages.ts'), /Booking request/)
    assert.match(read('data/aiWave1Pages.ts'), /Urgent dispatch/)
    assert.match(read('components/ai-wave1/WorkflowVisualizer.tsx'), /workflowStages/)
    assert.match(read('data/aiWave1Pages.ts'), /Sales Qualifier/)
    assert.match(read('data/aiWave1Pages.ts'), /Support Desk/)
    assert.match(read('data/aiWave1Pages.ts'), /Appointment Coordinator/)
    assert.match(read('data/aiWave1Pages.ts'), /Internal Ops Assistant/)
    assert.match(read('components/ai-wave1/ReadinessRoadmapPreviewer.tsx'), /Day 30/)
    assert.match(read('data/aiWave1Pages.ts'), /Hospitality and wineries/)
    assert.match(read('data/aiWave1Pages.ts'), /Medical and dental/)

    for (const relative of [
      'components/ai-wave1/AiAutomationPage.tsx',
      'components/ai-wave1/AiWorkflowPage.tsx',
      'components/ai-wave1/AiAgentsPage.tsx',
      'components/ai-wave1/SantaBarbaraAiPage.tsx',
    ]) {
      const text = read(relative)
      const photos = text.match(/AiWave1Photo/g) ?? []
      assert.ok(photos.length >= 2, `${relative} needs multiple photos`)
    }

    const receptionist = read('components/ai-wave1/AiReceptionistPage.tsx')
    const consulting = read('components/ai-wave1/AiConsultingPage.tsx')
    const batchPhotos = read('components/ai-wave1/AiBatch2Photo.tsx')
    assert.match(receptionist, /receptionistHero/)
    assert.match(receptionist, /receptionistBody1/)
    assert.match(receptionist, /receptionistBody2/)
    assert.match(receptionist, /receptionistBody3/)
    assert.match(receptionist, /CallHandlingSimulator/)
    assert.equal(receptionist.includes('AiWave1Photo'), false)
    assert.equal(receptionist.includes('ai-wave1/hotel-desk.webp'), false)
    assert.equal(receptionist.includes('owner-desk.webp'), false)
    const receptionistHero = receptionist.slice(
      receptionist.indexOf('styles.hero'),
      receptionist.indexOf('<CallHandlingSimulator'),
    )
    assert.match(receptionistHero, /receptionistHero/)
    assert.equal(receptionistHero.includes('CallHandlingSimulator'), false)

    assert.match(consulting, /consultingHero/)
    assert.match(consulting, /consultingBody1/)
    assert.match(consulting, /consultingBody2/)
    assert.match(consulting, /consultingBody3/)
    assert.equal(consulting.includes('AiWave1Photo'), false)
    assert.equal(consulting.includes('owner-desk.webp'), false)
    assert.equal(consulting.includes('team-workshop.webp'), false)
    const waveCss = read('components/ai-wave1/ai-wave1.module.css')
    assert.match(waveCss, /\.panelNote \{\n  margin: 0\.65rem 0 0;\n  font-size: 1\.0625rem;/)
    assert.match(waveCss, /\.outcome \{\n  margin: 1rem 0 0;\n  font-size: 1\.0625rem;/)

    assert.match(
      batchPhotos,
      /A smiling receptionist in a dark blazer working at a wooden front desk beside a computer monitor\./,
    )
    assert.match(
      batchPhotos,
      /Two people reviewing large plans together inside a house with unfinished wooden walls during a renovation\./,
    )
    assert.equal(/illustrative/i.test(`${receptionist}\n${consulting}\n${batchPhotos}`), false)
    assert.equal(batchPhotos.includes('Photo:'), false)

    for (const relative of [
      'components/ai-wave1/AiWorkflowPage.tsx',
      'components/ai-wave1/AiAgentsPage.tsx',
    ]) {
      const text = read(relative)
      const hero = text.slice(text.indexOf('styles.hero'), text.indexOf('styles.sectionAlt'))
      assert.match(hero, /styles\.split/)
      assert.match(hero, /AiWave1Photo/)
    }
  })

  it('features the pages on /services, sitemap, llms, and resource links', () => {
    const overview = read('components/sections/ServicesOverview.tsx')
    assert.match(overview, /\/services\/ai-implementation/)
    assert.match(overview, /\/services\/ai-workflow-automation/)
    assert.match(overview, /\/services\/ai-agents/)
    assert.match(overview, /\/services\/ai-consulting/)
    assert.match(overview, /\/santa-barbara-ai-automation/)

    const sitemap = read('app/sitemap.ts')
    for (const path of Object.values(AI_WAVE1_PATHS)) {
      assert.match(sitemap, new RegExp(path.replaceAll('/', '\\/')))
      assert.match(read('public/llms.txt'), new RegExp(`https://www\\.sbmc\\.io${path}`))
      assert.match(
        read('public/llms-full.txt'),
        new RegExp(`https://www\\.sbmc\\.io${path}`),
      )
    }

    const related = read('components/ai-wave1/AiWave1Chrome.tsx')
    assert.match(related, /relatedAiLinks/)
    const data = read('data/aiWave1Pages.ts')
    assert.match(data, /\/services\/ai-implementation/)
    assert.match(data, /\/services\/ai-chat/)
    assert.match(data, /\/services\/ai-search-optimization/)

    assert.match(
      read('app/resources/ai-receptionist-cost/page.tsx'),
      /\/services\/ai-receptionist/,
    )
    assert.match(
      read('content/ai-receptionist-vs-answering-service.ts'),
      /\/services\/ai-receptionist/,
    )
    assert.match(
      read('components/ai-wave1/AiReceptionistPage.tsx'),
      /\/resources\/ai-receptionist-cost/,
    )
  })

  it('emits Service, FAQPage, and BreadcrumbList JSON-LD without price fields', () => {
    const crumbs = breadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Services', path: '/services' },
      { name: 'AI Automation', path: AI_WAVE1_PATHS.automation },
    ])
    assert.equal(crumbs['@type'], 'BreadcrumbList')

    const schemas = [
      aiAutomationServiceSchema(),
      aiReceptionistServiceSchema(),
      aiWorkflowServiceSchema(),
      aiAgentsServiceSchema(),
      aiConsultingServiceSchema(),
      santaBarbaraAiServiceSchema(),
    ]
    for (const service of schemas) {
      assert.equal(service['@type'], 'Service')
      assert.equal('price' in service, false)
      assert.equal('offers' in service, false)
      const encoded = JSON.stringify(service)
      assert.equal(encoded.includes('price'), false)
      assert.equal(encoded.includes('$'), false)
    }

    assert.equal(faqPageSchema(aiAutomationFaqs)['@type'], 'FAQPage')
    assert.equal(aiAutomationFaqs.length >= 5, true)
    assert.equal(aiReceptionistFaqs.length >= 5, true)
    assert.equal(aiWorkflowFaqs.length >= 5, true)
    assert.equal(aiAgentsFaqs.length >= 5, true)
    assert.equal(aiConsultingFaqs.length >= 5, true)
    assert.equal(santaBarbaraAiFaqs.length >= 5, true)
  })

  it('does not introduce forbidden terms, em dashes, or illustrative stamps', () => {
    for (const relative of PAGE_FILES) {
      const text = read(relative)
      for (const pattern of FORBIDDEN) {
        assert.equal(pattern.test(text), false, `${relative} matched ${pattern}`)
      }
    }
  })
})
