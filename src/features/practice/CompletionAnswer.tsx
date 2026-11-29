import type { ReactNode } from 'react'
import type { RendererProps } from './rendererTypes'
import { gradeCompletion, fillCompletionCode } from '../../lib/training'
import { highlightC } from '../../lib/highlight'
import { LineNumberedCode, AnalysisPanel } from './components'

export function CompletionAnswer({ q, answer, revealed, onAnswer, onSubmit, hasAnswer, canSubmit }: RendererProps) {
  const answers: string[] = Array.isArray(answer) ? answer : []
  const result = revealed ? gradeCompletion(q, answers) : null

  // 渲染带空白的代码：把【N】替换为输入框
  const renderLine = (line: string, li: number, inputLine: (idx: number) => ReactNode) => {
    const parts = line.split(/【(\d+)】/)
    const els: ReactNode[] = []
    for (let i = 0; i < parts.length; i++) {
      if (i % 2 === 1) {
        els.push(inputLine(Number(parts[i]) - 1))
      } else if (parts[i]) {
        els.push(<span key={i} dangerouslySetInnerHTML={{ __html: highlightC(parts[i]) }} />)
      }
    }
    return (
      <div key={li} className="flex">
        <span className="w-8 shrink-0 select-none pr-2 text-right text-slate-600">{li + 1}</span>
        <span className="whitespace-pre-wrap">{els}</span>
      </div>
    )
  }

  const inputFor = (idx: number) => (
    <input
      key={'b' + idx}
      value={answers[idx] ?? ''}
      onChange={(e) => {
        const next = [...answers]
        next[idx] = e.target.value
        onAnswer(next)
      }}
      disabled={revealed}
      placeholder={'【' + (idx + 1) + '】'}
      className="mx-0.5 inline-block w-32 rounded border border-primary-400 bg-primary-50 px-2 py-0.5 font-mono text-[13px] text-slate-900 outline-none dark:bg-slate-800 dark:text-slate-100"
    />
  )

  return (
    <div>
      <div className="mb-2 text-sm text-slate-500">请在代码空白处填写表达式或语句：</div>
      <div className="overflow-x-auto rounded-lg border border-slate-700 bg-slate-900 p-3 font-mono text-[13px] leading-[22px] text-slate-200">
        {(q.code ?? '').split('\n').map((l, i) => renderLine(l, i, inputFor))}
      </div>

      {!revealed && canSubmit && (
        <button type="button" onClick={onSubmit} disabled={!hasAnswer}
          className="mt-4 rounded-lg bg-primary-600 px-6 py-2 text-sm font-medium text-white transition-colors hover:bg-primary-700 disabled:cursor-not-allowed disabled:opacity-40">
          提交答案
        </button>
      )}

      {revealed && result && (
        <div className="mt-4 space-y-3">
          {result.map((r, i) => (
            <div key={i} className={'flex items-center gap-2 rounded-lg border px-3 py-2 text-sm ' +
              (r.correct ? 'border-emerald-300 bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300' : 'border-red-300 bg-red-50 text-red-700 dark:bg-red-500/10 dark:text-red-300')}>
              <span>{r.correct ? '✓' : '✗'}</span>
              <span>空 {i + 1}：{r.correct ? '正确' : '不正确'}（参考答案「{r.answer}」{r.equivalents.length > 0 ? '，等价「' + r.equivalents.join('」「') + '」' : ''}）</span>
            </div>
          ))}
          <div>
            <div className="mb-1 text-sm font-semibold text-slate-600 dark:text-slate-300">完整程序：</div>
            <LineNumberedCode code={fillCompletionCode(q, answers)} />
          </div>
          <AnalysisPanel q={q} />
        </div>
      )}
    </div>
  )
}
