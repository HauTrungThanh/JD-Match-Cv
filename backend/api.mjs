import { createHash, randomBytes, randomUUID, scrypt as deriveKey, timingSafeEqual } from 'node:crypto'
import { promisify } from 'node:util'
import { starterJobs } from './fixtures.mjs'
import { reviewPdf } from './matching/score.mjs'

export const maxPdfBytes = 3 * 1024 * 1024
export const maxBodyBytes = maxPdfBytes + 32 * 1024
const sessionAge = 24 * 60 * 60
const statuses = ['Đã nộp', 'Đang xem xét', 'Mời phỏng vấn', 'Đã kết thúc']
const scrypt = promisify(deriveKey)
const now = () => Math.floor(Date.now() / 1000)
const hash = (value) => createHash('sha256').update(value).digest('hex')

class ApiError extends Error {
  constructor(status, message) {
    super(message)
    this.status = status
  }
}

const fail = (status, text) => { throw new ApiError(status, text) }

function requiredText(value, field, max) {
  const text = typeof value === 'string' ? value.trim() : ''
  if (!text || text.length > max) fail(400, `${field} phải có từ 1 đến ${max} ký tự.`)
  return text
}

function emailAddress(value) {
  const email = requiredText(value, 'Email', 254).toLowerCase()
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) fail(400, 'Email không hợp lệ.')
  return email
}

function passwordText(value, min) {
  if (typeof value !== 'string' || value.length < min || value.length > 128) {
    fail(400, `Mật khẩu phải có từ ${min} đến 128 ký tự.`)
  }
  return value
}

async function passwordHash(password, salt) {
  return Buffer.from(await scrypt(password, salt, 64)).toString('hex')
}

function publicAccount({ id, name, email, role }) {
  return { id, name, email, role }
}

function publicJob({ id, title, department, location, summary, responsibilities }) {
  return { id, title, department, location, summary, responsibilities }
}

function privateJob(job) {
  return { ...publicJob(job), criteria: job.criteria }
}

function publicApplication({ id, jobId, candidateId, candidateName, fileName, submittedAt, status }) {
  return { id, jobId, candidateId, candidateName, fileName, submittedAt, status }
}

function privateApplication(application) {
  return { ...publicApplication(application), hasCv: true, ...application.review }
}

function json(value, status = 200, headers = {}) {
  return Response.json(value, { status, headers: { 'Cache-Control': 'no-store', ...headers } })
}

async function jsonBody(request) {
  if (!request.headers.get('content-type')?.toLowerCase().startsWith('application/json')) {
    fail(415, 'Yêu cầu này cần dữ liệu JSON.')
  }
  const text = await request.text()
  if (text.length > 24_000) fail(413, 'Dữ liệu biểu mẫu quá lớn.')
  let data
  try { data = JSON.parse(text) } catch { fail(400, 'Dữ liệu JSON không hợp lệ.') }
  if (!data || typeof data !== 'object' || Array.isArray(data)) fail(400, 'Dữ liệu biểu mẫu không hợp lệ.')
  return data
}

function cookieKey(url) {
  return url.protocol === 'https:' ? '__Host-jdm_session' : 'jdm_session'
}

function sessionToken(request, url) {
  const key = cookieKey(url) + '='
  const cookie = (request.headers.get('cookie') ?? '').split(';').map((part) => part.trim())
  const value = cookie.find((part) => part.startsWith(key))?.slice(key.length)
  return value && /^[a-f0-9]{64}$/.test(value) ? value : null
}

function cookie(url, token, maxAge) {
  const secure = url.protocol === 'https:' ? '; Secure' : ''
  return `${cookieKey(url)}=${token}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${maxAge}${secure}`
}

async function sessionAccount(store, request, url) {
  const token = sessionToken(request, url)
  if (!token) return null
  const session = await store.get('session:' + hash(token))
  if (!session || session.expiresAt <= now()) return null
  const account = await store.get('user:' + session.email)
  return account?.id === session.accountId ? account : null
}

