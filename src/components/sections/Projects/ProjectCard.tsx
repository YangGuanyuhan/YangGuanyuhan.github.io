import { useReducedMotionPreference as useReducedMotion } from '@/hooks/useReducedMotionPreference'
import { ArrowUpRight, Plus, GitPullRequest } from 'lucide-react'
import * as m from 'motion/react-m'

import Badge from '@/components/ui/Badge'
import type { Project } from '@/data/projects'
import ProjectArtwork from './ProjectArtwork'
import ProjectGlyph from '@/components/ui/ProjectGlyph'
import OpenCVEvidence from './OpenCVEvidence'
import { useLanguage } from '@/context/LanguageContext'

function ProjectDetails({ project }: { project: Project }) {
  const { copy } = useLanguage()
  return (
    <details className="project-details">
      <summary>
        <span>
          {copy.work.detail}
          <span className="sr-only">: {project.title.replace('\n', ' ')}</span>
        </span>
        <Plus size={18} aria-hidden="true" />
      </summary>
      <ul>
        {project.highlights.map((highlight) => (
          <li key={highlight}>{highlight}</li>
        ))}
      </ul>
      {project.links && (
        <div className="project-sources">
          {project.links.map((link) => (
            <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer">
              {link.label}
              <ArrowUpRight size={13} aria-hidden="true" />
            </a>
          ))}
        </div>
      )}
      <div className="tags project-extra-tags">
        {project.tags.slice(3).map((tag) => (
          <Badge key={tag}>{tag}</Badge>
        ))}
      </div>
    </details>
  )
}

export default function ProjectCard({ project }: { project: Project }) {
  const { copy } = useLanguage()
  const reduceMotion = useReducedMotion()
  const animation = {
    initial: reduceMotion ? (false as const) : { y: 28 },
    whileInView: { y: 0 },
    viewport: { once: true, amount: 0.08 },
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  }
  if (project.id === 1)
    return (
      <m.article className="project-card project-featured" {...animation}>
        <div className="feature-heading">
          <div>
            <p className="eyebrow">OPENCV · OPEN SOURCE</p>
            <h3>{project.title}</h3>
            <p className="project-summary">{project.summary}</p>
          </div>
          <a
            className="feature-source"
            href="https://github.com/opencv/opencv/pull/28986"
            target="_blank"
            rel="noopener noreferrer"
          >
            {copy.work.source}
            <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </div>
        <OpenCVEvidence />
        <div className="feature-proof">
          <span>
            <GitPullRequest size={18} aria-hidden="true" />
            {copy.work.merged}
          </span>
          <div className="tags">
            {project.tags.slice(0, 3).map((tag) => (
              <Badge key={tag}>{tag}</Badge>
            ))}
          </div>
        </div>
        <ProjectDetails project={project} />
      </m.article>
    )
  return (
    <m.article className="project-card" {...animation}>
      <ProjectArtwork id={project.id} label={project.category} />
      <div className="project-content">
        <div className="project-meta">
          <span className="project-category">
            <ProjectGlyph id={project.id} />
            {project.category}
          </span>
          <span>{project.year}</span>
        </div>
        <h3>{project.title}</h3>
        <p className="project-summary">{project.summary}</p>
        <div className="project-metric">
          <strong>{project.metric.value}</strong>
          <span>{project.metric.label}</span>
        </div>
        <div className="tags">
          {project.tags.slice(0, 3).map((tag) => (
            <Badge key={tag}>{tag}</Badge>
          ))}
        </div>
        <ProjectDetails project={project} />
      </div>
    </m.article>
  )
}
