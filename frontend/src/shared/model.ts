export type Account = { id: string; name: string; email: string; role: 'candidate' | 'recruiter' }
export type PersonalProfile = Account & {
  phone: string
  positionTitle: string
  location: string
  desiredTitle: string
  recommendationsEnabled: boolean
  cv: { fileName: string; uploadedAt: string } | null
}
export type JobRecommendation = { job: PublicJob; score: number; matchedTerms: string[] }
export type CompanyMember = { id: string; name: string; email: string; isOwner: boolean }
export type CompanyInvite = { joined: true; name: string; memberCount: number } |
  { joined: false; token: string; email: string; companyName: string; expiresAt: number }
export type CompanyInfo = { industry: string; description: string; size: string; address: string; website: string }
export type CompanyProfile = CompanyInfo & { id: string; name: string; logoUrl: string | null; jobCount?: number; profileVersion: number }

export type PublicJob = {
  id: string
  title: string
  department: string
  location: string
  summary: string
  responsibilities: string[]
  company?: string
  workMode?: string
  employmentType?: string
  overtime?: string
  salary?: string
  schedule?: { days: string; start: string; end: string }
  address?: string
  requirements?: string[]
  benefits?: string[]
  experience?: string
  publishedAt: string | null
  applicationDeadline: string | null
  applicationAvailability?: import('../../../shared/job-eligibility.mjs').ApplicationAvailability
}

export type Criterion = { id: string; label: string; weight: number; required: boolean }
export type Job = PublicJob & { criteria: Criterion[]; criteriaLocked: boolean; criteriaVersion: number }
export type NewJob = Omit<PublicJob, 'id' | 'company' | 'publishedAt' | 'applicationDeadline' | 'applicationAvailability'> & {
  company: string; applicationDeadline?: string; criteria: Omit<Criterion, 'id'>[]
}

export { applicationStatuses } from '../../../shared/application-workflow.mjs'
export type { ApplicationStatus } from '../../../shared/application-workflow.mjs'
import type { ApplicationStatus } from '../../../shared/application-workflow.mjs'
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

export type PrivateApplication = Application & {
  assessment: import('../../../backend/matching/rubric.mjs').RubricAssessment
  evidence: Evidence; manualReview: boolean; hasCv: boolean; criteriaVersion: number
  reviewState?: 'pending' | 'completed' | 'manual'
}

export function errorText(error: unknown) {
  return error instanceof Error ? error.message : 'Có lỗi xảy ra. Vui lòng thử lại.'
}

export function searchKey(value: string) {
  return value.toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '').replaceAll('đ', 'd')
}

export function jobHref(id: string) {
  return '#viec-lam/' + encodeURIComponent(id)
}

export function companyHref(name: string) {
  return '#cong-ty/' + encodeURIComponent(name)
}

export function decodeRouteSegment(value: string) {
  try { return decodeURIComponent(value) } catch { return value }
}
