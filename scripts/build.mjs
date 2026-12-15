import { build } from 'vite'
import { rm } from 'node:fs/promises'

import { costaRicaDate } from '../src/data/calendar.ts'
import { galleryEdition } from './gallery-edition.mjs'

const preview = process.argv.includes('--review')
const { showElephants, showRoses } = galleryEdition(preview)
process.env.VITE_BUILD_DATE = costaRicaDate()
process.env.VITE_SHOW_ELEPHANTS = String(showElephants)
process.env.VITE_SHOW_ROSES = String(showRoses)
if (preview) console.log('Revisión local con fotos anticipadas. No publicar este dist.')
await build()
const hidden = [...(showElephants ? [] : ['post25']), ...(showRoses ? [] : ['post24', 'post26'])]
for (const id of hidden) {
  for (const dir of ['gallery', 'gallery-thumbs']) {
    await rm('dist/' + dir + '/' + id, { recursive: true, force: true })
  }
}
await rm('dist/videos/hero.mp4', { force: true })
await import('./prerender.mjs')
