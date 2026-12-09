import { Link } from 'react-router-dom'
import { RestraintStudio } from '../components/RestraintStudio'

export function RestraintPage() {
  return (
    <main className="restraint-page">
      <p className="eyebrow">Restraint</p>
      <h1>Busy, then calm</h1>
      <p className="lede">
        Same page, two motion budgets. Busy keeps every loop it can name.
        Calm keeps only motion that has a job: one entrance stagger, one hover
        lift.
      </p>
      <RestraintStudio />
      <p className="back-row">
        <Link to="/">← All levels</Link>
      </p>
    </main>
  )
}
