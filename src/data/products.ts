import type { Product } from './types'
import { catalogProducts } from './catalogProducts'

export function productById(id: string) {
  const product = catalogProducts.find((item) => item.id === id)
  if (!product) throw new Error('Producto desconocido: ' + id)
  return product
}

export const selection = [
  'arreglo-personalizado-florero',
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
