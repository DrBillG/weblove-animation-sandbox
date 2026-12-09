import { Link } from 'react-router-dom'
import './ShipPage.css'

export function PipelinePage() {
  return (
    <main className="ship pipeline">
      <p className="eyebrow">Portfolio · one page</p>
      <h1>Four tools, one shippable page.</h1>
      <p className="lede">
        The job was to take one product through a chain of at least four tools,
        keep the page under 3MB, hold frame rate on a mid-range phone, and sell
        the same build for $300–$1,000.
      </p>

      <article className="pipeline-post">
        <h2>The product</h2>
        <p>
          Veritas Online Bible School needed a Q1 intelligent landing — not
          another screenshot of a course. The live case study is{' '}
          <Link to="/ship">/ship</Link>.
        </p>

        <h2>Every tool’s role</h2>
        <ol>
          <li>
            <strong>Granola.</strong> Brief. Role, numbers, and the Q1–Q3
            Veritas focus came from dated meeting notes (28 students and $26.9k
            annual on 30 Nov 2026; students calling the rebuilt look “awesome”
            on 2 Nov 2026). Copy was not invented.
          </li>
          <li>
            <strong>Relume.</strong> Sitemap. The page is wired as Navbar,
            Header, Logo list, Features, Stats, Testimonial, CTA, Footer — Relume
            library section types, in that order, so the IA is a document, not a
            moodboard.
          </li>
          <li>
            <strong>Rive.</strong> Bridged motion. A 58KB{' '}
            <code>vehicles.riv</code> sample (CC BY) plays through the official
            canvas runtime. IntersectionObserver lazy-loads it near the
            viewport, autoplays in view, and pauses off-screen so a mid-range
            phone is not compositing a loop it cannot see.
          </li>
          <li>
            <strong>This published page (Lovable sister + Vite consume).</strong>{' '}
            Consume. The export is not a still. It is a live canvas on a
            public URL, with a second route that is this post.
          </li>
        </ol>

        <h2>Weight and frame rate</h2>
        <p>
          Budget: under 3MB total. The Rive file is 58KB. The player is a
          separate JS chunk, loaded only when the stage nears the fold. CSS
          handles type and layout. On a throttled 375px viewport the canvas
          reports <code>paused</code> once it leaves the screen, so the
          main thread is not painting parked motion.
        </p>

        <h2>The offer</h2>
        <p>
          Same stack, sold as a 14-day service to one small business:{' '}
          <strong>$497</strong> (band $300–$1,000). Deliverable: one live
          multi-tool page. Close includes a written testimonial. First outreach
          sits as a Gmail draft to Vigoa Cuisine (already in the MechLabs
          thread), ready to send.
        </p>

        <p>
          Paying customer + signed testimonial still have to come back from
          that offer. The page, the pipeline, and the invoice language are
          ready.
        </p>

        <p className="ship-actions">
          <Link className="ship-btn" to="/ship">
            See the live page
          </Link>
          <a href="mailto:maxgrace1@gmail.com">Ask for the $497 slot</a>
        </p>
      </article>

      <p className="back-row">
        <Link to="/">← Weblove</Link>
      </p>
    </main>
  )
}
