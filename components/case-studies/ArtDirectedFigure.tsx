'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { getImageProps } from 'next/image';
import { RankGridCaption } from '@/components/case-studies/RankGridCaption';

type Shot = {
  src: string;
  width: number;
  height: number;
  alt: string;
};

export function ArtDirectedFigure({
  image,
  caption,
  rankCaption,
}: {
  image: Shot;
  caption: string;
  rankCaption?: string;
}) {
  const [open, setOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const displayed = getImageProps({
    alt: image.alt,
    src: image.src,
    width: image.width,
    height: image.height,
    sizes: '(min-width: 768px) 1200px, 1040px',
    priority: true,
  });

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <figure>
      <div className="rank-grid-frame">
        <div className="rank-grid-scroll">
          <a
            href={image.src}
            target="_blank"
            rel="noopener noreferrer"
            className="rank-grid-open"
            aria-haspopup="dialog"
            aria-expanded={open}
            onClick={(event) => {
              event.preventDefault();
              setOpen(true);
            }}
          >
            <img {...displayed.props} alt={image.alt} className="rank-grid-img" />
          </a>
        </div>
      </div>
      <p className="mt-3 text-body-sm leading-[1.55] text-stone md:hidden">
        Swipe sideways to read the grid. Tap the map for the full image.
      </p>
      {caption.trim() ? (
        <details className="mt-4 max-w-3xl">
          <summary className="flex min-h-11 cursor-pointer items-center font-mono text-sm uppercase tracking-[0.08em] text-stone">
            About this graphic
          </summary>
          <p className="mt-2 text-base leading-relaxed text-stone">{caption}</p>
        </details>
      ) : null}
      {rankCaption ? <RankGridCaption>{rankCaption}</RankGridCaption> : null}
      <dialog
        ref={dialogRef}
        className="rank-grid-dialog"
        aria-labelledby={titleId}
        onClose={() => setOpen(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget) setOpen(false);
        }}
      >
        <div className="rank-grid-dialog-bar">
          <p id={titleId} className="text-body-sm text-ink">
            Local rank grid
          </p>
          <div className="rank-grid-dialog-actions">
            <a href={image.src} target="_blank" rel="noopener noreferrer">
              Open full size
            </a>
            <button type="button" onClick={() => setOpen(false)}>
              Close
            </button>
          </div>
        </div>
        <div className="rank-grid-dialog-stage">
          <img
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
          />
        </div>
      </dialog>
    </figure>
  );
}
