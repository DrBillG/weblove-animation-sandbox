import { Link } from 'react-router-dom'
import { LottieExport } from '../components/LottieExport'

export function BridgePage() {
  return (
    <main className="level-page bridge-page">
      <p className="eyebrow">Export · Bridge · Consume</p>
      <h1>Export, live.</h1>
      <p className="lede">
        Not a screenshot. A free Lottie JSON playing as SVG in the browser.
      </p>

      <LottieExport />

      <section className="quest-plan" aria-label="The export chain">
        <h2>The chain</h2>
        <ol>
          <li>
            <strong>Export</strong> — Lottie <code>.json</code> (LottieFiles
            lf20_UJNc2t, gift box “Yey!”)
          </li>
          <li>
            <strong>Bridge</strong> — this Vite page (and the Lovable app at{' '}
            <a href="https://live-lottie-export.lovable.app">
              live-lottie-export.lovable.app
            </a>
            )
          </li>
          <li>
            <strong>Consume</strong> — this published URL, looping while in
            view, paused when you scroll it away
          </li>
        </ol>
      </section>

      <p className="lede">
        Scroll down. Playback pauses off-screen so the page stays cheap, then
        resumes when you come back.
      </p>
      <div className="bridge-spacer" aria-hidden="true" />
      <p className="lede">
        Out of sight, at rest. <a href="#top">Back to the live export</a>
      </p>

      <p className="back-row">
        <Link to="/">← All levels</Link>
      </p>
    </main>
  )
}
