import type { Product } from '../data/types'
import { parsePrice } from '../data/productDisplay.ts'

export type Quantities = Record<string, number>

export function cartLines(products: Product[], quantities: Quantities) {
  return products.flatMap(product => {
    const quantity = quantities[product.id]
    if (!product.available || !Number.isSafeInteger(quantity) || quantity <= 0) return []
    const price = product.price ? parsePrice(product.price) : null
    const total = price === null ? null : price * quantity
    if (total !== null && !Number.isSafeInteger(total)) return []
    return [{
      product, quantity, total,
      label: total === null ? 'Por cotizar' : (product.priceFrom ? 'Desde ' : '') + colones(total),
    }]
  })
}

function colones(value: number) {
  return '₡' + String(value).replace(/\B(?=(\d{3})+(?!\d))/g, '.')
}

export function orderSummary(lines: ReturnType<typeof cartLines>, notes: string) {
  const priced = lines.filter(line => line.total !== null)
  const pending = priced.length !== lines.length
  const from = priced.some(line => line.product.priceFrom)
  const subtotal = priced.reduce((sum, line) => sum + (line.total ?? 0), 0)
  const label = priced.length ? (from ? 'Desde ' : '') + colones(subtotal) : 'Por cotizar'
  const heading = pending && priced.length ? 'Subtotal parcial' : 'Subtotal'
  const message = [
    '¡Hola, Helvella! Me gustaría hacer este pedido.',
    '',
    ...lines.map(({ product, quantity, label }) => quantity + ' × ' + product.name + ' — ' + label),
    '',
    heading + ' ' + label.toLowerCase(),
    ...(pending && priced.length ? ['Falta cotizar las piezas sin precio.'] : []),
    ...(notes.trim() ? ['', notes.trim()] : []),
    '',
    '¿Me confirman disponibilidad, fecha de entrega y total con envío?',
  ].join('\n')

  return { heading, label, pending, message }
}
