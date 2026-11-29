import type { RendererProps } from './rendererTypes'
import { gradeChoice } from '../../lib/training'
import { AnalysisPanel } from './components'

export function ChoiceAnswer({ q, answer, revealed, onAnswer, onSubmit, hasAnswer, canSubmit }: RendererProps) {
  const selected = typeof answer === 'number' ? answer : -1
  const result = revealed ? gradeChoice(q, selected) : null
  const correctIndex = q.answer.charCodeAt(0) - 65

  return (
    <div>
      <ul className="space-y-2">
        {(q.options ?? []).map((opt, i) => {
          const isSelected = i === selected
          let cls = 'border-slate-200 bg-white hover:border-primary-400 dark:border-slate-700 dark:bg-slate-900 dark:hover:border-primary-500'
          if (revealed) {
            if (i === correctIndex) cls = 'border-emerald-500 bg-emerald-50 dark:bg-emerald-500/10'
            else if (isSelected) cls = 'border-red-500 bg-red-50 dark:bg-red-500/10'
            else cls = 'border-slate-200 bg-white opacity-60 dark:border-slate-700 dark:bg-slate-900'
          } else if (isSelected) {
            cls = 'border-primary-500 bg-primary-50 dark:bg-primary-500/10'
          }
          return (
            <li key={i}>
              <button
                type="button"
                disabled={revealed}
                onClick={() => onAnswer(i)}
                className={'flex w-full items-start gap-3 rounded-lg border px-4 py-3 text-left text-sm transition-colors ' + cls}
              >
                <span className="font-mono font-semibold text-slate-500">{String.fromCharCode(65 + i)}.</span>
                <span className="text-slate-700 dark:text-slate-200">{opt}</span>
              </button>
            </li>
          )
        })}
      </ul>

      {revealed && result && (
        <div className="mt-4 space-y-2">
          <div className={'rounded-lg px-4 py-2 text-sm font-medium ' + (result.correct ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300' : 'bg-red-100 text-red-700 dark:bg-red-500/20 dark:text-red-300')}>
            {result.correct ? '回答正确' : '回答错误，正确答案是 ' + q.answer}
          </div>
          <div className="space-y-2">
            {result.optionAnalysis.map((a, i) => (
              <div key={i} className={'rounded-lg border px-3 py-2 text-sm ' +
                (i === correctIndex ? 'border-emerald-300 bg-emerald-50/60 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300' : 'border-slate-200 bg-slate-50 text-slate-600 dark:border-slate-700 dark:bg-slate-800/60 dark:text-slate-300')}>
                <span className="font-semibold">{String.fromCharCode(65 + i)}.</span> {a}
              </div>
            ))}
          </div>
          <AnalysisPanel q={q} />
        </div>
      )}

      {!revealed && canSubmit && (
        <button type="button" onClick={onSubmit} disabled={!hasAnswer}
          className="mt-4 rounded-lg bg-primary-600 px-6 py-2 text-sm font-medium text-white transition-colors hover:bg-primary-700 disabled:cursor-not-allowed disabled:opacity-40">
          提交答案
        </button>
      )}
    </div>
  )
}
