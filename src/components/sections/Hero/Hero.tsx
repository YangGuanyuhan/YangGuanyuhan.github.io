import { useReducedMotionPreference as useReducedMotion } from '@/hooks/useReducedMotionPreference'
import { useRef } from 'react'
import { ArrowUpRight } from 'lucide-react'
import * as m from 'motion/react-m'
import { useScroll, useTransform } from 'motion/react'
import Container from '@/components/layout/Container'
import { useLanguage } from '@/context/LanguageContext'
import HeroText from './HeroText'
import HeroCTA from './HeroCTA'
import LiveMedia from '@/components/ui/LiveMedia'

export default function Hero() {
  const { copy } = useLanguage()
  const sceneRef = useRef<HTMLElement>(null)
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: sceneRef, offset: ['start end', 'end start'] })
  const imageY = useTransform(scrollYProgress, [0, 1], [-18, 18])
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.06, 1.01])
  return (
    <section id="hero" className="hero" aria-labelledby="hero-title">
      <Container>
        <div className="hero-copy">
          <HeroText />
          <HeroCTA />
        </div>
      </Container>
      <div className="hero-scene-wrap">
        <m.figure ref={sceneRef} className="hero-scene">
          <m.div
            className="hero-film"
            style={{ y: reduceMotion ? 0 : imageY, scale: reduceMotion ? 1 : imageScale }}
          >
            <LiveMedia
              name="sardine-dive"
              poster="/images/sardine-dive-large.webp"
              alt={copy.hero.photoAlt}
              width={1600}
              height={900}
            />
          </m.div>
          <figcaption>
            <div>
              <span className="photo-eyebrow">OFFLINE, ON PURPOSE.</span>
              <h2>{copy.hero.photoTitle}</h2>
              <p>{copy.hero.photoNote}</p>
            </div>
            <a href="#gallery" className="scene-link">
              <span>{copy.hero.photoLink}</span>
              <ArrowUpRight size={19} aria-hidden="true" />
            </a>
          </figcaption>
        </m.figure>
      </div>
      <Container>
        <div className="focus-strip">
          {copy.hero.focus.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
      </Container>
    </section>
  )
}
