'use client'

import { useEffect, useRef, useState } from 'react'

type ClaimPreviewCardProps = {
  slug: string
  businessName: string
}

/** Desktop + mobile preview image for a demo prospect. Hides itself if the image is missing. */
export function ClaimPreviewCard({ slug, businessName }: ClaimPreviewCardProps) {
  const [failed, setFailed] = useState(false)
  const imgRef = useRef<HTMLImageElement>(null)

  // The image can fail before hydration attaches onError, so also check on mount.
  useEffect(() => {
    const img = imgRef.current
    if (img && img.complete && img.naturalWidth === 0) setFailed(true)
  }, [])
  const previewHref = `/demos/${encodeURIComponent(slug)}`

  return (
    <div className="cp-preview">
      {!failed ? (
        <figure className="cp-preview-frame">
          <div className="cp-preview-bar">
            <span className="cp-preview-label">Preview for {businessName}</span>
            <span className="cp-preview-label" aria-hidden="true">
              Desktop + mobile
            </span>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            ref={imgRef}
            src={`/demo-previews/${encodeURIComponent(slug)}.jpg`}
            alt={`Desktop and mobile preview of the website built for ${businessName}`}
            width={1200}
            height={680}
            decoding="async"
            fetchPriority="high"
            className="cp-preview-img"
            onError={() => setFailed(true)}
          />
        </figure>
      ) : null}
      <div className="cp-preview-foot">
        <a href={previewHref} target="_blank" rel="noopener noreferrer" className="cp-link">
          View Live Preview
          <span className="sr-only"> of {businessName} (opens in a new tab)</span>
          <span aria-hidden="true"> &#8599;</span>
        </a>
      </div>
    </div>
  )
}