async function openSession(store, account, request, url, status = 200) {
  const prior = sessionToken(request, url)
  if (prior) await store.remove('session:' + hash(prior))
  const token = randomBytes(32).toString('hex')
  const expiresAt = now() + sessionAge
  await store.create('session:' + hash(token), {
    email: account.email, accountId: account.id, expiresAt,
  }, { expires: expiresAt })
  return json(publicAccount(account), status, { 'Set-Cookie': cookie(url, token, sessionAge) })
}

async function throttle(store, type, identifier, max) {
  const windowSeconds = 15 * 60
  const expiresAt = (Math.floor(now() / windowSeconds) + 1) * windowSeconds
  const key = 'rate:' + hash(`${type}:${expiresAt}:${identifier}`)
  if (await store.bump(key, expiresAt) > max) fail(429, 'Bạn đã gửi quá nhiều yêu cầu. Vui lòng thử lại sau.')
}

async function addAccount(store, { email, name, password, role }) {
  const salt = randomBytes(16).toString('hex')
  const account = { id: randomUUID(), name, email, role, salt, verifier: await passwordHash(password, salt) }
  return await store.create('user:' + email, account) ? account : null
}

export async function bootstrapAdmin(store, { email, password, seed = false }) {
  const address = emailAddress(email)
  let account = await store.get('user:' + address)
  if (!account) {
    account = await addAccount(store, {
      email: address, name: 'Quản trị tuyển dụng', password: passwordText(password, 12), role: 'recruiter',
    }) ?? await store.get('user:' + address)
  }
  if (account?.role !== 'recruiter') throw new Error('Địa chỉ quản trị trùng với tài khoản ứng viên.')
  if (seed) await Promise.all(starterJobs.map((job) => store.create(
    'job:' + job.id, { ...job, ownerId: account.id, publishedAt: new Date().toISOString() }, { scope: 'jobs' },
  )))
}

function readJob(data, account) {
  if (!Array.isArray(data.responsibilities) || data.responsibilities.length < 1 || data.responsibilities.length > 12) {
    fail(400, 'Thêm từ 1 đến 12 nhiệm vụ công khai.')
  }
  if (!Array.isArray(data.criteria) || data.criteria.length < 1 || data.criteria.length > 15) {
    fail(400, 'Thêm từ 1 đến 15 tiêu chí nội bộ.')
  }
  const criteria = data.criteria.map((criterion) => {
    if (!criterion || !Number.isInteger(criterion.weight) || criterion.weight < 1 || criterion.weight > 100 ||
        typeof criterion.required !== 'boolean') fail(400, 'Mỗi tiêu chí cần một trọng số nguyên từ 1 đến 100.')
    return {
      id: randomUUID(), label: requiredText(criterion.label, 'Tên tiêu chí', 80),
      weight: criterion.weight, required: criterion.required,
    }
  })
  if (new Set(criteria.map((item) => item.label.toLowerCase())).size !== criteria.length) fail(400, 'Tên tiêu chí bị trùng.')
  if (criteria.reduce((sum, item) => sum + item.weight, 0) !== 100) fail(400, 'Tổng trọng số phải bằng 100.')
  return {
    id: randomUUID(), ownerId: account.id,
    title: requiredText(data.title, 'Vị trí', 100),
    department: requiredText(data.department, 'Bộ phận', 100),
    location: requiredText(data.location, 'Địa điểm hoặc hình thức làm việc', 120),
    summary: requiredText(data.summary, 'Mô tả công việc', 2500),
    responsibilities: data.responsibilities.map((line) => requiredText(line, 'Nhiệm vụ', 350)),
    criteria, publishedAt: new Date().toISOString(),
  }
}

async function ownedJob(store, id, owner) {
  const job = await store.get('job:' + id)
  if (!job || job.ownerId !== owner.id) fail(404, 'Không tìm thấy tin tuyển dụng.')
  return job
}

