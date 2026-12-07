import { GraduationCap, Award } from 'lucide-react'
import { useLanguage } from '@/context/LanguageContext'
export default function EducationCard() {
  const { copy } = useLanguage()
  return (
    <article className="info-card">
      <span className="card-icon">
        <GraduationCap size={22} strokeWidth={1.5} aria-hidden="true" />
      </span>
      <h3>{copy.about.education}</h3>
      <p className="school-name">{copy.about.school}</p>
      <p className="school-english">{copy.about.schoolFull}</p>
      <p className="education-detail">{copy.about.major}</p>
      <p className="education-date">{copy.about.date}</p>
      <span className="honor">
        <Award size={15} aria-hidden="true" />
        {copy.about.honor}
      </span>
    </article>
  )
}
