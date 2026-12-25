import Image from 'next/image'
import Link from 'next/link'
import { esShippedWork } from '@/data/es-pages'
import { shotsFor } from '@/data/caseStudies'

export function SpanishShippedWork() {
  return (
    <ul className="mt-10 grid gap-6 lg:grid-cols-2">
      {esShippedWork.map((item) => {
        const shot = shotsFor(item.slug)?.desktop
        return (
          <li key={item.slug} className="overflow-hidden bg-white">
            {shot ? (
              <Image
                src={shot.src}
                alt={`Sitio publicado de ${item.client}.`}
                width={shot.width}
                height={shot.height}
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="h-auto w-full object-cover object-top"
              />
            ) : null}
            <div className="p-6">
              <p className="font-display text-2xl text-navy">{item.client}</p>
              <p className="mt-2 text-lg leading-relaxed text-stone">
                {item.summary}
              </p>
              <p className="mt-4 text-lg">
                <Link
                  href={`/work/${item.slug}`}
                  className="font-medium text-ocean underline underline-offset-4"
                >
                  Ver el proyecto de {item.client}
                </Link>
              </p>
            </div>
          </li>
        )
      })}
    </ul>
  )
}
