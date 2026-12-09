import { useState } from 'react'
import './RestraintStudio.css'

const FEATURES = [
  { title: 'Close the books', copy: 'A weekly close that fits on one screen.' },
  { title: 'See the cash', copy: 'Runway without a second spreadsheet.' },
  { title: 'Send the pack', copy: 'A PDF your accountant will actually open.' },
]

type Mode = 'busy' | 'calm'

export function RestraintStudio() {
  const [mode, setMode] = useState<Mode>('busy')

  return (
    <div className="studio-wrap">
      <div className="studio-toolbar" role="group" aria-label="Motion budget">
        <button
          type="button"
          className={`studio-toggle${mode === 'busy' ? ' is-on' : ''}`}
          aria-pressed={mode === 'busy'}
          onClick={() => setMode('busy')}
        >
          Busy
        </button>
        <button
          type="button"
          className={`studio-toggle${mode === 'calm' ? ' is-on' : ''}`}
          aria-pressed={mode === 'calm'}
          onClick={() => setMode('calm')}
        >
          Calm
        </button>
        <p className="studio-legend">
          {mode === 'busy'
            ? 'Eight looping effects. None of them change a decision.'
            : 'Kept: one ease-out stagger on load (under 1s), 300ms hover lift. Everything else cut.'}
        </p>
      </div>

      <article
        key={mode}
        className={`studio studio--${mode}`}
        aria-label={`Northlight landing, ${mode} motion`}
      >
        <p className="studio-badge">Live demo</p>
        <p className="studio-brand">Northlight</p>
        <h2 className="studio-title">Books that stay out of the way.</h2>
        <p className="studio-lede">
          Ledger, runway, and a close checklist for studios that already have
          enough noise.
        </p>
        <p className="studio-cta-shell">
          <a className="studio-cta" href="#northlight-cta">
            Book a quiet walkthrough
          </a>
        </p>

        <ul className="studio-grid">
          {FEATURES.map((item) => (
            <li key={item.title} className="studio-card-shell">
              <div className="studio-card">
                <span className="studio-card-title">{item.title}</span>
                <span className="studio-card-copy">{item.copy}</span>
              </div>
            </li>
          ))}
        </ul>
        <p id="northlight-cta" className="studio-foot">
          Same copy in both modes. Only the motion budget changes.
        </p>
      </article>
    </div>
  )
}
