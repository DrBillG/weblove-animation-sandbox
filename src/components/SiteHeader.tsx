import { Link, NavLink } from 'react-router-dom'
import { levels } from '../data/levels'

export function SiteHeader() {
  return (
    <header className="site-header">
      <Link to="/" className="logo">
        Weblove
      </Link>
      <nav className="level-nav" aria-label="Levels">
        {levels.map((level) => (
          <NavLink
            key={level.id}
            to={`/${level.slug}`}
            className={({ isActive }) =>
              isActive ? 'level-nav-link is-active' : 'level-nav-link'
            }
          >
            L{level.id}
          </NavLink>
        ))}
        <NavLink
          to="/ship"
          className={({ isActive }) =>
            isActive ? 'level-nav-link is-active' : 'level-nav-link'
          }
        >
          Ship
        </NavLink>
        <NavLink
          to="/bridge"
          className={({ isActive }) =>
            isActive ? 'level-nav-link is-active' : 'level-nav-link'
          }
        >
          Export
        </NavLink>
        <NavLink
          to="/restraint"
          className={({ isActive }) =>
            isActive ? 'level-nav-link is-active' : 'level-nav-link'
          }
        >
          Calm
        </NavLink>
      </nav>
    </header>
  )
}
