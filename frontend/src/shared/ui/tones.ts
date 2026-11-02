export type Tone = 'green' | 'blue' | 'amber' | 'red' | 'gray'

export const TONE_CLASSES: Record<Tone, string> = {
  green: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
  blue: 'bg-brand-500/10 text-brand-600 dark:text-brand-400',
  amber: 'bg-amber-500/10 text-amber-600 dark:text-amber-400',
  red: 'bg-red-500/10 text-red-600 dark:text-red-400',
  gray: 'bg-surface-2 text-muted',
}
