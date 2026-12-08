import { useLanguage } from '@/context/LanguageContext'
import { Fragment, type CSSProperties } from 'react'

export default function HeroText() {
  const { copy } = useLanguage()
  return (
    <>
      <p className="hero-intro">{copy.hero.intro}</p>
      <h1 id="hero-title" aria-label={copy.hero.title.join(' ')}>
        {copy.hero.title.map((line, lineIndex) => (
          <span key={line} className="hero-display-line" aria-hidden="true">
            {line.split(' ').map((word, wordIndex) => (
              <Fragment key={`${line}-${wordIndex}`}>
                {wordIndex > 0 ? ' ' : null}
                <span className="hero-word-window">
                  <span
                    className="hero-word"
                    style={
                      {
                        '--word-delay': `${0.1 + lineIndex * 0.28 + wordIndex * 0.08}s`,
                      } as CSSProperties
                    }
                  >
                    {word}
                  </span>
                </span>
              </Fragment>
            ))}
          </span>
        ))}
      </h1>
      <p className="hero-description">{copy.hero.description}</p>
    </>
  )
}
