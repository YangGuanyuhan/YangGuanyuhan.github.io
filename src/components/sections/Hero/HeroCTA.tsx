import { ArrowDown, ArrowUpRight, MapPin } from 'lucide-react'
import Button from '@/components/ui/Button'
import { profile } from '@/data/profile'
import { useLanguage } from '@/context/LanguageContext'
export default function HeroCTA() {
  const { copy } = useLanguage()
  return (
    <>
      <div className="hero-actions">
        <Button href="#projects">
          {copy.hero.work} <ArrowDown size={17} aria-hidden="true" />
        </Button>
        <Button href={profile.contact.github} variant="secondary">
          GitHub <ArrowUpRight size={16} aria-hidden="true" />
        </Button>
      </div>
      <p className="hero-note">
        <MapPin size={14} aria-hidden="true" /> {copy.hero.location}
      </p>
    </>
  )
}