async function ownedApplication(store, id, owner) {
  const application = await store.get('application:' + id)
  if (!application) fail(404, 'Không tìm thấy hồ sơ.')
  await ownedJob(store, application.jobId, owner)
  return application
}

function newest(items, field) {
  return items.sort((first, second) => second[field].localeCompare(first[field]))
}

async function createApplication(store, request, account) {
  if (!request.headers.get('content-type')?.toLowerCase().startsWith('multipart/form-data;')) {
    fail(415, 'Nộp hồ sơ bằng tệp PDF.')
  }
  let form
  try { form = await request.formData() } catch { fail(400, 'Không thể đọc biểu mẫu nộp hồ sơ.') }
  const jobId = requiredText(form.get('jobId'), 'Mã tin tuyển dụng', 80)
  const job = await store.get('job:' + jobId)
  if (!job) fail(404, 'Không tìm thấy tin tuyển dụng.')
  const id = hash(account.id + '/' + jobId)
  const recordKey = 'application:' + id
  if (await store.get(recordKey)) fail(409, 'Bạn đã nộp hồ sơ cho vị trí này.')

  const pdf = form.get('cv')
  if (!(pdf instanceof File) || !pdf.name.toLowerCase().endsWith('.pdf') || !pdf.size) fail(400, 'Chọn một tệp PDF.')
  if (pdf.size > maxPdfBytes) fail(413, 'CV PDF tối đa 3 MB.')
  const bytes = Buffer.from(await pdf.arrayBuffer())
  if (bytes.subarray(0, 5).toString('ascii') !== '%PDF-') fail(400, 'Nội dung tệp không đúng định dạng PDF.')
  const fileKey = randomUUID() + '.pdf'
  const application = {
    id, jobId, candidateId: account.id, candidateName: account.name,
    fileName: pdf.name.replace(/[\u0000-\u001f\u007f/\\]/g, '_').slice(-160),
    fileKey, submittedAt: new Date().toISOString(), status: statuses[0],
    review: await reviewPdf(bytes, job.criteria),
  }
  try {
    await store.putFile(fileKey, bytes)
    if (!await store.create(recordKey, application, { scope: 'job:' + jobId, secondary: 'candidate:' + account.id })) {
      fail(409, 'Bạn đã nộp hồ sơ cho vị trí này.')
    }
  } catch (error) {
    const saved = await store.get(recordKey).catch(() => undefined)
    if (saved?.fileKey === fileKey) return json(publicApplication(saved), 201)
    if (saved !== undefined) await store.removeFile(fileKey).catch(() => {})
    throw error
  }
  return json(publicApplication(application), 201)
}

