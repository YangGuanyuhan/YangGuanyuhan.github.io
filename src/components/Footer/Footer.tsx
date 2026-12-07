import { ArrowUp } from 'lucide-react'
import Container from '@/components/layout/Container'
import { useLanguage } from '@/context/LanguageContext'
export default function Footer() {
  const { copy } = useLanguage()
  return (
    <footer className="site-footer">
      <Container className="footer-inner">
        <p>
          © {new Date().getFullYear()} {copy.name}
        </p>
        <span className="footer-motto">{copy.footer.motto}</span>
        <a className="text-link" href="#hero">
          {copy.footer.top}
          <ArrowUp size={15} aria-hidden="true" />
        </a>
      </Container>
    </footer>
  )
}
