import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Languages, Menu, X } from 'lucide-react'
import { profile } from '@/data/profile'
import Container from '@/components/layout/Container'
import NavLinks from './NavLinks'
import MobileMenu from './MobileMenu'
import BrandMark from '@/components/ui/BrandMark'
import { useLanguage } from '@/context/LanguageContext'

export default function Header() {
  const { language, copy, toggleLanguage } = useLanguage()
  const [menuOpen, setMenuOpen] = useState(false)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const headerRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const header = headerRef.current
    if (!header) return
    const update = () =>
      document.documentElement.style.setProperty(
        '--header-height',
        `${Math.ceil(header.getBoundingClientRect().height)}px`,
      )
    const observer = new ResizeObserver(update)
    observer.observe(header)
    update()
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        buttonRef.current?.focus()
      }
    }
    const onPointer = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) setMenuOpen(false)
    }
    const media = window.matchMedia('(min-width: 961px)')
    const onResize = () => {
      if (media.matches) setMenuOpen(false)
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener('pointerdown', onPointer)
    media.addEventListener('change', onResize)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('pointerdown', onPointer)
      media.removeEventListener('change', onResize)
    }
  }, [menuOpen])

  return (
    <header className="site-header" ref={headerRef}>
      <Container className="header-inner">
        <a href="#hero" className="brand" aria-label={copy.home} onClick={() => setMenuOpen(false)}>
          <span className="brand-mark" aria-hidden="true">
            <BrandMark />
          </span>
          <span>
            Guanyuhan Yang<span className="brand-period">.</span>
          </span>
        </a>
        <div className="desktop-nav">
          <NavLinks />
        </div>
        <div className="header-actions">
          <button
            className="language-toggle"
            type="button"
            onClick={toggleLanguage}
            aria-label={language === 'en' ? 'Switch to Chinese' : '切换为英文'}
            lang={language === 'en' ? 'zh-CN' : 'en'}
          >
            <Languages size={16} aria-hidden="true" />
            <span>{language === 'en' ? '中文' : 'EN'}</span>
          </button>
          <a className="header-contact" href={`mailto:${profile.contact.email}`}>
            {copy.contactAction} <ArrowUpRight size={15} aria-hidden="true" />
          </a>
          <button
            ref={buttonRef}
            className="menu-toggle"
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? copy.menuClose : copy.menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </Container>
      {menuOpen && <MobileMenu onClose={() => setMenuOpen(false)} />}
    </header>
  )
}
