import type { Product } from './types'

// Move to catalogProducts when the photos are ready, adding image, price and availability.
export const pendingProducts: Product[] = [
  {
    id: 'arreglo-mini-ramitos',
    name: 'Mini ramitos',
    description: 'Mini ramito eterno hecho a mano con limpiapipas, ideal para regalar.',
    subcategory: 'arreglos',
    illustration: 'ramo',
    available: false,
    color: '#E8B4B8',
  },
  {
    id: 'arreglo-mini-ramitos-xs',
    name: 'Mini ramitos XS',
    description: 'Mini ramito compacto hecho a mano con limpiapipas.',
    subcategory: 'arreglos',
    illustration: 'ramo',
    available: false,
    color: '#F48FB1',
  },
]
