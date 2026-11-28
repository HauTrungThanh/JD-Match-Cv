import { useState } from 'react'
import type { FormEvent } from 'react'
import { BriefcaseBusiness, CheckCircle2, ChevronRight, FileText, MapPin, Search } from 'lucide-react'
import { errorText, searchKey } from '../../shared/model'
import type { Account, Application, PublicJob } from '../../shared/model'
import { TopBar } from '../../shared/TopBar'

export type CandidatePage = 'jobs' | 'applications'
const displayDate = new Intl.DateTimeFormat('vi-VN', { dateStyle: 'medium' })

export function CandidateWorkspace({ account, page, jobs, jobId, applications, applicationError, onSelectJob,
  onNavigate, onApply, onSignIn, onSignOut }: {
  account: Account | null
  page: CandidatePage
  jobs: PublicJob[]
  jobId: string
  applications: Application[]
  applicationError: string
  onSelectJob: (id: string) => void
  onNavigate: (page: CandidatePage) => void
  onApply: (jobId: string, file: File) => Promise<void>
  onSignIn: (jobId: string) => void
  onSignOut: () => void
}) {
  const [query, setQuery] = useState('')
  const [error, setError] = useState('')
  const [applying, setApplying] = useState(false)
  const filteredJobs = jobs.filter((entry) =>
    searchKey(`${entry.title} ${entry.department} ${entry.location}`).includes(searchKey(query.trim())))
  const job = filteredJobs.find((entry) => entry.id === jobId) ?? filteredJobs[0]
  const submitted = applications.find((entry) => entry.jobId === job?.id)

  async function apply(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!job || account?.role !== 'candidate') return
    const file = new FormData(event.currentTarget).get('cv')
    if (!(file instanceof File) || !file.name.toLowerCase().endsWith('.pdf') || file.size === 0 || file.size > 3 * 1024 * 1024) {
      setError('Chọn một tệp PDF có nội dung, tối đa 3 MB.')
      return
    }
    setError('')
    setApplying(true)
    try {
      await onApply(job.id, file)
      onNavigate('applications')
    } catch (failure) {
      setError(errorText(failure))
    } finally {
      setApplying(false)
    }
  }

  return (
    <div className="app public-site">
      <a className="skip-link" href="#job-catalogue" onClick={(event) => {
        event.preventDefault()
        document.getElementById('job-catalogue')?.focus()
      }}>Đến nội dung chính</a>
      <TopBar account={account} onSignOut={onSignOut} />
      {page === 'jobs' && (
        <section className="jobs-hero">
          <div className="hero-copy">
            <h1>Tìm việc phù hợp<br className="hero-break" /> với bạn.</h1>
            <p>Xem các vị trí đang tuyển, đọc mô tả công việc và nộp CV khi bạn sẵn sàng.</p>
            <a href="#job-catalogue" className="primary-button" onClick={(event) => {
              event.preventDefault()
              document.getElementById('job-catalogue')?.focus()
              document.getElementById('job-catalogue')?.scrollIntoView({ block: 'start' })
            }}>Khám phá việc làm</a>
          </div>
          <div className="hero-media">
            <img className="hero-photo" src="/images/office-team.jpg" width="4004" height="6000"
              alt="Nhóm đồng nghiệp cùng làm việc quanh bàn trong văn phòng" fetchPriority="high" />
          </div>
        </section>
      )}
      <main className="public-content" id="job-catalogue" tabIndex={-1}>
        {page === 'jobs' ? (
          <>
            <div className="catalogue-heading">
              <div><h2>Vị trí đang tuyển</h2><p aria-live="polite">{filteredJobs.length} vị trí</p></div>
              <label className="search-box catalogue-search">
                <Search size={18} aria-hidden="true" />
                <input value={query} type="search" aria-label="Tìm việc làm" placeholder="Tìm chức danh hoặc địa điểm"
                  onChange={(event) => setQuery(event.target.value)} />
              </label>
            </div>
            {job ? (
              <div className="candidate-job-layout">
                <section className="panel job-list-panel" aria-label="Danh sách việc làm">
                  <ul className="open-jobs">
                    {filteredJobs.map((entry) => (
                      <li key={entry.id}>
                        <button type="button" aria-pressed={entry.id === job.id} aria-controls="job-description"
                          onClick={() => {
                            onSelectJob(entry.id)
                            setError('')
                            if (window.matchMedia('(max-width: 730px)').matches) {
                              requestAnimationFrame(() => document.getElementById('job-description')?.focus())
                            }
                          }}>
                          <span className="job-list-icon"><BriefcaseBusiness size={19} aria-hidden="true" /></span>
                          <span><strong>{entry.title}</strong><small>{entry.location}</small></span>
                          <ChevronRight size={16} aria-hidden="true" />
                        </button>
                      </li>
                    ))}
                  </ul>
                </section>
                <section className="panel job-detail" id="job-description" aria-labelledby="job-detail-title" tabIndex={-1}>
                  <div className="job-detail-top">
                    <h2 id="job-detail-title">{job.title}</h2>
                    <div className="job-meta">
                      <span><MapPin size={16} aria-hidden="true" />{job.location}</span>
                      <span><BriefcaseBusiness size={16} aria-hidden="true" />{job.department}</span>
                    </div>
                    <p>{job.summary}</p>
                  </div>
                  <h3>Công việc bạn sẽ làm</h3>
                  <ul className="job-responsibilities">{job.responsibilities.map((entry, index) => <li key={index}>{entry}</li>)}</ul>
                  {submitted ? (
                    <div className="applied-banner">
                      <CheckCircle2 size={18} aria-hidden="true" /><span>Bạn đã ứng tuyển vị trí này.</span>
                      <button type="button" className="text-button" onClick={() => onNavigate('applications')}>Xem đơn</button>
                    </div>
                  ) : account?.role === 'candidate' ? (
                    <form key={job.id} className="apply-form" onSubmit={apply}>
                      <label className="form-field">CV của bạn
                        <input type="file" name="cv" accept=".pdf,application/pdf" aria-describedby="application-file-help" required disabled={applying} />
                      </label>
                      <small id="application-file-help">Tệp PDF tối đa 3 MB.</small>
                      {error && <p className="form-error" role="alert">{error}</p>}
                      <button type="submit" className="primary-button" disabled={applying}>{applying ? 'Đang nộp…' : 'Nộp CV'}</button>
                    </form>
                  ) : !account ? (
                    <div className="public-apply">
                      <button className="primary-button" type="button" onClick={() => onSignIn(job.id)}>Đăng nhập để ứng tuyển</button>
                    </div>
                  ) : null}
                </section>
              </div>
            ) : (
              <div className="panel empty-state"><h3>{query.trim() ? 'Không tìm thấy vị trí phù hợp' : 'Chưa có tin đang tuyển'}</h3>
                {query.trim() && <button className="outline-button" type="button" onClick={() => setQuery('')}>Xóa tìm kiếm</button>}
              </div>
            )}
          </>
        ) : (
          <>
            <div className="catalogue-heading"><h1>Đơn đã nộp</h1></div>
            <section className="panel applied-panel" aria-label="Hồ sơ của bạn">
              {applicationError ? <p className="form-error" role="alert">{applicationError}</p> : applications.length ? (
                <ul className="application-list">
                  {applications.map((entry) => (
                    <li key={entry.id}>
                      <span className="job-list-icon"><FileText size={19} aria-hidden="true" /></span>
                      <div>
                        <strong>{jobs.find((position) => position.id === entry.jobId)?.title ?? 'Tin tuyển dụng'}</strong>
                        <small>{displayDate.format(new Date(entry.submittedAt))} · {entry.fileName}</small>
                      </div>
                      <span className="application-status">{entry.status}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="empty-state">
                  <FileText size={27} aria-hidden="true" /><h2>Bạn chưa nộp hồ sơ</h2>
                  <p>Mở một tin tuyển dụng để chọn vị trí ứng tuyển.</p>
                  <button className="outline-button" type="button" onClick={() => onNavigate('jobs')}>Xem việc làm</button>
                </div>
              )}
            </section>
          </>
        )}
      </main>
      <footer className="public-footer">
        <strong>JD Match CV</strong>
        <a href="https://www.pexels.com/photo/photo-of-people-sitting-near-wooden-table-3183188/"
          target="_blank" rel="noreferrer">Ảnh của fauxels</a>
      </footer>
    </div>
  )
}
