import type { Account, Application, CompanyInvite, CompanyMember, CompanyProfile, JobRecommendation, PersonalProfile, PublicJob } from './model'

export class ApiError extends Error {
  constructor(public status: number, message: string) { super(message) }
}

export async function call<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch('/api' + path, { credentials: 'same-origin', ...init })
  const result = await response.json().catch(() => null)
  if (!response.ok) throw new ApiError(response.status, result?.error ?? 'Không thể hoàn thành yêu cầu.')
  if (result === null && path !== '/session' && path !== '/auth/logout') throw new Error('Máy chủ trả về dữ liệu không hợp lệ.')
  return result as T
}

export function send<T>(path: string, data: object, method = 'POST') {
  return call<T>(path, {
    method, body: JSON.stringify(data), headers: { 'Content-Type': 'application/json' },
  })
}

export const api = {
  companies: (signal?: AbortSignal) => call<CompanyProfile[]>('/companies', { signal }),
  jobs: (signal?: AbortSignal) => call<PublicJob[]>('/jobs', { signal }),
  session: (signal?: AbortSignal) => call<Account | null>('/session', { signal }),
  login: (email: string, password: string, remember: boolean) => send<Account>('/auth/login', { email, password, remember }),
  authOptions: (signal?: AbortSignal) => call<{ demo: boolean }>('/auth/options', { signal }),
  demoLogin: (role: Account['role']) => send<Account>('/auth/demo', { role }),
  forgotPassword: (email: string) => send<{ sent: boolean }>('/auth/forgot-password', { email }),
  resetPassword: (token: string, password: string) => send<{ reset: boolean }>('/auth/reset-password', { token, password }),
  register: (name: string, email: string, password: string) => send<Account>('/auth/register', { name, email, password }),
  companyInvite: (token: string, signal?: AbortSignal) => call<{ email: string; companyName: string }>(`/company-invites/${encodeURIComponent(token)}`, { signal }),
  registerCompanyInvite: (token: string, name: string, password: string) => send<Account>('/company-invites/register', { token, name, password }),
  loginCompanyInvite: (token: string, password: string) => send<Account>('/company-invites/login', { token, password }),
  acceptCompanyInvite: (token: string) => send<{ accepted: boolean }>('/company-invites/accept', { token }),
  profile: (signal?: AbortSignal) => call<PersonalProfile>('/profile', { signal }),
  updateProfile: (data: Pick<PersonalProfile, 'name' | 'phone' | 'positionTitle' | 'location' | 'desiredTitle' | 'recommendationsEnabled'>) =>
    send<PersonalProfile>('/profile', data, 'PATCH'),
  uploadProfileCv: (file: File) => {
    const form = new FormData()
    form.set('cv', file)
    return call<{ fileName: string; uploadedAt: string }>('/profile/cv', { method: 'POST', body: form })
  },
  recommendations: (signal?: AbortSignal) => call<JobRecommendation[]>('/profile/recommendations', { signal }),
  logout: () => send<null>('/auth/logout', {}),
  applications: (signal?: AbortSignal) => call<Application[]>('/applications', { signal }),
  apply: (jobId: string, file: File) => {
    const form = new FormData()
    form.set('jobId', jobId)
    form.set('cv', file)
    return call<Application>('/applications', { method: 'POST', body: form })
  },
}
