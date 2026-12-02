import { useState } from 'react'
import type { QuizItem } from '../../../domain/learning'

interface VariantPanelProps {
  item: QuizItem
  onResult: (correct: boolean) => void
}

function normalize(s: string): string {
  return s.trim().replace(/\s+/g, ' ')
}

function isCorrect(input: string, answer: string): boolean {
  const val = normalize(input)
  return answer.split('|').map((a) => a.trim()).some((a) => a === val)
}

function blankCount(stem: string): number {
  const n = (stem.match(/____/g) || []).length
  return n > 0 ? n : 1
}

function gradeFill(parts: string[], answer: string, accepts?: string[]): boolean {
  const expected = answer.split('|').map((s) => s.trim())
  if (expected.length !== parts.length) return normalize(parts.join('/')) === normalize(answer)
  if (expected.every((e, i) => normalize(parts[i]) === normalize(e))) return true
  // accepts：单空时为等价答案列表；多空时每项为 "a|b" 形式的完整备选答案
  if (accepts) {
    return accepts.some((a) => {
      const ap = a.split('|').map((s) => s.trim())
      return ap.length === parts.length && ap.every((e, i) => normalize(parts[i]) === normalize(e))
    })
  }
  return false
}

export function VariantPanel({ item, onResult }: VariantPanelProps) {
  const [state, setState] = useState<'pending' | 'correct' | 'wrong'>('pending')
  const [inputs, setInputs] = useState<string[]>([])
  const [choice, setChoice] = useState('')

  function answer(value: string) {
    const ok = isCorrect(value, item.answer)
    setState(ok ? 'correct' : 'wrong')
    onResult(ok)
  }

  function answerFill(parts: string[]) {
    const ok = gradeFill(parts, item.answer, item.accepts)
    setState(ok ? 'correct' : 'wrong')
    onResult(ok)
  }

  return (
    <div className="rounded-lg border border-primary-200 bg-primary-50/50 p-4 dark:border-primary-500/30 dark:bg-primary-500/5">
      <div className="flex items-center gap-2">
        <span className="rounded-full bg-primary-600 px-2 py-0.5 text-[11px] font-medium text-white">变式题</span>
        <span className="text-xs text-slate-500 dark:text-slate-400">同类题目，检验是否真正理解</span>
      </div>
      <p className="mt-3 text-sm font-medium text-slate-800 dark:text-slate-100">{item.stem}</p>

      {item.type === 'choice' && item.options && (
        <div className="mt-3 space-y-2">
          {item.options.map((o, i) => {
            const letter = String.fromCharCode(65 + i)
            const isAnswer = letter === item.answer
            let cls = 'border-slate-200 text-slate-700 hover:bg-white dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800'
            if (state === 'correct' && isAnswer) cls = 'border-emerald-400 bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300'
            if (state === 'wrong' && choice === letter) cls = 'border-rose-400 bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300'
            if (state === 'wrong' && isAnswer) cls = 'border-emerald-400 bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300'
            return (
              <button
                key={i}
                disabled={state !== 'pending'}
                onClick={() => {
                  setChoice(letter)
                  answer(letter)
                }}
                className={'w-full rounded-lg border px-3 py-2 text-left text-sm transition-colors disabled:cursor-default ' + cls}
              >
                {letter}. {o}
              </button>
            )
          })}
        </div>
      )}

      {item.type === 'judge' && (
        <div className="mt-3 flex gap-2">
          {['√', '×'].map((v) => {
            const chosen = choice === v
            const isAnswer = v === item.answer
            let cls = 'border-slate-200 text-slate-700 hover:bg-white dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800'
            if (state === 'correct' && isAnswer) cls = 'border-emerald-400 bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300'
            if (state === 'wrong' && chosen) cls = 'border-rose-400 bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300'
            if (state === 'wrong' && isAnswer) cls = 'border-emerald-400 bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300'
            return (
              <button
                key={v}
                disabled={state !== 'pending'}
                onClick={() => {
                  setChoice(v)
                  answer(v)
                }}
                className={'rounded-lg border px-5 py-2 text-lg font-bold transition-colors disabled:cursor-default ' + cls}
              >
                {v}
              </button>
            )
          })}
        </div>
      )}
      {item.type === 'fill' && (() => {
        const n = blankCount(item.stem)
        const parts = Array.from({ length: n }, (_, i) => inputs[i] ?? '')
        return (
          <div className="mt-3 space-y-2">
            {parts.map((val, i) => (
              <div key={i} className="flex items-center gap-2">
                {n > 1 && <span className="shrink-0 text-xs text-slate-400">第 {i + 1} 空</span>}
                <input
                  value={val}
                  onChange={(e) => {
                    const next = [...parts]
                    next[i] = e.target.value
                    setInputs(next)
                  }}
                  disabled={state !== 'pending'}
                  placeholder={n > 1 ? '输入第 ' + (i + 1) + ' 空的答案' : '输入答案'}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && state === 'pending') answerFill(parts)
                  }}
                  className="flex-1 rounded-lg border border-slate-200 bg-white px-3 py-2 font-mono text-sm dark:border-slate-700 dark:bg-slate-900"
                />
              </div>
            ))}
            <button
              onClick={() => answerFill(parts)}
              disabled={state !== 'pending'}
              className="rounded-lg bg-primary-600 px-4 py-2 text-sm font-medium text-white hover:bg-primary-700 disabled:opacity-40"
            >
              提交
            </button>
          </div>
        )
      })()}

      {state === 'correct' && (
        <div className="mt-3 rounded-lg bg-emerald-50 p-3 text-sm text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300">
          ✓ 正确，说明已真正理解该知识点
          <p className="mt-1 text-xs text-emerald-600/90 dark:text-emerald-300/80">{item.explanation}</p>
        </div>
      )}
      {state === 'wrong' && (
        <div className="mt-3 rounded-lg bg-rose-50 p-3 text-sm text-rose-700 dark:bg-rose-500/10 dark:text-rose-300">
          ✗ 还没完全掌握
          <p className="mt-1 text-xs text-rose-600/90 dark:text-rose-300/80">{item.explanation}</p>
          <p className="mt-1 text-xs text-rose-600/70 dark:text-rose-300/60">参考答案：{item.answer.split('|').join(' / ')}</p>
        </div>
      )}
    </div>
  )
}
