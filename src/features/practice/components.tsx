import { useEffect, useRef } from 'react'
import { highlightC } from '../../lib/highlight'
import type { DiffLine } from '../../lib/training'
import type { Question, QuestionType } from '../../domain/question'
import { QUESTION_TYPE_LABELS, DIFFICULTY_LABELS } from '../../domain/question'
import type { Chapter, KnowledgePoint } from '../../domain/chapter'
import { Badge } from '../../components/Badge'

// ---------- 带行号 + 语法高亮的代码编辑器（覆盖层技术，自动增高） ----------
export function CodeEditor({ value, onChange, readOnly = false }: {
  value: string
  onChange?: (v: string) => void
  readOnly?: boolean
}) {
  const taRef = useRef<HTMLTextAreaElement>(null)
  const preRef = useRef<HTMLPreElement>(null)
  const lines = value.split('\n')

  useEffect(() => {
    const ta = taRef.current
    if (ta) {
      ta.style.height = 'auto'
      ta.style.height = ta.scrollHeight + 'px'
    }
  }, [value])

  const syncScroll = () => {
    if (preRef.current && taRef.current) {
      preRef.current.scrollTop = taRef.current.scrollTop
      preRef.current.scrollLeft = taRef.current.scrollLeft
    }
  }

  return (
    <div className="overflow-hidden rounded-lg border border-slate-700 bg-slate-900">
      <div className="flex font-mono text-[13px] leading-[20px]">
        {/* 行号 */}
        <div className="w-10 shrink-0 select-none border-r border-slate-700/60 bg-slate-900/60 py-3 text-right pr-2 text-slate-600">
          {lines.map((_, i) => (
            <div key={i}>{i + 1}</div>
          ))}
        </div>
        {/* 高亮层 + 输入层 */}
        <div className="relative flex-1">
          <pre
            ref={preRef}
            aria-hidden
            className="pointer-events-none absolute inset-0 m-0 overflow-hidden whitespace-pre p-3 text-slate-200"
            dangerouslySetInnerHTML={{ __html: highlightC(value) + '\n' }}
          />
          <textarea
            ref={taRef}
            value={value}
            onChange={(e) => onChange?.(e.target.value)}
            onScroll={syncScroll}
            readOnly={readOnly}
            spellCheck={false}
            className="relative block w-full resize-none overflow-hidden whitespace-pre bg-transparent p-3 text-transparent caret-emerald-300 outline-none"
          />
        </div>
      </div>
    </div>
  )
}

// ---------- 只读代码块（带行号 + 高亮，用于展示完整程序） ----------
export function LineNumberedCode({ code }: { code: string }) {
  const lines = code.split('\n')
  return (
    <div className="overflow-x-auto rounded-lg border border-slate-700 bg-slate-900">
      <div className="flex font-mono text-[13px] leading-[20px]">
        <div className="w-10 shrink-0 select-none border-r border-slate-700/60 py-3 text-right pr-2 text-slate-600">
          {lines.map((_, i) => (
            <div key={i}>{i + 1}</div>
          ))}
        </div>
        <pre className="flex-1 whitespace-pre p-3 text-slate-200">
          <code dangerouslySetInnerHTML={{ __html: highlightC(code) }} />
        </pre>
      </div>
    </div>
  )
}

// ---------- 代码差异对比 ----------
export function DiffView({ diff }: { diff: DiffLine[] }) {
  return (
    <div className="overflow-x-auto rounded-lg border border-slate-700 bg-slate-900 font-mono text-[13px] leading-[20px]">
      {diff.map((l, i) => (
        <div
          key={i}
          className={
            'flex whitespace-pre px-3 ' +
            (l.type === 'add'
              ? 'bg-emerald-500/15 text-emerald-300'
              : l.type === 'remove'
                ? 'bg-red-500/15 text-red-300'
                : 'text-slate-400')
          }
        >
          <span className="mr-2 w-4 shrink-0 select-none text-slate-500">
            {l.type === 'add' ? '+' : l.type === 'remove' ? '-' : ' '}
          </span>
          <code dangerouslySetInnerHTML={{ __html: highlightC(l.text) || ' ' }} />
        </div>
      ))}
    </div>
  )
}

