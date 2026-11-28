import { createServer } from 'node:http'
import { randomBytes } from 'node:crypto'
import { readFile, writeFile } from 'node:fs/promises'
import { join, resolve } from 'node:path'
import { parseArgs } from 'node:util'
import { createApi, bootstrapAdmin, maxBodyBytes } from './api.mjs'
import { openLocalStore } from './storage/local-store.mjs'
import { createWebHandler } from './web.mjs'

const { values } = parseArgs({ options: { port: { type: 'string' }, data: { type: 'string' } } })
const port = Number(values.port ?? process.env.PORT ?? 4174)
const directory = resolve(values.data ?? '.local')
const store = await openLocalStore(directory)

async function localAdmin() {
  if (process.env.JD_ADMIN_EMAIL || process.env.JD_ADMIN_PASSWORD) {
    if (!process.env.JD_ADMIN_EMAIL || !process.env.JD_ADMIN_PASSWORD) throw new Error('Cần cấu hình cả email và mật khẩu HR.')
    return { email: process.env.JD_ADMIN_EMAIL, password: process.env.JD_ADMIN_PASSWORD }
  }
  const path = join(directory, 'admin-access.txt')
  try {
    const [email, password] = (await readFile(path, 'utf8')).trim().split(/\r?\n/)
    return { email, password }
  } catch (error) {
    if (error.code !== 'ENOENT') throw error
    const email = 'hr@jdmatch.local'
    const password = randomBytes(24).toString('base64url')
    try { await writeFile(path, `${email}\n${password}\n`, { mode: 0o600, flag: 'wx' }) } catch (failure) {
      if (failure.code === 'EEXIST') return localAdmin()
      throw failure
    }
    return { email, password }
  }
}

await bootstrapAdmin(store, { ...await localAdmin(), seed: true })
const app = createWebHandler(createApi(store))
const hosts = new Set([`127.0.0.1:${port}`, `localhost:${port}`])
const server = createServer(async (incoming, outgoing) => {
  function fail(status, error) {
    outgoing.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', Connection: 'close' })
    outgoing.end(JSON.stringify({ error }))
  }
  if (!hosts.has(incoming.headers.host) || !incoming.url?.startsWith('/') || incoming.url.startsWith('//') || incoming.url.includes('\\')) {
    fail(400, 'Địa chỉ yêu cầu không hợp lệ.')
    return
  }
  if (Number(incoming.headers['content-length']) > maxBodyBytes) {
    fail(413, 'Dữ liệu gửi lên quá lớn.')
    return
  }
  try {
    const chunks = []
    let size = 0
    if (incoming.method !== 'GET' && incoming.method !== 'HEAD') {
      for await (const chunk of incoming.iterator({ destroyOnReturn: false })) {
        size += chunk.length
        if (size > maxBodyBytes) {
          fail(413, 'Dữ liệu gửi lên quá lớn.')
          return
        }
        chunks.push(chunk)
      }
    }
    const url = `http://${incoming.headers.host}${incoming.url}`
    const request = new Request(url, {
      method: incoming.method, headers: incoming.headers,
      body: chunks.length ? Buffer.concat(chunks) : undefined,
    })
    const response = await app(request, incoming.socket.remoteAddress)
    outgoing.writeHead(response.status, Object.fromEntries(response.headers))
    outgoing.end(response.body ? Buffer.from(await response.arrayBuffer()) : undefined)
  } catch (error) {
    console.error('JD Match local:', error?.name ?? 'InternalError')
    if (!outgoing.headersSent) fail(500, 'Có lỗi xảy ra. Vui lòng thử lại.')
    else outgoing.end()
  }
})
server.requestTimeout = 30_000
server.listen(port, '127.0.0.1', () => console.log(`JD Match CV · http://127.0.0.1:${port}/`))
for (const signal of ['SIGINT', 'SIGTERM']) process.on(signal, () => server.close(() => store.close()))
