import { FileCheck2, LogOut } from 'lucide-react'
import type { Account } from './model'

export function TopBar({ account, onSignOut }: { account?: Account | null; onSignOut?: () => void }) {
  const [page, query] = window.location.hash.slice(1).split('?')
  const isJobDetail = page.startsWith('viec-lam/') || (page === 'ung-vien' && Boolean(new URLSearchParams(query).get('job')))
  const isJobList = page === 'viec-lam' || page === 'ung-vien'
  const initials = account?.name.trim().split(/\s+/).slice(-2).map((part) => part[0]).join('').toUpperCase() ?? ''

  return (
    <header className="topbar">
      <a href="#trang-chu" className="brand" aria-label="JD Match CV, Trang chủ"
        aria-current={!page || page === 'trang-chu' ? 'page' : undefined}>
        <span className="brand-icon"><FileCheck2 size={21} strokeWidth={2.2} aria-hidden="true" /></span>
        <strong>JD Match CV</strong>
      </a>
      <nav className="top-links" aria-label="Điều hướng chính">
        <a href="#viec-lam" aria-current={isJobDetail ? 'location' : isJobList ? 'page' : undefined}>Việc làm</a>
        <a href="#cong-ty" aria-current={page === 'cong-ty' ? 'page' : page.startsWith('cong-ty/') ? 'location' : undefined}>Công ty</a>
        {account?.role === 'candidate' && <a href="#ung-vien/don-da-nop" aria-current={page === 'ung-vien/don-da-nop' ? 'page' : undefined}>Đơn đã nộp</a>}
        {account?.role === 'recruiter' && <a href="#hr" aria-current={page === 'hr' ? 'page' : undefined}>Quản lý tuyển dụng</a>}
        {account?.role === 'administrator' && <a href="#quan-tri" aria-current={page === 'quan-tri' ? 'page' : undefined}>Vận hành hệ thống</a>}
      </nav>
      {account ? (
        <div className="account-tools">
          <a className="profile-avatar-link" href="#ho-so-ca-nhan" aria-label="Mở hồ sơ cá nhân"
            title="Hồ sơ cá nhân" aria-current={page === 'ho-so-ca-nhan' ? 'page' : undefined}><span aria-hidden="true">{initials}</span></a>
          <span className="account-identity" title={account.name}><strong>{account.name}</strong>
            <small>{account.role === 'administrator' ? 'Quản trị hệ thống' : account.role === 'recruiter' ? 'Nhà tuyển dụng' : 'Ứng viên'}</small>
          </span>
          <button className="sign-out" type="button" onClick={onSignOut}>
            <LogOut size={16} aria-hidden="true" />Đăng xuất
          </button>
        </div>
      ) : <a className="outline-button" href="#dang-nhap">Đăng nhập</a>}
    </header>
  )
}
