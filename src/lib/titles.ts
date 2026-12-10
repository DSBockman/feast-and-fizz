/**
 * The two ranking title tracks — 15 levels each.
 *
 * Thresholds are the count of listings (list track) or logged visits (grab
 * track) needed to hold each title. A threshold is the minimum count for
 * that title (count >= at). One listing earns Tipster and one grab earns
 * Taster. Every threshold is distinct, so the highest rung whose threshold
 * the count has reached is always the current title — no ties.
 */

export type TitleIconName =
  | 'signpost'
  | 'megaphone'
  | 'compass'
  | 'magnifier'
  | 'badge'
  | 'star'
  | 'medal'
  | 'fork-knife'
  | 'gem'
  | 'chef-hat'
  | 'crown'
  | 'trophy'
  | 'castle'
  | 'cloche'
  | 'flame'
  | 'sprout'
  | 'tasting-glass'
  | 'mug'
  | 'cocktail'
  | 'wine-glass'
  | 'map'
  | 'key'
  | 'plate'
  | 'bubbles'
  | 'moon'
  | 'champagne-flute'
  | 'disco-ball'
  | 'skyline'

export interface TitleStep {
  title: string
  /** Count needed to hold this title. */
  at: number
  icon: TitleIconName
}

export const LISTING_LADDER: TitleStep[] = [
  { title: 'New in Town', at: 0, icon: 'signpost' },
  { title: 'Tipster', at: 1, icon: 'megaphone' },
  { title: 'Scout', at: 2, icon: 'compass' },
  { title: 'Deal Detective', at: 3, icon: 'magnifier' },
  { title: 'Special Agent', at: 5, icon: 'badge' },
  { title: 'Local Legend', at: 7, icon: 'star' },
  { title: 'Grand Marshal of Deals', at: 10, icon: 'medal' },
  { title: 'Feast Finder', at: 14, icon: 'fork-knife' },
  { title: 'Bargain Baron', at: 19, icon: 'gem' },
  { title: 'Menu Master', at: 25, icon: 'chef-hat' },
  { title: 'Deal Royalty', at: 32, icon: 'crown' },
  { title: 'Legend of the Board', at: 40, icon: 'trophy' },
  { title: 'Deal Dynasty', at: 50, icon: 'castle' },
  { title: 'Feastmaster Supreme', at: 65, icon: 'cloche' },
  { title: 'Board Immortal', at: 80, icon: 'flame' },
]

export const GRABBING_LADDER: TitleStep[] = [
  { title: 'First-Timer', at: 0, icon: 'sprout' },
  { title: 'Taster', at: 1, icon: 'tasting-glass' },
  { title: 'Regular', at: 2, icon: 'mug' },
  { title: 'Happy Hour Hero', at: 3, icon: 'cocktail' },
  { title: 'Connoisseur', at: 5, icon: 'wine-glass' },
  { title: 'Grand Tourer', at: 7, icon: 'map' },
  { title: 'Mayor of Main Street', at: 10, icon: 'key' },
  { title: 'Feast Fanatic', at: 14, icon: 'plate' },
  { title: 'Fizz Chaser', at: 19, icon: 'bubbles' },
  { title: 'Night Owl', at: 25, icon: 'moon' },
  { title: 'Main Street Royalty', at: 32, icon: 'crown' },
  { title: 'Legend of the Night', at: 40, icon: 'trophy' },
  { title: 'Supreme Sipper', at: 50, icon: 'champagne-flute' },
  { title: 'Nightlife Legend', at: 65, icon: 'disco-ball' },
  { title: 'Mayor for Life', at: 80, icon: 'skyline' },
]

export interface TitleProgress {
  current: string
  currentAt: number
  currentStep: TitleStep
  next: string | null
  nextAt: number | null
  nextStep: TitleStep | null
  /** Listings/grabs still needed for the next title (0 when maxed out). */
  toNext: number
  isMax: boolean
}

export function titleProgress(ladder: TitleStep[], count: number): TitleProgress {
  // Last step whose threshold the count has reached. Thresholds are all
  // distinct, so this is always unambiguous.
  let idx = 0
  for (let i = 0; i < ladder.length; i++) {
    if (count >= ladder[i].at) idx = i
    else break
  }
  const currentStep = ladder[idx]
  const nextStep = ladder[idx + 1] ?? null
  const toNext = nextStep ? Math.max(1, nextStep.at - count) : 0
  return {
    current: currentStep.title,
    currentAt: currentStep.at,
    currentStep,
    next: nextStep ? nextStep.title : null,
    nextAt: nextStep ? nextStep.at : null,
    nextStep,
    toNext,
    isMax: nextStep === null,
  }
}
