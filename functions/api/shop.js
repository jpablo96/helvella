// Optional Cloudflare Pages binding. Never collect WhatsApp URLs, messages or contact details.
import { catalogProducts } from '../../src/data/catalogProducts.ts'

const events = new Set(['view_catalog', 'open_gallery_item', 'click_whatsapp'])
const routes = new Set(['/', '/galeria', '/calendario', '/catalogo', '/catalogo/rosas-eternas', '/catalogo/broche-loto-rosa', '/nosotros'])
const sources = new Set(['instagram', 'facebook', 'tiktok', 'google', 'whatsapp', 'internal', 'direct', 'referral'])
const sections = new Set(['menu', 'carrito', 'calendario', 'pie', 'portada', 'seleccion', 'pedido', 'catalogo', 'galeria', 'visor', 'ficha', 'flotante'])
const items = new Set(['', 'rosas-eternas', ...catalogProducts.map((product) => product.id)])

export async function onRequestPost({ request, env }) {
  if (!env.SHOP_EVENTS) return new Response(null, { status: 503 })
  if (request.headers.get('Origin') !== new URL(request.url).origin ||
      request.headers.get('Content-Type') !== 'application/json' ||
      Number(request.headers.get('Content-Length') ?? Infinity) > 512) {
    return new Response(null, { status: 400 })
  }
  const { event, path, section, item, channel } = await request.json().catch(() => null) ?? {}
  if (!events.has(event) || !routes.has(path) || !sections.has(section) || !sources.has(channel) ||
      !(items.has(item) || (typeof item === 'string' && /^post([1-9]|1[0-9]|2[0-6])$/.test(item)))) {
    return new Response(null, { status: 400 })
  }
  env.SHOP_EVENTS.writeDataPoint({ blobs: [event, path, section, item, channel], indexes: [event] })
  return new Response(null, { status: 204 })
}
