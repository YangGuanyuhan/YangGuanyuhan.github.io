import { ArrowUpRight } from 'lucide-react'
import Section from '@/components/layout/Section'
import SectionTitle from '@/components/layout/SectionTitle'
import { useLanguage } from '@/context/LanguageContext'
import { profile } from '@/data/profile'
import ProjectCard from './ProjectCard'

export default function Projects() {
  const { copy, projects } = useLanguage()
  return (
    <Section id="projects" className="projects-section">
      <SectionTitle
        id="projects-title"
        kicker={copy.work.kicker}
        title={copy.work.title}
        description={copy.work.description}
        action={
          <a
            className="text-link"
            href={profile.contact.github}
            target="_blank"
            rel="noopener noreferrer"
          >
            {copy.work.all} <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        }
      />
      <div className="projects-grid">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
      <p className="project-footnote">{copy.work.footnote}</p>
    </Section>
  )
}
