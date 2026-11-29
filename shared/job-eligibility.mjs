import { endOfVietnamDay, toIsoDateTime } from './job-dates.mjs'

export function jobApplicationAvailability(job, at = new Date().toISOString()) {
  const current = toIsoDateTime(at)
  if (!current) return { accepting: false, reason: 'invalid-time' }
  if (!job || typeof job !== 'object') return { accepting: false, reason: 'invalid-deadline' }
  const deadline = job.applicationDeadline
  // Missing deadlines are supported legacy data, not invented expiration dates.
  if (deadline === undefined || deadline === null || deadline === '') return { accepting: true, reason: 'open' }
  const cutoff = endOfVietnamDay(deadline)
  if (!cutoff) return { accepting: false, reason: 'invalid-deadline' }
  return Date.parse(current) <= Date.parse(cutoff)
    ? { accepting: true, reason: 'open' }
    : { accepting: false, reason: 'expired' }
}

export function applicationAvailabilityMessage({ reason }) {
  if (reason === 'expired') return 'Tin tuyển dụng đã hết hạn nhận hồ sơ.'
  if (reason === 'invalid-deadline') return 'Hạn nộp hồ sơ chưa hợp lệ. Vui lòng chờ nhà tuyển dụng cập nhật.'
  return 'Hiện chưa thể nhận hồ sơ cho tin tuyển dụng này. Vui lòng thử lại sau.'
}
