import { FileCheck2, LogOut } from 'lucide-react'
import type { Account } from './model'

export function TopBar({ account, onSignOut }: { account?: Account | null; onSignOut?: () => void }) {
  return (
    <header className="topbar">
      <a href="#ung-vien" className="brand">
        <span className="brand-icon"><FileCheck2 size={21} strokeWidth={2.2} aria-hidden="true" /></span>
        <strong>JD Match CV</strong>
      </a>
      <nav className="top-links" aria-label="Điều hướng chính">
        <a href="#ung-vien">Việc làm</a>
        {account?.role === 'candidate' && <a href="#ung-vien/don-da-nop">Đơn đã nộp</a>}
        {account?.role === 'recruiter' && <a href="#hr">Quản lý tuyển dụng</a>}
      </nav>
      {account ? (
        <div className="account-tools">
          <span className="account-identity" title={account.name}><strong>{account.name}</strong>
            <small>{account.role === 'recruiter' ? 'Nhà tuyển dụng' : 'Ứng viên'}</small>
          </span>
          <button className="sign-out" type="button" onClick={onSignOut}>
            <LogOut size={16} aria-hidden="true" />Đăng xuất
          </button>
        </div>
      ) : <a className="outline-button" href="#dang-nhap">Đăng nhập</a>}
    </header>
  )
}
