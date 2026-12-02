import { useState } from 'react'
import type { QuizItem } from '../../../domain/learning'

interface QuizPanelProps {
  quiz: QuizItem[]
  onCorrectChange: (correctItems: string[]) => void
}

type ItemState = 'pending' | 'correct' | 'wrong'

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

export function QuizPanel({ quiz, onCorrectChange }: QuizPanelProps) {
  const [index, setIndex] = useState(0)
  const [states, setStates] = useState<Record<string, ItemState>>({})
  const [inputs, setInputs] = useState<Record<string, string>>({})

  const item = quiz[index]
  const state = states[item.id] ?? 'pending'

  function commit(nextStates: Record<string, ItemState>) {
    setStates(nextStates)
    const correct = quiz.filter((q) => nextStates[q.id] === 'correct').map((q) => q.id)
    onCorrectChange(correct)
  }

  function answer(value: string) {
    const ok = isCorrect(value, item.answer)
    commit({ ...states, [item.id]: ok ? 'correct' : 'wrong' })
  }

  function answerFill(parts: string[]) {
    const ok = gradeFill(parts, item.answer, item.accepts)
    commit({ ...states, [item.id]: ok ? 'correct' : 'wrong' })
  }

  function retry() {
    setStates({ ...states, [item.id]: 'pending' })
    const next = { ...inputs }
    Object.keys(next).forEach((k) => {
      if (k === item.id || k.startsWith(item.id + '#')) delete next[k]
    })
    setInputs(next)
  }

  return (
    <div>
      <div className="mb-3 flex items-center justify-between text-xs text-slate-400">
        <span>
          第 {index + 1} / {quiz.length} 题
        </span>
        <span>
          已答对 {quiz.filter((q) => states[q.id] === 'correct').length} 题
        </span>
      </div>

      <div className="rounded-lg border border-slate-200 p-4 dark:border-slate-700">
        <p className="text-sm font-medium text-slate-800 dark:text-slate-100">{item.stem}</p>

        {item.type === 'choice' && item.options && (
          <div className="mt-3 space-y-2">
            {item.options.map((o, i) => {
              const letter = String.fromCharCode(65 + i)
              const chosen = inputs[item.id] === letter
              const isAnswer = letter === item.answer
              let cls = 'border-slate-200 text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800'
              if (state === 'correct' && isAnswer) cls = 'border-emerald-400 bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300'
              if (state === 'wrong' && chosen) cls = 'border-rose-400 bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300'
              if (state === 'wrong' && isAnswer) cls = 'border-emerald-400 bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300'
              return (
                <button
                  key={i}
                  disabled={state !== 'pending'}
                  onClick={() => {
                    setInputs({ ...inputs, [item.id]: letter })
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
              const chosen = inputs[item.id] === v
              const isAnswer = v === item.answer
              let cls = 'border-slate-200 text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800'
              if (state === 'correct' && isAnswer) cls = 'border-emerald-400 bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300'
              if (state === 'wrong' && chosen) cls = 'border-rose-400 bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300'
              return (
                <button
                  key={v}
                  disabled={state !== 'pending'}
                  onClick={() => {
                    setInputs({ ...inputs, [item.id]: v })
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
          const parts = Array.from({ length: n }, (_, i) => inputs[item.id + '#' + i] ?? '')
          return (
            <div className="mt-3 space-y-2">
              {parts.map((val, i) => (
                <div key={i} className="flex items-center gap-2">
                  {n > 1 && <span className="shrink-0 text-xs text-slate-400">第 {i + 1} 空</span>}
                  <input
                    value={val}
                    onChange={(e) => setInputs({ ...inputs, [item.id + '#' + i]: e.target.value })}
                    disabled={state !== 'pending'}
                    placeholder={n > 1 ? '输入第 ' + (i + 1) + ' 空的答案' : '输入答案后回车或点击提交'}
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
          <div className="mt-3 rounded-lg bg-emerald-50 p-3 dark:bg-emerald-500/10">
            <div className="text-sm font-semibold text-emerald-700 dark:text-emerald-300">✓ 回答正确</div>
            <p className="mt-1 text-sm leading-relaxed text-emerald-700/90 dark:text-emerald-300/80">{item.explanation}</p>
          </div>
        )}

        {state === 'wrong' && (
          <div className="mt-3 rounded-lg bg-rose-50 p-3 dark:bg-rose-500/10">
            <div className="text-sm font-semibold text-rose-700 dark:text-rose-300">✗ 回答错误，重新讲解</div>
            {item.misconception && (
              <p className="mt-1 text-sm font-medium text-rose-700 dark:text-rose-300">{item.misconception}</p>
            )}
            <p className="mt-1 text-sm leading-relaxed text-rose-700/90 dark:text-rose-300/80">{item.explanation}</p>
            <p className="mt-1 text-xs text-rose-600/80 dark:text-rose-300/70">参考答案：{item.answer.split('|').join(' / ')}</p>
            <button
              onClick={retry}
              className="mt-2 rounded-md bg-rose-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-rose-700"
            >
              再试一次
            </button>
          </div>
        )}
      </div>

      <div className="mt-3 flex items-center justify-between">
        <button
          onClick={() => setIndex((i) => Math.max(0, i - 1))}
          disabled={index === 0}
          className="rounded-md border border-slate-200 px-3 py-1.5 text-xs text-slate-500 hover:bg-slate-50 disabled:opacity-40 dark:border-slate-700 dark:hover:bg-slate-800"
        >
          上一题
        </button>
        {index < quiz.length - 1 ? (
          <button
            onClick={() => setIndex((i) => i + 1)}
            disabled={state === 'pending'}
            className="rounded-md bg-primary-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-primary-700 disabled:opacity-40"
          >
            下一题
          </button>
        ) : (
          <span className="text-xs text-slate-400">已是最后一题</span>
        )}
      </div>
    </div>
  )
}
