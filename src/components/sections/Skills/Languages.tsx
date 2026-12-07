import { Languages as LanguagesIcon } from 'lucide-react'
import { useLanguage } from '@/context/LanguageContext'
export default function Languages() {
  const { copy } = useLanguage()
  return (
    <div className="languages">
      <span className="languages-label">
        <LanguagesIcon size={17} aria-hidden="true" />
        {copy.skills.languages}
      </span>
      {copy.skills.languageItems.map((language) => (
        <span key={language.name}>
          {language.name}
          <span>{language.level}</span>
        </span>
      ))}
    </div>
  )
}
