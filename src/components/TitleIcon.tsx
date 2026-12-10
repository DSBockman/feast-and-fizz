import type { ReactNode } from 'react'
import type { TitleIconName } from '../lib/titles'

/**
 * Art-deco medallion icons, drawn the way the logo's food is drawn: flat
 * cream shapes with burgundy detail cut into them, on a burgundy disc with
 * a double gold ring. Every rank is its own little illustration — something
 * worth aiming for. The top three rungs of each track (50, 65, 80) get the
 * logo's gold sunburst rays across the top of the disc.
 */

const GOLD = '#c9a45c'
const BURGUNDY = '#5c1a22'
const CREAM = '#f9dfc4'

/** Icons whose titles sit at 50+ and earn the sunburst. */
const SUNBURST: ReadonlySet<TitleIconName> = new Set([
  'castle',
  'cloche',
  'flame',
  'champagne-flute',
  'disco-ball',
  'skyline',
])

const PATHS: Record<TitleIconName, ReactNode> = {
  // Listing track
  signpost: (
    <>
      <rect x="11" y="10" width="2" height="11" rx="0.8" fill={CREAM} />
      <path d="M12 4h8l2.5 2.5L22 9h-10z" fill={CREAM} />
      <path d="M12 11H4l-2.5 2.5L4 16h8z" fill={CREAM} />
      <path d="M13.5 6.5h6M5.5 13.5h6" stroke={BURGUNDY} strokeWidth="0.9" strokeLinecap="round" />
    </>
  ),
  megaphone: (
    <>
      <path d="M4 9h3l7-4v14l-7-4H4z" fill={CREAM} />
      <path d="M7.5 15h2.5l-0.8 5.5H8z" fill={CREAM} />
      <path d="M17 9.5a4.5 4.5 0 0 1 0 5M19.5 7a8 8 0 0 1 0 10" stroke={CREAM} strokeWidth="1.6" strokeLinecap="round" />
      <path d="M5.5 11.5h6" stroke={BURGUNDY} strokeWidth="0.9" strokeLinecap="round" />
    </>
  ),
  compass: (
    <>
      <circle cx="12" cy="12" r="8.5" fill={CREAM} />
      <circle cx="12" cy="12" r="6.8" fill={BURGUNDY} />
      <path d="M15.5 8.5 13.2 13.2 8.5 15.5 10.8 10.8z" fill={CREAM} />
      <path d="M12 4.2v1.6M12 18.2v1.6M4.2 12h1.6M18.2 12h1.6" stroke={BURGUNDY} strokeWidth="1.1" strokeLinecap="round" />
      <circle cx="12" cy="12" r="1.1" fill={GOLD} />
    </>
  ),
  magnifier: (
    <>
      <circle cx="10.5" cy="10.5" r="6.5" fill={CREAM} />
      <circle cx="10.5" cy="10.5" r="4.8" fill={BURGUNDY} />
      <path d="M15 15l5.5 5.5" stroke={CREAM} strokeWidth="3.2" strokeLinecap="round" />
      <circle cx="8.8" cy="8.8" r="0.9" fill={CREAM} />
    </>
  ),
  badge: (
    <>
      <path d="M9.5 14 8 20.5l3-1.5L12 20.5l1-1.5 3 1.5L14.5 14z" fill={CREAM} />
      <path d="M12 14.5v4.5" stroke={BURGUNDY} strokeWidth="0.9" strokeLinecap="round" />
      <circle cx="12" cy="9.5" r="5.5" fill={CREAM} />
      <path d="M12 6.9l0.62 1.75 1.85 0.05-1.47 1.12 0.53 1.78L12 10.55l-1.53 1.05 0.53-1.78-1.47-1.12 1.85-0.05z" fill={BURGUNDY} />
    </>
  ),
  star: (
    <>
      <path
        d="M12 3.5l2.12 5.59 6.96 0.28-4.66 3.74 1.58 5.77L12 15.6l-5.42 3.28 1.58-5.77-4.66-3.74 6.96-0.28z"
        fill={CREAM}
      />
      <circle cx="12" cy="12" r="1.7" fill={BURGUNDY} />
    </>
  ),
  medal: (
    <>
      <path d="M8 13.5 6 21l3.5-1.5L12 21l2.5-1.5L18 21l-2-7.5z" fill={CREAM} />
      <path d="M12 14.5v4" stroke={BURGUNDY} strokeWidth="0.9" strokeLinecap="round" />
      <circle cx="12" cy="9" r="5.5" fill={CREAM} />
      <circle cx="12" cy="9" r="3.8" fill={BURGUNDY} />
      <path d="M12 6.6l0.59 1.59 1.69 0.07-1.33 1.05 0.46 1.63L12 10l-1.41 0.94 0.46-1.63-1.33-1.05 1.69-0.07z" fill={CREAM} />
    </>
  ),
  'fork-knife': (
    <>
      <path
        d="M5.5 3h1.7v4h0.9V3h1.7v4h0.9V3h1.7v5a2.9 2.9 0 0 1-5.8 0z"
        fill={CREAM}
      />
      <rect x="8.1" y="11" width="1.7" height="10" rx="0.85" fill={CREAM} />
      <path d="M16 3c2.2 2.2 2.2 5.2 0.2 8L16 21h-2V3z" fill={CREAM} />
      <path d="M16.8 4.5c1.2 1.8 1.2 4 0.1 5.8" stroke={BURGUNDY} strokeWidth="0.9" strokeLinecap="round" />
    </>
  ),
  gem: (
    <>
      <path d="M8 4h8l4 5-8 11L4 9z" fill={CREAM} />
      <path d="M4 9h16M8 4l4 5 4-5M12 9v11" stroke={BURGUNDY} strokeWidth="1" strokeLinecap="round" />
      <circle cx="12" cy="6.5" r="0.8" fill={BURGUNDY} />
    </>
  ),
  'chef-hat': (
    <>
      <path d="M8 13.5a3.5 3.5 0 1 1 .6-6.9A4 4 0 0 1 16 5.8a3.5 3.5 0 0 1 .4 7.7H8z" fill={CREAM} />
      <path d="M7.5 13.5V20h9v-6.5z" fill={CREAM} />
      <path d="M10.5 7a2 2 0 0 1 1 3.5M14 6.5a2 2 0 0 1 .5 4" stroke={BURGUNDY} strokeWidth="1" strokeLinecap="round" />
      <path d="M7.5 16.5h9" stroke={BURGUNDY} strokeWidth="1" strokeLinecap="round" />
    </>
  ),
  crown: (
    <>
      <path d="M5 19 3.5 9l5 4L12 7l3.5 6 5-4L19 19z" fill={CREAM} />
      <path d="M5.5 17.5h13" stroke={BURGUNDY} strokeWidth="1" strokeLinecap="round" />
      <circle cx="8.5" cy="15.2" r="1" fill={BURGUNDY} />
      <circle cx="12" cy="14.2" r="1.2" fill={BURGUNDY} />
      <circle cx="15.5" cy="15.2" r="1" fill={BURGUNDY} />
    </>
  ),
  trophy: (
    <>
      <path d="M8 6H5.5a2.5 2.5 0 0 0 2.6 3.5M16 6h2.5a2.5 2.5 0 0 1-2.6 3.5" stroke={CREAM} strokeWidth="2" strokeLinecap="round" />
      <path d="M8 4h8v5a4 4 0 0 1-8 0z" fill={CREAM} />
      <path d="M8 6.8h8v1.5H8z" fill={BURGUNDY} />
      <rect x="11" y="13" width="2" height="4" fill={CREAM} />
      <rect x="8" y="17.5" width="8" height="2.5" rx="1" fill={CREAM} />
      <circle cx="12" cy="11" r="1.1" fill={BURGUNDY} />
    </>
  ),
  castle: (
    <>
      <path d="M5 21V9l3 1.5V6h2.5v2.5H13V6h2.5v4.5L19 9v12z" fill={CREAM} />
      <path d="M10.5 21v-4h3v4z" fill={BURGUNDY} />
      <rect x="7" y="12.5" width="1.6" height="2" fill={BURGUNDY} />
      <rect x="15.4" y="12.5" width="1.6" height="2" fill={BURGUNDY} />
      <rect x="11.2" y="8" width="1.6" height="2" fill={BURGUNDY} />
    </>
  ),
  cloche: (
    <>
      <circle cx="12" cy="5.5" r="1.1" fill={CREAM} />
      <rect x="11.4" y="6.5" width="1.2" height="1.5" fill={CREAM} />
      <path d="M4 16a8 8 0 0 1 16 0z" fill={CREAM} />
      <path d="M7 13a5.5 5.5 0 0 1 4-4" stroke={BURGUNDY} strokeWidth="1" strokeLinecap="round" />
      <circle cx="15.5" cy="12.5" r="0.8" fill={BURGUNDY} />
      <rect x="3" y="17.5" width="18" height="2.2" rx="1" fill={CREAM} />
    </>
  ),
  flame: (
    <>
      <path d="M12 3.5c1 3.5 5 5 5 9.5a5 5 0 0 1-10 0c0-2 1-3.5 2-5 .3 1.5 1 2.5 2 3 .2-2.5.5-5 1-7.5z" fill={CREAM} />
      <path d="M12 9.5c1 1.5 2.8 2.5 2.8 4.7a2.8 2.8 0 1 1-5.6 0c0-1.2 0.8-2 1.4-2.8.2 0.9 0.7 1.4 1.4 1.7 0-1.3 0-2.4 0-3.6z" fill={BURGUNDY} />
    </>
  ),
  // Grabbing track
  sprout: (
    <>
      <path d="M12 21v-8" stroke={CREAM} strokeWidth="2.2" strokeLinecap="round" />
      <path d="M12 13c0-4-3-6-7-6 0 4 3 6 7 6z" fill={CREAM} />
      <path d="M12 11c0-3 2.5-5 6-5 0 3.5-2.5 5-6 5z" fill={CREAM} />
      <path d="M11 12C9 10.5 7.5 9.5 6 8.8M13 10.5c1.5-1 2.8-1.7 4-2.3" stroke={BURGUNDY} strokeWidth="0.9" strokeLinecap="round" />
    </>
  ),
  'tasting-glass': (
    <>
      <path d="M8.5 4h7l-1 6.5a3.5 3.5 0 0 1-5 0z" fill={CREAM} />
      <path d="M9.3 7.5h5.4l-0.5 3a2.5 2.5 0 0 1-4.4 0z" fill={BURGUNDY} />
      <circle cx="11" cy="9" r="0.6" fill={CREAM} />
      <rect x="11.2" y="14" width="1.6" height="5" fill={CREAM} />
      <rect x="8.5" y="19.5" width="7" height="1.6" rx="0.8" fill={CREAM} />
    </>
  ),
  mug: (
    <>
      <circle cx="7" cy="7.5" r="1.4" fill={CREAM} />
      <circle cx="10.5" cy="6.8" r="1.6" fill={CREAM} />
      <circle cx="14" cy="7.5" r="1.4" fill={CREAM} />
      <path d="M5 9h11v8a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2z" fill={CREAM} />
      <path d="M16 11h1.5a2.5 2.5 0 0 1 0 5H16" stroke={CREAM} strokeWidth="2.2" strokeLinecap="round" />
      <path d="M5 13.5h11v2H5z" fill={BURGUNDY} />
    </>
  ),
  cocktail: (
    <>
      <path d="M4 5h16L12 13z" fill={CREAM} />
      <path d="M7 7.5h10L12 12.5z" fill={BURGUNDY} />
      <path d="M13 5.5 17 9.5" stroke={CREAM} strokeWidth="1" strokeLinecap="round" />
      <circle cx="15.5" cy="7.8" r="1.1" fill={BURGUNDY} />
      <circle cx="15.5" cy="7.8" r="0.4" fill={CREAM} />
      <rect x="11.2" y="13" width="1.6" height="6" fill={CREAM} />
      <rect x="8.5" y="19.5" width="7" height="1.6" rx="0.8" fill={CREAM} />
    </>
  ),
  'wine-glass': (
    <>
      <path d="M8 4h8v6a4 4 0 0 1-8 0z" fill={CREAM} />
      <path d="M8.8 8h6.4v2a3.2 3.2 0 0 1-6.4 0z" fill={BURGUNDY} />
      <circle cx="10.5" cy="9.5" r="0.6" fill={CREAM} />
      <rect x="11.2" y="14" width="1.6" height="5.5" fill={CREAM} />
      <rect x="8.5" y="19.5" width="7" height="1.6" rx="0.8" fill={CREAM} />
    </>
  ),
  map: (
    <>
      <path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2z" fill={CREAM} />
      <path d="M9 4v14M15 6v14" stroke={BURGUNDY} strokeWidth="1.1" />
      <path d="M5 16.5c2-3 4-1.5 6-4.5s4-3 7-4" stroke={BURGUNDY} strokeWidth="1.1" strokeDasharray="2 1.4" strokeLinecap="round" />
      <circle cx="5" cy="16.5" r="1" fill={BURGUNDY} />
      <path d="M17.5 7.5l1.5 1.5M19 7.5l-1.5 1.5" stroke={BURGUNDY} strokeWidth="1.1" strokeLinecap="round" />
    </>
  ),
  key: (
    <g transform="rotate(45 12 12)">
      <circle cx="7.5" cy="12" r="3.8" fill={CREAM} />
      <circle cx="7.5" cy="12" r="1.6" fill={BURGUNDY} />
      <rect x="11" y="10.8" width="9" height="2.4" rx="1.2" fill={CREAM} />
      <rect x="14.8" y="13.2" width="2.2" height="2.6" fill={CREAM} />
      <rect x="17.5" y="13.2" width="2.2" height="2.6" fill={CREAM} />
    </g>
  ),
  plate: (
    <>
      <circle cx="12" cy="12" r="8.5" fill={CREAM} />
      <circle cx="12" cy="12" r="5.5" fill={BURGUNDY} />
      <circle cx="12" cy="12" r="3.8" fill={CREAM} />
      <circle cx="10.5" cy="10.5" r="0.7" fill={BURGUNDY} />
      <circle cx="13.5" cy="12.5" r="0.7" fill={BURGUNDY} />
      <circle cx="11" cy="13.5" r="0.6" fill={BURGUNDY} />
    </>
  ),
  bubbles: (
    <>
      <circle cx="8" cy="14" r="4.2" fill={CREAM} />
      <circle cx="15.5" cy="9" r="3.2" fill={CREAM} />
      <circle cx="18" cy="16.5" r="2" fill={CREAM} />
      <circle cx="6.8" cy="12.8" r="1" fill={BURGUNDY} />
      <circle cx="14.5" cy="8" r="0.8" fill={BURGUNDY} />
      <circle cx="17.3" cy="15.8" r="0.6" fill={BURGUNDY} />
    </>
  ),
  moon: (
    <>
      <path d="M20 13.5A8 8 0 1 1 10.5 4 6.5 6.5 0 0 0 20 13.5z" fill={CREAM} />
      <circle cx="13.5" cy="9" r="1.1" fill={BURGUNDY} />
      <circle cx="11" cy="13" r="0.9" fill={BURGUNDY} />
      <circle cx="15.5" cy="12" r="0.7" fill={BURGUNDY} />
      <path d="M18.5 3.5 19 5l1.5 0.5L19 6l-0.5 1.5L18 6l-1.5-0.5L18 5z" fill={CREAM} />
    </>
  ),
  'champagne-flute': (
    <>
      <path d="M9 4h6l-1 7a2.5 2.5 0 0 1-4 0z" fill={CREAM} />
      <path d="M9.8 7h4.4l-0.6 4a1.8 1.8 0 0 1-3.2 0z" fill={BURGUNDY} />
      <circle cx="11" cy="8.5" r="0.55" fill={CREAM} />
      <circle cx="12.8" cy="9.8" r="0.55" fill={CREAM} />
      <rect x="11.2" y="13.5" width="1.6" height="5.5" fill={CREAM} />
      <rect x="8.5" y="19.5" width="7" height="1.6" rx="0.8" fill={CREAM} />
    </>
  ),
  'disco-ball': (
    <>
      <rect x="11.2" y="2.5" width="1.6" height="3" fill={CREAM} />
      <circle cx="12" cy="12.5" r="7.2" fill={CREAM} />
      <path d="M5.5 12.5h13M12 5.3v14.4M7 8.5l10 8M17 8.5l-10 8" stroke={BURGUNDY} strokeWidth="1" />
      <path d="M19.5 4.2l0.45 1.35 1.35 0.45-1.35 0.45-0.45 1.35-0.45-1.35-1.35-0.45 1.35-0.45z" fill={CREAM} />
      <path d="M5 16.2l0.45 1.35 1.35 0.45-1.35 0.45L5 19.8l-0.45-1.35-1.35-0.45 1.35-0.45z" fill={CREAM} />
    </>
  ),
  skyline: (
    <>
      <path d="M12.5 6V3.5" stroke={CREAM} strokeWidth="1.4" strokeLinecap="round" />
      <circle cx="12.5" cy="3" r="0.7" fill={CREAM} />
      <rect x="5" y="11.5" width="4" height="9" fill={CREAM} />
      <rect x="10" y="6" width="5" height="14.5" fill={CREAM} />
      <rect x="15.5" y="14.5" width="4" height="6" fill={CREAM} />
      <rect x="3" y="20.5" width="18" height="1.6" rx="0.8" fill={CREAM} />
      <circle cx="6.5" cy="13.5" r="0.7" fill={BURGUNDY} />
      <circle cx="6.5" cy="16" r="0.7" fill={BURGUNDY} />
      <circle cx="12" cy="9" r="0.7" fill={BURGUNDY} />
      <circle cx="12" cy="12" r="0.7" fill={BURGUNDY} />
      <circle cx="12" cy="15" r="0.7" fill={BURGUNDY} />
      <circle cx="12" cy="18" r="0.7" fill={BURGUNDY} />
      <circle cx="17" cy="16" r="0.7" fill={BURGUNDY} />
      <circle cx="17" cy="18.5" r="0.7" fill={BURGUNDY} />
    </>
  ),
}

