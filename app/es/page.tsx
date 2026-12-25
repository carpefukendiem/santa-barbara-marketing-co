import Link from 'next/link'
import { SpanishNap } from '@/components/es/SpanishNap'
import { SpanishShippedWork } from '@/components/es/SpanishShippedWork'
import { ComparisonTable } from '@/components/pages/ComparisonTable'
import { MoneyPage, RelatedLinks, ScopeCards } from '@/components/pages/MoneyPage'
import { Heading } from '@/components/ui/Heading'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'
import {
  esCtas,
  esHomeFaqs,
  esPlanCopy,
  ES_LANGUAGE,
} from '@/data/es-pages'
import { heroes } from '@/data/images'
import { buildMetadata, languageAlternates } from '@/lib/seo'

const path = '/es'

export const metadata = buildMetadata({
  title: 'Marketing en español en Santa Barbara',
  description:
    'Santa Barbara Marketing Co atiende en español: sitio web, SEO local, Google Maps y seguimiento de clientes. The Local Lead Plan cuesta $297/mes o $2,970/año.',
  path,
  image: heroes.esHome.src,
  imageWidth: heroes.esHome.width,
  imageHeight: heroes.esHome.height,
  locale: 'es_US',
  languages: languageAlternates('/services/spanish-language-marketing', path),
})

