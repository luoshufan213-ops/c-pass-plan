import { useState } from 'react'
import type { Question } from '../../domain/question'
import type { MistakeRecord, ErrorReason, ErrorReasonCode } from '../../domain/mistake'
import { ERROR_REASON_LABELS } from '../../domain/mistake'
import type { KpMastery, MasterySnapshot } from '../../domain/mastery'
import { computeMastery, isMastered } from '../../lib/mastery'
import { findVariants } from '../../lib/variants'
import { reviewMistake } from '../../lib/mistakeService'
import { gradeChoice, gradeJudge, gradeCorrection, gradeCompletion, gradeReading } from '../../lib/training'
import { ChoiceAnswer } from '../practice/ChoiceAnswer'
import { JudgeAnswer } from '../practice/JudgeAnswer'
import { CorrectionAnswer } from '../practice/CorrectionAnswer'
import { CompletionAnswer } from '../practice/CompletionAnswer'
import { ReadingAnswer } from '../practice/ReadingAnswer'

export function gradeQuestion(q: Question, a: any): boolean {
  switch (q.type) {
    case 'choice': return gradeChoice(q, a).correct
    case 'judge': return gradeJudge(q, a)
    case 'correction': return gradeCorrection(q, a).allFixed
    case 'completion': return gradeCompletion(q, a).every((r) => r.correct)
    case 'reading': return gradeReading(q, a)
  }
}

function hasAnswer(q: Question, a: any): boolean {
  if (a === undefined || a === null) return false
  if (q.type === 'choice') return typeof a === 'number'
  if (q.type === 'judge') return a === 'correct' || a === 'wrong'
  if (q.type === 'correction') return typeof a === 'string' && a.trim() !== ''
  if (q.type === 'completion') return Array.isArray(a) && a.some((v) => String(v).trim() !== '')
  if (q.type === 'reading') return typeof a === 'string' && a.trim() !== ''
  return false
}

// ---------- 变式复习器 ----------
export function VariantReviewer({ mistake }: { mistake: MistakeRecord }) {
  const [variants] = useState(() => findVariants(mistake.knowledgePointIds, mistake.questionId, 4))
  const [vi, setVi] = useState(0)
  const [answer, setAnswer] = useState<any>(null)
  const [revealed, setRevealed] = useState(false)
  const [withHint, setWithHint] = useState(false)
  const variant = variants[vi]

  if (!variant) {
    return <div className="rounded-lg bg-slate-100 p-6 text-center text-sm text-slate-500 dark:bg-slate-800/60">该知识点暂无更多变式题</div>
  }

  const correct = gradeQuestion(variant, answer)

  const submit = () => {
    setRevealed(true)
    reviewMistake(mistake.id, correct, withHint, variant.type)
  }

  const next = () => {
    setVi((v) => v + 1)
    setAnswer(null)
    setRevealed(false)
    setWithHint(false)
  }

  const props = { q: variant, answer, revealed, onAnswer: setAnswer, onSubmit: submit, hasAnswer: hasAnswer(variant, answer), canSubmit: true }

  return (
    <div>
      <div className="mb-2 flex items-center justify-between">
        <span className="text-sm font-medium text-slate-600 dark:text-slate-300">变式 {vi + 1}（{variant.type === 'choice' ? '选择' : variant.type === 'judge' ? '判断' : variant.type === 'reading' ? '阅读' : variant.type === 'correction' ? '改错' : '补全'}）</span>
        <label className="flex items-center gap-1 text-xs text-slate-500">
          <input type="checkbox" checked={withHint} onChange={(e) => setWithHint(e.target.checked)} /> 用了提示
        </label>
      </div>
      <div className="whitespace-pre-wrap text-sm text-slate-800 dark:text-slate-100">{variant.stem}</div>
      <div className="mt-3">
        {variant.type === 'choice' && <ChoiceAnswer {...props} />}
        {variant.type === 'judge' && <JudgeAnswer {...props} />}
        {variant.type === 'correction' && <CorrectionAnswer {...props} />}
        {variant.type === 'completion' && <CompletionAnswer {...props} />}
        {variant.type === 'reading' && <ReadingAnswer {...props} />}
      </div>
      {revealed && (
        <div className="mt-3 flex items-center gap-2">
          <span className={'text-sm font-medium ' + (correct ? 'text-emerald-600' : 'text-red-600')}>{correct ? '✓ 答对' : '✗ 答错'}</span>
          {vi < variants.length - 1 ? (
            <button type="button" onClick={next} className="rounded-lg border border-slate-300 px-4 py-1.5 text-sm text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300">下一变式</button>
          ) : (
            <span className="text-sm text-slate-400">已完成本轮变式训练</span>
          )}
        </div>
      )}
    </div>
  )
}

