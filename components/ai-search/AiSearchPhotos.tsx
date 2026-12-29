import Image from 'next/image'
import { Button } from '@/components/ui/Button'
import { Heading } from '@/components/ui/Heading'
import { Breadcrumbs, type Crumb } from '@/components/layout/Breadcrumbs'
import { PhotoCredit } from '@/components/photos/PhotoCredit'
import { heroes } from '@/data/images'
import { HERO_IMAGE_QUALITY } from '@/lib/heroImage'

export const aiSearchBodyPhotos = {
  body1: {
    src: '/images/site-audit/ai-search-optimization/body-1.webp',
    alt: 'A smiling shop owner typing on a laptop behind a wooden counter, with jars of bulk goods around her.',
    width: 1600,
    height: 1509,
  },
  body2: {
    src: '/images/site-audit/ai-search-optimization/body-2.webp',
    alt: 'Palm trees and pedestrians along State Street in Santa Barbara, with shops and a blue awning on the right.',
    width: 1600,
    height: 1303,
  },
  body3: {
    src: '/images/site-audit/ai-search-optimization/body-3.webp',
    alt: 'A man in a green jacket looking at his phone while standing in front of a blue truck.',
    width: 1600,
    height: 1066,
  },
} as const

export function AiSearchHero({
  title,
  accent,
  lede,
  breadcrumbs,
}: {
  title: string
  accent: string
  lede: string
  breadcrumbs: Crumb[]
}) {
  const image = heroes.aiSearchOptimization
  return (
    <section className="photo-slot-page hero-pad hero-overlay relative overflow-hidden bg-navy [&_a]:inline-flex [&_a]:min-h-[44px] [&_a]:min-w-[44px] [&_a]:items-center">
      <div className="relative z-[1] mx-auto grid max-w-[1440px] items-start gap-6 px-6 pb-16 lg:grid-cols-[minmax(0,0.96fr)_minmax(0,1.04fr)] lg:items-center lg:gap-x-10 lg:px-14 xl:gap-x-14">
        <div className="min-w-0 lg:col-start-1 lg:row-start-1">
          <Breadcrumbs items={breadcrumbs} light className="pt-4" />
          <Heading
            as="h1"
            accent={accent}
            className="mt-5 max-w-full min-w-0 !text-cream drop-shadow-[0_1px_12px_rgba(11,31,51,0.45)] sm:mt-6 [&_em]:!text-ochre"
          >
            {title}
          </Heading>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:aspect-[3/2]">
          <Image
            src={image.src}
            alt={image.alt}
            fill
            priority
            fetchPriority="high"
            quality={HERO_IMAGE_QUALITY}
            sizes="(min-width: 1024px) 48vw, 100vw"
            className="object-cover object-[62%_40%] lg:object-[58%_45%]"
          />
        </div>
        <div className="min-w-0 lg:col-start-1 lg:row-start-2">
          <p className="max-w-xl text-[17px] leading-[1.6] text-cream sm:text-lg">
            {lede}
          </p>
          <div className="mt-6 flex flex-col items-start gap-3 sm:mt-8 sm:flex-row sm:items-center sm:gap-4">
            <Button href="/get-started" className="min-h-[44px] min-w-[44px]">
              Get started
            </Button>
            <Button
              variant="ghost"
              tone="dark"
              href="/book-a-call"
              className="min-h-[44px] min-w-[44px]"
            >
              Schedule a call
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}

export function AiSearchBodyPhoto({
  photo,
  frameClassName,
  imageClassName,
  sizes,
}: {
  photo: (typeof aiSearchBodyPhotos)[keyof typeof aiSearchBodyPhotos]
  frameClassName: string
  imageClassName: string
  sizes: string
}) {
  return (
    <div className={`relative overflow-hidden ${frameClassName}`}>
      <Image
        src={photo.src}
        alt={photo.alt}
        fill
        loading="lazy"
        sizes={sizes}
        className={`object-cover ${imageClassName}`}
      />
    </div>
  )
}

export function AiSearchBodyTwoCredit() {
  return (
    <PhotoCredit
      photographer="feverblue"
      licenseLabel="CC BY-SA 2.0"
      licenseHref="https://creativecommons.org/licenses/by-sa/2.0/"
      sourceHref="https://commons.wikimedia.org/wiki/File:State_Street,_Santa_Barbara,_CA.jpg"
    />
  )
}