interface TitleIconProps {
  name: TitleIconName
  size?: number
  title?: string
}

export default function TitleIcon({ name, size = 18, title }: TitleIconProps) {
  const sunburst = SUNBURST.has(name)
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      role="img"
      aria-label={title ?? name}
      style={{ flexShrink: 0, verticalAlign: 'middle' }}
    >
      {/* Double gold ring, like the logo's stepped ring. */}
      <circle cx="24" cy="24" r="22.5" fill={BURGUNDY} stroke={GOLD} strokeWidth="1.5" />
      <circle cx="24" cy="24" r="20.25" fill="none" stroke={GOLD} strokeWidth="0.75" />
      {/* Sunburst for the top three rungs, like the logo's rays. */}
      {sunburst && (
        <g stroke={GOLD} strokeWidth="1.4" strokeLinecap="round">
          <path d="M18.5 10.5 16.5 6" />
          <path d="M21.5 9.5 20 5" />
          <path d="M24 9V4" />
          <path d="M26.5 9.5 28 5" />
          <path d="M29.5 10.5 31.5 6" />
        </g>
      )}
      {/* The rank's illustration, drawn in the logo's food style. */}
      <g transform="translate(9.6 9.6) scale(1.2)" strokeLinecap="round" strokeLinejoin="round">
        {PATHS[name]}
      </g>
    </svg>
  )
}
