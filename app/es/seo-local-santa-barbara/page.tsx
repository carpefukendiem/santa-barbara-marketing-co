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
  esPlanCopy,
  esSeoFaqs,
  ES_LANGUAGE,
} from '@/data/es-pages'
import { heroes } from '@/data/images'
import { buildMetadata, languageAlternates } from '@/lib/seo'

const path = '/es/seo-local-santa-barbara'

export const metadata = buildMetadata({
  title: 'SEO Local en Santa Barbara y Google Maps para Negocios| SBMC',
  description:
    'SEO local y posicionamiento en Google Maps en Santa Barbara y la Costa Central: ficha de Google, citaciones, reseñas y páginas locales. Desde $297/mes.',
  path,
  image: heroes.esSeoLocal.src,
  imageWidth: heroes.esSeoLocal.width,
  imageHeight: heroes.esSeoLocal.height,
  locale: 'es_US',
  languages: languageAlternates('/santa-barbara-seo', path),
})

export default function SpanishLocalSeoPage() {
  return (
    <MoneyPage
      path={path}
      title="SEO Local en Santa Barbara y Google Maps para Negocios| SBMC"
      description="SEO local y Google Maps en Santa Barbara y la Costa Central."
      h1="SEO local en Santa Barbara"
      accent="Santa Barbara"
      lede="Cuando alguien busca su servicio en Google Maps, la ficha, las reseñas y la página tienen que decir lo mismo y dar un camino claro para llamar."
      breadcrumbs={[
        { label: 'Inicio', href: '/es' },
        { label: 'SEO local en Santa Barbara' },
      ]}
      image={heroes.esSeoLocal}
      answer="El SEO local en Santa Barbara de Santa Barbara Marketing Co trabaja la ficha de Google, las citaciones, las reseñas y las páginas locales para que su negocio aparezca cuando alguien busca en Google Maps. No prometemos el primer lugar. The Local Lead Plan cuesta $297/mes o $2,970/año. La optimización técnica de SEO local, si la pide aparte, cuesta $500."
      facts={[
        { label: 'Servicio', value: 'SEO local y Maps' },
        { label: 'Plan', value: '$297/mes o $2,970/año' },
        { label: 'Técnico', value: '$500' },
        { label: 'Teléfono', value: '(805) 307-7600' },
      ]}
      serviceName="SEO local en Santa Barbara"
      serviceType="SEO local y Google Maps"
      faqs={esSeoFaqs}
      inLanguage={ES_LANGUAGE}
      primaryCta={esCtas.primary}
      secondaryCta={esCtas.secondary}
      faqHeading="Preguntas sobre SEO local"
      ctaHeading="¿Quiere revisar su ficha y su mapa?"
      ctaSubline="Comience ahora con The Local Lead Plan, o agende una llamada y miramos la ficha de Google y la zona que atiende."
      ctaLabel="Comenzar ahora"
      summaryLabel="Resumen"
      comfortableSummary
      showIntentNotes={false}
      languageSwitch={{
        href: '/santa-barbara-seo',
        label: 'Ver esta página en inglés',
      }}
    >
      <Section bg="white">
        <Reveal>
          <Heading as="h2">
            SEO local y Google Maps en Santa Barbara
          </Heading>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-stone">
            El mapa no muestra el mismo orden en el centro de Santa Barbara,
            en la Mesa o en Goleta. Por eso leemos la zona, no una sola captura.
            El trabajo serio es la ficha de Google, las citaciones con el mismo
            nombre, teléfono y dirección, las reseñas reales y páginas que
            coinciden con lo que usted ofrece.
          </p>
          <ScopeCards
            items={[
              {
                title: 'Perfil de Empresa en Google',
                body: 'Categoría principal, servicios, horario, fotos y un pin que coincide con la puerta. Inflar el nombre del negocio es un riesgo, no una táctica.',
              },
              {
                title: 'Citaciones locales',
                body: 'Nombre, dirección y teléfono que concuerdan en los perfiles que la gente usa. No vendemos mil directorios basura. La campaña de citaciones, si la pide aparte, es $300.',
              },
              {
                title: 'Reseñas',
                body: 'Un pedido constante después de trabajos reales. Respondemos con respeto, también en español cuando el cliente escribió así. No compramos ni escondemos reseñas.',
              },
              {
                title: 'Páginas locales',
                body: 'Páginas que nombran la ciudad, el servicio y el siguiente paso. Si hay búsquedas en español, esas páginas se escriben con cuidado.',
              },
            ]}
          />
        </Reveal>
      </Section>

      <Section bg="sand">
        <Reveal>
          <Heading as="h2">Negocios locales con trabajo publicado</Heading>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-stone">
            Estos sitios están en línea. En esta página no inventamos puestos
            del mapa ni cifras de clientes. El detalle de cada proyecto está en
            el portafolio.
          </p>
          <SpanishShippedWork />
        </Reveal>
      </Section>

      <Section bg="white">
        <Reveal>
          <Heading as="h2">SEO local de verdad o un atajo</Heading>
          <div className="mt-10">
            <ComparisonTable
              caption="Qué mueve el SEO local y Google Maps"
              columns={['Pieza', 'Trabajo continuo', 'Atajo que no sostiene']}
              rows={[
                [
                  'Ficha de Google',
                  'Categorías, servicios y fotos al día',
                  'Un perfil creado una vez y abandonado',
                ],
                [
                  'Mapa',
                  'Medición por zona, no una sola captura',
                  'Una promesa de primer lugar para toda la ciudad',
                ],
                [
                  'Reseñas',
                  'Pedido después del trabajo y respuesta humana',
                  'Reseñas compradas o textos copiados',
                ],
                [
                  'Sitio',
                  'Páginas locales que coinciden con la ficha',
                  'Un sitio que no nombra la ciudad ni el servicio',
                ],
              ]}
            />
          </div>
          <Heading as="h2" className="mt-12">
            Precio del SEO local en Santa Barbara
          </Heading>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-stone">
            {esPlanCopy} El SEO local continuo entra en ese plan. Si solo
            necesita la revisión técnica, la Optimización Técnica SEO Local es
            $500. La Campaña de Citaciones Locales es $300. Google Ads, si
            quiere llamadas mientras el mapa madura, es $150/mes más
            presupuesto.
          </p>
          <SpanishNap />
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-stone">
            Vea también{' '}
            <Link
              href="/es"
              className="text-ocean underline underline-offset-4"
            >
              marketing en español en Santa Barbara
            </Link>
            {' '}y{' '}
            <Link
              href="/es/diseno-web-santa-barbara"
              className="text-ocean underline underline-offset-4"
            >
              diseño web en Santa Barbara
            </Link>
            .
          </p>
          <RelatedLinks
            links={[
              { href: '/es', label: 'Inicio en español' },
              {
                href: '/es/diseno-web-santa-barbara',
                label: 'Diseño web en Santa Barbara',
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
