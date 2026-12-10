import type { ReactNode } from 'react'
import type { TitleIconName } from '../lib/titles'

/**
 * Small inline SVG line icons, drawn in the app's chalkboard style
 * (stroke = currentColor, no fills, no emoji). One icon per title level.
 */

const PATHS: Record<TitleIconName, ReactNode> = {
  // Listing track
  signpost: (
    <>
      <path d="M12 21V4" />
      <path d="M12 5h7l2 2.5-2 2.5h-7" />
      <path d="M12 11H5l-2 2.5L5 16h7" />
    </>
  ),
  megaphone: (
    <>
      <path d="M3 10v4h4l8 5V5L7 10H3z" />
      <path d="M8.5 15.5 9.5 20h2.5l-1-4.5" />
      <path d="M18 9.5a4 4 0 0 1 0 5" />
    </>
  ),
  compass: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M15.5 8.5 13.2 13.2 8.5 15.5 10.8 10.8z" />
    </>
  ),
  magnifier: (
    <>
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="M15.5 15.5 21 21" />
    </>
  ),
  badge: (
    <>
      <circle cx="12" cy="9.5" r="5" />
      <path d="M9 14 7 20.5l3-1.5L12 20.5l2-1.5 3 1.5L15 14" />
    </>
  ),
  star: (
    <path d="M12 3.5 14.6 9l6 .8-4.4 4.1 1.1 6L12 17l-5.3 2.9 1.1-6L3.4 9.8l6-.8z" />
  ),
  medal: (
    <>
      <circle cx="12" cy="9" r="5" />
      <path d="M8.5 13.5 6 21l4-2.5L12 21l2-2.5L18 21l-2.5-7.5" />
    </>
  ),
  'fork-knife': (
    <>
      <path d="M6 3v4.5a2 2 0 0 0 4 0V3" />
      <path d="M6 3v3.5M8 3v3.5M10 3v3.5" />
      <path d="M8 10v11" />
      <path d="M17.5 3c1.5 2.5 1.5 5.5-1 8v10" />
      <path d="M16.5 3v5.5" />
    </>
  ),
  gem: (
    <>
      <path d="M8 4h8l4 5-8 11L4 9z" />
      <path d="M4 9h16" />
      <path d="M12 4 8.5 9 12 20 15.5 9z" />
    </>
  ),
  'chef-hat': (
    <>
      <path d="M8 13.5a3.5 3.5 0 1 1 .6-6.9A4 4 0 0 1 16 5.8a3.5 3.5 0 0 1 .4 7.7H8z" />
      <path d="M7.5 13.5V20h9v-6.5" />
    </>
  ),
  crown: (
    <>
      <path d="M4 19h16" />
      <path d="M5 19 3.5 9l5 4 3.5-6 3.5 6 5-4L19 19z" />
    </>
  ),
  trophy: (
    <>
      <path d="M8 4h8v5a4 4 0 0 1-8 0z" />
      <path d="M8 6H5.5a2.5 2.5 0 0 0 2.6 3.5" />
      <path d="M16 6h2.5a2.5 2.5 0 0 1-2.6 3.5" />
      <path d="M12 13v4" />
      <path d="M8.5 20h7" />
    </>
  ),
  castle: (
    <>
      <path d="M5 21V9l3 1.5V6h2.5v2.5H13V6h2.5v4.5L19 9v12z" />
      <path d="M10.5 21v-4h3v4" />
      <path d="M3 21h18" />
    </>
  ),
  cloche: (
    <>
      <path d="M4 16a8 8 0 0 1 16 0z" />
      <path d="M3 19h18" />
      <circle cx="12" cy="6.5" r="1" />
    </>
  ),
  flame: (
    <path d="M12 3.5c1 3.5 5 5 5 9.5a5 5 0 0 1-10 0c0-2 1-3.5 2-5 .3 1.5 1 2.5 2 3 .2-2.5.5-5 1-7.5z" />
  ),
  // Grabbing track
  sprout: (
    <>
      <path d="M12 21v-8" />
      <path d="M12 13c0-4-3-6-7-6 0 4 3 6 7 6z" />
      <path d="M12 11c0-3 2.5-5 6-5 0 3.5-2.5 5-6 5z" />
    </>
  ),
  'tasting-glass': (
    <>
      <path d="M8.5 4h7l-1 6.5a3.5 3.5 0 0 1-5 0z" />
      <path d="M12 14v5" />
      <path d="M8.5 20h7" />
    </>
  ),
  mug: (
    <>
      <path d="M5 9h11v8a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2z" />
      <path d="M16 11h1.5a2.5 2.5 0 0 1 0 5H16" />
      <path d="M9 6.5c0-1 1-1 1-2M12.5 6.5c0-1 1-1 1-2" />
    </>
  ),
  cocktail: (
    <>
      <path d="M4 5h16L12 13z" />
      <path d="M12 13v6" />
      <path d="M8.5 20h7" />
      <circle cx="15" cy="7.5" r="0.9" />
    </>
  ),
  'wine-glass': (
    <>
      <path d="M8 4h8v6a4 4 0 0 1-8 0z" />
      <path d="M12 14v5" />
      <path d="M8.5 20h7" />
    </>
  ),
  map: (
    <>
      <path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2z" />
      <path d="M9 4v14" />
      <path d="M15 6v14" />
    </>
  ),
  key: (
    <>
      <circle cx="7.5" cy="8" r="3.5" />
      <path d="M10.3 10.8 20 20.5" />
      <path d="M16.5 17l2.5-1.2M18.3 18.8l2-1" />
    </>
  ),
  plate: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <circle cx="12" cy="12" r="4.5" />
    </>
  ),
  bubbles: (
    <>
      <circle cx="8" cy="14" r="4" />
      <circle cx="15.5" cy="9" r="3" />
      <circle cx="18" cy="16.5" r="1.8" />
    </>
  ),
  moon: <path d="M20 13.5A8 8 0 1 1 10.5 4 6.5 6.5 0 0 0 20 13.5z" />,
  'champagne-flute': (
    <>
      <path d="M9 4h6l-1 7a2.5 2.5 0 0 1-4 0z" />
      <path d="M12 13.5V19" />
      <path d="M8.5 20.5h7" />
      <circle cx="11" cy="7" r="0.7" />
      <circle cx="13.5" cy="9.5" r="0.7" />
    </>
  ),
  'disco-ball': (
    <>
      <circle cx="12" cy="12.5" r="7" />
      <path d="M12 5.5v14M5 12.5h14" />
      <path d="M7.5 7.8l9 9.4M16.5 7.8l-9 9.4" />
      <path d="M12 2.5v3" />
    </>
  ),
  skyline: (
    <>
      <path d="M3 20.5h18" />
      <path d="M5 20.5v-9h4v9" />
      <path d="M10 20.5V6h5v14.5" />
      <path d="M15 20.5v-6h4v6" />
      <path d="M6.5 12h1M6.5 15h1M12 9h1M12 12h1M12 15h1M16.5 16.5h1" />
    </>
  ),
}

interface TitleIconProps {
  name: TitleIconName
  size?: number
  title?: string
}

export default function TitleIcon({ name, size = 18, title }: TitleIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      role="img"
      aria-label={title ?? name}
      style={{ flexShrink: 0, verticalAlign: 'middle' }}
    >
      {PATHS[name]}
    </svg>
  )
}
