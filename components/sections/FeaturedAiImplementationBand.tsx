import { Button } from '@/components/ui/Button'

const chips = [
  '24/7 Missed-Call Booking',
  'Instant Lead Follow-Up',
  'Custom Ops Agents',
] as const

export function FeaturedAiImplementationBand() {
  return (
    <section
      aria-labelledby="featured-ai-implementation"
      className="bg-navy text-cream"
      data-featured-ai-implementation=""
    >
      <div className="site-container py-14 md:py-16">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-center">
          <div>
            <p className="font-mono text-sm uppercase tracking-[0.14em] text-[color:var(--ochre)]">
              Featured · AI Implementation
            </p>
            <h2
              id="featured-ai-implementation"
              className="mt-4 max-w-[18ch] font-display text-[clamp(2rem,4vw,3.25rem)] font-medium leading-[1.08] tracking-[-0.03em] text-cream"
            >
              Stop losing booked work after the lead already found you.
            </h2>
            <p className="mt-5 max-w-[42rem] text-lg leading-[1.65] text-cream/80">
              Local SEO, Maps, and ads can make the phone ring. AI
              implementation answers the 9 p.m. call, follows up the open
              quote, and keeps the thread in Our CRM, with a person approving
              what matters.
            </p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {chips.map((chip) => (
                <li
                  key={chip}
                  className="border border-cream/25 px-3 py-2 text-sm text-cream"
                >
                  {chip}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/services/ai-implementation">
                Explore AI Implementation
              </Button>
              <Button href="/book-a-call" variant="ghost" tone="dark">
                Schedule a call
              </Button>
            </div>
          </div>
          <div className="border border-cream/15 bg-cream/5 p-5">
            <p className="font-mono text-sm uppercase tracking-[0.12em] text-[color:var(--ochre)]">
              Tonight, if nobody answers
            </p>
            <ol className="mt-4 grid gap-3">
              <li className="border border-cream/15 bg-navy/40 p-3 text-base text-cream">
                9:14 p.m. Missed call from a Goleta homeowner.
              </li>
              <li className="border border-cream/15 bg-navy/40 p-3 text-base text-cream">
                Voicemail. No text. The next shop gets the job.
              </li>
              <li className="border border-cream/15 bg-cream p-3 text-base text-navy">
                With AI implementation: answered, qualified, booked, logged,
                and escalated if it is an emergency.
              </li>
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}
