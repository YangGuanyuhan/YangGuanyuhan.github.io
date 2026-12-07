import { BookOpen } from 'lucide-react'
import { useLanguage } from '@/context/LanguageContext'
export default function CoursesCard() {
  const { copy } = useLanguage()
  return (
    <article className="info-card">
      <span className="card-icon">
        <BookOpen size={22} strokeWidth={1.5} aria-hidden="true" />
      </span>
      <h3>{copy.about.coursesTitle}</h3>
      <ul className="course-list">
        {copy.about.courses.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </article>
  )
}
