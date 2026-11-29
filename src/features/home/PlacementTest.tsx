import { useState } from 'react'
import type { Question } from '../../domain/question'
import { QUESTION_TYPE_LABELS } from '../../domain/question'
import { buildPlacementTest, scorePlacement } from '../../lib/placement'
import { store } from '../../lib/store'
import type { PlacementResult } from '../../domain/plan'
import { Badge } from '../../components/Badge'
import { ChoiceAnswer } from '../practice/ChoiceAnswer'
import { JudgeAnswer } from '../practice/JudgeAnswer'
import { CorrectionAnswer } from '../practice/CorrectionAnswer'
import { CompletionAnswer } from '../practice/CompletionAnswer'
import { ReadingAnswer } from '../practice/ReadingAnswer'

export function PlacementTest({ onDone }: { onDone: () => void }) {
  const [questions] = useState<Question[]>(() => buildPlacementTest())
  const [answers, setAnswers] = useState<Record<string, any>>({})
  const [current, setCurrent] = useState(0)
  const [result, setResult] = useState<PlacementResult | null>(null)
  const q = questions[current]

  const submit = () => {
    const r = scorePlacement(questions, answers)
    store.savePlacement(r)
    setResult(r)
  }

  if (result) {
    return (
      <div className="rounded-xl border border-emerald-300 bg-emerald-50 p-6 dark:border-emerald-500/40 dark:bg-emerald-500/10">
        <h2 className="text-lg font-bold text-emerald-700 dark:text-emerald-300">摸底完成 🎉</h2>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">得分 {result.totalScore} / {result.maxScore}</p>
        <div className="mt-3 space-y-1 text-sm">
          <div className="font-medium text-slate-700 dark:text-slate-200">章节正确率</div>
          {result.chapterScores.map((c) => (
            <div key={c.chapterId} className="text-slate-600 dark:text-slate-300">第 {c.chapterId} 章：{c.correct}/{c.total}</div>
          ))}
          <div className="mt-2 font-medium text-slate-700 dark:text-slate-200">题型正确率</div>
          {result.typeScores.map((t) => (
            <div key={t.type} className="text-slate-600 dark:text-slate-300">{t.type}：{t.correct}/{t.total}</div>
          ))}
        </div>
        <button type="button" onClick={onDone} className="mt-4 rounded-lg bg-emerald-600 px-6 py-2 text-sm font-medium text-white hover:bg-emerald-700">
          查看个性化复习计划
        </button>
      </div>
    )
  }

  const props = { q, answer: answers[q.id], revealed: false, onAnswer: (a: any) => setAnswers((p) => ({ ...p, [q.id]: a })), onSubmit: () => {}, hasAnswer: true, canSubmit: false }

  return (
    <div className="rounded-xl border border-primary-300 bg-primary-50/50 p-6 dark:border-primary-500/40 dark:bg-primary-500/5">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold text-slate-800 dark:text-slate-100">基础摸底测试</h2>
        <span className="text-sm text-slate-500">第 {current + 1} / {questions.length} 题</span>
      </div>
      <p className="mt-1 text-xs text-slate-500">覆盖第 2~10 章与五种题型，用于制定个性化复习计划。可随时跳过。</p>
      <div className="mt-4 rounded-lg bg-white p-4 dark:bg-slate-900">
        <div className="mb-2 flex items-center gap-2">
          <Badge tone="sky">{QUESTION_TYPE_LABELS[q.type]}</Badge>
        </div>
        <div className="whitespace-pre-wrap text-sm text-slate-800 dark:text-slate-100">{q.stem}</div>
        <div className="mt-3">
          {q.type === 'choice' && <ChoiceAnswer {...props} />}
          {q.type === 'judge' && <JudgeAnswer {...props} />}
          {q.type === 'correction' && <CorrectionAnswer {...props} />}
          {q.type === 'completion' && <CompletionAnswer {...props} />}
          {q.type === 'reading' && <ReadingAnswer {...props} />}
        </div>
      </div>
      <div className="mt-4 flex items-center justify-between">
        <button type="button" onClick={() => setCurrent((c) => Math.max(0, c - 1))} disabled={current === 0}
          className="rounded-lg border border-slate-300 px-4 py-2 text-sm text-slate-600 hover:bg-slate-100 disabled:opacity-40 dark:border-slate-700 dark:text-slate-300">上一题</button>
        {current < questions.length - 1 ? (
          <button type="button" onClick={() => setCurrent((c) => Math.min(questions.length - 1, c + 1))}
            className="rounded-lg bg-primary-600 px-5 py-2 text-sm font-medium text-white hover:bg-primary-700">下一题</button>
        ) : (
          <button type="button" onClick={submit} className="rounded-lg bg-emerald-600 px-5 py-2 text-sm font-medium text-white hover:bg-emerald-700">提交摸底</button>
        )}
      </div>
      <button type="button" onClick={onDone} className="mt-3 text-xs text-slate-400 underline hover:text-slate-600">跳过摸底测试</button>
    </div>
  )
}
