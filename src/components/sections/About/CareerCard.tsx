import { ScanLine } from 'lucide-react'
import { useLanguage } from '@/context/LanguageContext'
export default function CareerCard() {
  const { copy } = useLanguage()
  return (
    <article className="info-card">
      <span className="card-icon">
        <ScanLine size={22} strokeWidth={1.5} aria-hidden="true" />
      </span>
      <h3>{copy.about.research}</h3>
      <p className="school-name">{copy.about.researchTitle}</p>
      <p className="card-description">{copy.about.researchDescription}</p>
      <div className="interest-tags">
        {copy.about.interests.map((item) => (
          <span key={item}>{item}</span>
        ))}
      </div>
    </article>
  )
}
