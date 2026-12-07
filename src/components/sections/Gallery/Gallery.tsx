import { useEffect, useRef, useState } from 'react'
import { Expand, X } from 'lucide-react'
import Section from '@/components/layout/Section'
import SectionTitle from '@/components/layout/SectionTitle'
import LiveMedia from '@/components/ui/LiveMedia'
import { galleryPhotos, photoPoster, type GalleryPhoto } from '@/data/gallery'
import { useLanguage } from '@/context/LanguageContext'
export default function Gallery() {
  const { copy, language } = useLanguage()
  const dialog = useRef<HTMLDialogElement>(null)
  const [selected, setSelected] = useState<GalleryPhoto | null>(null)
  useEffect(() => {
    if (selected && !dialog.current?.open) dialog.current?.showModal()
    else if (!selected && dialog.current?.open) dialog.current.close()
  }, [selected])
  return (
    <Section id="gallery" className="gallery-section">
      <SectionTitle
        id="gallery-title"
        kicker={copy.gallery.kicker}
        title={copy.gallery.title}
        description={copy.gallery.description}
      />
      <div className="gallery-grid">
        {galleryPhotos.map((photo) => (
          <figure className="gallery-item" key={photo.name}>
            <LiveMedia
              className="gallery-media"
              autoPlay={!selected}
              name={photo.motion ? photo.name : undefined}
              poster={photoPoster(photo)}
              srcSet={`/images/${photo.name}-small.webp 480w, /images/${photo.name}.webp 960w${photo.large ? `, /images/${photo.name}-large.webp 1600w` : ''}`}
              sizes="(max-width: 767px) calc(100vw - 32px), (max-width: 1050px) 45vw, 32vw"
              width={photo.width}
              height={photo.height}
              aspectRatio={photo.width / photo.height}
              alt={photo.alt[language]}
            />
            <figcaption>
              <div>
                <span className="eyebrow">{photo.label}</span>
                <h3>{photo.title[language]}</h3>
              </div>
              <button
                type="button"
                className="expand-media"
                onClick={() => setSelected(photo)}
                aria-label={
                  language === 'en' ? `Enlarge: ${photo.title.en}` : `放大查看：${photo.title.zh}`
                }
              >
                <Expand size={17} aria-hidden="true" />
              </button>
            </figcaption>
          </figure>
        ))}
      </div>
      <dialog
        ref={dialog}
        className="media-dialog"
        onClose={() => setSelected(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close()
        }}
        aria-label={selected?.title[language]}
      >
        <button
          type="button"
          className="dialog-close"
          onClick={() => dialog.current?.close()}
          aria-label={language === 'en' ? 'Close photo viewer' : '关闭照片查看器'}
        >
          <X size={24} />
        </button>
        {selected && (
          <>
            <LiveMedia
              key={selected.name}
              className="dialog-media"
              name={selected.motion ? selected.name : undefined}
              poster={photoPoster(selected)}
              width={selected.width}
              height={selected.height}
              alt={selected.alt[language]}
              controls
            />
            <p>{selected.title[language]}</p>
          </>
        )}
      </dialog>
    </Section>
  )
}
