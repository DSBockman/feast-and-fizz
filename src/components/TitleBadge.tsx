import type { TitleIconName } from '../lib/titles'
import TitleIcon from './TitleIcon'

interface TitleBadgeProps {
  icon: TitleIconName
  title: string
  size?: number
}

/** A level's icon + name, shown next to the user's username. */
export default function TitleBadge({ icon, title, size = 18 }: TitleBadgeProps) {
  return (
    <span className="title-badge" title={title}>
      <TitleIcon name={icon} size={size} title={title} />
      <span>{title}</span>
    </span>
  )
}
