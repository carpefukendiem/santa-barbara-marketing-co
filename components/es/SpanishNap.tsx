import { esNap } from '@/data/es-pages'

export function SpanishNap() {
  return (
    <address className="mt-8 not-italic text-lg leading-relaxed text-stone">
      <p>Santa Barbara Marketing Co</p>
      <p>{esNap.street}</p>
      <p>
        <a
          href="tel:+18053077600"
          className="tap-link text-ocean underline underline-offset-4"
        >
          {esNap.phone}
        </a>
      </p>
      <p>
        <a
          href={`mailto:${esNap.email}`}
          className="tap-link text-ocean underline underline-offset-4"
        >
          {esNap.email}
        </a>
      </p>
      <p>Horario {esNap.hours}</p>
    </address>
  )
}
