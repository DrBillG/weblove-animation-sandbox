import { Link } from 'react-router-dom'
import { RiveStage } from '../components/RiveStage'
import './ShipPage.css'

const HIRE_MAIL =
  'mailto:maxgrace1@gmail.com?subject=' +
  encodeURIComponent('Weblove motion site — $497') +
  '&body=' +
  encodeURIComponent(
    'Name:\nBusiness:\nCity:\nI want a live motion landing in 14 days at $497.\nI will provide a written testimonial after launch.\n',
  )

export function ShipPage() {
  return (
    <main className="ship">
      <header className="ship-nav" data-relume="Navbar">
        <p className="eyebrow">Veritas · case study</p>
        <nav aria-label="Ship">
          <Link to="/pipeline">Pipeline</Link>
          <a href={HIRE_MAIL}>Hire · $497</a>
        </nav>
      </header>

      <section className="ship-hero" data-relume="Header">
        <p className="eyebrow">Online Bible school</p>
        <h1>Scripture that actually teaches.</h1>
        <p className="lede">
          Veritas is Bill Giovannetti’s school: sequenced classes, rebuilt
          video, a Q1 landing that has to move without getting heavy.
        </p>
        <p className="ship-actions">
          <a className="ship-btn" href="mailto:maxgrace1@gmail.com">
            Ask about enrollment
          </a>
          <a className="ship-btn-ghost" href={HIRE_MAIL}>
            Buy this pipeline · $497
          </a>
        </p>
      </section>

      <RiveStage />

      <section className="ship-logos" data-relume="Logo list" aria-label="Tools in the chain">
        <p>Granola</p>
        <p>Relume</p>
        <p>Rive</p>
        <p>Lovable / this page</p>
      </section>

      <section className="ship-features" data-relume="Features list">
        <h2>What the Q1 page has to do</h2>
        <ul>
          <li>
            <strong>Name the offer.</strong> Intelligent landing, not a brochure
            PDF. One h1, one next step.
          </li>
          <li>
            <strong>Stay under 3MB.</strong> Rive file is 58KB. Runtime loads
            only near the fold. Nothing else autoplays off-screen.
          </li>
          <li>
            <strong>Hold frame rate on a phone.</strong> Canvas pauses when you
            scroll it away. CSS does the rest.
          </li>
        </ul>
      </section>

      <section className="ship-stats" data-relume="Stats">
        <div>
          <p className="ship-stat">28</p>
          <p>paying students (30 Nov 2026 dashboard)</p>
        </div>
        <div>
          <p className="ship-stat">$26.9k</p>
          <p>annual revenue on that same snapshot</p>
        </div>
        <div>
          <p className="ship-stat">$497</p>
          <p>what this pipeline costs a small business</p>
        </div>
      </section>

      <section className="ship-quote" data-relume="Testimonial">
        <blockquote>
          Students told him the rebuilt class look was “awesome.” That is Bill
          reporting his own users on 2 Nov 2026 — not a paid blurb, and not a
          stand-in for a client testimonial.
        </blockquote>
        <p>Source: Granola, Church Everywhere redesign with Flint.</p>
      </section>

      <section className="ship-cta" data-relume="CTA">
        <h2>Same build, sold as a service</h2>
        <p>
          Fourteen days. One live page. Four named tools. $300–$1,000 (this
          package is $497). Written testimonial is part of the close.
        </p>
        <p className="ship-actions">
          <a className="ship-btn" href={HIRE_MAIL}>
            Book the $497 slot
          </a>
          <Link to="/pipeline">Read the pipeline post</Link>
        </p>
      </section>

      <footer className="ship-foot" data-relume="Footer">
        <p>
          Relume section types, Granola brief, Rive runtime, published here.
        </p>
        <Link to="/">← Weblove</Link>
      </footer>
    </main>
  )
}