export function createApi(store) {
  return async function handle(request, requester = 'local') {
    try {
      const url = new URL(request.url)
      const path = url.pathname
      const method = request.method
      if (!['GET', 'POST', 'PATCH'].includes(method)) fail(405, 'Phương thức không được hỗ trợ.')
      if (method !== 'GET' && request.headers.get('origin') !== url.origin) fail(403, 'Yêu cầu phải đến từ trang JD Match CV.')

      if (method === 'GET' && path === '/api/jobs') return json(newest(await store.list('jobs'), 'publishedAt').map(publicJob))
      if (method === 'GET' && path === '/api/session') {
        const account = await sessionAccount(store, request, url)
        return json(account ? publicAccount(account) : null)
      }
      if (method === 'POST' && path === '/api/auth/register') {
        await throttle(store, 'register', requester, 12)
        const data = await jsonBody(request)
        if (data.role && data.role !== 'candidate') fail(403, 'Đăng ký công khai chỉ dành cho ứng viên.')
        const email = emailAddress(data.email)
        const name = requiredText(data.name, 'Họ và tên', 90)
        const password = passwordText(data.password, 8)
        const account = await addAccount(store, { email, name, password, role: 'candidate' })
        if (!account) fail(409, 'Không thể tạo tài khoản với email này.')
        return openSession(store, account, request, url, 201)
      }
      if (method === 'POST' && path === '/api/auth/login') {
        await throttle(store, 'login-ip', requester, 30)
        const data = await jsonBody(request)
        const email = emailAddress(data.email)
        const password = passwordText(data.password, 1)
        await throttle(store, 'login-email', email, 10)
        const account = await store.get('user:' + email)
        const candidateHash = await passwordHash(password, account?.salt ?? '00000000000000000000000000000000')
        if (!timingSafeEqual(Buffer.from(candidateHash, 'hex'), Buffer.from(account?.verifier ?? '0'.repeat(128), 'hex')) || !account) {
          fail(401, 'Email hoặc mật khẩu chưa đúng.')
        }
        return openSession(store, account, request, url)
      }
      if (method === 'POST' && path === '/api/auth/logout') {
        const token = sessionToken(request, url)
        if (token) await store.remove('session:' + hash(token))
        return json(null, 200, { 'Set-Cookie': cookie(url, '', 0) })
      }
      if (path === '/api/applications' || path.startsWith('/api/admin/')) {
        const account = await sessionAccount(store, request, url)
        if (!account) fail(401, 'Vui lòng đăng nhập để tiếp tục.')
        if (path === '/api/applications') {
          if (account.role !== 'candidate') fail(403, 'Trang này dành cho ứng viên.')
          if (method === 'GET') return json(newest(await store.list('candidate:' + account.id, 'secondary'), 'submittedAt').map(publicApplication))
          if (method === 'POST') {
            await throttle(store, 'apply', account.id, 12)
            return await createApplication(store, request, account)
          }
        } else {
          if (account.role !== 'recruiter') fail(403, 'Bạn không có quyền quản lý tuyển dụng.')
          if (path === '/api/admin/jobs' && method === 'GET') {
            return json(newest(await store.list('jobs'), 'publishedAt').filter((job) => job.ownerId === account.id).map(privateJob))
          }
          if (path === '/api/admin/jobs' && method === 'POST') {
            const job = readJob(await jsonBody(request), account)
            await store.create('job:' + job.id, job, { scope: 'jobs' })
            return json(privateJob(job), 201)
          }
          const applications = /^\/api\/admin\/jobs\/([a-z0-9-]+)\/applications$/.exec(path)
          if (applications && method === 'GET') {
            const job = await ownedJob(store, applications[1], account)
            return json(newest(await store.list('job:' + job.id), 'submittedAt').map(privateApplication))
          }
          const detail = /^\/api\/admin\/applications\/([a-f0-9]{64})(\/cv)?$/.exec(path)
          if (detail && method === 'PATCH' && !detail[2]) {
            const application = await ownedApplication(store, detail[1], account)
            const { status } = await jsonBody(request)
            if (!statuses.includes(status)) fail(400, 'Trạng thái không hợp lệ.')
            const next = { ...application, status }
            if (!await store.update('application:' + application.id, next)) fail(404, 'Không tìm thấy hồ sơ.')
            return json(privateApplication(next))
          }
          if (detail && method === 'GET' && detail[2]) {
            const application = await ownedApplication(store, detail[1], account)
            const file = await store.getFile(application.fileKey)
            return new Response(file.bytes, { headers: {
              'Cache-Control': 'no-store', 'Content-Type': 'application/pdf',
              'Content-Length': String(file.size),
              'Content-Disposition': "attachment; filename=cv.pdf; filename*=UTF-8''" +
                encodeURIComponent(application.fileName).replace(/['()]/g, (character) => '%' + character.charCodeAt(0).toString(16)),
            } })
          }
        }
      }
      return json({ error: 'Không tìm thấy chức năng này.' }, 404)
    } catch (error) {
      if (error instanceof ApiError) return json({ error: error.message }, error.status)
      console.error('JD Match API:', error?.name ?? 'InternalError')
      return json({ error: 'Có lỗi xảy ra. Vui lòng thử lại.' }, 500)
    }
  }
}
