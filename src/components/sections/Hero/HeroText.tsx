import { useReducedMotionPreference as useReducedMotion } from '@/hooks/useReducedMotionPreference'
import { useLanguage } from '@/context/LanguageContext'
import * as m from 'motion/react-m'

export default function HeroText() {
  const { copy } = useLanguage()
  const reduceMotion = useReducedMotion()
  return (
    <>
      <p className="hero-intro">{copy.hero.intro}</p>
      <h1 id="hero-title">
        {copy.hero.title.map((line, index) => (
          <m.span
            key={index}
            className="hero-display-line"
            initial={reduceMotion ? false : { y: 32 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.9, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            {line}
          </m.span>
        ))}
      </h1>
      <p className="hero-description">{copy.hero.description}</p>
    </>
  )
}
