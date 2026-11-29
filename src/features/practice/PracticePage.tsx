import { useMemo, useState } from 'react'
import { questions } from '../../data'
import { bankQuestions } from '../../data/bank'
import { chapters } from '../../data/chapters'
import type { Question, QuestionType } from '../../domain/question'
import { PageHeader } from '../../components/PageHeader'
import { gradeChoice, gradeJudge, gradeCorrection, gradeCompletion, gradeReading } from '../../lib/training'
import { recordAnswer } from '../../lib/mistakeService'
import { FilterBar, QuestionMeta, type FilterState } from './components'
import { ChoiceAnswer } from './ChoiceAnswer'
import { JudgeAnswer } from './JudgeAnswer'
import { CorrectionAnswer } from './CorrectionAnswer'
import { CompletionAnswer } from './CompletionAnswer'
import { ReadingAnswer } from './ReadingAnswer'

const types: QuestionType[] = ['choice', 'judge', 'correction', 'completion', 'reading']

function hasAnswer(q: Question, a: any): boolean {
  if (a === undefined || a === null) return false
  if (q.type === 'choice') return typeof a === 'number'
  if (q.type === 'judge') return a === 'correct' || a === 'wrong'
  if (q.type === 'correction') return typeof a === 'string' && a.trim() !== ''
  if (q.type === 'completion') return Array.isArray(a) && a.some((v) => String(v).trim() !== '')
  if (q.type === 'reading') return typeof a === 'string' && a.trim() !== ''
  return false
}

function scoreQuestion(q: Question, a: any): boolean {
  if (!hasAnswer(q, a)) return false
  switch (q.type) {
    case 'choice': return gradeChoice(q, a).correct
    case 'judge': return gradeJudge(q, a)
    case 'correction': return gradeCorrection(q, a).allFixed
    case 'completion': return gradeCompletion(q, a).every((r) => r.correct)
    case 'reading': return gradeReading(q, a)
  }
}

