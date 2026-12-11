import type { Category } from '../lib/types'

/**
 * Small category icon shown next to a place name on a card: a fork and knife
 * for food, a cocktail glass for drink, an ice-cream cone for dessert, and
 * a star for anything else. A place shows one icon per kind of special it
 * has — both icons when it has both food and drink specials.
 */
export default function CategoryIcon({
  category,
  size = 15,
}: {
  category: Category
  size?: number
}) {
  const label =
    category === 'food'
      ? 'Food specials at this place'
      : category === 'drink'
        ? 'Drink specials at this place'
        : category === 'dessert'
          ? 'Dessert specials at this place'
          : 'Other specials at this place'

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      role="img"
      aria-label={label}
    >
      {category === 'food' ? (
        <>
          <path d="M7 3v6a2 2 0 0 0 4 0V3" />
          <path d="M9 3v18" />
          <path d="M17 3c-2.2 1.2-3 3.2-3 6v3h3v9" />
        </>
      ) : category === 'drink' ? (
        <>
          <path d="M4 5h16l-8 8-8-8z" />
          <path d="M12 13v6" />
          <path d="M8 22h8" />
        </>
      ) : category === 'dessert' ? (
        <>
          <circle cx="12" cy="8" r="4" />
          <path d="M8.5 11.5L12 21l3.5-9.5" />
          <path d="M10 15l4-1.5" />
        </>
      ) : (
        <path d="M12 3l2.7 5.6 6.1.8-4.5 4.2 1.1 6-5.4-3-5.4 3 1.1-6L3.2 9.4l6.1-.8L12 3z" />
      )}
    </svg>
  )
}