// ---------- 解析面板（练习模式即时反馈 / 考试模式交卷后展示） ----------
export function AnalysisPanel({ q }: { q: Question }) {
  return (
    <div className="mt-4 space-y-3 rounded-lg border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-900/60">
      <div className="text-sm font-semibold text-slate-700 dark:text-slate-200">答案解析</div>
      {q.explanation && <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">{q.explanation}</p>}
      {q.whyWrong && (
        <div className="rounded-md bg-amber-50 p-3 text-sm text-amber-700 dark:bg-amber-500/10 dark:text-amber-300">
          <span className="font-medium">错误原因：</span>
          {q.whyWrong}
        </div>
      )}
      {q.correctStatement && (
        <div className="rounded-md bg-emerald-50 p-3 text-sm text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300">
          <span className="font-medium">正确说法：</span>
          {q.correctStatement}
        </div>
      )}
      {q.counterexample && (
        <div className="rounded-md bg-sky-50 p-3 text-sm text-sky-700 dark:bg-sky-500/10 dark:text-sky-300">
          <span className="font-medium">反例：</span>
          {q.counterexample}
        </div>
      )}
      {q.errorReasons && q.errorReasons.length > 0 && (
        <div className="text-xs text-slate-500 dark:text-slate-400">
          <span className="font-medium">常见错误：</span>
          {q.errorReasons.join('；')}
        </div>
      )}
    </div>
  )
}

// ---------- 筛选栏 ----------
export interface FilterState {
  chapterId: string
  knowledgePointId: string
  difficulty: string
  type: string
}

export function FilterBar({ state, onChange, chapters, allTypes }: {
  state: FilterState
  onChange: (s: FilterState) => void
  chapters: Chapter[]
  allTypes: QuestionType[]
}) {
  const chapter = chapters.find((c) => c.id === state.chapterId)
  const kps: KnowledgePoint[] = chapter ? chapter.sections.flatMap((s) => s.knowledgePoints) : []

  const set = (patch: Partial<FilterState>) => onChange({ ...state, ...patch })

  const selectCls =
    'rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'

  return (
    <div className="flex flex-wrap items-center gap-2">
      <select className={selectCls} value={state.type} onChange={(e) => set({ type: e.target.value })}>
        <option value="">全部题型</option>
        {allTypes.map((t) => (
          <option key={t} value={t}>{QUESTION_TYPE_LABELS[t]}</option>
        ))}
      </select>
      <select className={selectCls} value={state.chapterId} onChange={(e) => set({ chapterId: e.target.value, knowledgePointId: '' })}>
        <option value="">全部章节</option>
        {chapters.map((c) => (
          <option key={c.id} value={c.id}>第{c.id}章 {c.title}</option>
        ))}
      </select>
      <select className={selectCls} value={state.knowledgePointId} onChange={(e) => set({ knowledgePointId: e.target.value })}>
        <option value="">全部知识点</option>
        {kps.map((k) => (
          <option key={k.id} value={k.id}>{k.title}</option>
        ))}
      </select>
      <select className={selectCls} value={state.difficulty} onChange={(e) => set({ difficulty: e.target.value })}>
        <option value="">全部难度</option>
        <option value="basic">基础</option>
        <option value="standard">考试</option>
        <option value="advanced">综合</option>
      </select>
    </div>
  )
}

// ---------- 题干元信息 ----------
export function QuestionMeta({ q }: { q: Question }) {
  return (
    <div className="flex flex-wrap items-center gap-2 text-xs">
      <Badge tone="sky">{QUESTION_TYPE_LABELS[q.type]}</Badge>
      <span className={'rounded-full px-2 py-0.5 ' +
        (q.difficulty === 'basic' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300'
          : q.difficulty === 'standard' ? 'bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-300'
            : 'bg-rose-100 text-rose-700 dark:bg-rose-500/20 dark:text-rose-300')}>
        {DIFFICULTY_LABELS[q.difficulty]}
      </span>
      <span className="text-slate-400">第{q.chapterIds.join('/')}章</span>
    </div>
  )
}
