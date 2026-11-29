import { readFile } from 'node:fs/promises'
import { extname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const dist = fileURLToPath(new URL('../dist/', import.meta.url))
const media = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.svg': 'image/svg+xml',
  '.webp': 'image/webp', '.avif': 'image/avif', '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg', '.png': 'image/png', '.woff2': 'font/woff2',
}

const security = {
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'no-referrer',
  'X-Frame-Options': 'DENY',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
  'Content-Security-Policy': "default-src 'self'; base-uri 'none'; object-src 'none'; frame-ancestors 'none'; form-action 'self'; img-src 'self' data: blob:; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com",
}

async function serve(path, method) {
  if (method !== 'GET' && method !== 'HEAD') return new Response('Method not allowed', { status: 405 })
  const file = path === '/' ? 'index.html' :
    /^(?:\/(?:assets|images)\/[\w.-]+|\/favicon\.svg)$/.test(path) ? path.slice(1) : ''
  const contentType = media[extname(file)]
  if (!file || !contentType) return new Response('Not found', { status: 404 })
  try {
    const data = await readFile(join(dist, file))
    return new Response(method === 'HEAD' ? null : data, { headers: {
      'Content-Type': contentType, 'Content-Length': String(data.length),
      'Cache-Control': file.startsWith('assets/') ? 'public, max-age=31536000, immutable' : 'no-cache',
    } })
  } catch {
    return new Response('Not found', { status: 404 })
  }
}

export function createWebHandler(api) {
  return async (request, requester) => {
    const { pathname, protocol } = new URL(request.url)
    const response = pathname.startsWith('/api/') ? await api(request, requester) : await serve(pathname, request.method)
    const headers = new Headers(response.headers)
    for (const [key, value] of Object.entries(security)) headers.set(key, value)
    if (protocol === 'https:') headers.set('Strict-Transport-Security', 'max-age=31536000')
    return new Response(response.body, { status: response.status, headers })
  }
}
