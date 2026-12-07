import { ArrowUpRight, AudioLines, BookOpen, GitPullRequest, Workflow } from 'lucide-react'
import Section from '@/components/layout/Section'
import SectionTitle from '@/components/layout/SectionTitle'
import Reveal from '@/components/ui/Reveal'
import { useLanguage } from '@/context/LanguageContext'
const icons = [AudioLines, Workflow, BookOpen]
export default function Experience() {
  const { copy } = useLanguage()
  return (
    <Section id="experience" className="experience-section">
      <SectionTitle
        id="experience-title"
        kicker={copy.experience.kicker}
        title={copy.experience.title}
        description={copy.experience.description}
      />
      <Reveal className="experience-card">
        <div className="experience-heading">
          <div className="company-identity">
            <span className="company-symbol" aria-hidden="true">
              <Workflow size={28} strokeWidth={1.4} />
            </span>
            <div>
              <p className="eyebrow">INTERNSHIP · {copy.experience.companyChinese}</p>
              <h3>{copy.experience.company}</h3>
              <p>{copy.experience.role}</p>
            </div>
          </div>
          <span className="date-pill">{copy.experience.date}</span>
        </div>
        <div className="experience-responsibilities">
          {copy.experience.responsibilities.map(({ title, text }, index) => {
            const Icon = icons[index]
            return (
              <div key={index}>
                <Icon size={24} strokeWidth={1.4} aria-hidden="true" />
                <h4>{title}</h4>
                <p>{text}</p>
              </div>
            )
          })}
        </div>
        <div className="experience-bottom">
          <span>{copy.experience.technologies}</span>
          <span>{copy.experience.location}</span>
        </div>
      </Reveal>
      <article className="open-source-row">
        <span className="source-icon">
          <GitPullRequest size={24} strokeWidth={1.5} aria-hidden="true" />
        </span>
        <div>
          <h3>{copy.experience.openSource}</h3>
          <p>{copy.experience.openSourceDescription}</p>
        </div>
        <a
          href="https://github.com/search?q=org%3Aopencv+author%3AYangGuanyuhan+is%3Apr+is%3Amerged&type=pullrequests"
          className="text-link"
          target="_blank"
          rel="noopener noreferrer"
        >
          {copy.experience.contributions}
          <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </article>
    </Section>
  )
}
