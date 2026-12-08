import { useEffect, useState, type CSSProperties } from 'react'

const METRIC_VALUE = 1284
const METRIC_LABEL = 'pages shipped this month'
const DIGITS = Array.from({ length: 10 }, (_, i) => i)

function RollingDigit({ digit, delayMs }: { digit: number; delayMs: number }) {
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const frame = requestAnimationFrame(() => setReady(true))
    return () => cancelAnimationFrame(frame)
  }, [])

  return (
    <span className="digit-window" aria-hidden="true">
      <span
        className={`digit-strip${ready ? ' is-rolling' : ''}`}
        style={
          {
            '--digit': digit,
            '--delay': `${delayMs}ms`,
          } as CSSProperties
        }
      >
        {DIGITS.map((n) => (
          <span key={n} className="digit-face">
            {n}
          </span>
        ))}
      </span>
    </span>
  )
}

function RollingMetric({ value }: { value: number }) {
  const formatted = value.toLocaleString('en-US')
  const chars = formatted.split('')

  return (
    <p className="metric" aria-label={`${formatted} ${METRIC_LABEL}`}>
      <span className="metric-value">
        {chars.map((char, index) =>
          /\d/.test(char) ? (
            <RollingDigit
              key={`d-${index}`}
              digit={Number(char)}
              delayMs={index * 90}
            />
          ) : (
            <span key={`s-${index}`} className="metric-sep">
              {char}
            </span>
          ),
        )}
      </span>
      <span className="metric-label">{METRIC_LABEL}</span>
    </p>
  )
}

export function FirstMotionStage() {
  return (
    <div className="first-motion">
      <p className="first-motion-kicker">Cockpit · load</p>
      <p className="first-motion-headline">First motion in the loop.</p>
      <RollingMetric value={METRIC_VALUE} />
      <p className="first-motion-copy">
        Prompt, generate, refine, ship — fake metric, real animation.
      </p>
    </div>
  )
}
