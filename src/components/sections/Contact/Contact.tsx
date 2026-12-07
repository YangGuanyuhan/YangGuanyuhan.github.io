import { useState } from 'react'
import { ArrowUpRight, Check, Copy, Github, Mail } from 'lucide-react'
import Container from '@/components/layout/Container'
import Button from '@/components/ui/Button'
import Reveal from '@/components/ui/Reveal'
import { profile } from '@/data/profile'
import { useLanguage } from '@/context/LanguageContext'
export default function Contact() {
  const { copy } = useLanguage()
  const [copyStatus, setCopyStatus] = useState<'' | 'success' | 'error'>('')
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.contact.email)
      setCopyStatus('success')
    } catch {
      setCopyStatus('error')
    }
  }
  return (
    <section id="contact" className="contact-section" aria-labelledby="contact-title">
      <Container>
        <Reveal className="contact-panel">
          <p className="eyebrow">{copy.contact.kicker}</p>
          <h2 id="contact-title">{copy.contact.title}</h2>
          <p className="contact-description">{copy.contact.description}</p>
          <Button href={`mailto:${profile.contact.email}`}>
            {copy.contact.action}
            <ArrowUpRight size={18} aria-hidden="true" />
          </Button>
          <div className="contact-links">
            <a className="contact-link" href={`mailto:${profile.contact.email}`}>
              <Mail size={17} aria-hidden="true" />
              <span>{profile.contact.email}</span>
            </a>
            <a
              className="contact-link"
              href={profile.contact.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Github size={17} aria-hidden="true" />
              <span>YangGuanyuhan</span>
            </a>
            <button className="copy-button" onClick={copyEmail} type="button">
              {copyStatus === 'success' ? (
                <Check size={15} aria-hidden="true" />
              ) : (
                <Copy size={15} aria-hidden="true" />
              )}
              {copyStatus === 'success' ? copy.contact.copied : copy.contact.copy}
            </button>
          </div>
          <span className="copy-status" role="status">
            {copyStatus === 'success'
              ? copy.contact.copySuccess
              : copyStatus === 'error'
                ? copy.contact.copyFailure
                : ''}
          </span>
        </Reveal>
      </Container>
    </section>
  )
}
