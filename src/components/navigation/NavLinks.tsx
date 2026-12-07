import { useActiveSection } from '@/hooks/useActiveSection'
import { navigation } from '@/data/navigation'
import { useLanguage } from '@/context/LanguageContext'

export default function NavLinks({ onNavigate }: { onNavigate?: () => void }) {
  const activeSection = useActiveSection()
  const { copy } = useLanguage()
  return (
    <nav className="nav-links" aria-label={copy.navLabel}>
      {navigation.map((item, index) => (
        <a
          key={item.id}
          href={`#${item.id}`}
          onClick={onNavigate}
          aria-current={activeSection === item.id ? 'location' : undefined}
        >
          {copy.nav[index]}
        </a>
      ))}
    </nav>
  )
}
