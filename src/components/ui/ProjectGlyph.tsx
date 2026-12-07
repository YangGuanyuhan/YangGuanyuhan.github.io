export default function ProjectGlyph({ id }: { id: number }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <g stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        {id === 1 && (
          <>
            <path d="M9 4H4v5m11 11h5v-5M4 15v5h5m11-11V4h-5M7 8l10 8M7 16l10-8" />
            <circle cx="7" cy="8" r="1.5" fill="currentColor" />
            <circle cx="17" cy="16" r="1.5" fill="currentColor" />
          </>
        )}
        {id === 2 && (
          <>
            <ellipse cx="12" cy="5" rx="7" ry="3" />
            <path d="M5 5v14c0 4 14 4 14 0V5M5 12c0 4 14 4 14 0" />
          </>
        )}
        {id === 3 && (
          <>
            <circle cx="12" cy="4.5" r="2" />
            <path d="m5 9 7 2 7-2m-7-2v7m0 0-5 7m5-7 5 7M3 3v3m0-3h3m15 15v3h-3" />
          </>
        )}
        {id === 4 && (
          <>
            <path d="M4 4v16h16M8 15v-4m5 4V7m5 8v-6" />
          </>
        )}
      </g>
    </svg>
  )
}
