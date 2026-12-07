import Section from '@/components/layout/Section'
import SectionTitle from '@/components/layout/SectionTitle'
import { useLanguage } from '@/context/LanguageContext'
import SkillCategory from './SkillCategory'
import Languages from './Languages'
export default function Skills() {
  const { copy } = useLanguage()
  return (
    <Section id="skills">
      <SectionTitle
        id="skills-title"
        kicker={copy.skills.kicker}
        title={copy.skills.title}
        description={copy.skills.description}
      />
      <div className="skills-grid">
        {copy.skills.categories.map((category, index) => (
          <SkillCategory key={category.title} category={category} index={index} />
        ))}
      </div>
      <Languages />
    </Section>
  )
}
