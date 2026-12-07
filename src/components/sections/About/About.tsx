import Section from '@/components/layout/Section'
import SectionTitle from '@/components/layout/SectionTitle'
import Reveal from '@/components/ui/Reveal'
import { profile } from '@/data/profile'
import { useLanguage } from '@/context/LanguageContext'
import LiveMedia from '@/components/ui/LiveMedia'
import EducationCard from './EducationCard'
import CareerCard from './CareerCard'
import CoursesCard from './CoursesCard'
export default function About() {
  const { copy } = useLanguage()
  return (
    <Section id="about" className="about-section">
      <div className="about-intro">
        <Reveal className="about-portrait">
          <figure>
            <LiveMedia
              name="tennis-sunset"
              poster={profile.portrait.image}
              width={960}
              height={1280}
              alt={copy.about.portraitAlt}
            />
            <figcaption>{copy.name}</figcaption>
          </figure>
        </Reveal>
        <div className="about-copy">
          <SectionTitle
            id="about-title"
            kicker={copy.about.kicker}
            title={copy.about.title}
            description={copy.about.description}
          />
          <p className="about-bio">{copy.about.bio}</p>
        </div>
      </div>
      <div className="about-grid">
        <EducationCard />
        <CareerCard />
        <CoursesCard />
      </div>
    </Section>
  )
}
