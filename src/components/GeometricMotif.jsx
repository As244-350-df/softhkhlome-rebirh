import React from 'react'

/**
 * Geometric split-disc matrix inspired by editorial Swiss/brand-book geometry.
 * Renders crisp SVG circles partitioned diagonally, horizontally, or vertically
 * in Crisp White, Soft Sky-Cobalt, and Deep Navy-Cobalt—zero clutter, high contrast.
 */
const SPLIT_PATTERNS = [
  'vertical', 'horizontal', 'diag-right', 'diag-left', 'vertical-inv', 'diag-right',
  'diag-left', 'vertical', 'horizontal-inv', 'diag-left', 'vertical', 'diag-right-inv',
  'horizontal', 'diag-right', 'vertical-inv', 'horizontal', 'diag-left', 'vertical',
  'vertical', 'diag-left-inv', 'horizontal', 'vertical', 'diag-right', 'horizontal-inv'
]

function renderHalfMask(mode) {
  switch (mode) {
    case 'vertical':
      return <rect x="0" y="0" width="12" height="24" />
    case 'vertical-inv':
      return <rect x="12" y="0" width="12" height="24" />
    case 'horizontal':
      return <rect x="0" y="0" width="24" height="12" />
    case 'horizontal-inv':
      return <rect x="0" y="12" width="24" height="12" />
    case 'diag-left':
      return <polygon points="0,0 24,0 0,24" />
    case 'diag-left-inv':
      return <polygon points="24,0 24,24 0,24" />
    case 'diag-right-inv':
      return <polygon points="0,24 24,24 24,0" />
    case 'diag-right':
    default:
      return <polygon points="0,0 24,0 24,24" />
  }
}

export function SplitDiscMatrix({
  rows = 4,
  cols = 6,
  size = 22,
  gap = 12,
  variant = 'on-cobalt',
  className = ''
}) {
  const uid = React.useId().replace(/:/g, '')
  const count = rows * cols
  const primaryHalf = variant === 'on-light' ? '#004CF6' : '#FFFFFF'
  const secondaryHalf =
    variant === 'on-light'
      ? 'rgba(0, 76, 246, 0.22)'
      : 'rgba(147, 197, 253, 0.34)'

  return (
    <div
      className={className}
      aria-hidden="true"
      style={{
        display: 'grid',
        gridTemplateColumns: `repeat(${cols}, ${size}px)`,
        gap: `${gap}px`,
        width: 'fit-content'
      }}
    >
      {Array.from({ length: count }).map((_, idx) => {
        const mode = SPLIT_PATTERNS[idx % SPLIT_PATTERNS.length]
        const clipId = `sk-disc-${uid}-${idx}`
        return (
          <svg
            key={idx}
            width={size}
            height={size}
            viewBox="0 0 24 24"
            style={{ display: 'block', flexShrink: 0 }}
          >
            <defs>
              <clipPath id={clipId}>
                <circle cx="12" cy="12" r="11.5" />
              </clipPath>
            </defs>
            <g clipPath={`url(#${clipId})`}>
              <circle cx="12" cy="12" r="11.5" fill={secondaryHalf} />
              <g fill={primaryHalf}>{renderHalfMask(mode)}</g>
            </g>
          </svg>
        )
      })}
    </div>
  )
}

/**
 * Editorial 2x2 contrasting specimen grid (inspired by typographic brand-system blocks).
 * Expects up to 4 items: [{ label, sublabel, tone: 'deep'|'soft'|'tint'|'cyan' }]
 */
export function SpecimenGrid2x2({ items = [] }) {
  const toneStyles = {
    deep: {
      bg: '#021B6B',
      fg: '#FFFFFF',
      sub: 'rgba(255, 255, 255, 0.8)'
    },
    soft: {
      bg: '#93B4FF',
      fg: '#060913',
      sub: 'rgba(6, 9, 19, 0.78)'
    },
    cobalt: {
      bg: '#004CF6',
      fg: '#FFFFFF',
      sub: 'rgba(255, 255, 255, 0.86)'
    },
    sky: {
      bg: '#7DD3FC',
      fg: '#060913',
      sub: 'rgba(6, 9, 19, 0.78)'
    }
  }

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
        gap: '0.65rem'
      }}
    >
      {items.slice(0, 4).map((item, idx) => {
        const palette = toneStyles[item.tone] || toneStyles[['deep', 'soft', 'cobalt', 'sky'][idx % 4]]
        return (
          <div
            key={item.label || idx}
            className="p-3 d-flex flex-column justify-content-center align-items-center text-center"
            style={{
              backgroundColor: palette.bg,
              color: palette.fg,
              borderRadius: '8px',
              minHeight: '88px'
            }}
          >
            <span
              className="tabular-nums"
              style={{
                fontFamily: "'Poppins', system-ui, sans-serif",
                fontWeight: 700,
                fontSize: '1.25rem',
                lineHeight: 1.15,
                color: palette.fg
              }}
            >
              {item.label}
            </span>
            {item.sublabel && (
              <span
                style={{
                  fontSize: '0.72rem',
                  fontWeight: 600,
                  marginTop: '0.2rem',
                  color: palette.sub
                }}
              >
                {item.sublabel}
              </span>
            )}
          </div>
        )
      })}
    </div>
  )
}
