import type { IllustrationType } from './types'

export interface GalleryItem {
  id: string
  title: string
  description: string
  illustration: IllustrationType
  images: string[]
  /** Reel or clip. The card shows the still; the lightbox plays this. */
  video?: string
  color: string
}

function galleryImages(folder: string, filenames: string[]): string[] {
  return filenames.map((filename) => `/gallery/${folder}/${encodeURIComponent(filename)}`)
}

// Keep in sync with THUMB_WIDTH in scripts/generate-gallery-thumbs.mjs
const GALLERY_THUMB_WIDTH = 540


/** `srcset` for a gallery photo shown in a card: the small copy, with the full photo as the larger candidate. */
export function galleryCardSrcSet(image: string): string {
  const thumb = image.replace('/gallery/', '/gallery-thumbs/')
  const width = /\/post(14|17|19|20|21|22|23|24|25|26)\//.test(image) ? 1080 : 1081
  return `${thumb} ${GALLERY_THUMB_WIDTH}w, ${image} ${width}w`
}

const roses: GalleryItem = {
  id: 'post24',
  title: 'Tres rosas rojo vino y una blanca',
  description: 'Un florero rosado con lazo blanco y ramitas de flores pequeñas. Elegí los colores de tus rosas.',
  illustration: 'rosa',
  images: galleryImages('post24', ['post24-1.webp', 'post24-2.webp']),
  color: '#962b46',
}

const elephants: GalleryItem = {
  id: 'post25',
  title: 'Elefantitos de limpiapipas',
  description: 'Un elefantito azul entre compañeros grises. Cada uno está hecho a mano, con orejas y patitas rosadas.',
  illustration: 'elefante',
  images: galleryImages('post25', ['post25-1.webp']),
  color: '#70B8DC',
}

const bunnyRoses: GalleryItem = {
  id: 'post26',
  title: 'Rosas con conejito',
  description: 'Un conejito con lazo rojo asoma entre tres rosas color vino y una blanca. El arreglo lleva ramitas blancas y un florero verde menta.',
  illustration: 'conejo',
  images: galleryImages('post26', ['post26-1.webp', 'post26-2.webp']),
  color: '#A03351',
}

