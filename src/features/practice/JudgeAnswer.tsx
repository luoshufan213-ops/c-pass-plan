import type { RendererProps } from './rendererTypes'
import { gradeJudge } from '../../lib/training'
import { AnalysisPanel } from './components'

export function JudgeAnswer({ q, answer, revealed, onAnswer, onSubmit, hasAnswer, canSubmit }: RendererProps) {
  const truth = q.answer === '√'
  const correct = revealed ? gradeJudge(q, answer) : null
  const btn = (label: string, value: 'correct' | 'wrong', isSelected: boolean) => {
    let cls = 'border-slate-200 bg-white text-slate-700 hover:border-primary-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
    if (isSelected) cls = 'border-primary-500 bg-primary-50 text-primary-700 dark:bg-primary-500/20 dark:text-primary-200'
    if (revealed) {
      const thisIsTrue = value === 'correct'
      if (thisIsTrue === truth) cls = 'border-emerald-500 bg-emerald-50 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300'
      else if (isSelected) cls = 'border-red-500 bg-red-50 text-red-700 dark:bg-red-500/20 dark:text-red-300'
      else cls = 'border-slate-200 bg-white text-slate-400 opacity-60 dark:border-slate-700 dark:bg-slate-900'
    }
    return (
      <button type="button" disabled={revealed} onClick={() => onAnswer(value)}
        className={'rounded-lg border px-8 py-3 text-base font-medium transition-colors ' + cls}>
        {label}
      </button>
    )
  }

  return (
    <div>
      <div className="flex gap-3">{btn('正确', 'correct', answer === 'correct')}{btn('错误', 'wrong', answer === 'wrong')}</div>

      {revealed && (
        <div className="mt-4 space-y-3">
          <div className={'rounded-lg px-4 py-2 text-sm font-medium ' + (correct ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300' : 'bg-red-100 text-red-700 dark:bg-red-500/20 dark:text-red-300')}>
            {correct ? '回答正确' : '回答错误'}
            <span className="ml-2 font-normal">本题说法「{q.answer}」（{truth ? '正确' : '错误'}）</span>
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
