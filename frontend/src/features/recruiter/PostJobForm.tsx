import { useState } from 'react'
import type { FormEvent } from 'react'
import { Plus, Trash2 } from 'lucide-react'
import { adminApi } from './adminApi'
import { errorText } from '../../shared/model'
import type { Job } from '../../shared/model'

const newCriterion = (weight: number) => ({ key: crypto.randomUUID(), label: '', weight, required: true })

export function PostJobForm({ onPublished, onCancel }: { onPublished: (job: Job) => void; onCancel: () => void }) {
  const [criteria, setCriteria] = useState(() => [newCriterion(100)])
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const total = criteria.reduce((sum, item) => sum + item.weight, 0)

  function update(key: string, patch: Partial<(typeof criteria)[number]>) {
    setCriteria((current) => current.map((item) => item.key === key ? { ...item, ...patch } : item))
  }

  async function publish(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const fields = new FormData(event.currentTarget)
    const get = (name: string) => String(fields.get(name) ?? '')
    if (total !== 100) { setError('Tổng trọng số phải bằng 100.'); return }
    setError('')
    setBusy(true)
    try {
      const result = await adminApi.publish({
        title: get('title'), department: get('department'), location: get('location'),
        summary: get('summary'), responsibilities: get('responsibilities').split(/\r?\n/).map((text) => text.trim()).filter(Boolean),
        criteria: criteria.map(({ label, weight, required }) => ({ label, weight, required })),
      })
      onPublished(result)
    } catch (failure) {
      setError(errorText(failure))
    } finally {
      setBusy(false)
    }
  }

  return (
    <form className="posting-form" onSubmit={publish}>
      <section className="panel post-section" aria-labelledby="public-post">
        <h2 id="public-post">Tin công khai</h2>
        <label className="form-field">Tên vị trí<input name="title" maxLength={100} required /></label>
        <div className="post-fields">
          <label className="form-field">Bộ phận<input name="department" maxLength={100} required /></label>
          <label className="form-field">Địa điểm hoặc hình thức làm việc<input name="location" maxLength={120} required /></label>
        </div>
        <label className="form-field">Mô tả công việc<textarea name="summary" rows={4} maxLength={2500} required /></label>
        <label className="form-field">Nhiệm vụ công việc
          <textarea name="responsibilities" rows={4} maxLength={4200} required aria-describedby="responsibilities-help" />
        </label>
        <small id="responsibilities-help">Mỗi nhiệm vụ viết trên một dòng.</small>
      </section>
      <section className="panel post-section" aria-labelledby="private-post">
        <div className="catalogue-heading"><div><h2 id="private-post">Tiêu chí nội bộ</h2><p>Dùng để đánh giá CV trong khu vực HR.</p></div>
          <span className="application-status">Tổng {total}/100</span>
        </div>
        {criteria.map((criterion, index) => (
          <div className="criterion-form" key={criterion.key}>
            <label className="form-field">Tiêu chí {index + 1}<input value={criterion.label} onChange={(event) => update(criterion.key, { label: event.target.value })} maxLength={80} required /></label>
            <label className="form-field">Trọng số <input type="number" min={1} max={100} value={criterion.weight || ''} onChange={(event) => update(criterion.key, { weight: Number(event.target.value) })} required /></label>
            <label className="criterion-required"><input type="checkbox" checked={criterion.required} onChange={(event) => update(criterion.key, { required: event.target.checked })} />Bắt buộc</label>
            {criteria.length > 1 && <button type="button" className="icon-button" aria-label={`Xóa tiêu chí ${index + 1}`}
              onClick={() => setCriteria((current) => current.filter((item) => item.key !== criterion.key))}><Trash2 size={17} aria-hidden="true" /></button>}
          </div>
        ))}
        <button className="outline-button add-criterion" type="button" disabled={criteria.length >= 15} onClick={() => setCriteria((current) => [...current, newCriterion(0)])}>
          <Plus size={17} aria-hidden="true" />Thêm tiêu chí
        </button>
      </section>
      {error && <p className="form-error" role="alert">{error}</p>}
      <div className="post-actions">
        <button className="primary-button" type="submit" disabled={busy}>{busy ? 'Đang đăng…' : 'Đăng tin tuyển dụng'}</button>
        <button className="outline-button" type="button" disabled={busy} onClick={onCancel}>Hủy</button>
      </div>
    </form>
  )
}
