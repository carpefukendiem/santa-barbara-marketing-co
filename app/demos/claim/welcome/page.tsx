import type { Metadata } from 'next'
import { LaunchDetailsForm } from '@/components/demos/LaunchDetailsForm'
import '@/components/demos/claim-payflow.css'

export const metadata: Metadata = {
  title: { absolute: 'Welcome | Santa Barbara Marketing Co' },
  robots: { index: false, follow: false },
}

const nextSteps = [
  {
    title: 'Check your inbox.',
    text: 'Ruben just sent your welcome email from info@sbmc.io. If you do not see it in a few minutes, check spam or promotions.',
  },
  {
    title: 'Send your launch details.',
    text: 'Use the 2-minute form below to share your domain and any tweaks you want before going live.',
  },
  {
    title: 'We launch it live.',
    text: 'Our Santa Barbara team puts your site on your domain and confirms with you once it is live.',
  },
]

export default function ClaimWelcomePage() {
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

        <section className="cp-welcome-hero" aria-labelledby="welcome-title">
          <span className="cp-success-badge">
            <i aria-hidden="true">
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path d="M2.5 6.2 4.8 8.5 9.5 3.6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </i>
            Payment received
          </span>
          <h1 id="welcome-title" className="cp-h1">
            You&apos;re in. Welcome to Santa Barbara <em>Marketing Co.</em>
          </h1>
          <p className="cp-lede">
            Thank you for choosing us. We are <strong>top-tier local marketing experts</strong>, and we
            have been helping Santa Barbara businesses grow since 2018. Here is what happens next.
          </p>
          <ol className="cp-next">
            {nextSteps.map((step, i) => (
              <li key={step.title}>
                <span className="cp-step-num" style={{ fontSize: '1.5rem' }} aria-hidden="true">
                  0{i + 1}
                </span>
                <span>
                  <strong>{step.title}</strong> {step.text}
                </span>
              </li>
            ))}
          </ol>
        </section>

        <section className="cp-section" aria-labelledby="launch-title">
          <div className="cp-two">
            <div>
              <p className="cp-kicker">Takes about 2 minutes</p>
              <h2 id="launch-title" className="cp-h2" style={{ marginTop: 14 }}>
                2-Minute Launch Details
              </h2>
              <p className="cp-section-lede">
                Share your domain and any changes you want. Not sure where your domain is registered?
                Leave it blank and we will help you find it.
              </p>
              <p className="cp-section-lede">
                Questions? Call or text{' '}
                <a href="tel:+18053077600" className="cp-link">
                  (805) 307-7600
                </a>{' '}
                or email{' '}
                <a href="mailto:info@sbmc.io" className="cp-link">
                  info@sbmc.io
                </a>
                .
              </p>
            </div>
            <div className="cp-form-panel">
              <LaunchDetailsForm />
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
