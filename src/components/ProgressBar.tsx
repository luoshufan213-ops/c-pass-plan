interface ProgressBarProps {
  value: number
  label?: string
  className?: string
  tone?: 'indigo' | 'emerald' | 'amber'
}

const tones: Record<string, string> = {
  indigo: 'bg-primary-500',
  emerald: 'bg-emerald-500',
  amber: 'bg-amber-500',
}

export function ProgressBar({ value, label, className, tone = 'indigo' }: ProgressBarProps) {
  const clamped = Math.max(0, Math.min(100, value))
  return (
    <div className={className}>
      {label && (
        <div className="mb-1 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
          <span>{label}</span>
          <span>{Math.round(clamped)}%</span>
        </div>
      )}
      <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
        <div
          className={'h-full rounded-full transition-all duration-300 ' + tones[tone]}
          style={{ width: clamped + '%' }}
        />
      </div>
    </div>
  )
}