// ---------- 错误原因编辑器 ----------
export function ErrorReasonEditor({ record, onSave }: { record: MistakeRecord; onSave: (r: ErrorReason[]) => void }) {
  const codes: ErrorReasonCode[] = ['concept', 'syntax', 'calculation', 'logic', 'boundary', 'careless']
  const [selected, setSelected] = useState<Set<ErrorReasonCode>>(new Set(record.errorReasons.filter((e) => e.code !== 'custom').map((e) => e.code)))
  const [note, setNote] = useState(record.errorReasons.find((e) => e.code === 'custom')?.note ?? '')

  const toggle = (c: ErrorReasonCode) => {
    setSelected((prev) => {
      const n = new Set(prev)
      if (n.has(c)) n.delete(c); else n.add(c)
      return n
    })
  }

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap gap-1.5">
        {codes.map((c) => (
          <button key={c} type="button" onClick={() => toggle(c)}
            className={'rounded-full border px-2.5 py-1 text-xs transition-colors ' + (selected.has(c) ? 'border-rose-400 bg-rose-50 text-rose-700 dark:bg-rose-500/20 dark:text-rose-300' : 'border-slate-300 text-slate-500 dark:border-slate-600')}>
            {ERROR_REASON_LABELS[c]}
          </button>
        ))}
      </div>
      <input value={note} onChange={(e) => setNote(e.target.value)} placeholder="补充说明（可选）"
        className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200" />
      <button type="button" onClick={() => {
        const reasons: ErrorReason[] = [...selected].map((c) => ({ code: c }))
        if (note.trim()) reasons.push({ code: 'custom', note: note.trim() })
        onSave(reasons)
      }} className="rounded-lg bg-primary-600 px-4 py-1.5 text-sm font-medium text-white hover:bg-primary-700">保存原因</button>
    </div>
  )
}

// ---------- 掌握度面板 ----------
export function MasteryBoard({ mastery }: { mastery: Record<string, KpMastery> }) {
  const rows: { kpId: string; s: MasterySnapshot }[] = Object.entries(mastery).map(([kpId, m]) => ({ kpId, s: computeMastery(m) }))
  rows.sort((a, b) => a.s.score - b.s.score)
  if (rows.length === 0) {
    return <div className="rounded-lg bg-slate-100 p-6 text-center text-sm text-slate-500 dark:bg-slate-800/60">暂无练习记录，完成答题后这里会生成掌握度。</div>
  }
  return (
    <div className="space-y-2">
      {rows.map(({ kpId, s }) => {
        const mastered = isMastered(s)
        const barColor = s.score >= 70 ? 'bg-emerald-500' : s.score >= 40 ? 'bg-amber-500' : 'bg-rose-500'
        return (
          <div key={kpId} className="rounded-lg border border-slate-200 p-3 dark:border-slate-700">
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-700 dark:text-slate-200">{kpId}</span>
              <span className="font-semibold text-slate-600 dark:text-slate-300">{s.score} 分 {mastered ? '· 已掌握' : ''}</span>
            </div>
            <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
              <div className={'h-full rounded-full ' + barColor} style={{ width: s.score + '%' }} />
            </div>
            <div className="mt-1.5 text-xs text-slate-400">
              练习 {s.totalAttempts} 次 · 答对 {s.correctAttempts} · 变式类型 {s.variantTypeCount}/4 · 复习阶段 {s.reviewStage}/4 · 提示 {s.hintCount} 次
            </div>
          </div>
        )
      })}
    </div>
  )
}
