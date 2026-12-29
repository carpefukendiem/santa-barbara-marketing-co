'use client'

import { useMemo, useState } from 'react'
import {
  industryPresets,
  type IndustryId,
  type ViewportMode,
} from '@/data/goletaWebDesignFlagship'
import styles from './goleta-web-design.module.css'

export function ConversionPreviewer() {
  const [industry, setIndustry] = useState<IndustryId>('home-services')
  const [viewport, setViewport] = useState<ViewportMode>('mobile')
  const [routed, setRouted] = useState(false)

  const preset = useMemo(() => {
    const match = industryPresets.find((item) => item.id === industry)
    return match ?? industryPresets[0]
  }, [industry])

  if (!preset) return null

  const mobile = viewport === 'mobile'

  return (
    <div className={styles.previewer} data-conversion-previewer="">
      <div className={styles.previewerHead}>
        <p className={styles.previewerTitle}>Live conversion and speed previewer</p>
        <p className={styles.previewerNote}>
          Real HTML for Goleta conversion anatomy. Switch the local preset and
          the viewport. This is a working model, not a client report.
        </p>
      </div>

      <div className={styles.previewerControls}>
        <div className={styles.segment} role="group" aria-label="Preview viewport">
          <button
            type="button"
            aria-pressed={viewport === 'mobile'}
            onClick={() => setViewport('mobile')}
          >
            Mobile Phone View
          </button>
          <button
            type="button"
            aria-pressed={viewport === 'desktop'}
            onClick={() => setViewport('desktop')}
          >
            Desktop View
          </button>
        </div>
        <div className={styles.tabs} role="tablist" aria-label="Goleta presets">
          {industryPresets.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              id={`goleta-tab-${item.id}`}
              aria-selected={item.id === industry}
              aria-controls="goleta-preview-panel"
              className={styles.tab}
              onClick={() => {
                setIndustry(item.id)
                setRouted(false)
              }}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div
        className={styles.previewerBody}
        role="tabpanel"
        id="goleta-preview-panel"
        aria-labelledby={`goleta-tab-${preset.id}`}
      >
        <div
          className={mobile ? styles.phoneShell : styles.desktopShell}
          data-viewport={viewport}
        >
          <div className={styles.deviceChrome}>
            <span>{mobile ? 'Phone' : 'Desktop'}</span>
            <span>{preset.query}</span>
          </div>
          <div className={mobile ? styles.phoneScreen : styles.desktopScreen}>
            <header className={styles.siteBar}>
              <strong>{preset.business}</strong>
              <span>{preset.place}</span>
            </header>
            <div className={styles.siteHero}>
              <p className={styles.siteKicker}>{preset.hours}</p>
              <p className={styles.siteHeadline}>{preset.headline}</p>
              <p>{preset.offer}</p>
            </div>
            <form
              className={styles.quoteForm}
              onSubmit={(event) => {
                event.preventDefault()
                setRouted(true)
              }}
            >
              <p className={styles.formLabel}>3-field request form</p>
              <label>
                Name
                <input name="name" autoComplete="name" />
              </label>
              <label>
                Phone
                <input name="phone" autoComplete="tel" inputMode="tel" />
              </label>
              <label>
                {preset.formPrompt}
                <input name="need" />
              </label>
              <button type="submit">Send to our CRM</button>
              <p className={styles.formStatus} aria-live="polite">
                {routed
                  ? 'Routed to our CRM. The lead is captured with the call path.'
                  : 'Every submit lands in our CRM, not a forgotten inbox.'}
              </p>
            </form>
            <div className={styles.tapBar}>
              <a href="tel:+18053077600">Tap to call</a>
              <span>Directions</span>
            </div>
          </div>
        </div>

        <aside className={styles.readout}>
          <p className={styles.readoutLabel}>Core Web Vitals build target</p>
          <ul className={styles.vitalList}>
            <li>
              <strong>LCP</strong>
              <span>0.9s</span>
            </li>
            <li>
              <strong>CLS</strong>
              <span>0.02</span>
            </li>
            <li>
              <strong>Tap targets</strong>
              <span>44px+</span>
            </li>
            <li>
              <strong>Hosting</strong>
              <span>Edge</span>
            </li>
          </ul>
          <p className={styles.readoutLabel}>Local schema and AI search</p>
          <ul className={styles.schemaChips}>
            <li>
              <span>Entity</span>
              <code>{preset.schemaType}</code>
            </li>
            <li>
              <span>Offer</span>
              <code>Service</code>
            </li>
            <li>
              <span>Questions</span>
              <code>FAQPage</code>
            </li>
            <li>
              <span>NAP</span>
              <code>One exact record</code>
            </li>
          </ul>
          <p className={styles.readoutFoot}>
            Assistants can quote the same Goleta business, hours, and offer that
            the page shows. Schema matches the visible copy.
          </p>
        </aside>
      </div>
    </div>
  )
}
