import { useEffect, useRef, useState } from 'react'
import { PageHeader } from '../../components/PageHeader'
import { Badge } from '../../components/Badge'
import type { ExamMode, ExamPaper, ExamAnswerState, ExamResult } from '../../domain/exam'
import type { Question } from '../../domain/question'
import { QUESTION_TYPE_LABELS } from '../../domain/question'
import { buildPaper } from '../../lib/examPaper'
import { scorePaper, scoreQuestion } from '../../lib/examScoring'
import { store } from '../../lib/store'
import { recordAnswer } from '../../lib/mistakeService'
import { PREBUILT_SEEDS, PREBUILT_TITLES } from '../../data/exams/prebuilt'
import { ChoiceAnswer } from '../practice/ChoiceAnswer'
import { JudgeAnswer } from '../practice/JudgeAnswer'
import { CorrectionAnswer } from '../practice/CorrectionAnswer'
import { CompletionAnswer } from '../practice/CompletionAnswer'
import { ReadingAnswer } from '../practice/ReadingAnswer'

const MODES: { key: ExamMode; label: string; desc: string }[] = [
  { key: 'original', label: '原卷模拟', desc: '完整复现样卷 55 道原题' },
  { key: 'mock', label: '全真模拟', desc: '随机生成难度相近的新卷（10 套）' },
  { key: 'weakness', label: '薄弱专项模拟', desc: '增加薄弱知识点题目' },
  { key: 'sprint', label: '考前冲刺', desc: '重点考查未掌握核心与高频易错' },
]

const STRUCTURE_DESC = [
  '选择题 20 题 × 1 分 = 20 分',
  '判断题 20 题 × 1 分 = 20 分',
  '程序改错题 5 题 × 4 分 = 20 分（每处 2 分）',
  '补全程序题 5 题 × 4 分 = 20 分（每空 2 分）',
  '阅读程序题 5 题 × 4 分 = 20 分',
]

function fmtTime(s: number): string {
  const m = Math.floor(s / 60), sec = s % 60
  return String(m).padStart(2, '0') + ':' + String(sec).padStart(2, '0')
}

