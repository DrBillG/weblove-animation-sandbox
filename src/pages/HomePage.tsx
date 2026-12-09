import { Link } from 'react-router-dom'
import { levels } from '../data/levels'

export function HomePage() {
  return (
    <main className="home">
      <section className="home-hero">
        <p className="eyebrow">Animation Sandbox</p>
        <h1>Weblove</h1>
        <p className="lede">
          One repo for the whole course. Each level route holds that quest&apos;s
          main output as you ship it.
        </p>
      </section>

      <p className="lede">
        Live export proof:{' '}
        <Link to="/bridge">Lottie JSON → this page</Link>
        {' · '}
        <a href="https://live-lottie-export.lovable.app">Lovable publish</a>
        <br />
        Four-tool ship:{' '}
        <Link to="/ship">Veritas landing</Link>
        {' · '}
        <Link to="/pipeline">pipeline post</Link>
      </p>

      <section className="level-grid" aria-label="Course levels">
        {levels.map((level) => (
          <Link
            key={level.id}
            to={`/${level.slug}`}
            className="level-link"
          >
            <span className="level-index">Level {level.id}</span>
            <span className="level-title">{level.title}</span>
            <span className="level-quest">{level.quest}</span>
            <span className="level-status">{level.status}</span>
          </Link>
        ))}
      </section>
    </main>
  )
}
