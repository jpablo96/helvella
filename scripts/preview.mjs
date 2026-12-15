// Static preview with clean URLs, like the production host. Only serve files under dist.
import { createServer } from 'node:http'
import { createReadStream, existsSync } from 'node:fs'
import { extname, resolve, sep } from 'node:path'

const root = resolve('dist')
const types = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript',
  '.jpg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp', '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2', '.webm': 'video/webm', '.xml': 'application/xml', '.txt': 'text/plain', '.mp4': 'video/mp4',
}
const port = Number(process.env.PORT ?? 4173)
createServer((request, response) => {
  let route
  try {
    route = decodeURIComponent(new URL(request.url, 'http://localhost').pathname)
  } catch {
    return response.writeHead(400).end()
  }
  const clean = route === '/' ? '/index' : route.replace(/\/$/, '')
  const target = resolve(root, '.' + clean + (extname(clean) ? '' : '.html'))
  const found = target.startsWith(root + sep) && types[extname(target)] && existsSync(target)
  const file = found ? target : resolve(root, '404.html')
  response.writeHead(found ? 200 : 404, { 'Content-Type': types[extname(file)], 'Cache-Control': 'no-store' })
  createReadStream(file).on('error', () => response.destroy()).pipe(response)
}).listen(port, '127.0.0.1', () => console.log('http://127.0.0.1:' + port + '/'))