export function ExamPage() {
  const [phase, setPhase] = useState<'setup' | 'exam' | 'result'>('setup')
  const [mode, setMode] = useState<ExamMode>('original')
  const [seedIdx, setSeedIdx] = useState(0)
  const [duration, setDuration] = useState(90)
  const [paper, setPaper] = useState<ExamPaper | null>(null)
  const [answers, setAnswers] = useState<Record<string, ExamAnswerState>>({})
  const [current, setCurrent] = useState(0)
  const [remaining, setRemaining] = useState(90 * 60)
  const [result, setResult] = useState<ExamResult | null>(null)
  const [selfEval, setSelfEval] = useState<Record<string, number>>({})

  const submitRef = useRef<() => void>(() => {})
  submitRef.current = () => {
    if (!paper) return
    const ans: Record<string, any> = {}
    for (const [id, a] of Object.entries(answers)) ans[id] = a.answer
    const r = scorePaper(paper, ans, selfEval)
    setResult(r)
    setPhase('result')
    const history = store.getExamHistory()
    history.push({ id: Date.now().toString(), title: paper.title, mode: paper.mode, score: r.totalScore, maxScore: r.maxScore, at: Date.now() })
    store.saveExamHistory(history)
    // 错题入错题本
    for (const q of paper.questions) {
      const d = scoreQuestion(q, ans[q.id])
      if (!d.correct) {
        recordAnswer({ questionId: q.id, questionType: q.type, knowledgePointIds: q.knowledgePointIds, stem: q.stem, userAnswer: String(ans[q.id] ?? ''), correctAnswer: q.answer, correct: false, withHint: false, timeSpentMs: 0 })
      }
    }
  }

  const submittedRef = useRef(false)
  useEffect(() => {
    if (phase !== 'exam') return
    const t = setInterval(() => setRemaining((r) => Math.max(0, r - 1)), 1000)
    return () => clearInterval(t)
  }, [phase])

  // 到期自动交卷（副作用移出状态更新器，避免 StrictMode 双执行）
  useEffect(() => {
    if (phase === 'exam' && remaining === 0 && !submittedRef.current) {
      submittedRef.current = true
      submitRef.current()
    }
  }, [phase, remaining])

  const start = () => {
    const p = buildPaper(mode, { seed: PREBUILT_SEEDS[seedIdx], durationMinutes: duration, mastery: store.getMastery(), mistakes: store.getMistakes() })
    if (mode === 'mock') p.title = PREBUILT_TITLES[seedIdx]
    setPaper(p)
    setAnswers({})
    setCurrent(0)
    setRemaining(duration * 60)
    setResult(null)
    setSelfEval({})
    submittedRef.current = false
    setPhase('exam')
  }

  // ---------- 设置阶段 ----------
  if (phase === 'setup') {
    return (
      <div>
        <PageHeader title="模拟考试" description="严格复现样卷结构 · 100 分 · 55 题" />
        <div className="grid gap-4 lg:grid-cols-2">
          <div className="space-y-3">
            <h2 className="text-sm font-semibold text-slate-700 dark:text-slate-200">选择考试模式</h2>
            {MODES.map((m) => (
              <button key={m.key} type="button" onClick={() => setMode(m.key)}
                className={'w-full rounded-xl border p-4 text-left transition-colors ' + (mode === m.key ? 'border-primary-500 bg-primary-50 dark:bg-primary-500/10' : 'border-slate-200 bg-white hover:border-primary-300 dark:border-slate-800 dark:bg-slate-900')}>
                <div className="font-medium text-slate-800 dark:text-slate-100">{m.label}</div>
                <div className="mt-0.5 text-xs text-slate-500">{m.desc}</div>
              </button>
            ))}
            {mode === 'mock' && (
              <div className="flex flex-wrap gap-2">
                {PREBUILT_TITLES.map((t, i) => (
                  <button key={i} type="button" onClick={() => setSeedIdx(i)}
                    className={'rounded-lg border px-3 py-1.5 text-xs ' + (seedIdx === i ? 'border-primary-500 bg-primary-50 text-primary-700 dark:bg-primary-500/20' : 'border-slate-300 text-slate-600 dark:border-slate-600')}>
                    {t}
                  </button>
                ))}
              </div>
            )}
            <div className="flex items-center gap-3 rounded-lg border border-slate-200 p-3 dark:border-slate-700">
              <span className="text-sm text-slate-600 dark:text-slate-300">考试时长（分钟）：</span>
              <input type="number" min={5} max={240} value={duration} onChange={(e) => setDuration(Math.max(1, Number(e.target.value) || 90))}
                className="w-24 rounded-lg border border-slate-300 px-3 py-1.5 text-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200" />
              <span className="text-xs text-slate-400">默认 90 分钟（仅练习配置，非学校规定时长）</span>
            </div>
            <button type="button" onClick={start} className="w-full rounded-lg bg-primary-600 py-3 text-sm font-semibold text-white hover:bg-primary-700">
              开始考试
            </button>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="text-sm font-semibold text-slate-700 dark:text-slate-200">考试结构（满分 100 · 共 55 题）</h2>
            <ul className="mt-3 space-y-2">
              {STRUCTURE_DESC.map((s) => (
                <li key={s} className="rounded-lg bg-slate-50 px-3 py-2 text-sm text-slate-700 dark:bg-slate-800/60 dark:text-slate-300">{s}</li>
              ))}
            </ul>
            <p className="mt-3 text-xs text-slate-400">考试期间不可查看解析、提示与程序运行结果；交卷后统一评分。</p>
          </div>
        </div>
      </div>
    )
  }

  // ---------- 考试阶段 ----------
  if (phase === 'exam' && paper) {
    const q = paper.questions[current]
    const answered = Object.values(answers).filter((a) => a.answer !== undefined && a.answer !== null && a.answer !== '').length
    const marked = Object.values(answers).filter((a) => a.marked).length

    return (
      <div>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center gap-3">
            <span className="font-medium text-slate-800 dark:text-slate-100">{paper.title}</span>
            <span className="text-sm text-slate-500">已答 {answered}/{paper.questions.length}</span>
            <span className="text-sm text-slate-500">标记 {marked}</span>
          </div>
          <div className={'font-mono text-lg font-bold ' + (remaining < 300 ? 'text-red-600' : 'text-slate-700 dark:text-slate-200')}>
            {fmtTime(remaining)}
          </div>
          <button type="button" onClick={() => { if (window.confirm('确认交卷？')) submitRef.current() }} className="rounded-lg bg-emerald-600 px-5 py-2 text-sm font-medium text-white hover:bg-emerald-700">
            交卷
          </button>
        </div>

        <div className="grid gap-4 lg:grid-cols-[1fr_280px]">
          {/* 题目区 */}
          <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <div className="mb-2 flex items-center gap-2">
              <Badge tone="sky">{QUESTION_TYPE_LABELS[q.type]}</Badge>
              <span className="text-xs text-slate-400">第 {current + 1} / {paper.questions.length} 题</span>
            </div>
            <div className="whitespace-pre-wrap text-base text-slate-800 dark:text-slate-100">{q.stem}</div>
            <div className="mt-3">
              <ExamQuestionRenderer q={q} answer={answers[q.id]?.answer} onAnswer={(a) => setAnswers((prev) => ({ ...prev, [q.id]: { ...prev[q.id], answer: a, questionId: q.id, marked: prev[q.id]?.marked ?? false } }))} />
            </div>
            <div className="mt-4 flex items-center justify-between">
              <button type="button" onClick={() => setCurrent((c) => Math.max(0, c - 1))} disabled={current === 0}
                className="rounded-lg border border-slate-300 px-4 py-2 text-sm text-slate-600 hover:bg-slate-100 disabled:opacity-40 dark:border-slate-700 dark:text-slate-300">上一题</button>
              <label className="flex items-center gap-1 text-sm text-slate-500">
                <input type="checkbox" checked={answers[q.id]?.marked ?? false}
                  onChange={(e) => setAnswers((prev) => ({ ...prev, [q.id]: { ...(prev[q.id] ?? { questionId: q.id }), marked: e.target.checked } }))} /> 标记本题
              </label>
              <button type="button" onClick={() => setCurrent((c) => Math.min(paper.questions.length - 1, c + 1))} disabled={current >= paper.questions.length - 1}
                className="rounded-lg border border-slate-300 px-4 py-2 text-sm text-slate-600 hover:bg-slate-100 disabled:opacity-40 dark:border-slate-700 dark:text-slate-300">下一题</button>
            </div>
          </div>

          {/* 答题卡 */}
          <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
            <div className="mb-3 text-sm font-semibold text-slate-700 dark:text-slate-200">答题卡</div>
            {(['choice', 'judge', 'correction', 'completion', 'reading'] as const).map((type) => {
              const list = paper.questions.map((qq, i) => ({ qq, i })).filter((x) => x.qq.type === type)
              if (list.length === 0) return null
              return (
                <div key={type} className="mb-3">
                  <div className="mb-1 text-xs text-slate-400">{QUESTION_TYPE_LABELS[type]}</div>
                  <div className="flex flex-wrap gap-1">
                    {list.map(({ i }) => {
                      const a = answers[paper.questions[i].id]
                      const isAnswered = a?.answer !== undefined && a?.answer !== null && a?.answer !== ''
                      const isMarked = a?.marked
                      const isCur = i === current
                      return (
                        <button key={i} type="button" onClick={() => setCurrent(i)}
                          className={'h-7 w-7 rounded text-xs font-medium ' + (isCur ? 'bg-primary-600 text-white' : isMarked ? 'bg-amber-400 text-white' : isAnswered ? 'bg-emerald-500 text-white' : 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400')}>
                          {i + 1}
                        </button>
                      )
                    })}
                  </div>
                </div>
              )
            })}
            <div className="mt-2 space-y-1 text-xs text-slate-400">
              <div>■ 绿色 = 已答 · ■ 黄色 = 标记 · ■ 灰色 = 未答</div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  // ---------- 结果阶段 ----------
  if (phase === 'result' && paper && result) {
    return (
      <div>
        <PageHeader title="考试成绩" description={paper.title} />
        <div className="mb-4 rounded-xl border border-emerald-300 bg-emerald-50 p-5 text-center dark:border-emerald-500/40 dark:bg-emerald-500/10">
          <div className="text-4xl font-bold text-emerald-600 dark:text-emerald-300">{result.totalScore}</div>
          <div className="mt-1 text-sm text-slate-500">满分 {result.maxScore} · 正确率 {result.maxScore ? Math.round((result.totalScore / result.maxScore) * 100) : 0}%</div>
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
            <h3 className="mb-2 text-sm font-semibold text-slate-700 dark:text-slate-200">各题型得分</h3>
            <div className="space-y-1.5">
              {result.sectionScores.map((s) => (
                <div key={s.type} className="flex items-center justify-between rounded-lg bg-slate-50 px-3 py-2 text-sm dark:bg-slate-800/60">
                  <span className="text-slate-700 dark:text-slate-300">{s.label}（{s.count} 题）</span>
                  <span className="font-medium text-slate-600 dark:text-slate-200">{s.earned} / {s.total}</span>
                </div>
              ))}
            </div>
            <h3 className="mt-4 mb-2 text-sm font-semibold text-slate-700 dark:text-slate-200">章节得分</h3>
            <div className="space-y-1.5">
              {result.chapterScores.map((c) => (
                <div key={c.chapterId} className="flex items-center justify-between rounded-lg bg-slate-50 px-3 py-2 text-sm dark:bg-slate-800/60">
                  <span className="text-slate-700 dark:text-slate-300">第 {c.chapterId} 章</span>
                  <span className="font-medium text-slate-600 dark:text-slate-200">{c.earned} / {c.total}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
            <h3 className="mb-2 text-sm font-semibold text-slate-700 dark:text-slate-200">丢分原因</h3>
            <div className="max-h-64 space-y-1.5 overflow-y-auto">
              {result.lossReasons.length === 0 ? <div className="text-sm text-slate-400">全部答对，没有丢分！</div> :
                result.lossReasons.map((l, i) => (
                  <div key={i} className="rounded-lg bg-red-50 px-3 py-2 text-xs text-red-700 dark:bg-red-500/10 dark:text-red-300">
                    <span className="font-medium">[{l.typeLabel}]</span> {l.stem}… — {l.reason}
                  </div>
                ))}
            </div>
            <h3 className="mt-4 mb-2 text-sm font-semibold text-slate-700 dark:text-slate-200">复习建议</h3>
            <div className="space-y-1.5">
              {result.suggestions.length === 0 ? <div className="text-sm text-slate-400">无需特别复习。</div> :
                result.suggestions.map((s, i) => <div key={i} className="rounded-lg bg-amber-50 px-3 py-2 text-xs text-amber-700 dark:bg-amber-500/10 dark:text-amber-300">{s}</div>)}
            </div>
          </div>
        </div>

        {/* 人工自评（等价代码答案） */}
        <SelfEvalPanel paper={paper} answers={answers} selfEval={selfEval} setSelfEval={(id, score) => {
          const next = { ...selfEval, [id]: score }
          setSelfEval(next)
          const ans: Record<string, any> = {}
          for (const [i, a] of Object.entries(answers)) ans[i] = a.answer
          setResult(scorePaper(paper, ans, next))
        }} />

        <div className="mt-4 flex gap-2">
          <button type="button" onClick={() => setPhase('setup')} className="rounded-lg bg-primary-600 px-6 py-2 text-sm font-medium text-white hover:bg-primary-700">返回重新组卷</button>
          <span className="self-center text-xs text-slate-400">错题已自动加入智能错题本并生成下一轮复习任务。</span>
        </div>
      </div>
    )
  }

  return null
}

// 考试中渲染器（无提交、无提示、无反馈）
function ExamQuestionRenderer({ q, answer, onAnswer }: { q: Question; answer: any; onAnswer: (a: any) => void }) {
  const props = { q, answer, revealed: false, onAnswer, onSubmit: () => {}, hasAnswer: true, canSubmit: false }
  switch (q.type) {
    case 'choice': return <ChoiceAnswer {...props} />
    case 'judge': return <JudgeAnswer {...props} />
    case 'correction': return <CorrectionAnswer {...props} />
    case 'completion': return <CompletionAnswer {...props} />
    case 'reading': return <ReadingAnswer {...props} />
  }
}

function SelfEvalPanel({ paper, answers, selfEval, setSelfEval }: {
  paper: ExamPaper
  answers: Record<string, ExamAnswerState>
  selfEval: Record<string, number>
  setSelfEval: (id: string, score: number) => void
}) {
  const candidates = paper.questions.filter((q) => (q.type === 'correction' || q.type === 'completion') && !selfEval[q.id] && (answers[q.id]?.answer !== undefined && answers[q.id]?.answer !== ''))
  if (candidates.length === 0) return null
  return (
    <div className="mt-4 rounded-xl border border-sky-200 bg-sky-50 p-4 dark:border-sky-500/30 dark:bg-sky-500/10">
      <h3 className="text-sm font-semibold text-sky-700 dark:text-sky-300">等价代码人工自评</h3>
      <p className="mt-1 text-xs text-slate-500">改错/补全题的自动判分基于字符串匹配，若你的答案语义等价但被判错，可在此自评为满分。</p>
      <div className="mt-2 space-y-2">
        {candidates.map((q) => (
          <div key={q.id} className="flex items-center justify-between rounded-lg bg-white px-3 py-2 dark:bg-slate-900">
            <span className="text-sm text-slate-700 dark:text-slate-200">{q.stem.slice(0, 30)}…</span>
            <button type="button" onClick={() => setSelfEval(q.id, 4)}
              className="rounded-lg border border-sky-300 px-3 py-1 text-xs text-sky-700 hover:bg-sky-100 dark:border-sky-500/40 dark:text-sky-300">
              自评：答案等价正确（记 4 分）
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
