import type { Product } from './types'
import { catalogProducts as allProducts } from './catalogProducts'

const showRoses = import.meta.env.VITE_SHOW_ROSES === 'true'

// Only use gallery thumbnails included in this build.
const catalogProducts = allProducts
  .filter((product) => product.id !== 'elefantitos' || import.meta.env.VITE_SHOW_ELEPHANTS === 'true')
  .map((product) => product.id === 'arreglo-personalizado-florero' && showRoses
    ? { ...product, image: '/gallery-thumbs/post26/post26-1.webp' }
    : product,
  )

export function productById(id: string) {
  const product = catalogProducts.find((item) => item.id === id)
  if (!product) throw new Error('Producto desconocido: ' + id)
  return product
}

export const selection = [
  showRoses ? 'arreglo-personalizado-florero' : 'broche-loto-rosa',
  'arreglo-personalizado-macetita',
  'macetita-animal',
  'macetita-pequena',
].map(productById)
  .filter((item) => item.available)
  .sort((a, b) => a.name.localeCompare(b.name, 'es', { sensitivity: 'base' }))

export const products: Product[] = [
  ...selection,
  ...catalogProducts.filter((item) => !selection.includes(item)).sort((a, b) =>
    Number(b.available) - Number(a.available) ||
    (a.sortKey ?? a.name).localeCompare(b.sortKey ?? b.name, 'es', { sensitivity: 'base' }),
  ),
]

// The roses detail page is a specific version of the custom vase, at the same starting price.
export const rosesInVase: Product = {
  ...productById('arreglo-personalizado-florero'),
  id: 'rosas-eternas',
  name: 'Rosas eternas en florero',
  image: '/gallery-thumbs/post1/post1.webp',
}