export const galleryItems: GalleryItem[] = [
  ...(import.meta.env.VITE_SHOW_ROSES === 'true' ? [bunnyRoses, roses] : []),
  ...(import.meta.env.VITE_SHOW_ELEPHANTS === 'true' ? [elephants] : []),
  {
    id: 'post23',
    title: 'Clivias, cempasúchiles y margaritas',
    description: 'Clivias verdes, cempasúchiles y margaritas en un florero blanco. Podés pedir una combinación de colores a tu gusto.',
    illustration: 'arreglo',
    images: galleryImages('post23', ['post23-1.webp', 'post23-2.webp']),
    color: '#E68717',
  },
  {
    id: 'post22',
    title: 'Macetita con osito polar',
    description:
      'Macetita con osito polar y tulipanes rosados, con lazo blanco y encaje. Ideal para sorprender a alguien en su cumpleaños.',
    illustration: 'macetita-animal',
    images: galleryImages('post22', ['post22-1.webp', 'post22-2.webp']),
    color: '#F4B6C8',
  },
  {
    id: 'post21',
    title: 'Macetita de tulipanes y lirios',
    description:
      'Macetita con tulipanes amarillos, lirios amarillo y blanco, y florecitas amarillas.',
    illustration: 'macetita',
    images: galleryImages('post21', ['post21-1.webp', 'post21-2.webp']),
    color: '#F0C040',
  },
  {
    id: 'post20',
    title: 'Broches de solapa',
    description:
      'Broches florales hechos a mano para complementar un atuendo: orquídea fucsia, claveles rosados y margarita blanca. Ideales para bodas, eventos y celebraciones.',
    illustration: 'broche',
    images: galleryImages('post20', ['post20-1.webp', 'post20-2.webp', 'post20-3.webp']),
    color: '#C2185B',
  },
  {
    id: 'post19',
    title: 'Broches de girasoles, tulipanes y azucenas',
    description:
      'Broches de solapa hechos a mano: ramo morado, flor azul y blanca, girasoles, crisantemo amarillo y naranja, margaritas, azucenas rosas, tulipanes rojos y ramo rosa con tallo azul.',
    illustration: 'broche',
    images: galleryImages('post19', [
      'post19-1.webp',
      'post19-2.webp',
      'post19-3.webp',
      'post19-4.webp',
      'post19-5.webp',
      'post19-6.webp',
      'post19-7.webp',
      'post19-8.webp',
    ]),
    color: '#6B3FA0',
  },
  {
    id: 'post14',
    title: 'Broches de loto, cempasúchil y rosas',
    description: 'Broches florales hechos a mano, en distintos diseños y colores.',
    illustration: 'broche',
    images: galleryImages('post14', [
      'post14-1.webp',
      'post14-2.webp',
      'post14-3.webp',
      'post14-4.webp',
      'post14-5.webp',
      'post14-6.webp',
      'post14-7.webp',
      'post14-8.webp',
    ]),
    color: '#E89BB5',
  },
  {
    id: 'post15',
    title: 'Ramo de Gerberas, Margaritas y Cempasúchil',
    description:
      'Ramo con 2 Gerberas, 3 Margaritas y 2 Cempasúchil, en envoltura blanca con lazo dorado.',
    illustration: 'ramo',
    images: galleryImages('post15', ['post15-1.webp', 'post15-2.webp']),
    color: '#F0C040',
  },
  {
    id: 'post16',
    title: 'Cabecitas de animales',
    description: 'Cabecitas de conejo, pulpo, perro y cerdito hechas a mano con limpiapipas.',
    illustration: 'conejo',
    images: galleryImages('post16', ['post16.webp']),
    color: '#F5C6D0',
  },
  {
    id: 'post17',
    title: 'Pedido de macetitas',
    description:
      'Macetitas de lavanda, tulipán, girasol, suculenta colorata, cactus saguaro y cactus biznaga.',
    illustration: 'macetita',
    images: galleryImages('post17', ['post17.webp']),
    color: '#C4A574',
  },
  {
    id: 'post18',
    title: 'Arreglo de Lavanda',
    description: 'Arreglo de lavanda en florero blanco.',
    illustration: 'lavanda',
    images: galleryImages('post18', ['post18.webp']),
    video: '/gallery/post18/post18.webm',
    color: '#9B7EBD',
  },
  {
    id: 'post10',
    title: 'Nuestras macetitas',
    description:
      'Girasoles, tulipanes, hortensia y macetitas hechas a mano con limpiapipas.',
    illustration: 'macetita',
    images: galleryImages('post10', [
      'post10-1.webp',
      'post10-2.webp',
      'post10-3.webp',
      'post10-4.webp',
    ]),
    color: '#F0C040',
  },
  {
    id: 'post9',
    title: 'Macetita de Corazones',
    description:
      'Composición en macetita que contiene flores en forma de corazón color rosa con perlas.',
    illustration: 'macetita',
    images: galleryImages('post9', ['post9.webp']),
    color: '#E8A0B8',
  },
  {
    id: 'post8',
    title: 'Macetitas de Gerberas',
    description:
      'Nuestras macetitas de Gerberas, una rosa, una azul y una roja.',
    illustration: 'macetita',
    images: galleryImages('post8', ['post8-1.webp', 'post8-2.webp', 'post8-3.webp', 'post8-4.webp']),
    color: '#A8C8E8',
  },
  {
    id: 'post6',
    title: 'Macetita de Tulipanes',
    description: 'Composición en macetita que contiene 6 Tulipanes de diferentes colores.',
    illustration: 'macetita',
    images: galleryImages('post6', ['post6.webp']),
    color: '#F5F0E8',
  },
  {
    id: 'post4',
    title: 'Orquídeas',
    description:
      'Composición experimental en candela de madera con 3 Orquídeas blancas.',
    illustration: 'orquidea',
    images: galleryImages('post4', ['post4.webp']),
    color: '#9B6B9E',
  },
  {
    id: 'post3',
    title: 'Hortensia',
    description: 'Composición en florero que contiene una Hortensia morada.',
    illustration: 'hortensia',
    images: galleryImages('post3', ['post3.webp']),
    color: '#9971C2',
  },
  {
    id: 'post2',
    title: 'Girasoles en florero redondo',
    description: 'Composición en florero que contiene 3 Girasoles Pequeños.',
    illustration: 'arreglo',
    images: galleryImages('post2', ['post2.webp']),
    color: '#F0C040',
  },
  {
    id: 'post1',
    title: 'Arreglo de Rosas',
    description:
      'Composición en florero que contiene 3 Rosas vino, 1 Rosa blanca y 2 ramitas de Gypsophila.',
    illustration: 'rosa',
    images: galleryImages('post1', ['post1.webp']),
    color: '#962b46',
  },
  {
    id: 'post5',
    title: 'Arreglo de Girasoles y Margaritas',
    description:
      'Composición en florero que contiene 3 Girasoles Pequeños, 4 Margaritas y 3 ramitas con hojas.',
    illustration: 'girasol',
    images: galleryImages('post5', ['post5.webp']),
    color: '#F0C040',
  },
  {
    id: 'post11',
    title: 'Rosas',
    description: 'Nuestras Rosas, una roja y una amarilla.',
    illustration: 'rosa',
    images: galleryImages('post11', ['post11.webp']),
    color: '#E8A838',
  },
  {
    id: 'post12',
    title: 'Girasol',
    description: 'Nuestro Girasol mediano con pétalo grueso.',
    illustration: 'girasol',
    images: galleryImages('post12', ['post12-1.webp', 'post12-2.webp']),
    color: '#E8A838',
  },
  {
    id: 'post13',
    title: 'Arreglo de Girasoles',
    description:
      'Composición en florero con 3 Girasoles medianos de pétalo delgado.',
    illustration: 'girasol',
    images: galleryImages('post13', ['post13.webp']),
    color: '#F0C040',
  },
]

