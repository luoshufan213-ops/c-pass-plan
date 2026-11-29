import type { Chapter } from '../../domain/chapter'
import { deriveMastery, type LearningRecords } from '../../lib/progress'

interface KnowledgeFrameworkProps {
  chapter: Chapter
  records: LearningRecords
}

function statusDot(status: 'not_started' | 'learning' | 'mastered'): string {
  if (status === 'mastered') return 'bg-emerald-500'
  if (status === 'learning') return 'bg-amber-500'
  return 'bg-slate-300 dark:bg-slate-600'
}

export function KnowledgeFramework({ chapter, records }: KnowledgeFrameworkProps) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
      <h2 className="text-sm font-semibold">本章知识框架</h2>
      <p className="mt-1 text-xs text-slate-400">绿色=已掌握 · 黄色=学习中 · 灰色=未开始（由答题表现决定）</p>
      <div className="mt-4 space-y-4">
        {chapter.sections.map((s) => (
          <div key={s.id}>
            <div className="text-sm font-semibold text-slate-700 dark:text-slate-200">
              {s.id} {s.title}
            </div>
            <ul className="mt-1.5 space-y-1 border-l border-slate-200 pl-4 dark:border-slate-700">
              {s.knowledgePoints.map((kp) => {
                const status = deriveMastery(records[kp.id])
                return (
                  <li key={kp.id} className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
                    <span className={'h-2 w-2 shrink-0 rounded-full ' + statusDot(status)} />
                    <span>{kp.title}</span>
                  </li>
                )
              })}
            </ul>
          </div>
        ))}
      </div>
    </div>
  )
}
