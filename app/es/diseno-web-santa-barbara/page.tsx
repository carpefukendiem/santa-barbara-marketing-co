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
  esWebFaqs,
  ES_LANGUAGE,
} from '@/data/es-pages'
import { heroes } from '@/data/images'
import { buildMetadata, languageAlternates } from '@/lib/seo'

const path = '/es/diseno-web-santa-barbara'

export const metadata = buildMetadata({
  title: 'Diseño Web en Santa Barbara para Negocios Locales',
  description:
    'Diseño web en Santa Barbara y la Costa Central: sitios claros para el teléfono, con llamada, cotización y contactos en nuestro CRM. Plan desde $297/mes.',
  path,
  image: heroes.esDisenoWeb.src,
  imageWidth: heroes.esDisenoWeb.width,
  imageHeight: heroes.esDisenoWeb.height,
  locale: 'es_US',
  languages: languageAlternates('/santa-barbara-web-design', path),
})

export default function SpanishWebDesignPage() {
  return (
    <MoneyPage
      path={path}
      title="Diseño Web en Santa Barbara para Negocios Locales"
      description="Diseño web en Santa Barbara y la Costa Central para negocios locales."
      h1="Diseño web en Santa Barbara"
      accent="Santa Barbara"
      lede="Un sitio local tiene que cargar rápido, verse bien en el teléfono y dejar claro cómo llamar o pedir una cotización."
      breadcrumbs={[
        { label: 'Inicio', href: '/es' },
        { label: 'Diseño web en Santa Barbara' },
      ]}
      image={heroes.esDisenoWeb}
      answer="El diseño web en Santa Barbara de Santa Barbara Marketing Co es un sitio pensado para el teléfono: páginas claras, botón para llamar y formularios que llegan a nuestro CRM. El sitio forma parte de The Local Lead Plan, a $297/mes o $2,970/año, sin tarifa de configuración. El hosting web, si lo contrata por separado, cuesta $40/mes."
      facts={[
        { label: 'Servicio', value: 'Diseño web local' },
        { label: 'Plan', value: '$297/mes o $2,970/año' },
        { label: 'Hosting', value: '$40/mes' },
        { label: 'Teléfono', value: '(805) 307-7600' },
      ]}
      serviceName="Diseño web en Santa Barbara"
      serviceType="Diseño web"
      faqs={esWebFaqs}
      inLanguage={ES_LANGUAGE}
      primaryCta={esCtas.primary}
      secondaryCta={esCtas.secondary}
      faqHeading="Preguntas sobre diseño web"
      ctaHeading="¿Quiere un sitio que sí reciba llamadas?"
      ctaSubline="Comience ahora con The Local Lead Plan, o agende una llamada y revisamos el sitio que tiene hoy."
      ctaLabel="Comenzar ahora"
      summaryLabel="Resumen"
      comfortableSummary
      showIntentNotes={false}
      languageSwitch={{
        href: '/santa-barbara-web-design',
        label: 'Ver esta página en inglés',
      }}
    >
      <Section bg="white">
        <Reveal>
          <Heading as="h2">
            Diseño web en Santa Barbara y la Costa Central
          </Heading>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-stone">
            En Santa Barbara, Goleta, Montecito, Carpinteria y el resto de la
            Costa Central, la mayoría de las visitas llegan desde el teléfono.
            Si el número está escondido, o el formulario pide demasiado, la
            persona llama al siguiente negocio. El diseño web que hacemos pone
            el trabajo, la zona y el siguiente paso a la vista.
          </p>
          <ScopeCards
            items={[
              {
                title: 'Páginas para cada servicio',
                body: 'Una página clara por servicio, con la ciudad y un camino para llamar o cotizar. No publicamos copias vacías con el nombre de otra ciudad.',
              },
              {
                title: 'Diseñado para móvil',
                body: 'Botones grandes, texto legible y carga rápida. El visitante no debería pellizcar la pantalla para encontrar el teléfono.',
              },
              {
                title: 'Contactos en nuestro CRM',
                body: 'Cada formulario y cada llamada con seguimiento llega a nuestro CRM completo, para que nadie se quede esperando una respuesta.',
              },
              {
                title: 'Español cuando hace falta',
                body: 'Si su clientela busca en español, escribimos esas páginas con revisión humana. El selector de idioma no sustituye un texto bien hecho.',
              },
            ]}
          />
        </Reveal>
      </Section>

      <Section bg="sand">
        <Reveal>
          <Heading as="h2">Sitios que ya están publicados</Heading>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-stone">
            Estos proyectos están en línea. Mostramos el trabajo real, sin
            inventar resultados ni porcentajes.
          </p>
          <SpanishShippedWork />
        </Reveal>
      </Section>

      <Section bg="white">
        <Reveal>
          <Heading as="h2">Sitio hecho para usted o plantilla suelta</Heading>
          <div className="mt-10">
            <ComparisonTable
              caption="Qué tiene que resolver el diseño web local"
              columns={['Pieza', 'Sitio de The Local Lead Plan', 'Plantilla o sitio viejo']}
              rows={[
                [
                  'Teléfono',
                  'Visible en el primer pantallazo, listo para tocar',
                  'Escondido en el pie o en una imagen',
                ],
                [
                  'Servicios',
                  'Páginas propias, con la zona que usted atiende',
                  'Un solo bloque genérico para todo',
                ],
                [
                  'Contacto',
                  'Formulario y llamada que llegan a nuestro CRM',
                  'Un correo que nadie revisa el mismo día',
                ],
                [
                  'Idioma',
                  'Español revisado, si su equipo puede atender',
                  'Traducción automática de avisos y licencias',
                ],
              ]}
            />
          </div>
          <Heading as="h2" className="mt-12">
            Precio del diseño web en Santa Barbara
          </Heading>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-stone">
            {esPlanCopy} El sitio de marketing entra en ese plan. El hosting
            web, si lo contrata por separado, es $40/mes. También puede sumar
            Google Ads a $150/mes más presupuesto, o anuncios en redes sociales
            a $200/mes, cuando el sitio ya convierte visitas.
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
              href="/es/seo-local-santa-barbara"
              className="text-ocean underline underline-offset-4"
            >
              SEO local en Santa Barbara
            </Link>
            .
          </p>
          <RelatedLinks
            links={[
              { href: '/es', label: 'Inicio en español' },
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
