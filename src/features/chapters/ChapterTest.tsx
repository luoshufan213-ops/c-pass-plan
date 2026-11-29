import { useState } from 'react'
import { questions } from '../../data'
import { bankQuestions } from '../../data/bank'
import type { Question } from '../../domain/question'
import { recordAnswer } from '../../lib/mistakeService'

interface ChapterTestProps {
  chapterId: string
  chapterTitle: string
  onBack: () => void
}

export function ChapterTest({ chapterId, chapterTitle, onBack }: ChapterTestProps) {
  // 使用生成题库 + 样卷，覆盖本章选择/判断题（避免多数章节无题）
  const items: Question[] = [...bankQuestions, ...questions].filter(
    (q) => q.chapterIds.includes(chapterId) && (q.type === 'choice' || q.type === 'judge'),
  ).slice(0, 10)
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [submitted, setSubmitted] = useState(false)

  const score = items.filter((q) => answers[q.id] === q.answer).length

  const submit = () => {
    setSubmitted(true)
    // 答错自动收录错题本
    for (const q of items) {
      const userAnswer = answers[q.id] ?? ''
      const correct = userAnswer === q.answer
      if (!correct) {
        recordAnswer({ questionId: q.id, questionType: q.type, knowledgePointIds: q.knowledgePointIds, stem: q.stem, userAnswer, correctAnswer: q.answer, correct: false, withHint: false, timeSpentMs: 0 })
      }
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold">第 {chapterTitle} · 综合测试</h2>
        <button
          onClick={onBack}
          className="rounded-md border border-slate-200 px-3 py-1.5 text-xs text-slate-500 hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800"
        >
          ← 返回学习
        </button>
      </div>

      {items.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white p-8 text-center dark:border-slate-800 dark:bg-slate-900">
          <p className="text-sm text-slate-400">本章暂无练习题。</p>
        </div>
      ) : (
        <>
          {items.map((q, qi) => (
            <div key={q.id} className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
              <p className="text-sm font-medium">
                {qi + 1}. {q.stem}
              </p>
              {q.type === 'choice' && q.options && (
                <div className="mt-3 space-y-2">
                  {q.options.map((o, i) => {
                    const letter = String.fromCharCode(65 + i)
                    const chosen = answers[q.id] === letter
                    const isAnswer = letter === q.answer
                    let cls = 'border-slate-200 hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800'
                    if (submitted && chosen && isAnswer) cls = 'border-emerald-400 bg-emerald-50 dark:bg-emerald-500/10'
                    if (submitted && chosen && !isAnswer) cls = 'border-rose-400 bg-rose-50 dark:bg-rose-500/10'
                    if (submitted && !chosen && isAnswer) cls = 'border-emerald-400 bg-emerald-50 dark:bg-emerald-500/10'
                    return (
                      <button
                        key={i}
                        disabled={submitted}
                        onClick={() => setAnswers({ ...answers, [q.id]: letter })}
                        className={'w-full rounded-lg border px-3 py-2 text-left text-sm transition-colors disabled:cursor-default ' + cls}
                      >
                        {letter}. {o}
                      </button>
                    )
                  })}
                </div>
              )}
              {q.type === 'judge' && (
                <div className="mt-3 flex gap-2">
                  {['√', '×'].map((v) => {
                    const chosen = answers[q.id] === v
                    const isAnswer = v === q.answer
                    let cls = 'border-slate-200 hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800'
                    if (submitted && chosen && isAnswer) cls = 'border-emerald-400 bg-emerald-50 dark:bg-emerald-500/10'
                    if (submitted && chosen && !isAnswer) cls = 'border-rose-400 bg-rose-50 dark:bg-rose-500/10'
                    if (submitted && !chosen && isAnswer) cls = 'border-emerald-400 bg-emerald-50 dark:bg-emerald-500/10'
                    return (
                      <button
                        key={v}
                        disabled={submitted}
                        onClick={() => setAnswers({ ...answers, [q.id]: v })}
                        className={'rounded-lg border px-5 py-2 text-lg font-bold transition-colors disabled:cursor-default ' + cls}
                      >
                        {v}
                      </button>
                    )
                  })}
                </div>
              )}
              {submitted && (
                <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">{q.explanation}</p>
              )}
            </div>
          ))}

          <div className="flex items-center gap-3">
            {!submitted ? (
              <button
                onClick={submit}
                disabled={Object.keys(answers).length < items.length}
                className="rounded-lg bg-primary-600 px-5 py-2 text-sm font-medium text-white hover:bg-primary-700 disabled:opacity-40"
              >
                提交测试
              </button>
            ) : (
              <div className="flex items-center gap-3">
                <span className="text-lg font-bold text-primary-600">
                  得分 {score} / {items.length}
                </span>
                <button
                  onClick={() => {
                    setAnswers({})
                    setSubmitted(false)
                  }}
                  className="rounded-md border border-slate-200 px-3 py-1.5 text-xs text-slate-500 hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800"
                >
                  重新测试
                </button>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  )
}
