import { randomUUID } from 'node:crypto'
import { extractText } from 'unpdf'

export const maxProfileCvBytes = 3 * 1024 * 1024

export class ProfileError extends Error {
  constructor(status, message) { super(message); this.status = status }
}
const fail = (status, message) => { throw new ProfileError(status, message) }
const profileKey = (accountId) => 'candidate-profile:' + accountId

function cleanText(value, field, max, required = false) {
  if (typeof value !== 'string') fail(400, `${field} không hợp lệ.`)
  const text = value.trim()
  if ((required && !text) || text.length > max) fail(400, `${field} cần từ ${required ? '1' : '0'} đến ${max} ký tự.`)
  return text
}

function cleanPhone(value) {
  const phone = cleanText(value ?? '', 'Số điện thoại', 30)
  if (phone && !/^[+()\d.\s-]{6,30}$/.test(phone)) fail(400, 'Số điện thoại chỉ được chứa số và ký tự + ( ) . -')
  return phone
}

function safeFileName(value) {
  return value.replace(/[\u0000-\u001f\u007f/\\]/g, '_').slice(-160) || 'cv.pdf'
}

export async function getPersonalProfile(store, account) {
  const candidate = account.role === 'candidate' ? await store.get(profileKey(account.id)) : null
  return {
    id: account.id, name: account.name, email: account.email, role: account.role,
    phone: account.phone ?? '',
    positionTitle: account.role === 'recruiter' ? account.positionTitle ?? '' : '',
    location: account.role === 'candidate' ? account.location ?? '' : '',
    desiredTitle: account.role === 'candidate' ? account.desiredTitle ?? '' : '',
    recommendationsEnabled: account.role === 'candidate' && account.recommendationsEnabled === true,
    cv: candidate?.resume ? { fileName: candidate.resume.fileName, uploadedAt: candidate.resume.uploadedAt } : null,
  }
}

export async function updatePersonalProfile(store, data, account) {
  const name = cleanText(data.name, 'Họ và tên', 90, true)
  const phone = cleanPhone(data.phone)
  let next = { ...account, name, phone }
  if (account.role === 'recruiter') {
    next.positionTitle = cleanText(data.positionTitle ?? '', 'Chức danh HR', 100)
  } else {
    next.location = cleanText(data.location ?? '', 'Địa điểm mong muốn', 120)
    next.desiredTitle = cleanText(data.desiredTitle ?? '', 'Vị trí mong muốn', 100)
    if (typeof data.recommendationsEnabled !== 'boolean') fail(400, 'Thiết lập gợi ý việc làm không hợp lệ.')
    const candidate = await store.get(profileKey(account.id))
    if (data.recommendationsEnabled && !candidate?.resume) fail(409, 'Tải CV lên trước khi bật gợi ý việc làm.')
    next.recommendationsEnabled = data.recommendationsEnabled
  }
  if (!await store.update('user:' + account.email, next, account)) {
    fail(409, 'Hồ sơ vừa được cập nhật ở nơi khác. Tải lại trang rồi thử lại.')
  }
  return getPersonalProfile(store, next)
}

export async function saveCandidateCv(store, request, account) {
  if (!request.headers.get('content-type')?.toLowerCase().startsWith('multipart/form-data;')) {
    fail(415, 'Tải CV bằng tệp PDF.')
  }
  let form
  try { form = await request.formData() } catch { fail(400, 'Không thể đọc tệp CV.') }
  const file = form.get('cv')
  if (!(file instanceof File) || !file.name.toLowerCase().endsWith('.pdf') || !file.size) fail(400, 'Chọn một tệp PDF có nội dung.')
  if (file.size > maxProfileCvBytes) fail(413, 'CV PDF tối đa 3 MB.')
  const bytes = Buffer.from(await file.arrayBuffer())
  if (bytes.subarray(0, 5).toString('ascii') !== '%PDF-') fail(400, 'Nội dung tệp không đúng định dạng PDF.')

  const key = profileKey(account.id)
  const current = await store.get(key)
  const fileKey = account.id + '-' + randomUUID() + '.pdf'
  const resume = { fileKey, fileName: safeFileName(file.name), uploadedAt: new Date().toISOString() }
  const next = { ...(current ?? {}), accountId: account.id, resume, updatedAt: new Date().toISOString() }
  await store.putFile(fileKey, bytes)
  let saved = false
  try {
    saved = current ? await store.update(key, next, current) : await store.create(key, next, { scope: 'candidate-profiles' })
    if (!saved) fail(409, 'CV vừa được cập nhật. Tải lại trang rồi thử lại.')
  } catch (error) {
    await store.removeFile(fileKey).catch(() => {})
    throw error
  }
  if (current?.resume?.fileKey) await store.removeFile(current.resume.fileKey).catch(() => {})
  return { fileName: resume.fileName, uploadedAt: resume.uploadedAt }
}