export function PracticePage() {
  const pool = useMemo<Question[]>(() => [...bankQuestions, ...questions], [])
  const [mode, setMode] = useState<'practice' | 'exam'>('practice')
  const [filter, setFilter] = useState<FilterState>({ chapterId: '', knowledgePointId: '', difficulty: '', type: '' })
  const [answers, setAnswers] = useState<Record<string, any>>({})
  const [revealed, setRevealed] = useState<Set<string>>(new Set())
  const [examSubmitted, setExamSubmitted] = useState(false)
  const [current, setCurrent] = useState(0)
  const [startTime, setStartTime] = useState(() => Date.now())
  const [uncertain, setUncertain] = useState(false)
  const [usedHint, setUsedHint] = useState(false)

  const filtered = useMemo(() => pool.filter((q) =>
    (!filter.type || q.type === filter.type) &&
    (!filter.chapterId || q.chapterIds.includes(filter.chapterId)) &&
    (!filter.knowledgePointId || q.knowledgePointIds.includes(filter.knowledgePointId)) &&
    (!filter.difficulty || q.difficulty === filter.difficulty)
  ), [pool, filter])

  const q = filtered[current]
  const isRevealed = q ? (mode === 'exam' ? examSubmitted : revealed.has(q.id)) : false

  const onAnswer = (a: any) => {
    if (!q) return
    setAnswers((prev) => ({ ...prev, [q.id]: a }))
  }

  const goTo = (i: number) => {
    setCurrent(Math.max(0, Math.min(filtered.length - 1, i)))
    setStartTime(Date.now())
    setUncertain(false)
    setUsedHint(false)
  }
  const onSubmit = () => {
    if (!q) return
    setRevealed((prev) => new Set(prev).add(q.id))
    const a = answers[q.id]
    const correct = scoreQuestion(q, a)
    const userAnswer = typeof a === 'number' ? String.fromCharCode(65 + a) : Array.isArray(a) ? a.join(', ') : String(a ?? '')
    recordAnswer({
      questionId: q.id,
      questionType: q.type,
      knowledgePointIds: q.knowledgePointIds,
      stem: q.stem,
      userAnswer,
      correctAnswer: q.answer,
      correct,
      withHint: usedHint,
      timeSpentMs: Date.now() - startTime,
      uncertain,
    })
  }
  const reset = () => {
    setAnswers({})
    setRevealed(new Set())
    setExamSubmitted(false)
    setCurrent(0)
  }

  const answeredCount = filtered.filter((x) => hasAnswer(x, answers[x.id])).length
  const correctCount = filtered.filter((x) => scoreQuestion(x, answers[x.id])).length

  const renderer = (question: Question) => {
    const props = {
      q: question,
      answer: answers[question.id],
      revealed: isRevealed,
      onAnswer,
      onSubmit,
      hasAnswer: hasAnswer(question, answers[question.id]),
      canSubmit: mode === 'practice',
      onHintUsed: () => setUsedHint(true),
    }
    switch (question.type) {
      case 'choice': return <ChoiceAnswer {...props} />
      case 'judge': return <JudgeAnswer {...props} />
      case 'correction': return <CorrectionAnswer {...props} />
      case 'completion': return <CompletionAnswer {...props} />
      case 'reading': return <ReadingAnswer {...props} />
    }
  }

  return (
    <div>
      <PageHeader title="专项训练" description="五种题型独立交互 · 按章节/知识点/难度/题型筛选 · 练习与考试双模式" />

      {/* 模式切换 */}
      <div className="mb-4 flex items-center gap-2 rounded-lg border border-slate-200 bg-white p-1.5 dark:border-slate-700 dark:bg-slate-900 w-fit">
        <button type="button" onClick={() => { setMode('practice'); setExamSubmitted(false) }}
          className={'rounded-md px-4 py-1.5 text-sm font-medium transition-colors ' + (mode === 'practice' ? 'bg-primary-600 text-white' : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800')}>
          练习模式
        </button>
        <button type="button" onClick={() => setMode('exam')}
          className={'rounded-md px-4 py-1.5 text-sm font-medium transition-colors ' + (mode === 'exam' ? 'bg-primary-600 text-white' : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800')}>
          考试模式
        </button>
      </div>

      <FilterBar state={filter} onChange={(s) => { setFilter(s); setCurrent(0) }} chapters={chapters} allTypes={types} />

      {filtered.length === 0 ? (
        <div className="mt-8 rounded-lg bg-slate-100 p-8 text-center text-sm text-slate-500 dark:bg-slate-800/60">
          没有符合条件的题目，请调整筛选条件。
        </div>
      ) : (
        <div className="mt-5">
          {/* 进度 + 考试模式交卷 */}
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div className="text-sm text-slate-500">
              第 {current + 1} / {filtered.length} 题 · 已答 {answeredCount} 题
              {mode === 'exam' && !examSubmitted && <span className="ml-2 text-amber-600">（考试模式：提交答案后交卷统一判分）</span>}
            </div>
            <label className="flex items-center gap-1 text-sm text-slate-500">
              <input type="checkbox" checked={uncertain} onChange={(e) => setUncertain(e.target.checked)} /> 不确定
            </label>
            {mode === 'exam' && !examSubmitted && (
              <button type="button" onClick={() => setExamSubmitted(true)}
                disabled={answeredCount === 0}
                className="rounded-lg bg-emerald-600 px-5 py-2 text-sm font-medium text-white hover:bg-emerald-700 disabled:opacity-40">
                交卷
              </button>
            )}
            <button type="button" onClick={reset}
              className="rounded-lg border border-slate-300 px-4 py-2 text-sm text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800">
              重新开始
            </button>
          </div>

          {mode === 'exam' && examSubmitted && (
            <div className="mb-4 rounded-lg border border-emerald-300 bg-emerald-50 p-4 text-sm text-emerald-700 dark:border-emerald-500/40 dark:bg-emerald-500/10 dark:text-emerald-300">
              <div className="font-semibold">交卷完成</div>
              <div>共 {filtered.length} 题，答对 {correctCount} 题，正确率 {filtered.length ? Math.round((correctCount / filtered.length) * 100) : 0}%</div>
            </div>
          )}

          {/* 题目卡片 */}
          {q && (
            <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-900">
              <QuestionMeta q={q} />
              <p className="mt-3 whitespace-pre-wrap text-base text-slate-800 dark:text-slate-100">{q.stem}</p>
              <div className="mt-4">{renderer(q)}</div>
            </div>
          )}

          {/* 导航 */}
          <div className="mt-4 flex items-center justify-between">
            <button type="button" onClick={() => goTo(current - 1)} disabled={current === 0}
              className="rounded-lg border border-slate-300 px-4 py-2 text-sm text-slate-600 hover:bg-slate-100 disabled:opacity-40 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800">
              上一题
            </button>
            <div className="flex flex-wrap gap-1.5">
              {filtered.map((_, i) => {
                const answered = hasAnswer(filtered[i], answers[filtered[i].id])
                const isCur = i === current
                return (
                  <button key={i} type="button" onClick={() => goTo(i)}
                    className={'h-7 w-7 rounded-md text-xs font-medium ' + (isCur ? 'bg-primary-600 text-white' : answered ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300' : 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400')}>
                    {i + 1}
                  </button>
                )
              })}
            </div>
            <button type="button" onClick={() => goTo(current + 1)} disabled={current >= filtered.length - 1}
              className="rounded-lg border border-slate-300 px-4 py-2 text-sm text-slate-600 hover:bg-slate-100 disabled:opacity-40 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800">
              下一题
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
