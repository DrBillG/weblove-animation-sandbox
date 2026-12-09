import { Link, Navigate, useParams } from 'react-router-dom'
import { FirstMotionStage } from '../components/FirstMotionStage'
import { Level2Stage } from '../components/Level2Stage'
import { RestraintStudio } from '../components/RestraintStudio'
import { getLevel, type Level } from '../data/levels'

function QuestOutput({ level }: { level: Level }) {
  if (level.id === 1) {
    return <FirstMotionStage />
  }
  if (level.id === 2) {
    return <Level2Stage />
  }
  if (level.id === 3) {
    return <RestraintStudio />
  }
  return (
    <div className="empty-stage">
      <p>Empty stage — drop the Level {level.id} build here when you ship it.</p>
    </div>
  )
}

function hasQuestOutput(level: Level) {
  return level.id === 1 || level.id === 2 || level.id === 3
}

export function LevelPage() {
  const { slug = '' } = useParams()
  const level = getLevel(slug)

  if (!level) {
    return <Navigate to="/" replace />
  }

  return (
    <main className="level-page">
      <p className="eyebrow">Level {level.id}</p>
      <h1>{level.title}</h1>
      <p className="lede">{level.quest}</p>

      <section className="quest-plan" aria-labelledby="plan-heading">
        <h2 id="plan-heading">Quest plan</h2>
        <p>
          This route is reserved for Level {level.id}&apos;s main quest output.
          {hasQuestOutput(level)
            ? ' Build against this checklist — the stage below is the shipped work.'
            : ' Build against this checklist, then replace the empty stage below.'}
        </p>
        <ol>
          {level.plan.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </section>

      <section className="quest-stage" aria-labelledby="stage-heading">
        <h2 id="stage-heading">Quest output</h2>
        <QuestOutput level={level} />
      </section>

      <p className="back-row">
        <Link to="/">← All levels</Link>
      </p>
    </main>
  )
}
