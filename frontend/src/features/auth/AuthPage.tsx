import { useState } from 'react'
import type { FormEvent } from 'react'
import { Eye, EyeOff, FileCheck2 } from 'lucide-react'
import { api } from '../../shared/api'
import { errorText } from '../../shared/model'
import type { Account } from '../../shared/model'
import { TopBar } from '../../shared/TopBar'

export type AuthMode = 'sign-in' | 'register'

export function AuthPage({ mode, onModeChange, onAuthenticated, applying }: {
  mode: AuthMode
  onModeChange: (mode: AuthMode) => void
  onAuthenticated: (account: Account) => void
  applying: boolean
}) {
  const registering = mode === 'register'
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const [showPassword, setShowPassword] = useState(false)

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const email = String(form.get('email'))
    const password = String(form.get('password'))
    setBusy(true)
    setError('')
    try {
      onAuthenticated(await (registering ? api.register(String(form.get('name')), email, password) : api.login(email, password)))
    } catch (failure) {
      setError(errorText(failure))
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="app">
      <TopBar />
      <main className="auth-layout auth-photo-layout">
        <aside className="auth-intro" aria-labelledby="intro-title">
          <span className="intro-icon"><FileCheck2 size={26} aria-hidden="true" /></span>
          <h2 id="intro-title">Hồ sơ nghề nghiệp của bạn</h2>
          <p>Nộp CV cho vị trí bạn chọn và xem trạng thái của từng đơn ứng tuyển.</p>
        </aside>
        <section className="auth-panel" aria-labelledby="auth-heading">
          <h1 id="auth-heading">{registering ? 'Tạo tài khoản ứng viên' : 'Đăng nhập'}</h1>
          {applying && <p className="auth-purpose">Đăng nhập để tiếp tục nộp CV cho vị trí đã chọn.</p>}
          <form className="auth-form" onSubmit={submit}>
            {registering && (
              <div className="floating-field">
                <input id="auth-name" name="name" autoComplete="name" maxLength={90} placeholder=" " required />
                <label htmlFor="auth-name">Họ và tên</label>
              </div>
            )}
            <div className="floating-field">
              <input id="auth-email" name="email" type="email" autoComplete="email" placeholder=" " maxLength={254} required />
              <label htmlFor="auth-email">Email</label>
            </div>
            <div className="floating-field floating-password">
              <input id="auth-password" name="password" type={showPassword ? 'text' : 'password'}
                autoComplete={registering ? 'new-password' : 'current-password'} maxLength={128}
                placeholder=" " minLength={registering ? 8 : undefined} aria-describedby={registering ? 'password-help' : undefined} required />
              <label htmlFor="auth-password">Mật khẩu</label>
              <button type="button" className="password-toggle" onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}>
                {showPassword ? <EyeOff size={18} aria-hidden="true" /> : <Eye size={18} aria-hidden="true" />}
              </button>
            </div>
            {registering && <small id="password-help">Ít nhất 8 ký tự.</small>}
            {error && <p className="form-error" role="alert">{error}</p>}
            <button className="primary-button" type="submit" disabled={busy}>
              {busy ? 'Đang xử lý…' : registering ? 'Tạo tài khoản' : 'Đăng nhập'}
            </button>
          </form>
          <p className="auth-switch">
            {registering ? 'Đã có tài khoản?' : 'Chưa có tài khoản ứng viên?'}{' '}
            <button type="button" disabled={busy} onClick={() => onModeChange(registering ? 'sign-in' : 'register')}>
              {registering ? 'Đăng nhập' : 'Đăng ký'}
            </button>
          </p>
        </section>
      </main>
    </div>
  )
}
