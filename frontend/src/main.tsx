import { lazy, Suspense, useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { AuthPage } from './features/auth/AuthPage'
import { CandidateWorkspace } from './features/candidate/CandidateWorkspace'
import { api } from './shared/api'
import { errorText } from './shared/model'
import type { Account, Application, PublicJob } from './shared/model'
import { TopBar } from './shared/TopBar'
import './styles/tokens.css'
import './styles/styles.css'
import './styles/workspace.css'
import './styles/public.css'

const RecruitingDashboard = lazy(() => import('./features/recruiter/RecruitingDashboard'))
const readRoute = () => window.location.hash.slice(1) || 'ung-vien'

function App() {
  const [account, setAccount] = useState<Account | null>(null)
  const [jobs, setJobs] = useState<PublicJob[]>([])
  const [applications, setApplications] = useState<Application[]>([])
  const [applicationError, setApplicationError] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [actionError, setActionError] = useState('')
  const [route, setRoute] = useState(readRoute)
  const [page, query] = route.split('?')
  const jobId = new URLSearchParams(query).get('job') ?? ''
  const protectedPage = page === 'hr' || page === 'ung-vien/don-da-nop'
  const showAuth = page === 'dang-nhap' || page === 'dang-ky' || (!account && protectedPage)

  useEffect(() => {
    function syncRoute() { setRoute(readRoute()) }
    window.addEventListener('hashchange', syncRoute)
    const abort = new AbortController()
    Promise.all([api.jobs(abort.signal), api.session(abort.signal)]).then(([publicJobs, session]) => {
      setJobs(publicJobs)
      setAccount(session)
    }).catch((failure) => {
      if (!abort.signal.aborted) setError(errorText(failure))
    }).finally(() => { if (!abort.signal.aborted) setLoading(false) })
    return () => { window.removeEventListener('hashchange', syncRoute); abort.abort() }
  }, [])

  useEffect(() => {
    if (account?.role !== 'candidate') return
    const abort = new AbortController()
    setApplicationError('')
    api.applications(abort.signal).then((items) => {
      if (!abort.signal.aborted) setApplications((current) => [
        ...items, ...current.filter((entry) => !items.some((item) => item.id === entry.id)),
      ])
    }).catch((failure) => { if (!abort.signal.aborted) setApplicationError(errorText(failure)) })
    return () => abort.abort()
  }, [account])

  function navigate(next: string) {
    if (next !== readRoute()) window.location.hash = next
    setRoute(next)
    setActionError('')
  }

  function jobRoute(id: string) {
    return 'ung-vien' + (id ? '?job=' + encodeURIComponent(id) : '')
  }

  async function signOut() {
    try {
      await api.logout()
      setAccount(null)
      setApplications([])
      setApplicationError('')
      navigate('ung-vien')
    } catch (failure) {
      setActionError(errorText(failure))
    }
  }

  if (loading || error) {
    return <><TopBar /><main className="public-content empty-state">
      {error ? <><p role="alert">{error}</p><button className="outline-button" onClick={() => window.location.reload()}>Tải lại trang</button></> :
        <p role="status">Đang mở JD Match CV…</p>}
    </main></>
  }

  if (showAuth && !account) {
    return <AuthPage key={page} mode={page === 'dang-ky' ? 'register' : 'sign-in'} applying={Boolean(jobId)}
      onModeChange={(mode) => navigate((mode === 'register' ? 'dang-ky' : 'dang-nhap') + (query ? '?' + query : ''))}
      onAuthenticated={(session) => {
        setAccount(session)
        navigate(session.role === 'recruiter' ? 'hr' : page === 'ung-vien/don-da-nop' ? page : jobRoute(jobId))
      }} />
  }

  if (page === 'hr' && account?.role === 'recruiter') {
    return <>
      {actionError && <p className="form-error" role="alert">{actionError}</p>}
      <Suspense fallback={<><TopBar account={account} onSignOut={signOut} />
        <p className="public-content" role="status">Đang mở khu vực nhà tuyển dụng…</p></>}>
        <RecruitingDashboard account={account} onSignOut={signOut}
          onPublished={({ id, title, department, location, summary, responsibilities }) =>
            setJobs((current) => [{ id, title, department, location, summary, responsibilities }, ...current])} />
      </Suspense>
    </>
  }

  return <>
    {actionError && <p className="form-error" role="alert">{actionError}</p>}
    <CandidateWorkspace account={account} jobs={jobs} jobId={jobId}
      page={page === 'ung-vien/don-da-nop' && account?.role === 'candidate' ? 'applications' : 'jobs'}
      applications={applications} applicationError={applicationError}
      onSelectJob={(id) => navigate(jobRoute(id))} onSignOut={signOut}
      onSignIn={(id) => navigate('dang-nhap?job=' + encodeURIComponent(id))}
      onNavigate={(next) => {
        navigate(next === 'applications' ? 'ung-vien/don-da-nop' : 'ung-vien')
        window.scrollTo(0, 0)
      }}
      onApply={async (id, file) => {
        const application = await api.apply(id, file)
        setApplications((current) => [application, ...current.filter((entry) => entry.id !== application.id)])
      }} />
  </>
}

createRoot(document.getElementById('root')!).render(<App />)
