import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Static HTML per page, sitemap.xml and robots.txt are generated after the build
// by scripts/prerender.mjs (see the "build" script in package.json).
// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  define: {
    'import.meta.env.VITE_SHOW_ELEPHANTS': JSON.stringify(process.env.VITE_SHOW_ELEPHANTS ?? 'true'),
    'import.meta.env.VITE_SHOW_ROSES': JSON.stringify(process.env.VITE_SHOW_ROSES ?? 'true'),
  },
})
