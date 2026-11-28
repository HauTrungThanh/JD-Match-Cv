import type { Account, Application, PublicJob } from './model'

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
  jobs: (signal?: AbortSignal) => call<PublicJob[]>('/jobs', { signal }),
  session: (signal?: AbortSignal) => call<Account | null>('/session', { signal }),
  login: (email: string, password: string) => send<Account>('/auth/login', { email, password }),
  register: (name: string, email: string, password: string) => send<Account>('/auth/register', { name, email, password }),
  logout: () => send<null>('/auth/logout', {}),
  applications: (signal?: AbortSignal) => call<Application[]>('/applications', { signal }),
  apply: (jobId: string, file: File) => {
    const form = new FormData()
    form.set('jobId', jobId)
    form.set('cv', file)
    return call<Application>('/applications', { method: 'POST', body: form })
  },
}
