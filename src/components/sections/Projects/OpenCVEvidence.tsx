import { useRef } from 'react'
import { ArrowUpRight, Expand, X } from 'lucide-react'
import { useLanguage } from '@/context/LanguageContext'

const certificate = '/documents/opencv-summer-of-ai-2026.pdf'

export default function OpenCVEvidence() {
  const { copy } = useLanguage()
  const dialog = useRef<HTMLDialogElement>(null)
  return (
    <div className="opencv-evidence">
      <figure className="matching-evidence">
        <figcaption>
          <span>{copy.work.matchingTitle}</span>
          <button
            type="button"
            className="matching-expand"
            onClick={() => dialog.current?.showModal()}
            aria-label={copy.work.matchingExpand}
          >
            {copy.work.matchingExpand}
            <Expand size={17} aria-hidden="true" />
          </button>
        </figcaption>
        <button
          type="button"
          className="matching-image-button"
          onClick={() => dialog.current?.showModal()}
          aria-label={copy.work.matchingExpand}
        >
          <img
            src="/images/opencv-matching.webp"
            srcSet="/images/opencv-matching-small.webp 480w, /images/opencv-matching.webp 960w, /images/opencv-matching-large.webp 1489w"
            sizes="(max-width: 767px) calc(100vw - 72px), (max-width: 1200px) 82vw, 1024px"
            width={1489}
            height={1091}
            alt={copy.work.matchingAlt}
            loading="lazy"
            decoding="async"
          />
        </button>
      </figure>
      <a className="certificate-card" href={certificate} target="_blank" rel="noopener noreferrer">
        <img
          src="/images/opencv-certificate.webp"
          srcSet="/images/opencv-certificate-small.webp 480w, /images/opencv-certificate.webp 960w, /images/opencv-certificate-large.webp 1600w"
          sizes="(max-width: 620px) calc(100vw - 104px), 360px"
          width={1800}
          height={1273}
          alt={copy.work.certificateAlt}
          loading="lazy"
          decoding="async"
        />
        <div>
          <p className="eyebrow">{copy.work.certificateKicker}</p>
          <h4>OpenCV Summer of AI 2026</h4>
          <p className="certificate-project">AI Feature Extraction &amp; LightGlue Matching</p>
          <p className="certificate-date">{copy.work.certificateDate}</p>
          <span className="certificate-action">
            {copy.work.certificateAction}
            <ArrowUpRight size={17} aria-hidden="true" />
          </span>
        </div>
      </a>
      <dialog
        ref={dialog}
        className="media-dialog matching-dialog"
        aria-label={copy.work.matchingTitle}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close()
        }}
      >
        <button
          type="button"
          className="dialog-close"
          onClick={() => dialog.current?.close()}
          aria-label={copy.work.matchingClose}
        >
          <X size={24} aria-hidden="true" />
        </button>
        <img
          src="/images/opencv-matching-large.webp"
          width={1489}
          height={1091}
          alt={copy.work.matchingAlt}
          loading="lazy"
        />
        <p>{copy.work.matchingTitle}</p>
      </dialog>
    </div>
  )
}