export default function SpanishHomePage() {
  return (
    <MoneyPage
      path={path}
      title="Marketing en español en Santa Barbara"
      description="Santa Barbara Marketing Co y The Local Lead Plan, en español, para negocios de Santa Barbara y la Costa Central."
      h1="Marketing en español en Santa Barbara"
      accent="español"
      lede="Si sus clientes buscan, llaman o escriben en español, su sitio, su ficha de Google y su seguimiento tienen que poder responderles con claridad."
      breadcrumbs={[
        { label: 'Inicio', href: '/es' },
        { label: 'Marketing en español' },
      ]}
      image={heroes.esHome}
      answer="Santa Barbara Marketing Co atiende negocios locales en Santa Barbara y la Costa Central, en inglés y en español. Armamos el sitio web, el SEO local, la ficha de Google y el seguimiento de clientes en nuestro CRM. The Local Lead Plan cuesta $297/mes o $2,970/año, sin tarifa de configuración. Puede cancelar cuando quiera con aviso por escrito de 30 días."
      facts={[
        { label: 'Plan', value: '$297/mes o $2,970/año' },
        { label: 'Idioma', value: 'Inglés y español' },
        { label: 'Oficina', value: 'Santa Barbara, CA 93101' },
        { label: 'Teléfono', value: '(805) 307-7600' },
      ]}
      serviceName="Marketing en español en Santa Barbara"
      serviceType="Marketing en español"
      faqs={esHomeFaqs}
      inLanguage={ES_LANGUAGE}
      primaryCta={esCtas.primary}
      secondaryCta={esCtas.secondary}
      faqHeading="Preguntas que hacen los dueños"
      ctaHeading="¿Listo para ponerlo en el calendario?"
      ctaSubline="Comience ahora con The Local Lead Plan, o agende una llamada y escribimos los próximos 90 días."
      ctaLabel="Comenzar ahora"
      summaryLabel="Resumen"
      comfortableSummary
      showIntentNotes={false}
      languageSwitch={{
        href: '/services/spanish-language-marketing',
        label: 'Ver esta página en inglés',
      }}
    >
      <Section bg="white">
        <Reveal>
          <Heading as="h2">Santa Barbara Marketing Co en español</Heading>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-stone">
            Muchos negocios de este condado ponen un letrero de Se habla español
            y dejan el menú, el formulario y el buzón de voz solo en inglés.
            Santa Maria, Lompoc y la Costa Sur lo notan. Una traducción
            automática que deforma licencias y avisos no es marketing bilingüe.
          </p>
          <ScopeCards
            items={[
              {
                title: 'Sitio que se entiende',
                body: 'Páginas claras, botón para llamar y formularios que una persona puede usar en el teléfono. Si el sitio va en español, el texto lo revisa una persona.',
              },
              {
                title: 'Ficha de Google y SEO local',
                body: 'Categorías, servicios, fotos y respuestas que coinciden con lo que usted de verdad ofrece. El mapa cambia de una calle a otra.',
              },
              {
                title: 'Seguimiento en nuestro CRM',
                body: 'Llamadas, formularios y mensajes quedan en un solo lugar. Si pierde una llamada, el sistema puede mandar un texto de seguimiento.',
              },
              {
                title: 'Camino del primer hola',
                body: 'Si anuncia atención en español, alguien tiene que poder devolver esa llamada. No anunciamos un idioma que su equipo no puede sostener.',
              },
            ]}
          />
        </Reveal>
      </Section>

      <Section bg="sand">
        <Reveal>
          <Heading as="h2">Trabajo publicado</Heading>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-stone">
            Estos son sitios reales que entregamos para negocios locales. No
            inventamos cifras de clientes en esta página. El detalle de cada
            proyecto está en el portafolio.
          </p>
          <SpanishShippedWork />
        </Reveal>
      </Section>

      <Section bg="white">
        <Reveal>
          <Heading as="h2">The Local Lead Plan</Heading>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-stone">
            {esPlanCopy} El plan incluye el sitio de marketing, SEO local, la
            ficha de Google, pedidos de reseña y el seguimiento en nuestro CRM
            completo.
          </p>
          <div className="mt-10">
            <ComparisonTable
              caption="Trabajo hecho para usted frente a un arreglo a medias"
              columns={['Necesidad', 'The Local Lead Plan', 'Un parche suelto']}
              rows={[
                [
                  'Sitio web',
                  'Páginas claras, listas para el teléfono, con un camino para llamar o cotizar',
                  'Una plantilla vieja o un widget que nadie revisa',
                ],
                [
                  'Google y SEO local',
                  'Ficha, páginas y citaciones que dicen lo mismo',
                  'Un perfil abandonado y un sitio que no nombra la ciudad',
                ],
                [
                  'Seguimiento',
                  'Contactos en nuestro CRM y texto si pierde la llamada',
                  'Un correo que se queda sin leer',
                ],
                [
                  'Español',
                  'Texto revisado por una persona, cuando su equipo puede atender',
                  'Un letrero de Se habla español sobre un sitio solo en inglés',
                ],
              ]}
            />
          </div>
          <Heading as="h2" className="mt-12">
            Precio del plan y servicios a la carta
          </Heading>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-stone">
            {esPlanCopy} Si necesita una pieza suelta, también hay servicios a
            la carta: Campaña de Citaciones Locales $300, Google Ads $150/mes
            más presupuesto, Anuncios en Redes Sociales $200/mes, Optimización
            Técnica SEO Local $500 y Hosting Web $40/mes.
          </p>
          <SpanishNap />
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-stone">
            Siga con{' '}
            <Link
              href="/es/diseno-web-santa-barbara"
              className="text-ocean underline underline-offset-4"
            >
              diseño web en Santa Barbara
            </Link>
            {' '}o{' '}
            <Link
              href="/es/seo-local-santa-barbara"
              className="text-ocean underline underline-offset-4"
            >
              SEO local en Santa Barbara
            </Link>
            .
          </p>
          <RelatedLinks
            links={[
              {
                href: '/es/diseno-web-santa-barbara',
                label: 'Diseño web en Santa Barbara',
              },
              {
                href: '/es/seo-local-santa-barbara',
                label: 'SEO local en Santa Barbara',
              },
              { href: '/get-started', label: 'Comenzar ahora' },
              { href: '/book-a-call', label: 'Agendar una llamada' },
            ]}
          />
        </Reveal>
      </Section>
    </MoneyPage>
  )
}
