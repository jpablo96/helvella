import { build } from 'vite'
import { rm } from 'node:fs/promises'

import { costaRicaDate } from '../src/data/calendar.ts'

process.env.VITE_BUILD_DATE = costaRicaDate()
await build()
await rm('dist/videos/hero.mp4', { force: true })
await import('./prerender.mjs')
