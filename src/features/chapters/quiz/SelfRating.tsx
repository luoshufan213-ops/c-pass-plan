import type { SelfRating as Rating } from '../../../domain/learning'

interface SelfRatingProps {
  value: Rating | null
  onChange: (v: Rating) => void
}

const options: { value: Rating; label: string; tone: string }[] = [
  { value: 'mastered', label: '已掌握', tone: 'border-emerald-400 bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300' },
  { value: 'uncertain', label: '不太熟悉', tone: 'border-amber-400 bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300' },
  { value: 'unknown', label: '完全不会', tone: 'border-rose-400 bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300' },
]

export function SelfRating({ value, onChange }: SelfRatingProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((o) => {
        const active = value === o.value
        return (
          <button
            key={o.value}
            onClick={() => onChange(o.value)}
            className={
              'rounded-full border px-4 py-1.5 text-sm font-medium transition-colors ' +
              (active ? o.tone : 'border-slate-200 text-slate-500 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-400 dark:hover:bg-slate-800')
            }
          >
            {o.label}
          </button>
        )
      })}
    </div>
  )
}
