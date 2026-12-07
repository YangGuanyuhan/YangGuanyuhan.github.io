import { useEffect, useRef, useState } from 'react'
import { useInView } from 'motion/react'
import { Pause, Play } from 'lucide-react'
import { useLanguage } from '@/context/LanguageContext'

export default function LiveMedia({
  name,
  poster,
  alt,
  className = '',
  autoPlay = true,
  controls = false,
  sizes = '100vw',
  srcSet,
  width,
  height,
  aspectRatio,
}: {
  name?: string
  poster: string
  alt: string
  className?: string
  autoPlay?: boolean
  controls?: boolean
  sizes?: string
  srcSet?: string
  width: number
  height: number
  aspectRatio?: number
}) {
  const { language } = useLanguage()
  const ref = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const visible = useInView(ref, { amount: 0.05 })
  const seen = useInView(ref, { once: true, margin: '120px' })
  const [playing, setPlaying] = useState(false)
  const [userPaused, setUserPaused] = useState(false)
  const shouldPlay = autoPlay && visible && !userPaused
  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    if (shouldPlay) {
      if (!controls) {
        video.muted = true
        video.defaultMuted = true
      }
      void video.play().catch(() => {})
    } else video.pause()
  }, [shouldPlay, seen, visible, controls])
  const toggle = () => {
    const video = videoRef.current
    if (!video) return
    if (video.paused) {
      setUserPaused(false)
      void video.play().catch(() => {})
    } else {
      setUserPaused(true)
      video.pause()
    }
  }
  return (
    <div
      ref={ref}
      className={`live-media ${className}`}
      style={aspectRatio ? { aspectRatio } : undefined}
    >
      {name ? (
        <video
          ref={videoRef}
          src={seen ? `/media/${name}.mp4` : undefined}
          poster={poster}
          width={width}
          height={height}
          aria-label={alt}
          autoPlay={shouldPlay}
          loop={autoPlay}
          muted
          playsInline
          preload="none"
          controls={controls}
          onCanPlay={(event) => {
            if (shouldPlay) void event.currentTarget.play().catch(() => {})
          }}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
        />
      ) : (
        <img
          src={poster}
          srcSet={srcSet}
          sizes={sizes}
          alt={alt}
          width={width}
          height={height}
          loading="lazy"
          decoding="async"
        />
      )}
      {name && !controls && (
        <button
          type="button"
          className="media-toggle"
          onClick={toggle}
          aria-label={
            language === 'en'
              ? `${playing ? 'Pause' : 'Play'} live photo: ${alt}`
              : `${playing ? '暂停' : '播放'}实况：${alt}`
          }
          aria-pressed={playing}
        >
          {playing ? <Pause size={15} aria-hidden="true" /> : <Play size={15} aria-hidden="true" />}
          <span>{language === 'en' ? (playing ? 'Live' : 'Play') : playing ? '实况' : '播放'}</span>
        </button>
      )}
    </div>
  )
}
