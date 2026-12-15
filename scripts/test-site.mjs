import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import sharp from 'sharp'
import { cartLines, orderSummary } from '../src/utils/cart.ts'
import { catalogProducts } from '../src/data/catalogProducts.ts'
import { occasions, googleCalendarUrl, costaRicaDate, upcomingOccasions } from '../src/data/calendar.ts'
import { galleryEdition } from './gallery-edition.mjs'
import { onRequestPost } from '../functions/api/shop.js'

const read = (file) => readFileSync('dist/' + file, 'utf8')
const sitemap = read('sitemap.xml')
const urls = Array.from(sitemap.matchAll(/<loc>([^<]+)<\/loc>/g), (match) => new URL(match[1]))
const images = Array.from(sitemap.matchAll(/<image:loc>([^<]+)<\/image:loc>/g), (match) => new URL(match[1]).pathname)
const review = process.argv.includes('--review')
const { showElephants, showRoses } = galleryEdition(review)
const count = 49 + Number(showElephants) + (showRoses ? 4 : 0)
const creations = 22 + Number(showElephants) + (showRoses ? 2 : 0)
assert.deepEqual(galleryEdition(false, Date.parse('2026-12-16T17:59:59-06:00')), { showElephants: false, showRoses: false })
assert.deepEqual(galleryEdition(false, Date.parse('2026-12-16T18:00:00-06:00')), { showElephants: true, showRoses: false })
assert.deepEqual(galleryEdition(false, Date.parse('2026-12-30T18:00:00-06:00')), { showElephants: true, showRoses: true })
for (const [id, visible, total] of [['post24', showRoses, 2], ['post25', showElephants, 1], ['post26', showRoses, 2]]) {
  for (const dir of ['gallery', 'gallery-thumbs']) assert.equal(existsSync('dist/' + dir + '/' + id), visible)
  const files = images.filter(file => file.startsWith('/gallery/' + id + '/'))
  assert.deepEqual(files, Array.from({ length: visible ? total : 0 }, (_, i) => '/gallery/' + id + '/' + id + '-' + (i + 1) + '.webp'))
  assert.equal(read('index.html').includes('/galeria#' + id), visible && id !== 'post26')
}
assert.equal(new Set(urls.map(url => url.pathname)).size, 7)
assert.equal(images.length, count)
assert.equal(new Set(images).size, count)
assert.doesNotMatch(sitemap, /lastmod|404|post7\//)
assert.ok(images.includes('/gallery/post23/post23-1.webp'))
for (const dir of ['gallery', 'gallery-thumbs']) assert.ok(!existsSync('dist/' + dir + '/post7/post7.webp'))
assert.match(read('404.html'), /noindex/)
assert.ok(!existsSync('dist/videos/hero.mp4'))
const titleSet = new Set()
for (const url of urls) {
  const path = url.pathname
  const html = read(path === '/' ? 'index.html' : path.slice(1) + '.html')
  assert.ok(html.includes('<link rel="canonical" href="' + url.href + '"'), path)
  assert.equal(html.match(/<h1[ >]/g)?.length, 1, path)
  assert.doesNotMatch(html, /[Ee]n construcción|cchflorist|videos\/hero/)
  if (!showRoses) assert.doesNotMatch(html, /post24|post26/)
  if (!showElephants) assert.doesNotMatch(html, /post25/)
  assert.doesNotMatch(html, /post7\/|Arreglo de Clivias con Cempas\u00fachil/)
  const title = html.match(/<title>(.+?)<\/title>/)?.[1]
  assert.ok(title && !titleSet.has(title))
  titleSet.add(title)
  const ld = JSON.parse(html.match(/id="helvella-jsonld">(.+?)<\/script>/)[1])['@graph']
  const product = ld.find(item => item['@type'] === 'Product')
  if (path.endsWith('broche-loto-rosa')) {
    assert.equal(product.offers.price, 3000)
    assert.equal(product.offers.priceCurrency, 'CRC')
    assert.equal(product.offers.url, url.href)
  } else assert.equal(product, undefined)
  if (path.startsWith('/catalogo/')) {
    assert.equal(ld.find(item => item['@type'] === 'BreadcrumbList').itemListElement.length, 3)
    assert.match(html, /aria-label="Agregar al carrito,/)
    assert.ok(html.includes('og-' + (product ? 'lotus' : 'roses') + '.jpg'))
  }
  assert.ok(html.includes('href="/calendario"'), path)
  const footer = html.match(/<footer\b.*?<\/footer>/s)?.[0]
  assert.match(footer, /href="https:\/\/www\.tiktok\.com\/@helvellacr"[^>]*aria-label="TikTok"/)
  assert.ok(ld.some(entry => entry.sameAs?.includes('https://www.tiktok.com/@helvellacr')))
  if (path === '/calendario') {
    const dates = [...html.matchAll(/<time dateTime="(2027-\d\d-\d\d)"/gi)].map(match => match[1])
    assert.equal(new Set(dates).size, 18)
    assert.equal(html.match(/class="month-trigger"/g)?.length, 2)
    const pickers = [...html.matchAll(/<div class="month-cells">(.*?)<\/div>/gs)]
    assert.equal(pickers.length, 2)
    for (const [, picker] of pickers) {
      assert.equal(picker.match(/<button /g)?.length, 12)
      assert.equal(picker.match(/aria-pressed="true"/g)?.length, 1)
    }
    assert.equal(new Set(dates.map(date => date.slice(5, 7))).size, 12)
    for (const date of ['02-14', '03-21', '06-08', '06-20', '08-01', '08-15', '08-18', '09-21', '10-03']) assert.ok(dates.includes('2027-' + date))
    for (const occasion of ['Aniversario de pareja', 'Cumpleaños de tu pareja', 'Cumpleaños de tu mamá']) assert.ok(html.includes(occasion))
    assert.equal(ld.find(item => item['@type'] === 'BreadcrumbList').itemListElement.at(-1).name, 'Calendario')
    assert.ok(html.includes('/galeria#post1'))
    assert.match(html, /calendar\.google\.com\/calendar\/r\/eventedit/)
    assert.match(html, /dates=20270214%2F20270215/)
    assert.match(html, /dates=20270207%2F20270208/)
  }
  if (path === '/galeria') {
    const cards = Array.from(html.matchAll(/class="gallery-card browse-card" id="(post\d+)"/g), match => match[1])
    assert.equal(cards.length, creations)
    assert.equal(new Set(cards).size, creations)
    const expectedOrder = [
      ...(showRoses ? [26, 24] : []),
      ...(showElephants ? [25] : []),
      23, 22, 21, 20, 19, 14, 15, 16, 17, 18, 10, 9, 8, 6, 4, 3, 2, 1,
    ]
    assert.deepEqual(cards.slice(0, expectedOrder.length), expectedOrder.map(id => 'post' + id))
    assert.deepEqual([...new Set(images.map(path => path.split('/')[2]))], cards)
    const gallery = ld.find(item => item['@type'] === 'ImageGallery')
    assert.equal(gallery.image.length, count)
    assert.deepEqual(gallery.image.map(photo => new URL(photo.contentUrl).pathname), images)
    if (showRoses) assert.match(html, /id="post26"[^>]*><a href="\/gallery\/post26\/post26-1\.webp"/)
    if (showElephants) assert.match(html, /id="post25"[^>]*><a href="\/gallery\/post25\/post25-1\.webp"/)
    assert.equal(new Set(gallery.image.map(photo => photo.caption)).size, count)
    for (const [, file, width] of html.matchAll(/, (\/gallery\/[^ ]+) (\d+)w/g))
      assert.equal((await sharp('dist' + file).metadata()).width, Number(width))
  }
  if (path === '/catalogo/rosas-eternas') {
    assert.equal(html.includes('/galeria#post26'), showRoses)
    assert.match(html, /class="piece-price">Desde ₡15\.000</)
  }
  if (path === '/' || path === '/catalogo') {
    const arrangements = [...html.matchAll(/<article[^>]*data-item="(arreglo-personalizado[^"]*)"[^>]*>.*?<\/article>/gs)]
    assert.equal(arrangements.length, path === '/' ? 1 + Number(showRoses) : 3)
    const cards = [...html.matchAll(/<article class="product-card browse-card" data-item="([^"]+)".*?<\/article>/gs)]
    assert.deepEqual(cards.slice(0, 4).map(match => match[1]), [
      ...(showRoses ? ['arreglo-personalizado-florero', 'arreglo-personalizado-macetita'] : ['arreglo-personalizado-macetita', 'broche-loto-rosa']),
      'macetita-animal', 'macetita-pequena',
    ])
    if (showRoses) assert.ok(cards[0][0].includes('/gallery-thumbs/post26/post26-1.webp'))
    assert.match(cards[3][0], /₡5\.000/)
    for (const [card] of arrangements) assert.match(card, /Desde<\/span>\s*<span class="product-card-price">₡15\.000</)
    const animal = html.match(/<article[^>]*data-item="macetita-animal"[^>]*>.*?<\/article>/s)?.[0]
    assert.ok(animal, path)
    assert.match(animal, /₡9\.000/)
    assert.doesNotMatch(animal, /Desde|₡10\.000/)
  }
  if (path === '/') {
    const preview = Array.from(html.matchAll(/class="gallery-card browse-card" id="(post\d+)"/g), match => match[1])
    assert.equal(preview.length, 4)
    assert.equal(preview.at(-1), 'post3')
    if (showRoses) assert.deepEqual(preview, ['post25', 'post23', 'post24', 'post3'])
    const upcoming = html.match(/<section class="studio-block container upcoming".*?<\/section>/s)?.[0]
    assert.ok(upcoming)
    assert.ok(html.indexOf('data-section="inspiracion"') < html.indexOf(upcoming))
    assert.ok(html.indexOf(upcoming) < html.indexOf('data-section="pedido"'))
    assert.ok(upcoming.includes('href="/calendario"'))
    assert.ok(upcoming.includes('href="/calendario#mis-fechas"'))
    assert.deepEqual([...upcoming.matchAll(/href="\/calendario#fecha-([\d-]+)"/g)].map(m => m[1]),
      upcomingOccasions(costaRicaDate()).map(item => item.date))
    const hero = html.match(/<figure class="studio-photo">.*?<\/figure>/s)?.[0]
    assert.match(hero, /\/gallery\/post1\/post1\.webp/)
    assert.equal(html.match(/class="product-card browse-card"/g)?.length, 4)
  }
  if (path === '/catalogo') {
    const entries = html.match(/<article\b.*?<\/article>/gs)
    assert.equal(entries.length, 25 + Number(showElephants))
    for (const card of entries) assert.match(card, /aria-label="Agregar al carrito,/)
    assert.match(html, /aria-label="Ver carrito, 0 artículos"/)
    assert.ok(html.includes('aria-label="Todos, ' + entries.length + ' productos"'))
    assert.ok(html.includes(showElephants ? 'aria-label="Animalitos, 2 productos"' : 'aria-label="Animalitos, 1 producto"'))
    const elephants = entries.find(card => card.includes('data-item="elefantitos"'))
    assert.equal(Boolean(elephants), showElephants)
    if (showElephants) {
      assert.ok(elephants.includes('/gallery-thumbs/post25/post25-1.webp'))
      assert.match(elephants, />Elige tu animal favorito</)
      assert.match(elephants, />₡1\.500</)
      assert.doesNotMatch(elephants, /Desde/)
    }
    assert.match(html, /aria-label="Arreglos, 3 productos"/)
    const vase = entries.find(card => card.includes('data-item="arreglo-personalizado-florero"'))
    const vasePhoto = showRoses ? '/gallery-thumbs/post26/post26-1.webp' : '/catalog/arreglo-personalizado-florero-clivias.webp'
    assert.ok(vase?.includes('src="' + vasePhoto + '"'))
    const brooch = entries.find(card => card.includes('data-item="broche-loto-rosa"'))
    assert.match(brooch, /₡3\.000/)
    assert.doesNotMatch(html, /arreglo-mini-ramitos|Mini ramitos/i)
  }
  for (const [, link] of html.matchAll(/(?:href|src)="(\/[^"]*)"/g)) {
    const resource = decodeURIComponent(link.split('#')[0])
    assert.ok(urls.some(page => page.pathname === resource) || existsSync('dist' + resource), resource)
  }
}
for (const path of images) {
  const thumb = 'dist' + path.replace('/gallery/', '/gallery-thumbs/')
  assert.equal((await sharp(thumb).metadata()).width, 540)
  assert.ok(existsSync('dist' + path))
}
assert.ok(existsSync('dist/gallery/post18/post18.webm'))

const elephantsOrder = orderSummary(cartLines(catalogProducts, { elefantitos: 2 }), '')
assert.equal(elephantsOrder.label, '₡3.000')
assert.match(elephantsOrder.message, /2 × Animalitos — ₡3\.000/)
const mixed = cartLines(catalogProducts, {
  'macetita-animal': 2, 'arreglo-personalizado': 1, 'flor-individual': 1,
  'maceta-grande': -1, 'broche-loto-rosa': 1.2, unknown: 3,
})
assert.equal(mixed.length, 3)
const order = orderSummary(mixed, 'Rosas & tulipanes')
assert.equal(order.heading, 'Subtotal parcial')
assert.equal(order.label, 'Desde ₡33.000')
assert.match(order.message, /2 × Macetita de animal — ₡18\.000/)
assert.match(order.message, /Flor individual a tu elección — Por cotizar/)
assert.match(order.message, /Rosas & tulipanes/)
assert.equal(orderSummary(cartLines(catalogProducts, { 'broche-loto-rosa': 3 }), '').label, '₡9.000')
assert.equal(orderSummary(cartLines(catalogProducts, { 'flor-individual': 1 }), '').label, 'Por cotizar')
assert.equal(costaRicaDate(new Date('2027-02-15T05:59:59Z')), '2027-02-14')
assert.equal(costaRicaDate(new Date('2027-02-15T06:00:00Z')), '2027-02-15')
const datesFrom = day => upcomingOccasions(day).map(item => item.date)
assert.deepEqual(datesFrom('2026-12-14'), ['2027-01-01', '2027-02-14', '2027-03-08'])
assert.deepEqual(datesFrom('2027-02-14'), ['2027-02-14', '2027-03-08', '2027-03-21'])
assert.deepEqual(datesFrom('2027-02-15'), ['2027-03-08', '2027-03-21', '2027-04-23'])
assert.deepEqual(datesFrom('2027-12-25'), ['2027-12-25'])
assert.deepEqual(datesFrom('2027-12-26'), [])
for (const item of occasions) {
  const date = new Date(item.date + 'T00:00:00Z')
  const day = offset => new Date(date.getTime() + 86400000 * offset).toISOString().slice(0,10).replaceAll('-', '')
  for (const offset of [0, -7]) {
    const url = new URL(googleCalendarUrl(item, offset === -7))
    assert.equal(url.origin, 'https://calendar.google.com')
    assert.equal(url.searchParams.get('dates'), day(offset) + '/' + day(offset + 1))
    assert.ok(url.searchParams.get('text').includes(item.title))
  }
}

const records = []
const env = { SHOP_EVENTS: { writeDataPoint: row => records.push(row) } }
async function post(item, path = '/galeria', section = 'visor') {
  const body = JSON.stringify({ event: 'click_whatsapp', path, section, item, channel: 'instagram' })
  const request = new Request('https://example.test/api/shop', { method:'POST', body, headers: {
    'Content-Length': String(body.length), 'Content-Type': 'application/json', Origin: 'https://example.test',
  } })
  return (await onRequestPost({ request, env })).status
}
assert.equal(await post('post23'), 204)
assert.equal(await post('post25'), 204)
assert.equal(await post('post26'), 204)
assert.equal(await post('unrecognized'), 400)
assert.equal(await post('', '/catalogo', 'carrito'), 204)
assert.equal(records.length, 4)
console.log('OK: ' + urls.length + ' rutas, ' + images.length + ' fotos y miniaturas, ofertas, enlaces, SEO y eventos.')
