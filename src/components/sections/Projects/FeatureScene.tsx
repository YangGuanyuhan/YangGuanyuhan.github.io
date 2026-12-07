import { useReducedMotionPreference as useReducedMotion } from '@/hooks/useReducedMotionPreference'
import { useState, type PointerEvent } from 'react'
import * as m from 'motion/react-m'
import { useMotionValue, useSpring } from 'motion/react'
import { RotateCcw } from 'lucide-react'
import { useLanguage } from '@/context/LanguageContext'

const points = [
  [110, 82, 570, 75],
  [143, 139, 605, 132],
  [196, 64, 663, 67],
  [232, 180, 697, 168],
  [172, 106, 640, 100],
  [263, 111, 728, 119],
  [96, 176, 558, 166],
  [202, 218, 667, 213],
]
const cloud = Array.from({ length: 48 }, (_, i) => ({
  x: 64 + ((i * 67) % 247),
  y: 46 + ((i * 43) % 199),
  r: i % 5 === 0 ? 2.2 : 1.1,
}))

export default function FeatureScene() {
  const { copy } = useLanguage()
  const reduceMotion = useReducedMotion()
  const [sequence, setSequence] = useState(0)
  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)
  const x = useSpring(pointerX, { stiffness: 95, damping: 24 })
  const y = useSpring(pointerY, { stiffness: 95, damping: 24 })
  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (reduceMotion || event.pointerType !== 'mouse') return
    const box = event.currentTarget.getBoundingClientRect()
    pointerX.set(((event.clientX - box.left) / box.width - 0.5) * 12)
    pointerY.set(((event.clientY - box.top) / box.height - 0.5) * 8)
  }
  return (
    <div
      className="feature-scene"
      onPointerMove={onPointerMove}
      onPointerLeave={() => {
        pointerX.set(0)
        pointerY.set(0)
      }}
    >
      <div className="feature-scene-top">
        <span>
          ALIKED <span aria-hidden="true">×</span> LIGHTGLUE
        </span>
        <button
          type="button"
          className="replay-button"
          onClick={() => setSequence((value) => value + 1)}
        >
          <RotateCcw size={14} aria-hidden="true" />
          {copy.work.replay}
        </button>
      </div>
      <m.div className="feature-field" style={{ x: reduceMotion ? 0 : x, y: reduceMotion ? 0 : y }}>
        <svg viewBox="0 0 840 290" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="field-fill" x1="0" y1="0" x2="0" y2="1">
              <stop stopColor="#ffffff" stopOpacity=".07" />
              <stop offset="1" stopColor="#ffffff" stopOpacity=".015" />
            </linearGradient>
          </defs>
          <rect
            x="40"
            y="24"
            width="302"
            height="244"
            rx="18"
            fill="url(#field-fill)"
            stroke="#fff"
            strokeOpacity=".17"
          />
          <rect
            x="498"
            y="24"
            width="302"
            height="244"
            rx="18"
            fill="url(#field-fill)"
            stroke="#fff"
            strokeOpacity=".17"
          />
          {[0, 458].map((offset) => (
            <g key={offset} transform={`translate(${offset} 0)`}>
              {cloud.map((point, index) => (
                <circle
                  key={index}
                  cx={point.x}
                  cy={point.y}
                  r={point.r}
                  fill="#fff"
                  opacity={index % 5 === 0 ? 0.28 : 0.12}
                />
              ))}
              <path
                d="M61 227 115 154 158 179 221 99 319 230"
                stroke="#fff"
                strokeOpacity=".12"
                fill="#fff"
                fillOpacity=".025"
              />
              <path
                d="M60 62V45h17m228 0h17v17M60 230v17h17m228 0h17v-17"
                stroke="#fff"
                strokeOpacity=".5"
                strokeWidth="1.5"
              />
            </g>
          ))}
          <g key={sequence}>
            {points.map(([x1, y1, x2, y2], index) => (
              <g key={index}>
                <path d={`M${x1} ${y1}L${x2} ${y2}`} stroke="#fff" strokeOpacity=".1" />
                <m.path
                  d={`M${x1} ${y1}L${x2} ${y2}`}
                  stroke="#fff"
                  strokeWidth="1.1"
                  initial={reduceMotion ? false : { pathLength: 0, opacity: 0.1 }}
                  whileInView={{ pathLength: 1, opacity: index % 2 === 0 ? 0.7 : 0.35 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.9, delay: index * 0.07, ease: 'easeOut' }}
                />
                <circle cx={x1} cy={y1} r="3.3" fill="#f5f5f7" />
                <circle cx={x2} cy={y2} r="3.3" fill="#f5f5f7" />
              </g>
            ))}
          </g>
          <rect
            x="370"
            y="122"
            width="100"
            height="40"
            rx="20"
            fill="#242429"
            stroke="#fff"
            strokeOpacity=".2"
          />
          <text
            x="420"
            y="147"
            textAnchor="middle"
            fill="#f5f5f7"
            fontSize="12"
            fontFamily="monospace"
          >
            LightGlue
          </text>
        </svg>
      </m.div>
      <div className="feature-stages">
        <span>{copy.work.sceneLeft}</span>
        <span>{copy.work.sceneMiddle}</span>
        <span>{copy.work.sceneRight}</span>
      </div>
      <p className="concept-caption">{copy.work.concept}</p>
    </div>
  )
}
