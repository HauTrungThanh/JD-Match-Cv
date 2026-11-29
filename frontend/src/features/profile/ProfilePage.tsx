import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import { ArrowLeft, BriefcaseBusiness, FileText, MapPin, Sparkles, Upload, UserRound } from 'lucide-react'
import { api } from '../../shared/api'
import { errorText, jobHref } from '../../shared/model'
import type { Account, JobRecommendation, PersonalProfile } from '../../shared/model'
import { CompanyLogo } from '../../shared/CompanyLogo'
import { TopBar } from '../../shared/TopBar'
import '../../styles/profile.css'

const dateFormat = new Intl.DateTimeFormat('vi-VN', { dateStyle: 'medium' })

export function ProfilePage({ account, onSignOut, onAccountUpdated }: {
  account: Account
  onSignOut: () => void
  onAccountUpdated: (account: Account) => void
}) {
  const [profile, setProfile] = useState<PersonalProfile | null>(null)
  const [recommendations, setRecommendations] = useState<JobRecommendation[]>([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const isCandidate = account.role === 'candidate'

  useEffect(() => {
    const controller = new AbortController()
    api.profile(controller.signal).then((data) => {
      if (!controller.signal.aborted) setProfile(data)
    }).catch((failure) => {
      if (!controller.signal.aborted) setError(errorText(failure))
    }).finally(() => { if (!controller.signal.aborted) setLoading(false) })
    return () => controller.abort()
  }, [account.id])

  useEffect(() => {
    if (!isCandidate || !profile?.recommendationsEnabled) {
      setRecommendations([])
      return
    }
    const controller = new AbortController()
    api.recommendations(controller.signal).then((items) => {
      if (!controller.signal.aborted) setRecommendations(items)
    }).catch((failure) => {
      if (!controller.signal.aborted) setError(errorText(failure))
    })
    return () => controller.abort()
  }, [isCandidate, profile?.recommendationsEnabled, profile?.cv?.uploadedAt])

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!profile) return
    const form = new FormData(event.currentTarget)
    setSaving(true); setError(''); setSuccess('')
    try {
      const next = await api.updateProfile({
        name: String(form.get('name') ?? '').trim(),
        phone: String(form.get('phone') ?? '').trim(),
        positionTitle: String(form.get('positionTitle') ?? '').trim(),
        location: String(form.get('location') ?? '').trim(),
        desiredTitle: String(form.get('desiredTitle') ?? '').trim(),
        recommendationsEnabled: isCandidate && form.has('recommendationsEnabled'),
      })
      setProfile(next)
      onAccountUpdated({ id: next.id, name: next.name, email: next.email, role: next.role })
      setSuccess('Đã lưu hồ sơ cá nhân.')
    } catch (failure) { setError(errorText(failure)) }
    finally { setSaving(false) }
  }

  async function upload(file?: File) {
    if (!file) return
    setUploading(true); setError(''); setSuccess('')
    try {
      const cv = await api.uploadProfileCv(file)
      setProfile((current) => current ? { ...current, cv } : current)
      setSuccess('Đã cập nhật CV riêng tư trong hồ sơ.')
    } catch (failure) { setError(errorText(failure)) }
    finally { setUploading(false) }
  }

  return <div className="app public-site profile-site">
    <TopBar account={account} onSignOut={onSignOut} />
    <main className="public-content profile-content">
      <a className="job-back-link" href={isCandidate ? '#viec-lam' : '#hr'}><ArrowLeft size={17} aria-hidden="true" />
        {isCandidate ? 'Về việc làm' : 'Về quản lý tuyển dụng'}</a>
      <header className="profile-page-heading">
        <span className="profile-heading-icon"><UserRound size={23} aria-hidden="true" /></span>
        <div><p className="eyebrow">Tài khoản {isCandidate ? 'ứng viên' : 'nhà tuyển dụng'}</p>
          <h1>Hồ sơ cá nhân</h1>
          <p>Quản lý thông tin riêng của bạn. Thông tin này tách biệt với hồ sơ công ty.</p></div>
      </header>
      {error && <p className="form-error" role="alert">{error}</p>}
      {loading ? <p role="status">Đang tải hồ sơ…</p> : profile && <div className="profile-layout">
        <form className="panel profile-card" onSubmit={(event) => void save(event)}>
          <div className="profile-card-heading"><div><h2>Thông tin cá nhân</h2><p>Email tài khoản không thể thay đổi tại đây.</p></div></div>
          <label className="form-field">Họ và tên
            <input name="name" defaultValue={profile.name} autoComplete="name" maxLength={90} required /></label>
          <label className="form-field">Email
            <input value={profile.email} readOnly aria-readonly="true" /></label>
          <label className="form-field">Số điện thoại
            <input name="phone" defaultValue={profile.phone} type="tel" autoComplete="tel" maxLength={30} placeholder="Ví dụ: 090 123 4567" /></label>
          {isCandidate ? <>
            <label className="form-field">Vị trí mong muốn
              <input name="desiredTitle" defaultValue={profile.desiredTitle} maxLength={100} placeholder="Ví dụ: Frontend Developer" /></label>
            <label className="form-field">Địa điểm mong muốn
              <input name="location" defaultValue={profile.location} maxLength={120} placeholder="Ví dụ: TP. Hồ Chí Minh hoặc làm từ xa" /></label>
          </> : <label className="form-field">Chức danh HR
            <input name="positionTitle" defaultValue={profile.positionTitle} maxLength={100} placeholder="Ví dụ: Talent Acquisition Specialist" /></label>}
          {isCandidate && <section className="profile-setting" aria-labelledby="recommendation-setting-title">
            <div><h3 id="recommendation-setting-title"><Sparkles size={17} aria-hidden="true" />Gợi ý việc làm theo CV</h3>
              <p>Chỉ dùng CV để so khớp với nội dung JD công khai. Tắt mặc định; không dùng tiêu chí chấm nội bộ của HR.</p></div>
            <label className="toggle-setting"><input name="recommendationsEnabled" type="checkbox"
              defaultChecked={profile.recommendationsEnabled} disabled={!profile.cv || saving} />
              <span>{profile.recommendationsEnabled ? 'Đang bật' : 'Đang tắt'}</span></label>
            {!profile.cv && <small>Tải CV lên trước khi bật gợi ý việc làm.</small>}
          </section>}
          <div className="profile-form-actions">
            <button className="primary-button" type="submit" disabled={saving}>{saving ? 'Đang lưu…' : 'Lưu hồ sơ'}</button>
          </div>
          {success && <p className="profile-success" role="status">{success}</p>}
        </form>

        {isCandidate && <aside className="profile-side-column">
          <section className="panel profile-card cv-card" aria-labelledby="cv-card-title">
            <div className="profile-card-heading"><span className="profile-section-icon"><FileText size={19} aria-hidden="true" /></span>
              <div><h2 id="cv-card-title">CV của bạn</h2><p>PDF riêng tư, chỉ bạn mới xem được tại hồ sơ.</p></div></div>
            {profile.cv ? <div className="cv-current"><FileText size={20} aria-hidden="true" /><div><strong>{profile.cv.fileName}</strong>
              <small>Đã tải lên {dateFormat.format(new Date(profile.cv.uploadedAt))}</small></div>
              <a className="text-button" href="/api/profile/cv">Tải xuống</a></div> :
              <p className="cv-empty">Tải CV lên để lưu hồ sơ và bật gợi ý việc làm.</p>}
            <label className="logo-upload-picker profile-upload-picker"><Upload size={18} aria-hidden="true" />
              {uploading ? 'Đang tải CV…' : profile.cv ? 'Thay CV PDF' : 'Tải CV PDF'}
              <input className="visually-hidden" type="file" accept="application/pdf,.pdf" disabled={uploading}
                aria-label="Tải CV PDF lên hồ sơ" onChange={(event) => { void upload(event.target.files?.[0]); event.currentTarget.value = '' }} />
            </label>
            <small className="profile-file-help">PDF tối đa 3 MB. Chọn tệp PDF có thể đọc được nội dung để nhận gợi ý.</small>
          </section>
          {profile.recommendationsEnabled && <section className="panel profile-card recommendation-card" aria-labelledby="recommendations-title">
            <div className="profile-card-heading"><span className="profile-section-icon"><Sparkles size={19} aria-hidden="true" /></span>
              <div><h2 id="recommendations-title">Việc làm gợi ý</h2><p>Tham khảo theo nội dung CV và JD công khai.</p></div></div>
            {recommendations.length ? <ul className="recommendation-list">{recommendations.map(({ job, score, matchedTerms }) => <li key={job.id}>
              <CompanyLogo name={job.company ?? ''} size="job" />
              <div className="recommendation-copy"><a href={jobHref(job.id)}><strong>{job.title}</strong></a>
                <span><BriefcaseBusiness size={14} aria-hidden="true" />{job.company ?? 'Nhà tuyển dụng'}
                  <MapPin size={14} aria-hidden="true" />{job.location}</span>
                {matchedTerms.length > 0 && <small>Kỹ năng trùng khớp: {matchedTerms.join(', ')}</small>}
              </div><span className="recommendation-score">{score}%</span>
            </li>)}</ul> : <p className="cv-empty">Chưa tìm thấy vị trí có từ khóa phù hợp trong CV.</p>}
          </section>}
        </aside>}
      </div>}
    </main>
  </div>
}
