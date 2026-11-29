import { useState } from 'react'
import type { FormEvent } from 'react'
import { adminApi } from './adminApi'
import { errorText } from '../../shared/model'
import type { Job } from '../../shared/model'
import { vietnamDateInput } from '../../../../shared/job-dates.mjs'

import { CriteriaFields, criteriaDraftError, newCriterion } from './CriteriaFields'

export function PostJobForm({ onPublished, onCancel }: { onPublished: (job: Job) => void; onCancel: () => void }) {
  const [criteria, setCriteria] = useState(() => [newCriterion(100)])
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const total = criteria.reduce((sum, item) => sum + item.weight, 0)

  async function publish(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const fields = new FormData(event.currentTarget)
    const get = (name: string) => String(fields.get(name) ?? '').trim()
    const lines = (name: string) => get(name).split(/\r?\n/).map((line) => line.trim()).filter(Boolean)
    const criteriaError = criteriaDraftError(criteria)
    if (criteriaError) { setError(criteriaError); return }
    const days = get('scheduleDays')
    const start = get('scheduleStart')
    const end = get('scheduleEnd')
    if ((days || start || end) && !(days && start && end)) {
      setError('Điền ngày làm việc, giờ bắt đầu và giờ kết thúc để đăng lịch.')
      return
    }
    const requirements = lines('requirements')
    const benefits = lines('benefits')
    setError('')
    setBusy(true)
    try {
      const result = await adminApi.publish({
        company: get('company'), title: get('title'), department: get('department'), location: get('location'),
        workMode: get('workMode'), employmentType: get('employmentType'),
        overtime: get('overtime') || undefined, salary: get('salary') || undefined,
        applicationDeadline: get('applicationDeadline') || undefined,
        address: get('address') || undefined, experience: get('experience') || undefined,
        schedule: days ? { days, start, end } : undefined,
        summary: get('summary'), responsibilities: lines('responsibilities'),
        requirements: requirements.length ? requirements : undefined,
        benefits: benefits.length ? benefits : undefined,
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
        <label className="form-field">Tên công ty<input name="company" maxLength={120} required /></label>
        <label className="form-field">Tên vị trí<input name="title" maxLength={100} required /></label>
        <div className="post-fields">
          <label className="form-field">Bộ phận<input name="department" maxLength={100} required /></label>
          <label className="form-field">Thành phố hoặc địa điểm<input name="location" maxLength={120} required /></label>
        </div>
        <label className="form-field">Địa chỉ làm việc (không bắt buộc)
          <input name="address" maxLength={260} placeholder="Ví dụ: Tầng 8, Tòa nhà Sông Xanh, Quận 7" />
        </label>
        <div className="post-fields">
          <label className="form-field">Hình thức làm việc
            <select name="workMode" defaultValue="" required>
              <option value="" disabled>Chọn hình thức</option>
              <option>Tại văn phòng</option>
              <option>Hybrid</option>
              <option>Từ xa</option>
            </select>
          </label>
          <label className="form-field">Loại việc làm
            <select name="employmentType" defaultValue="" required>
              <option value="" disabled>Chọn loại việc làm</option>
              <option>Toàn thời gian</option>
              <option>Bán thời gian</option>
              <option>Thực tập</option>
              <option>Hợp đồng</option>
            </select>
          </label>
        </div>
        <label className="form-field">Kinh nghiệm (không bắt buộc)
          <input name="experience" list="job-experience-options" maxLength={100} placeholder="Chọn gợi ý hoặc nhập kinh nghiệm yêu cầu" />
          <datalist id="job-experience-options">
            <option value="Không yêu cầu kinh nghiệm" /><option value="Dưới 1 năm" /><option value="1+ năm" />
            <option value="2+ năm" /><option value="2–4 năm" /><option value="5+ năm" />
          </datalist>
        </label>
        <label className="form-field">Hạn nộp hồ sơ (không bắt buộc)
          <input name="applicationDeadline" type="date" min={vietnamDateInput(new Date().toISOString()) ?? undefined}
            aria-describedby="deadline-help" />
        </label>
        <small id="deadline-help">Nhận hồ sơ đến hết ngày đã chọn, theo giờ Việt Nam.</small>
        <fieldset className="post-fieldset">
          <legend>Giờ làm việc (không bắt buộc)</legend>
          <div className="post-fields post-schedule-fields">
            <label className="form-field">Ngày làm việc<input name="scheduleDays" maxLength={120} placeholder="Ví dụ: Thứ 2 - Thứ 6" /></label>
            <label className="form-field">Bắt đầu<input name="scheduleStart" type="time" /></label>
            <label className="form-field">Kết thúc<input name="scheduleEnd" type="time" /></label>
          </div>
        </fieldset>
        <div className="post-fields">
          <label className="form-field">Mức lương (không bắt buộc)
            <input name="salary" maxLength={80} placeholder="Ví dụ: 20–30 triệu/tháng hoặc Thỏa thuận" />
          </label>
          <label className="form-field">Làm thêm giờ (OT)
            <input name="overtime" maxLength={100} placeholder="Ví dụ: Không yêu cầu" />
          </label>
        </div>
        <label className="form-field">Mô tả công việc<textarea name="summary" rows={4} maxLength={2500} required /></label>
        <label className="form-field">Nhiệm vụ công việc
          <textarea name="responsibilities" rows={4} maxLength={4200} required aria-describedby="responsibilities-help" />
        </label>
        <small id="responsibilities-help">Mỗi nhiệm vụ viết trên một dòng.</small>
        <label className="form-field">Yêu cầu ứng viên
          <textarea name="requirements" rows={5} maxLength={4200} aria-describedby="requirements-help" />
        </label>
        <small id="requirements-help">Mỗi yêu cầu viết trên một dòng.</small>
        <label className="form-field">Quyền lợi
          <textarea name="benefits" rows={5} maxLength={4200} aria-describedby="benefits-help" />
        </label>
        <small id="benefits-help">Mỗi quyền lợi viết trên một dòng.</small>
      </section>
      <section className="panel post-section" aria-labelledby="private-post">
        <div className="catalogue-heading"><div><h2 id="private-post">Tiêu chí nội bộ</h2><p>Dùng để đánh giá CV trong khu vực HR.</p></div>
          <span className="application-status">Tổng {total}/100</span>
        </div>
        <CriteriaFields criteria={criteria} onChange={(next) => { setCriteria(next); setError('') }} disabled={busy} />
      </section>
      {error && <p className="form-error" role="alert">{error}</p>}
      <div className="post-actions">
        <button className="primary-button" type="submit" disabled={busy}>{busy ? 'Đang đăng…' : 'Đăng tin tuyển dụng'}</button>
        <button className="outline-button" type="button" disabled={busy} onClick={onCancel}>Hủy</button>
      </div>
    </form>
  )
}
