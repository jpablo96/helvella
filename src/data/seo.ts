import { productById } from './products'

const smallPot = productById('macetita-pequena')
const brooch = productById('broche-loto-rosa')
export const catalogLead = `Macetitas desde ${smallPot.price}, broches a ${brooch.price} y arreglos personalizados desde ${productById('arreglo-personalizado').price}.`

export interface PageSeo {
  /** Route path, also used for the canonical URL. */
  path: string
  /** Browser tab and search result title (aim for under ~60 characters). */
  title: string
  /** Title shown when the page is shared on social networks. */
  socialTitle: string
  /** Search result snippet (aim for under ~160 characters). */
  description: string
  /** Label in breadcrumb structured data; omitted for the home page. */
  breadcrumb?: string
  /** False keeps the page out of search engines and the sitemap. */
  indexable: boolean
}

export const PAGES = {
  home: {
    path: '/',
    title: 'Flores Eternas en Costa Rica | Helvella',
    socialTitle: 'Helvella | Flores Eternas en Costa Rica',
    description:
      'Flores eternas en Costa Rica hechas a mano con limpiapipas: rosas, girasoles, tulipanes, macetitas y arreglos personalizados. Envíos a todo el país.',
    indexable: true,
  },
  catalog: {
    path: '/catalogo',
    title: 'Flores eternas en Costa Rica | Precios y catálogo Helvella',
    socialTitle: 'Flores eternas en Costa Rica | Precios y catálogo Helvella',
    description:
      `Flores eternas de limpiapipas. ${catalogLead} Pedí por WhatsApp con envío a todo Costa Rica.`,
    breadcrumb: 'Catálogo',
    indexable: true,
  },
  roses: {
    path: '/catalogo/rosas-eternas',
    title: 'Rosas eternas de limpiapipas en Costa Rica | Helvella',
    socialTitle: 'Rosas eternas a tu gusto | Helvella',
    description: 'Elegí el color, la cantidad de rosas eternas y el florero. Pedí una cotización por WhatsApp con envío a todo Costa Rica.',
    breadcrumb: 'Rosas eternas',
    indexable: true,
  },
  lotus: {
    path: '/catalogo/broche-loto-rosa',
    title: 'Broche de loto rosa hecho a mano | Helvella Costa Rica',
    socialTitle: 'Broche de loto rosa | Helvella',
    description: `Broche de solapa con un loto rosa hecho a mano con limpiapipas. ${brooch.available ? 'Precio ' + brooch.price + '. Pedí por WhatsApp.' : 'Próximamente.'} Envíos a toda Costa Rica.`,
    breadcrumb: 'Broche de loto rosa',
    indexable: true,
  },
  gallery: {
    path: '/galeria',
    title: 'Galería de Flores Eternas de Limpiapipas | Helvella',
    socialTitle: 'Galería de Flores Eternas | Helvella Costa Rica',
    description:
      'Descubrí flores eternas y animalitos de limpiapipas hechos a mano en Costa Rica. Explorá fotos de arreglos, ramos, macetitas y broches de Helvella.',
    breadcrumb: 'Galería',
    indexable: true,
  },
  calendar: {
    path: '/calendario',
    title: 'Calendario 2027 para regalar flores en Costa Rica | Helvella',
    socialTitle: 'Calendario floral 2027 | Helvella Costa Rica',
    description:
      'Cuándo regalar flores eternas en Costa Rica en 2027. Descubrí las fechas de flores amarillas, San Valentín y el Día de la Madre. Anotá tus fechas especiales.',
    breadcrumb: 'Calendario',
    indexable: true,
  },
  about: {
    path: '/nosotros',
    title: 'Quiénes Somos: Flores Eternas Hechas a Mano | Helvella',
    socialTitle: 'Quiénes Somos | Helvella — Flores Eternas en Costa Rica',
    description:
      'Conocé a Helvella, el taller costarricense que crea flores eternas artesanales con limpiapipas, pétalo a pétalo, con envíos a todo Costa Rica.',
    breadcrumb: 'Nosotros',
    indexable: true,
  },
  notFound: {
    path: '/404',
    title: 'Página no encontrada | Helvella',
    socialTitle: 'Página no encontrada | Helvella',
    description: 'La página que buscas no existe. Descubrí nuestras flores eternas en Costa Rica.',
    indexable: false,
  },
} as const satisfies Record<string, PageSeo>

export type PageKey = keyof typeof PAGES

export const SEO_KEYWORDS =
  'flores eternas, flores eternas Costa Rica, flores eternas en Costa Rica, flores de limpiapipas, flores de limpia pipas, flores eternas de limpiapipas, ramos de flores eternas, arreglos florales Costa Rica, regalos hechos a mano Costa Rica, Helvella'
