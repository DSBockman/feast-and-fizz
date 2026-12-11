/**
 * First-pass profanity screen for new listings. This is only a tripwire —
 * the real control is the review queue (only the admin can approve a
 * listing), so this list stays short and obvious. Keep it to plain words;
 * matching is case-insensitive on whole words.
 */
const BLOCKED = [
  'fuck',
  'fucker',
  'fucking',
  'shit',
  'shitty',
  'bitch',
  'bitches',
  'bastard',
  'dick',
  'dickhead',
  'pussy',
  'cunt',
  'whore',
  'slut',
  'asshole',
  'arsehole',
  'motherfucker',
  'cock',
  'dildo',
  'porn',
  'nigger',
  'nigga',
  'faggot',
  'dyke',
  'retard',
]

const BLOCKED_PATTERN = new RegExp(`\\b(${BLOCKED.join('|')})\\b`, 'i')

/** Returns the first blocked word found, or null when the text is clean. */
export function findBlockedWord(text: string): string | null {
  const match = text.match(BLOCKED_PATTERN)
  return match ? match[0] : null
}
