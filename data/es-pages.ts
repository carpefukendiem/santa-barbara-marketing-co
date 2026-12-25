export const ES_LANGUAGE = 'es-US' as const

export const esCtas = {
  primary: { href: '/get-started', label: 'Comenzar ahora' },
  secondary: { href: '/book-a-call', label: 'Agendar una llamada' },
} as const

export const esNap = {
  street: '10 E Yanonali St Ste 150, Santa Barbara, CA 93101',
  phone: '(805) 307-7600',
  email: 'info@sbmc.io',
  hours: '24/7',
} as const

export const esPlanCopy =
  'The Local Lead Plan cuesta $297/mes o $2,970/año. No hay tarifa de configuración. Puede cancelar en cualquier momento con aviso por escrito de 30 días.'

export type EsFaq = { question: string; answer: string }

export const esHomeFaqs: EsFaq[] = [
  {
    question: '¿Atienden en español?',
    answer:
      'Sí. Puede escribir o llamar en español. Revisamos el sitio, la ficha de Google y el camino del teléfono para que un cliente que prefiere español no se quede a medias.',
  },
  {
    question: '¿Qué incluye The Local Lead Plan?',
    answer:
      'Un sitio de marketing hecho para usted, SEO local, la ficha de Google, seguimiento de contactos, mensaje de texto si pierde una llamada, pedidos de reseña y nuestro CRM completo. El precio es $297/mes o $2,970/año, sin tarifa de configuración.',
  },
  {
    question: '¿Usan traducción automática como producto final?',
    answer:
      'No. Una herramienta puede ayudar con un borrador. Una página pública que vende trabajo con licencia, citas médicas o comida necesita revisión humana. Preferimos menos páginas claras que un sitio lleno de avisos rotos.',
  },
  {
    question: '¿Pueden garantizar el primer lugar en Google?',
    answer:
      'No. Nadie serio puede prometer un puesto fijo. Trabajamos la ficha, las páginas, las citaciones y las reseñas, y medimos con datos reales. Si alguien le garantiza el número uno, desconfíe.',
  },
  {
    question: '¿Cómo empezamos?',
    answer:
      'Puede comenzar ahora, agendar una llamada, escribir a info@sbmc.io o llamar al (805) 307-7600. El horario es 24/7. Traiga ejemplos de consultas en español que ya recibe y quién puede devolver esas llamadas.',
  },
]

export const esWebFaqs: EsFaq[] = [
  {
    question: '¿El sitio queda listo para el teléfono?',
    answer:
      'Sí. El diseño web en Santa Barbara que entregamos pone el botón de llamar y el formulario donde una persona los encuentra con el pulgar. Un sitio bonito que esconde el teléfono no sirve para un negocio local.',
  },
  {
    question: '¿Cuánto tarda un sitio nuevo?',
    answer:
      'Por lo general queda en línea en unos 30 días cuando ya tenemos accesos, fotos y el contenido de las páginas acordadas. Un catálogo grande o una revisión legal larga suma tiempo, y lo dejamos por escrito.',
  },
  {
    question: '¿El sitio puede estar en español?',
    answer:
      'Sí, cuando su equipo puede atender en español. Escribimos las páginas con cuidado. No publicamos un widget que deforma licencias, garantías o avisos.',
  },
  {
    question: '¿Dónde llegan los formularios y las llamadas?',
    answer:
      'A nuestro CRM, para que el contacto no se pierda en un correo sin leer. Si pierde una llamada, el sistema puede mandar un mensaje de texto de seguimiento.',
  },
  {
    question: '¿Cuánto cuesta el diseño web?',
    answer:
      'El sitio de marketing entra en The Local Lead Plan: $297/mes o $2,970/año, sin tarifa de configuración. El hosting web, si lo contrata por separado, es $40/mes. Puede cancelar con aviso por escrito de 30 días.',
  },
]

export const esSeoFaqs: EsFaq[] = [
  {
    question: '¿Cómo trabajan el SEO local y Google Maps en Santa Barbara?',
    answer:
      'Revisamos la ficha de Google, las categorías, las fotos, las citaciones, las reseñas y las páginas locales. El mapa cambia de una calle a otra. Por eso no juzgamos el trabajo con una sola captura de pantalla.',
  },
  {
    question: '¿Pueden poner mi negocio primero en Google Maps?',
    answer:
      'No prometemos un puesto fijo. La cercanía, la relevancia y la reputación pesan. Limpiamos lo que sí se puede controlar y le mostramos el avance con mediciones, no con una garantía inventada.',
  },
  {
    question: '¿Las reseñas en español ayudan?',
    answer:
      'Ayudan cuando son reales y usted responde con respeto. Pedimos reseñas después de un trabajo hecho. No escribimos reseñas, no las compramos y no escondemos las malas.',
  },
  {
    question: '¿Qué es la optimización técnica de SEO local?',
    answer:
      'Es un servicio aparte, de $500, para revisar títulos, datos estructurados, velocidad y detalles técnicos que frenan la búsqueda local. The Local Lead Plan ya incluye el trabajo continuo de SEO local.',
  },
  {
    question: '¿Cómo empezamos el SEO local?',
    answer:
      'Comience ahora o agende una llamada. Miramos la ficha, la categoría y la zona que de verdad atiende. También puede llamar al (805) 307-7600 o escribir a info@sbmc.io. Horario 24/7.',
  },
]

export const esShippedWork = [
  {
    slug: 'freds-upholstery',
    client: "Fred's Upholstery",
    summary:
      'Taller familiar de tapicería en Garden Street, Santa Barbara. El sitio tiene una página para cada servicio.',
  },
  {
    slug: 'donahue-inspection',
    client: 'Donahue Inspection',
    summary:
      'Inspecciones de termitas, reportes de bienes raíces y control de plagas en el condado de Santa Barbara.',
  },
  {
    slug: 'enso-mma',
    client: 'Enso MMA',
    summary:
      'Gimnasio de artes marciales en Santa Barbara. Sitio, base de búsqueda local y seguimiento en nuestro CRM.',
  },
  {
    slug: 'junk-dogs',
    client: 'Junk Dogs',
    summary:
      'Recolección de basura y escombros en el área de Santa Barbara, con sitio y seguimiento de contactos.',
  },
] as const
