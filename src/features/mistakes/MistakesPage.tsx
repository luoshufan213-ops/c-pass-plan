import { useMemo, useState } from 'react'
import { store } from '../../lib/store'
import { chapters } from '../../data/chapters'
import type { MistakeRecord } from '../../domain/mistake'
import { ERROR_REASON_LABELS } from '../../domain/mistake'
import { recommend } from '../../lib/recommend'
import { setExamDate, getExamDate, setErrorReason, removeMistake, getDueMistakes } from '../../lib/mistakeService'
import { PageHeader } from '../../components/PageHeader'
import { Badge } from '../../components/Badge'
import { ErrorReasonEditor, MasteryBoard, VariantReviewer } from './components'

const TABS = ['mistakes', 'review', 'mastery', 'recommend'] as const
type Tab = typeof TABS[number]

export function MistakesPage() {
  const [tab, setTab] = useState<Tab>('mistakes')
  const [version, setVersion] = useState(0)
  const [examDate, setExamDateState] = useState(() => getExamDate() ? new Date(getExamDate()!).toISOString().slice(0, 10) : '')

  const refresh = () => setVersion((v) => v + 1)

  const mistakes = useMemo(() => store.getMistakes(), [version])
  const mastery = useMemo(() => store.getMastery(), [version])
  const due = useMemo(() => getDueMistakes(), [version])
  const recs = useMemo(() => recommend(mistakes, mastery, chapters), [version, mistakes, mastery])

  const pending = mistakes.filter((m) => !m.mastered)

  const onExamDate = (v: string) => {
    setExamDateState(v)
    setExamDate(v ? new Date(v).getTime() : undefined)
    refresh()
  }

  return (
    <div>
      <PageHeader title="智能错题本" description="错题记录 · 间隔复习 · 变式训练 · 掌握度 · 自适应推荐（数据存本地）" />

      {/* 考试日期（考前冲刺） */}
      <div className="mb-4 flex flex-wrap items-center gap-3 rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700 dark:bg-slate-900">
        <span className="text-sm text-slate-500">考试日期（用于考前冲刺压缩间隔）：</span>
        <input type="date" value={examDate} onChange={(e) => onExamDate(e.target.value)}
          className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200" />
        {examDate && <span className="text-xs text-amber-600">已开启考前冲刺模式，剩余 {(Math.max(0, new Date(examDate).getTime() - Date.now()) / 86400000).toFixed(0)} 天</span>}
      </div>

      {/* 标签页 */}
      <div className="mb-4 flex flex-wrap items-center gap-2 rounded-lg border border-slate-200 bg-white p-1.5 dark:border-slate-700 dark:bg-slate-900 w-fit">
        {TABS.map((t) => {
          const label = t === 'mistakes' ? '错题本' : t === 'review' ? '间隔复习' : t === 'mastery' ? '掌握度' : '自适应推荐'
          return (
            <button key={t} type="button" onClick={() => setTab(t)}
              className={'rounded-md px-4 py-1.5 text-sm font-medium transition-colors ' + (tab === t ? 'bg-primary-600 text-white' : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800')}>
              {label}
              {t === 'review' && due.length > 0 && <span className="ml-1 rounded-full bg-rose-100 px-2 text-xs text-rose-700 dark:bg-rose-500/20 dark:text-rose-300">{due.length}</span>}
            </button>
          )
        })}
      </div>

      {/* 错题本 */}
      {tab === 'mistakes' && (
        <div className="space-y-3">
          <div className="flex items-center gap-3 text-sm text-slate-500">
            <Badge tone="rose">待巩固 {pending.length}</Badge>
            <Badge tone="emerald">已掌握 {mistakes.length - pending.length}</Badge>
          </div>
          {mistakes.length === 0 ? (
            <div className="rounded-xl border border-slate-200 bg-white p-10 text-center dark:border-slate-800 dark:bg-slate-900">
              <div className="text-3xl">📘</div>
              <p className="mt-3 text-sm font-medium text-slate-700 dark:text-slate-200">还没有错题</p>
              <p className="mt-1 text-sm text-slate-400">在专项训练或模拟考试中答错、用提示后答对、或标记不确定时，会自动收录。</p>
            </div>
          ) : (
            mistakes.map((m) => <MistakeRow key={m.id} m={m} onChanged={refresh} />)
          )}
        </div>
      )}

      {/* 间隔复习 */}
      {tab === 'review' && (
        <div className="space-y-4">
          <div className="text-sm text-slate-500">到期待复习 {due.length} 题。系统会提供同知识点的不同变式，答对前进、答错回退。</div>
          {due.length === 0 ? (
            <div className="rounded-lg bg-slate-100 p-8 text-center text-sm text-slate-500 dark:bg-slate-800/60">当前没有到期的复习任务。</div>
          ) : (
            due.map((m) => (
              <div key={m.id} className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-sm font-medium text-slate-700 dark:text-slate-200">原题：{m.stem.slice(0, 40)}{m.stem.length > 40 ? '…' : ''}</span>
                  <Badge tone="rose">复习阶段 {m.reviewStage}/4</Badge>
                </div>
                <VariantReviewer mistake={m} />
              </div>
            ))
          )}
        </div>
      )}

      {/* 掌握度 */}
      {tab === 'mastery' && (
        <div>
          <div className="mb-3 text-xs text-slate-400">掌握度 = 首次独立正确 25% + 最近正确 25% + 变式覆盖 20% + 间隔复习完成 30%，用提示扣 15%。仅阅读或背原题不算掌握；多变式 + 间隔复习才标记已掌握。仅供学习辅助，非成绩预测。</div>
          <MasteryBoard mastery={mastery} />
        </div>
      )}

      {/* 自适应推荐 */}
      {tab === 'recommend' && (
        <div className="space-y-2">
          <div className="text-sm text-slate-500">根据你的学习记录，优先推荐以下内容：</div>
          {recs.length === 0 ? (
            <div className="rounded-lg bg-slate-100 p-8 text-center text-sm text-slate-500 dark:bg-slate-800/60">暂无推荐。</div>
          ) : (
            recs.map((r, i) => (
              <div key={i} className="flex items-start gap-3 rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-900">
                <Badge tone={r.kind === 'due' ? 'rose' : r.kind === 'high_error' ? 'amber' : r.kind === 'unlearned' ? 'sky' : 'slate'}>
                  {r.kind === 'due' ? '到期' : r.kind === 'high_error' ? '易错' : r.kind === 'unlearned' ? '未学' : '遗忘风险'}
                </Badge>
                <div className="text-sm">
                  <span className="font-medium text-slate-700 dark:text-slate-200">{r.title}</span>
                  <span className="ml-2 text-slate-400">{r.reason}</span>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  )
}

function MistakeRow({ m, onChanged }: { m: MistakeRecord; onChanged: () => void }) {
  const [editReason, setEditReason] = useState(false)
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
      <div className="flex items-start justify-between gap-2">
        <div className="text-sm font-medium text-slate-700 dark:text-slate-200">{m.stem.slice(0, 50)}{m.stem.length > 50 ? '…' : ''}</div>
        <button type="button" onClick={() => { removeMistake(m.id); onChanged() }} className="text-xs text-slate-400 hover:text-red-500">删除</button>
      </div>
      <div className="mt-2 space-y-1 text-xs text-slate-500">
        <div>知识点：{m.knowledgePointIds.join('、') || '—'}</div>
        <div>错误答案：<span className="text-red-600">{m.wrongAnswers[m.wrongAnswers.length - 1] ?? '—'}</span> · 正确答案：<span className="text-emerald-600">{m.correctAnswer}</span></div>
        <div>答错 {m.wrongCount} 次 · 练习 {m.totalAttempts} 次 · 最近 {new Date(m.lastPracticeAt).toLocaleString('zh-CN')}</div>
        <div>错误原因：{m.errorReasons.length ? m.errorReasons.map((e) => ERROR_REASON_LABELS[e.code] + (e.note ? '(' + e.note + ')' : '')).join('、') : '未标注'}</div>
        <div>复习阶段 {m.reviewStage}/4 · 下次复习 {new Date(m.nextReviewAt).toLocaleDateString('zh-CN')}</div>
      </div>
      <div className="mt-2">
        <button type="button" onClick={() => setEditReason((v) => !v)} className="text-xs text-primary-600 hover:underline dark:text-primary-400">
          {editReason ? '收起' : '标注/修改错误原因'}
        </button>
        {editReason && <div className="mt-2"><ErrorReasonEditor record={m} onSave={(r) => { setErrorReason(m.id, r); setEditReason(false); onChanged() }} /></div>}
      </div>
    </div>
  )
}
