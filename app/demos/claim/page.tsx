import type { Metadata } from 'next'
import { DemoClaimForm } from '@/components/demos/DemoClaimForm'
import { ClaimPreviewCard } from '@/components/demos/ClaimPreviewCard'
import '@/components/demos/claim-payflow.css'

export const metadata: Metadata = {
  title: { absolute: 'Launch your site | Santa Barbara Marketing Co' },
  robots: { index: false, follow: false },
}

const PAYMENT_LINK = 'https://link.sbmc.io/payment-link/6b28de312904a980b888a328'

type PageProps = {
  searchParams: Promise<{ slug?: string; name?: string }>
}

function cleanSlug(value: string | undefined): string {
  const slug = (value ?? '').trim().toLowerCase()
  return /^[a-z0-9][a-z0-9-]{0,119}$/.test(slug) ? slug : ''
}

function cleanName(value: string | undefined): string {
  return (value ?? '')
    .replace(/[<>\u0000-\u001f]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 120)
}

function Check() {
  return (
    <span className="cp-check" aria-hidden="true">
      <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
        <path d="M2.5 6.2 4.8 8.5 9.5 3.6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  )
}

const includes = [
  { title: 'Your custom-built site', text: 'launched on your own domain.' },
  { title: 'Fast hosting', text: 'so your pages load quickly for every visitor.' },
  { title: 'SSL security', text: 'the secure lock visitors expect to see.' },
  { title: 'Mobile optimization', text: 'built to look sharp on phones, tablets, and desktops.' },
  { title: 'Ongoing local support', text: 'from our Santa Barbara team.' },
]

const steps = [
  { title: 'Check out in 60 seconds', text: 'Complete a quick, secure checkout.' },
  { title: 'Get your welcome email', text: 'Ruben sends it right away from info@sbmc.io.' },
  { title: 'Share and launch', text: 'Send your domain and any quick edits, and we launch it live.' },
]

export default async function DemoClaimPage({ searchParams }: PageProps) {
  const params = await searchParams
  const businessSlug = cleanSlug(params.slug)
  const rawName = cleanName(params.name)
  const hasDemo = businessSlug.length > 0
  const displayName = rawName || 'Your Custom Website'
  const formBusinessName = rawName || (hasDemo ? businessSlug : 'Your Custom Website')
  const formBusinessSlug = hasDemo ? businessSlug : 'claim-page-no-demo'

  return (
    <main className="cp-page">
      <div className="cp-ambient" aria-hidden="true">
        <div className="cp-ambient-grid" />
      </div>

      <div className="cp-wrap">
        <header className="cp-topbar">
          <a href="/" className="cp-brand">
            Santa Barbara <span>Marketing Co</span>
          </a>
          <span className="cp-topbar-note">Santa Barbara, CA</span>
        </header>

        <section className="cp-hero" aria-labelledby="claim-title">
          <div>
            <p className="cp-kicker">Top-tier local marketing experts since 2018</p>
            <h1 id="claim-title" className="cp-h1">
              {hasDemo || rawName ? (
                <>
                  {displayName}, your new site is <em>ready to launch.</em>
                </>
              ) : (
                <>
                  Your new website is <em>ready to launch.</em>
                </>
              )}
            </h1>
            <p className="cp-lede">
              Santa Barbara Marketing Co is a team of <strong>top-tier local marketing experts</strong>.
              We have been helping Santa Barbara businesses grow since 2018, and we will launch{' '}
              {hasDemo || rawName ? <>the site we built for {displayName}</> : 'your custom website'} on
              your domain and keep it running for you.
            </p>

            <div className="cp-price">
              <span className="cp-price-num">$99</span>
              <span className="cp-price-per">/month</span>
              <span className="cp-pill">$0 setup fee</span>
              <span className="cp-pill">Cancel anytime</span>
            </div>

            <div className="cp-cta-row">
              <a href={PAYMENT_LINK} className="cp-btn">
                Launch My Site Now ($99/mo)
                <span className="cp-btn-arrow" aria-hidden="true">
                  &rarr;
                </span>
              </a>
              <a href="#questions" className="cp-link">
                Have a question first?
              </a>
            </div>
            <p className="cp-trust">No long-term contracts. Secure checkout. Local support from Santa Barbara.</p>
          </div>

          {hasDemo ? (
            <ClaimPreviewCard slug={businessSlug} businessName={displayName} />
          ) : (
            <aside className="cp-preview" aria-label="What is included">
              <div className="cp-form-panel">
                <p className="cp-kicker">Everything included</p>
                <ul className="cp-includes">
                  {includes.map((item) => (
                    <li key={item.title} className="cp-include">
                      <Check />
                      <span>
                        <strong>{item.title}</strong>, {item.text}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          )}
        </section>

        {hasDemo ? (
          <section className="cp-section" aria-labelledby="included-title">
            <div className="cp-two">
              <div>
                <p className="cp-kicker">What you get</p>
                <h2 id="included-title" className="cp-h2" style={{ marginTop: 14 }}>
                  One simple price. Everything handled.
                </h2>
                <p className="cp-section-lede">
                  $99 a month covers the build, the launch, and the upkeep. You run your business, and our
                  Santa Barbara team takes care of your website.
                </p>
              </div>
              <ul className="cp-includes">
                {includes.map((item) => (
                  <li key={item.title} className="cp-include">
                    <Check />
                    <span>
                      <strong>{item.title}</strong>, {item.text}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ) : null}

        <section className="cp-section" aria-labelledby="steps-title">
          <p className="cp-kicker">How it works</p>
          <h2 id="steps-title" className="cp-h2" style={{ marginTop: 14 }}>
            Live in three simple steps
          </h2>
          <ol className="cp-steps">
            {steps.map((step, i) => (
              <li key={step.title} className="cp-step">
                <span className="cp-step-num" aria-hidden="true">
                  0{i + 1}
                </span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
          <div className="cp-cta-row" style={{ marginTop: 32 }}>
            <a href={PAYMENT_LINK} className="cp-btn">
              Launch My Site Now ($99/mo)
              <span className="cp-btn-arrow" aria-hidden="true">
                &rarr;
              </span>
            </a>
            <span className="cp-trust" style={{ marginTop: 0 }}>
              $99/month, $0 setup fee, cancel anytime.
            </span>
          </div>
        </section>

        <section id="questions" className="cp-section" aria-labelledby="questions-title">
          <div className="cp-two">
            <div>
              <p className="cp-kicker">Prefer to talk first?</p>
              <h2 id="questions-title" className="cp-h2" style={{ marginTop: 14 }}>
                Have a question or want tweaks before launching?
              </h2>
              <p className="cp-section-lede">
                Tell us how to reach you
                {hasDemo || rawName ? <> about {displayName}</> : null} and what you would like changed.
                We will get back to you soon. You can also call or text{' '}
                <a href="tel:+18053077600" className="cp-link">
                  (805) 307-7600
                </a>
                .
              </p>
            </div>
            <div className="cp-form-panel">
              <DemoClaimForm
                businessSlug={formBusinessSlug}
                businessName={formBusinessName}
                hasDemo={hasDemo}
              />
            </div>
          </div>
        </section>

        <footer className="cp-foot">
          <span>Santa Barbara Marketing Co. Helping Santa Barbara businesses grow since 2018.</span>
          <a href="tel:+18053077600">(805) 307-7600</a>
        </footer>
      </div>
    </main>
  )
}
