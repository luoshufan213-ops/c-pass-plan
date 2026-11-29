import { useState } from 'react'
import type { KnowledgePoint } from '../../domain/chapter'
import {
  createEmptyRecord,
  type KpLearningRecord,
  type LearningContent,
} from '../../domain/learning'
import { deriveMastery } from '../../lib/progress'
import { Badge } from '../../components/Badge'
import { CodeBlock } from '../../components/CodeBlock'
import { DemoRenderer } from './demo/DemoRenderer'
import { QuizPanel } from './quiz/QuizPanel'
import { VariantPanel } from './quiz/VariantPanel'
import { SelfRating } from './quiz/SelfRating'

interface KnowledgePointViewProps {
  kp: KnowledgePoint
  content: LearningContent
  record?: KpLearningRecord
  onUpdate: (rec: KpLearningRecord) => void
  onPrev?: () => void
  onNext?: () => void
  hasPrev: boolean
  hasNext: boolean
}

function computeMastered(rec: KpLearningRecord, content: LearningContent): boolean {
  if (rec.selfRating === 'unknown') return false
  const allQuizCorrect = content.quiz.length > 0 && rec.correctItems.length === content.quiz.length
  return allQuizCorrect && rec.variantCorrect
}

function masteryBadge(status: 'not_started' | 'learning' | 'mastered') {
  if (status === 'mastered') return <Badge tone="emerald">已掌握</Badge>
  if (status === 'learning') return <Badge tone="amber">学习中</Badge>
  return <Badge tone="slate">未开始</Badge>
}

const priorityTone: Record<string, 'rose' | 'amber' | 'slate'> = { P0: 'rose', P1: 'amber', P2: 'slate' }

function SectionCard({ step, title, children }: { step: number; title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
      <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-slate-800 dark:text-slate-100">
        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary-600 text-[11px] font-bold text-white">
          {step}
        </span>
        {title}
      </h3>
      {children}
    </section>
  )
}

export function KnowledgePointView({
  kp,
  content,
  record: recordProp,
  onUpdate,
  onPrev,
  onNext,
  hasPrev,
  hasNext,
}: KnowledgePointViewProps) {
  const [record, setRecord] = useState<KpLearningRecord>(
    () => recordProp ?? createEmptyRecord(kp.id),
  )
  const status = deriveMastery(record)

  function update(patch: Partial<KpLearningRecord>) {
    const next = { ...record, ...patch, lastStudiedAt: Date.now() }
    next.mastered = computeMastered(next, content)
    setRecord(next)
    onUpdate(next)
  }

  const fullCode = content.example.lines.map((l) => l.code).join('\n')

  return (
    <div className="space-y-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">{kp.title}</h2>
            <Badge tone={priorityTone[kp.priority]}>{kp.priority}</Badge>
            {masteryBadge(status)}
          </div>
          <p className="mt-1 text-xs text-slate-400">
            掌握度由答题表现决定：答对即时检测与变式题才算「已掌握」，仅阅读不算掌握。
          </p>
        </div>
      </div>

      <SectionCard step={1} title="通俗解释">
        <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-200">{content.plain}</p>
      </SectionCard>

      <SectionCard step={2} title="语法规则">
        {content.syntax.template && <CodeBlock code={content.syntax.template} title="标准语法" />}
        <ul className="mt-3 space-y-1.5">
          {content.syntax.points.map((p) => (
            <li key={p} className="flex gap-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              <span className="text-primary-400">·</span>
              <span>{p}</span>
            </li>
          ))}
        </ul>
      </SectionCard>

      <SectionCard step={3} title="典型例题">
        <CodeBlock code={fullCode} title="完整代码" />
        <div className="mt-3 space-y-1.5">
          {content.example.lines.map((l, i) => (
            <div key={i} className="flex gap-2 text-sm">
              <span className="w-7 shrink-0 text-right font-mono text-slate-400">{i + 1}</span>
              <span className="shrink-0 font-mono text-slate-500 dark:text-slate-300">{l.code}</span>
              <span className="text-slate-400">// {l.note}</span>
            </div>
          ))}
        </div>
      </SectionCard>

      <SectionCard step={4} title="对比学习">
        <div className="space-y-3">
          {content.compare.map((c, i) => (
            <div key={i} className="grid gap-2 sm:grid-cols-2">
              <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-800/60">
                <div className="text-sm font-semibold text-slate-700 dark:text-slate-200">{c.a}</div>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{c.aDesc}</p>
              </div>
              <div className="rounded-lg bg-primary-50 p-3 dark:bg-primary-500/5">
                <div className="text-sm font-semibold text-primary-700 dark:text-primary-300">{c.b}</div>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{c.bDesc}</p>
              </div>
            </div>
          ))}
        </div>
      </SectionCard>

      <SectionCard step={5} title="交互演示">
        <DemoRenderer demo={content.demo} />
      </SectionCard>

      <SectionCard step={6} title="考试关联">
        <div className="mb-3">
          <Badge tone="sky">{content.exam.type}</Badge>
        </div>
        <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">{content.exam.note}</p>
        {content.exam.stem && (
          <p className="mt-3 rounded-lg bg-slate-50 p-3 text-sm text-slate-700 dark:bg-slate-800/60 dark:text-slate-200">
            {content.exam.stem}
          </p>
        )}
        {content.exam.code && <div className="mt-3"><CodeBlock code={content.exam.code} title="例题代码" /></div>}
        {content.exam.answer && (
          <p className="mt-2 text-sm text-emerald-600 dark:text-emerald-400">参考答案：{content.exam.answer}</p>
        )}
      </SectionCard>

      <SectionCard step={7} title="即时检测">
        <QuizPanel
          quiz={content.quiz}
          onCorrectChange={(correctItems) => update({ correctItems })}
        />

        {record.correctItems.length === content.quiz.length && (
          <div className="mt-4">
            <VariantPanel item={content.variant} onResult={(ok) => update({ variantCorrect: ok, variantAttempted: true })} />
          </div>
        )}

        <div className="mt-5 border-t border-slate-200 pt-4 dark:border-slate-800">
          <p className="mb-2 text-sm font-medium text-slate-700 dark:text-slate-200">你对这个知识点的掌握程度：</p>
          <SelfRating
            value={record.selfRating}
            onChange={(v) => update({ selfRating: v })}
          />
          <p className="mt-2 text-xs text-slate-400">
            「已掌握」需结合即时检测全部答对 + 变式题答对才会计入掌握度；「完全不会」会将状态重置为学习中。
          </p>
        </div>
      </SectionCard>

      <div className="flex items-center justify-between">
        <button
          onClick={onPrev}
          disabled={!hasPrev}
          className="rounded-lg border border-slate-200 px-4 py-2 text-sm text-slate-600 hover:bg-slate-50 disabled:opacity-40 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
        >
          ← 上一知识点
        </button>
        <button
          onClick={onNext}
          disabled={!hasNext}
          className="rounded-lg bg-primary-600 px-4 py-2 text-sm font-medium text-white hover:bg-primary-700 disabled:opacity-40"
        >
          下一知识点 →
        </button>
      </div>
    </div>
  )
}
