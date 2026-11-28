import { call, send } from '../../shared/api'
import type { ApplicationStatus, Job, NewJob, PrivateApplication } from '../../shared/model'

export const adminApi = {
  jobs: (signal?: AbortSignal) => call<Job[]>('/admin/jobs', { signal }),
  publish: (job: NewJob) => send<Job>('/admin/jobs', job),
  applications: (jobId: string, signal?: AbortSignal) =>
    call<PrivateApplication[]>(`/admin/jobs/${encodeURIComponent(jobId)}/applications`, { signal }),
  updateStatus: (applicationId: string, status: ApplicationStatus) =>
    send<PrivateApplication>(`/admin/applications/${encodeURIComponent(applicationId)}`, { status }, 'PATCH'),
  cvPath: (applicationId: string) => `/api/admin/applications/${encodeURIComponent(applicationId)}/cv`,
}
