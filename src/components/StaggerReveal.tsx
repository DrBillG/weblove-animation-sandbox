import { useEffect, useRef, useState, type CSSProperties } from 'react'

const CARDS = [
  { title: 'Fade', copy: 'Opacity only — compositor cheap.' },
  { title: 'Slide', copy: 'A few pixels up, not a leap.' },
  { title: 'Stagger', copy: 'Same curve, delayed starts.' },
  { title: 'Settle', copy: 'Ease-out, then stop. Once.' },
]

function prefersReducedMotion() {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
}

export function StaggerReveal() {
  const sectionRef = useRef<HTMLElement>(null)
  const [inView, setInView] = useState(prefersReducedMotion)

  useEffect(() => {
    const node = sectionRef.current
    if (!node || inView) {
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) {
          return
        }
        setInView(true)
        observer.disconnect()
      },
      { threshold: 0.35 },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [inView])

  return (
    <section
      ref={sectionRef}
      className={`stagger-reveal${inView ? ' is-inview' : ''}`}
      aria-label="Staggered card reveal"
    >
      <p className="stagger-kicker">Under 1s · ease-out · once</p>
      <h3 className="stagger-heading">One sequence, then rest</h3>
      <ul className="stagger-row">
        {CARDS.map((card, index) => (
          <li
            key={card.title}
            className="stagger-card"
            style={{ '--stagger-index': String(index) } as CSSProperties}
          >
            <span className="stagger-card-title">{card.title}</span>
            <span className="stagger-card-copy">{card.copy}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}