function pickGalleryItems(ids: readonly string[]): GalleryItem[] {
  const byId = new Map(galleryItems.map((item) => [item.id, item]))

  return ids.flatMap((id) => {
    const item = byId.get(id)
    return item ? [item] : []
  })
}

// Follow @helvellacr, with the TikTok roses between the bunny and the elephants.
const orderedPosts = pickGalleryItems([
  // Scheduled posts appear in review and in builds after their release dates.
  'post26', 'post24', 'post25',
  'post23', 'post22', 'post21', 'post20', 'post19', 'post14',
  'post15', 'post16', 'post17', 'post18', 'post10', 'post9',
  'post8', 'post6', 'post4', 'post3', 'post2', 'post1',
])
export const galleryOrderedItems = [
  ...orderedPosts,
  ...galleryItems.filter((item) => !orderedPosts.includes(item)),
]

export function getHomeGalleryPreview() {
  const firstThree = pickGalleryItems(['post25', 'post23', 'post24', 'post15', 'post21']).slice(0, 3)
  return firstThree.concat(pickGalleryItems(['post3']))
}

const captions: Record<string, string[]> = {
  post1: ['Tres rosas vino y una blanca con ramitas blancas en un florero gris acanalado'],
  post2: ['Tres girasoles pequeños en un florero redondo beige'],
  post3: ['Hortensia morada en un florero blanco alargado'],
  post4: ['Orquídeas blancas sobre una base horizontal de madera'],
  post5: ['Girasoles y margaritas en un florero gris de cuello largo'],
  post6: ['Tulipanes de distintos colores en una macetita de fibras naturales'],
  post8: ['Tres macetitas de gerberas rosa, azul y roja', 'Gerbera roja en macetita', 'Gerbera azul en macetita', 'Gerbera rosada en macetita'],
  post9: ['Corazones rosados en una macetita con lazo blanco'],
  post10: ['Grupo de macetitas con girasoles, tulipanes y hortensia', 'Tres macetas con girasoles de distintas alturas', 'Tulipanes blancos, rosados y anaranjados en macetita', 'Hortensia violeta en macetita'],
  post11: ['Rosa roja y rosa amarilla en un florero blanco'],
  post12: ['Girasol de pétalos gruesos con lazo blanco en florero verde', 'Detalle del girasol de limpiapipas y sus hojas'],
  post13: ['Tres girasoles de pétalos delgados en un florero blanco'],
  post14: ['Broche de loto rosa sobre solapa oscura', 'Broche de flores amarillas', 'Broche de cempasúchil amarillo', 'Broche de flor morada', 'Broche de flores anaranjadas', 'Broche de rosas fucsia', 'Broche de flores blancas', 'Broche de flores celestes'],
  post15: ['Ramo de gerberas, margaritas y cempasúchiles visto de lado', 'Vista frontal del ramo con envoltura blanca y lazo dorado'],
  post16: ['Cabecitas de conejo, pulpo, perro y cerdito de limpiapipas'],
  post17: ['Macetas de lavanda, girasol, tulipanes y cactus'],
  post18: ['Lavanda de limpiapipas en un florero blanco sobre madera'],
  post19: ['Broche de ramo morado', 'Broche de flor azul y blanca', 'Broche de girasoles', 'Broche de crisantemo amarillo y naranja', 'Broche de margaritas blancas', 'Broche de azucenas rosadas', 'Broche de tulipanes rojos', 'Broche de ramo rosado con tallo azul'],
  post20: ['Orquídea fucsia sobre camisa oscura', 'Broche de claveles rosados', 'Broche de margarita blanca'],
  post21: ['Macetita de tulipanes y lirios al sol', 'Detalle de los tulipanes amarillos y lirios blancos'],
  post22: ['Osito polar rodeado de tulipanes rosados en una macetita blanca', 'Vista frontal de la macetita de osito polar con encaje y lazo'],
  post23: ['Clivias verdes, cempasúchiles y margaritas en un florero blanco redondo', 'Detalle de los pétalos naranjas junto a las margaritas blancas'],
  post25: ['Elefantito azul de limpiapipas al frente de un grupo de elefantitos grises con orejas rosadas'],
  post26: ['Conejito blanco entre rosas color vino y una rosa blanca en un florero verde menta', 'Detalle del lazo rojo y las orejas rosadas del conejito sobre las rosas de limpiapipas'],
  post24: ['Tres rosas rojo vino y una blanca en un florero rosado con lazo blanco', 'Detalle de la rosa blanca entre rosas de color vino y ramitas blancas'],
}

export function galleryAlt(item: GalleryItem, index: number) {
  return captions[item.id]?.[index] ?? item.title
}