export async function readCandidateCv(store, account) {
  const profile = await store.get(profileKey(account.id))
  if (!profile?.resume?.fileKey) fail(404, 'Chưa có CV trong hồ sơ cá nhân.')
  const file = await store.getFile(profile.resume.fileKey)
  const filename = encodeURIComponent(profile.resume.fileName).replace(/['()]/g, (character) => '%' + character.charCodeAt(0).toString(16))
  return new Response(file.bytes, { headers: {
    'Cache-Control': 'no-store', 'Content-Type': 'application/pdf', 'Content-Length': String(file.size),
    'Content-Disposition': `attachment; filename="cv.pdf"; filename*=UTF-8''${filename}`,
  } })
}

function normalize(text) {
  return text.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase().replaceAll('đ', 'd')
}

const stopWords = new Set(('and the for with from into that this have will your our their you are was has but not use using ' +
  'cua va cho voi trong tren duoi mot cac nhung cac la co duoc theo tai ve den can uu tien yeu cau cong ty vi tri cong viec').split(' '))

function tokens(text) {
  return new Set((normalize(text).match(/[\p{L}\p{N}+#.]+/gu) ?? [])
    .filter((token) => token.length > 1 && !stopWords.has(token)))
}

function recommendationFor(job, resumeTerms, desiredTerms) {
  const titleTerms = tokens(`${job.title} ${job.department}`)
  const publicTerms = tokens([
    job.title, job.department, job.location, job.summary, ...(job.responsibilities ?? []),
    ...(job.requirements ?? []), ...(job.benefits ?? []), job.workMode, job.employmentType,
  ].filter(Boolean).join(' '))
  const titleHits = [...titleTerms].filter((term) => resumeTerms.has(term))
  const publicHits = [...publicTerms].filter((term) => resumeTerms.has(term))
  const desiredHits = [...desiredTerms].filter((term) => titleTerms.has(term))
  const titleCoverage = titleTerms.size ? titleHits.length / titleTerms.size : 0
  const publicCoverage = publicTerms.size ? publicHits.length / publicTerms.size : 0
  const desiredCoverage = desiredTerms.size ? desiredHits.length / desiredTerms.size : 0
  const score = Math.round(100 * (desiredTerms.size ? titleCoverage * 0.55 + publicCoverage * 0.3 + desiredCoverage * 0.15 : titleCoverage * 0.65 + publicCoverage * 0.35))
  return { job, score, matchedTerms: publicHits.slice(0, 5) }
}

export async function recommendJobs(store, account) {
  if (account.role !== 'candidate' || account.recommendationsEnabled !== true) fail(403, 'Gợi ý việc làm đang tắt trong hồ sơ cá nhân.')
  const profile = await store.get(profileKey(account.id))
  if (!profile?.resume?.fileKey) fail(409, 'Tải CV lên trước khi bật gợi ý việc làm.')
  let resumeText
  try {
    const file = await store.getFile(profile.resume.fileKey)
    const result = await extractText(new Uint8Array(file.bytes), { mergePages: true })
    resumeText = Array.isArray(result.text) ? result.text.join(' ') : result.text
  } catch {
    fail(422, 'Không đọc được nội dung CV. Hãy tải bản PDF có thể chọn và sao chép văn bản.')
  }
  const resumeTerms = tokens(resumeText)
  if (resumeTerms.size < 3) fail(422, 'CV chưa có đủ văn bản để gợi ý việc làm.')
  const desiredTerms = tokens(account.desiredTitle ?? '')
  const jobs = await store.list('jobs')
  return jobs.map((job) => {
    const publicJob = {
      id: job.id, title: job.title, department: job.department, location: job.location,
      summary: job.summary, responsibilities: job.responsibilities ?? [], company: job.company,
      workMode: job.workMode, employmentType: job.employmentType, salary: job.salary,
      schedule: job.schedule, address: job.address, requirements: job.requirements ?? [],
      benefits: job.benefits ?? [], experience: job.experience,
    }
    return recommendationFor(publicJob, resumeTerms, desiredTerms)
  }).filter(({ score }) => score > 0).sort((a, b) => b.score - a.score).slice(0, 8)
}
