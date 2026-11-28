export type Account = { id: string; name: string; email: string; role: 'candidate' | 'recruiter' }

export type PublicJob = {
  id: string
  title: string
  department: string
  location: string
  summary: string
  responsibilities: string[]
}

export type Criterion = { id: string; label: string; weight: number; required: boolean }
export type Job = PublicJob & { criteria: Criterion[] }
export type NewJob = Omit<PublicJob, 'id'> & { criteria: Omit<Criterion, 'id'>[] }

export const applicationStatuses = ['Đã nộp', 'Đang xem xét', 'Mời phỏng vấn', 'Đã kết thúc'] as const
export type ApplicationStatus = typeof applicationStatuses[number]
export type MatchStatus = 'matched' | 'missing' | 'review'
export type Evidence = Record<string, { status: MatchStatus; quote?: string; source?: string }>

export type Application = {
  id: string
  jobId: string
  candidateId: string
  candidateName: string
  fileName: string
  submittedAt: string
  status: ApplicationStatus
}

export type PrivateApplication = Application & { evidence: Evidence; manualReview: boolean; hasCv: boolean }

export function errorText(error: unknown) {
  return error instanceof Error ? error.message : 'Có lỗi xảy ra. Vui lòng thử lại.'
}

export function searchKey(value: string) {
  return value.toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '').replaceAll('đ', 'd')
}
