import { ChevronRight, MapPin } from 'lucide-react'
import { jobHref } from '../../shared/model'
import type { PublicJob } from '../../shared/model'
import { CompanyLogo } from '../../shared/CompanyLogo'
import '../../styles/candidate.css'

export function JobCard({ job, showCompany = true, href = jobHref(job.id) }: {
  job: PublicJob
  showCompany?: boolean
  href?: string
}) {
  return <a className="job-card" href={href}>
    <CompanyLogo name={job.company ?? 'Công ty'} size="job" />
    <div className="job-card-body">
      <h3>{job.title}</h3>
      {showCompany && <p>{job.company ?? 'Chưa ghi tên công ty'}</p>}
      <ul className="job-card-tags">
        <li><MapPin size={15} aria-hidden="true" />{job.location}</li>
        {job.experience && <li>Kinh nghiệm: {job.experience}</li>}
        {job.employmentType && <li>{job.employmentType}</li>}
        {job.workMode && <li>{job.workMode}</li>}
      </ul>
      <strong className="job-salary">{job.salary ?? 'Lương chưa công bố'}</strong>
    </div>
    <ChevronRight className="job-card-arrow" size={18} aria-hidden="true" />
  </a>
}
