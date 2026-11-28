import assert from 'node:assert/strict'
import { mkdtemp, realpath, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { test } from 'node:test'
import { bootstrapAdmin, createApi } from '../api.mjs'
import { openLocalStore } from '../storage/local-store.mjs'

const origin = 'http://127.0.0.1:4174'
const testPassword = 'Test-only-password-32!'

function cvPdf() {
  const content = 'BT /F1 12 Tf 72 700 Td (Built REST API services in Python and PostgreSQL.) Tj ET'
  const objects = [
    '<< /Type /Catalog /Pages 2 0 R >>',
    '<< /Type /Pages /Count 1 /Kids [3 0 R] >>',
    '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 5 0 R >> >> /Contents 4 0 R >>',
    `<< /Length ${content.length} >>\nstream\n${content}\nendstream`,
    '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>',
  ]
  let pdf = '%PDF-1.4\n'
  const offsets = objects.map((body, index) => {
    const offset = pdf.length
    pdf += `${index + 1} 0 obj\n${body}\nendobj\n`
    return offset
  })
  const xref = pdf.length
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`
  pdf += offsets.map((offset) => String(offset).padStart(10, '0') + ' 00000 n \n').join('')
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`
  return new File([pdf], 'test-cv.pdf', { type: 'application/pdf' })
}

test('guest browse, candidate submission, and admin ownership against the actual API', async () => {
  const parent = await realpath(tmpdir())
  const directory = await mkdtemp(join(parent, 'jd-match-api-'))
  const store = await openLocalStore(directory)
  const api = createApi(store)
  async function request(path, { method = 'GET', data, form, session, requestOrigin = origin } = {}) {
    const headers = new Headers()
    if (method !== 'GET') headers.set('Origin', requestOrigin)
    if (session) headers.set('Cookie', session)
    if (data) headers.set('Content-Type', 'application/json')
    return api(new Request(origin + path, { method, headers, body: form ?? (data ? JSON.stringify(data) : undefined) }))
  }
  function sessionFrom(response) {
    const header = response.headers.get('set-cookie')
    assert.match(header, /HttpOnly; SameSite=Lax/)
    return header.split(';')[0]
  }
  async function signIn(email) {
    const response = await request('/api/auth/login', { method: 'POST', data: { email, password: testPassword } })
    assert.equal(response.status, 200)
    return sessionFrom(response)
  }
  try {
    await bootstrapAdmin(store, { email: 'admin@example.com', password: testPassword, seed: true })
    await bootstrapAdmin(store, { email: 'other-admin@example.com', password: testPassword })
    const publicJobs = await (await request('/api/jobs')).json()
    assert.equal(publicJobs.length, 2)
    assert.deepEqual(Object.keys(publicJobs[0]), ['id', 'title', 'department', 'location', 'summary', 'responsibilities'])
    assert.equal((await request('/api/admin/jobs')).status, 401)
    assert.equal((await request('/api/applications', { method: 'POST' })).status, 401)
    assert.equal((await request('/api/auth/register', { method: 'POST', data: { role: 'recruiter' } })).status, 403)

    const signUp = await request('/api/auth/register', {
      method: 'POST', data: { name: 'Ứng viên thử', email: 'candidate@example.com', password: testPassword },
    })
    assert.equal(signUp.status, 201)
    const candidate = sessionFrom(signUp)
    assert.equal((await request('/api/admin/jobs', { session: candidate })).status, 403)
    assert.equal((await request('/api/admin/jobs', { method: 'POST', session: candidate })).status, 403)

    const administrator = await signIn('admin@example.com')
    const outsider = await signIn('other-admin@example.com')
    const data = {
      title: 'Kiểm thử JD', department: 'Engineering', location: 'Remote',
      summary: 'Triển khai dịch vụ cho khách hàng.', responsibilities: ['Duy trì dịch vụ'],
      criteria: [{ label: 'Python', weight: 100, required: true }],
    }
    assert.equal((await request('/api/admin/jobs', { method: 'POST', data, session: administrator, requestOrigin: 'https://elsewhere.example' })).status, 403)
    const posted = await request('/api/admin/jobs', { method: 'POST', data, session: administrator })
    assert.equal(posted.status, 201)
    const job = await posted.json()
    assert.equal(job.criteria[0].weight, 100)
    const published = (await (await request('/api/jobs')).json()).find((item) => item.id === job.id)
    assert.equal(published.title, data.title)
    assert.equal(published.criteria, undefined)
    assert.equal((await request(`/api/admin/jobs/${job.id}/applications`, { session: outsider })).status, 404)

    function form() {
      const payload = new FormData()
      payload.set('jobId', job.id)
      payload.set('cv', cvPdf())
      return payload
    }
    const applied = await request('/api/applications', { method: 'POST', session: candidate, form: form() })
    assert.equal(applied.status, 201)
    const application = await applied.json()
    assert.equal(application.evidence, undefined)
    assert.equal((await request('/api/applications', { method: 'POST', session: candidate, form: form() })).status, 409)

    const inbox = await (await request(`/api/admin/jobs/${job.id}/applications`, { session: administrator })).json()
    assert.equal(inbox[0].evidence[job.criteria[0].id].status, 'matched')
    assert.match(inbox[0].evidence[job.criteria[0].id].quote, /Python/)
    const cvPath = `/api/admin/applications/${application.id}/cv`
    assert.equal((await request(cvPath, { session: candidate })).status, 403)
    assert.equal((await request(cvPath, { session: outsider })).status, 404)
    assert.match((await request(cvPath, { session: administrator })).headers.get('content-disposition'), /^attachment/)
    assert.equal((await request(`/api/admin/applications/${application.id}`, {
      method: 'PATCH', data: { status: 'Mời phỏng vấn' }, session: administrator,
    })).status, 200)
    assert.equal((await (await request('/api/applications', { session: candidate })).json())[0].status, 'Mời phỏng vấn')
    assert.equal((await request('/api/auth/logout', { method: 'POST', session: candidate })).status, 200)
    assert.equal((await request('/api/applications', { session: candidate })).status, 401)
  } finally {
    store.close()
    if (dirname(directory) === parent) await rm(directory, { recursive: true, force: true })
  }
})
