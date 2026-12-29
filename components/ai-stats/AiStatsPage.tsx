import Link from 'next/link'
import { JsonLd } from '@/components/seo/JsonLd'
import {
  AI_STATS_COPY,
  AI_STATS_META,
  AI_STATS_PATH,
  buildAiStatsDatasetSchema,
  chapter1DiscoveryStats,
  chapter2AiSearchStats,
  chapter2ClickStats,
  chapter3ReviewStats,
  chapter4NapStats,
  chapter5MobileStats,
  chapter6ResponseStats,
  lastUpdated,
  topSixStats,
  visibleFaqs,
} from '@/content/ai-stats/data'
import { breadcrumbSchema, faqPageSchema } from '@/lib/schema'
import { AiStatsFaq } from './AiStatsFaq'
import { ChapterStatCards } from './ChapterStatCards'
import { ChapterStripChart } from './ChapterStripChart'
import { CtaLink } from './CtaLink'
import { FirstPartyBand } from './FirstPartyBand'
import { MethodologyBox } from './MethodologyBox'
import { MobileStatBand } from './MobileStatBand'
import { NapTable } from './NapTable'
import { ResponseTimeCallout } from './ResponseTimeCallout'
import { ReviewSignalCard } from './ReviewSignalCard'
import { RichCopy } from './RichCopy'
import { StatCardGrid } from './StatCardGrid'
import styles from './ai-stats.module.css'

export function AiStatsPage() {
  return (
    <div className={styles.page} data-ai-stats-page="">
      <JsonLd
        data={[
          buildAiStatsDatasetSchema(),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Local Business AI Search Statistics', path: AI_STATS_PATH },
          ]),
          faqPageSchema(visibleFaqs()),
        ]}
      />

      <header className={styles.hero}>
        <div className={styles.shell}>
          <nav className={styles.crumbs} aria-label="Breadcrumb">
            <ol>
              <li>
                <Link href="/">Home</Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>Local Business AI Search Statistics</li>
            </ol>
          </nav>
          <div className={styles.kickerRow}>
            <span className={styles.badge}>{AI_STATS_COPY.heroBadge}</span>
            <span className={styles.datePill}>Last updated: {lastUpdated}</span>
          </div>
          <h1>{AI_STATS_META.h1}</h1>
          <p className={styles.subhead}>{AI_STATS_META.subheadline}</p>
          <p className={styles.lede}>{AI_STATS_COPY.intro}</p>
          <CtaLink />
        </div>
      </header>

      <section className={styles.section} aria-labelledby="quick-answer-heading">
        <div className={styles.shell}>
          <article className={styles.quickCard}>
            <p className={styles.quickLabel}>Key Takeaway</p>
            <h2 id="quick-answer-heading">{AI_STATS_COPY.quickAnswerHeading}</h2>
            <p className={styles.prose}>
              <RichCopy text={AI_STATS_COPY.quickAnswerBody} />
            </p>
          </article>
        </div>
      </section>

      <FirstPartyBand />

      <section
        className={`${styles.section} ${styles.sectionAlt}`}
        aria-labelledby="top-six-heading"
      >
        <div className={styles.shell}>
          <h2 id="top-six-heading">{AI_STATS_COPY.topSixHeading}</h2>
          <p className={styles.prose}>{AI_STATS_COPY.topSixBody}</p>
          <StatCardGrid stats={topSixStats} />
        </div>
      </section>

      <section className={styles.section} aria-labelledby="chapter-1-heading">
        <div className={styles.shell}>
          <h2 id="chapter-1-heading">{AI_STATS_COPY.chapter1Heading}</h2>
          <p className={styles.prose}>
            <RichCopy text={AI_STATS_COPY.chapter1Body} />
          </p>
          <ChapterStripChart stats={chapter1DiscoveryStats} />
        </div>
      </section>

      <section
        className={`${styles.section} ${styles.sectionAlt}`}
        aria-labelledby="chapter-2-heading"
      >
        <div className={styles.shell}>
          <h2 id="chapter-2-heading">{AI_STATS_COPY.chapter2Heading}</h2>
          <p className={styles.prose}>
            <RichCopy text={AI_STATS_COPY.chapter2Body} />
          </p>
          <ChapterStatCards stats={chapter2AiSearchStats} />
          <h3 className={styles.subheadBlock}>{AI_STATS_COPY.chapter2ClicksHeading}</h3>
          <ChapterStatCards stats={chapter2ClickStats} />
        </div>
      </section>

      <section className={styles.section} aria-labelledby="chapter-3-heading">
        <div className={styles.shell}>
          <h2 id="chapter-3-heading">{AI_STATS_COPY.chapter3Heading}</h2>
          <p className={styles.prose}>
            <RichCopy text={AI_STATS_COPY.chapter3Body} />
          </p>
          <ReviewSignalCard stats={chapter3ReviewStats} />
        </div>
      </section>

      <section
        className={`${styles.section} ${styles.sectionAlt}`}
        aria-labelledby="chapter-4-heading"
      >
        <div className={styles.shell}>
          <h2 id="chapter-4-heading">{AI_STATS_COPY.chapter4Heading}</h2>
          <p className={styles.prose}>
            <RichCopy text={AI_STATS_COPY.chapter4Body} />
          </p>
          <NapTable stats={chapter4NapStats} />
        </div>
      </section>

      <section className={styles.section} aria-labelledby="chapter-5-heading">
        <div className={styles.shell}>
          <h2 id="chapter-5-heading">{AI_STATS_COPY.chapter5Heading}</h2>
          <p className={styles.prose}>
            <RichCopy text={AI_STATS_COPY.chapter5Body} />
          </p>
          <MobileStatBand stats={chapter5MobileStats} />
        </div>
      </section>

      <section
        className={`${styles.section} ${styles.sectionAlt}`}
        aria-labelledby="chapter-6-heading"
      >
        <div className={styles.shell}>
          <h2 id="chapter-6-heading">{AI_STATS_COPY.chapter6Heading}</h2>
          <p className={styles.prose}>
            <RichCopy text={AI_STATS_COPY.chapter6Body} />
          </p>
          <ResponseTimeCallout stats={chapter6ResponseStats} />
          <div className={styles.ctaStrip}>
            <CtaLink />
          </div>
        </div>
      </section>

      <MethodologyBox />

      <section
        className={`${styles.section} ${styles.sectionAlt}`}
        aria-labelledby="faq-heading"
      >
        <div className={styles.shell}>
          <h2 id="faq-heading">{AI_STATS_COPY.faqHeading}</h2>
          <AiStatsFaq />
        </div>
      </section>
    </div>
  )
}
