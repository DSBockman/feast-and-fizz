import {
  GRABBING_LADDER,
  LISTING_LADDER,
  titleProgress,
  type TitleStep,
} from '../lib/titles'
import TitleBadge from './TitleBadge'
import TitleIcon from './TitleIcon'

interface TitlesPanelProps {
  listedCount: number
  grabbedCount: number
  spotsVisited: number
  totalSpecials: number
}

function Ladder({ name, ladder, count }: { name: string; ladder: TitleStep[]; count: number }) {
  const p = titleProgress(ladder, count)
  return (
    <section className="ladder">
      <h2>{name}</h2>
      <p className="current">
        Your title:{' '}
        <TitleBadge icon={p.currentStep.icon} title={p.current} size={16} />
        {p.isMax
          ? ' — top of the ladder!'
          : ` · ${p.toNext} more to ${p.next}`}
      </p>
      <ol>
        {ladder.map((step) => {
          const done = count >= step.at
          const isNext = p.next === step.title
          return (
            <li key={step.title} className={done ? 'done' : isNext ? 'next-up' : ''}>
              <span className="ladder-row">
                <TitleIcon name={step.icon} size={16} title={step.title} />
                {done ? '✓ ' : ''}
                {step.title}{' '}
                <span style={{ color: 'var(--chalk-faint)' }}>({step.at})</span>
              </span>
            </li>
          )
        })}
      </ol>
    </section>
  )
}

export default function TitlesPanel({
  listedCount,
  grabbedCount,
  spotsVisited,
  totalSpecials,
}: TitlesPanelProps) {
  return (
    <div>
      <div className="stat-grid">
        <div className="stat">
          <div className="num">{listedCount}</div>
          <div className="label">specials listed</div>
        </div>
        <div className="stat">
          <div className="num">{grabbedCount}</div>
          <div className="label">specials grabbed</div>
        </div>
        <div className="stat">
          <div className="num">{spotsVisited}</div>
          <div className="label">spots visited</div>
        </div>
        <div className="stat">
          <div className="num">{totalSpecials}</div>
          <div className="label">specials on the board</div>
        </div>
      </div>
      <Ladder name="Listing titles" ladder={LISTING_LADDER} count={listedCount} />
      <Ladder name="Grabbing titles" ladder={GRABBING_LADDER} count={grabbedCount} />
      <p style={{ color: 'var(--chalk-dim)', fontSize: '0.9rem' }}>
        Titles are earned from your own activity: listing specials moves you up
        the listing ladder, and logging visits moves you up the grabbing ladder.
        Each level has its own badge, shown next to your name wherever it appears.
      </p>
    </div>
  )
}
