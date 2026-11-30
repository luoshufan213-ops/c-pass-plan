import { useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { getChapter } from '../../data'
import { getLearningContent } from '../../data/learning'
import { store } from '../../lib/store'
import { chapterRate, deriveMastery } from '../../lib/progress'
import type { KpLearningRecord } from '../../domain/learning'
import { PageHeader } from '../../components/PageHeader'
import { Badge } from '../../components/Badge'
import { KnowledgePointView } from './KnowledgePointView'
import { KnowledgeFramework } from './KnowledgeFramework'
import { ChapterTest } from './ChapterTest'

function statusDot(status: string): string {
  if (status === 'mastered') return 'bg-emerald-500'
  if (status === 'learning') return 'bg-amber-500'
  return 'bg-slate-300 dark:bg-slate-600'
}

export function ChapterLearn() {
  const { chapterId } = useParams()
  const [searchParams, setSearchParams] = useSearchParams()
  const chapter = getChapter(chapterId ?? '')
  const view = searchParams.get('view') ?? 'learn'
  const kpId = searchParams.get('kp')

  const [records, setRecords] = useState<Record<string, KpLearningRecord>>(() => store.getLearningRecords())
  const [collapsed, setCollapsed] = useState<Record<string, boolean>>({})

  if (!chapter) {
    return (
      <div className="rounded-xl border border-slate-200 p-8 text-center dark:border-slate-800">
        <p className="text-slate-500">未找到该章节</p>
        <Link to="/chapters" className="mt-3 inline-block text-sm text-primary-600 hover:underline">
          ← 返回章节列表
        </Link>
      </div>
    )
  }

  const flat = chapter.sections.flatMap((s) => s.knowledgePoints)
  const currentKp = flat.find((kp) => kp.id === kpId)
  const currentIndex = currentKp ? flat.findIndex((kp) => kp.id === kpId) : -1
  const content = currentKp ? getLearningContent(currentKp.id) : undefined

  function handleUpdate(rec: KpLearningRecord) {
    store.saveLearningRecord(rec)
    setRecords((prev) => ({ ...prev, [rec.kpId]: rec }))
  }

  function goTo(kpId: string) {
    setSearchParams({ kp: kpId })
  }

  function setView(v: string) {
    if (v === 'learn') setSearchParams({})
    else setSearchParams({ view: v })
  }

  return (
    <div>
      <PageHeader
        title={'第 ' + chapter.order + ' 章 · ' + chapter.title}
        description={view === 'learn' ? '逐知识点学习，每学一个概念立即检测' : '本章知识框架与综合测试'}
      />

      <div className="mb-4 flex gap-2">
        {[
          { key: 'learn', label: '知识点学习' },
          { key: 'framework', label: '知识框架' },
          { key: 'test', label: '综合测试' },
        ].map((t) => (
          <button
            key={t.key}
            onClick={() => setView(t.key)}
            className={
              'rounded-full px-4 py-1.5 text-sm font-medium transition-colors ' +
              (view === t.key
                ? 'bg-primary-600 text-white'
                : 'bg-white text-slate-600 hover:bg-slate-100 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800')
            }
          >
            {t.label}
          </button>
        ))}
        <span className="ml-auto self-center text-xs text-slate-400">掌握度 {chapterRate(chapter, records)}%</span>
      </div>

      {view === 'framework' && <KnowledgeFramework chapter={chapter} records={records} />}
      {view === 'test' && (
        <ChapterTest
          chapterId={chapter.id}
          chapterTitle={chapter.title}
          onBack={() => setView('learn')}
        />
      )}

      {view === 'learn' && (
        <div className="grid gap-4 lg:grid-cols-[260px_1fr]">
          <aside className="space-y-1 self-start rounded-xl border border-slate-200 bg-white p-2 dark:border-slate-800 dark:bg-slate-900">
            {chapter.sections.map((s) => {
              const isCollapsed = collapsed[s.id]
              return (
                <div key={s.id}>
                  <button
                    onClick={() => setCollapsed({ ...collapsed, [s.id]: !isCollapsed })}
                    className="flex w-full items-center justify-between rounded-md px-2 py-1.5 text-left text-xs font-semibold text-slate-500 hover:bg-slate-50 dark:text-slate-400 dark:hover:bg-slate-800"
                  >
                    <span>{s.id} {s.title}</span>
                    <span>{isCollapsed ? '▸' : '▾'}</span>
                  </button>
                  {!isCollapsed && (
                    <ul className="space-y-0.5 pb-1">
                      {s.knowledgePoints.map((kp) => {
                        const status = deriveMastery(records[kp.id])
                        const active = kp.id === kpId
                        return (
                          <li key={kp.id}>
                            <button
                              onClick={() => goTo(kp.id)}
                              className={
                                'flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-sm transition-colors ' +
                                (active
                                  ? 'bg-primary-50 text-primary-700 dark:bg-primary-500/10 dark:text-primary-300'
                                  : 'text-slate-600 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-800')
                              }
                            >
                              <span className={'h-2 w-2 shrink-0 rounded-full ' + statusDot(status)} />
                              <span className="truncate">{kp.title}</span>
                              {kp.priority === 'P0' && <Badge tone="rose">P0</Badge>}
                            </button>
                          </li>
                        )
                      })}
                    </ul>
                  )}
                </div>
              )
            })}
          </aside>

          <div className="min-w-0">
            {currentKp ? (
              content ? (
                <KnowledgePointView
                  key={currentKp.id}
                  kp={currentKp}
                  content={content}
                  record={records[currentKp.id]}
                  onUpdate={handleUpdate}
                  onPrev={currentIndex > 0 ? () => goTo(flat[currentIndex - 1].id) : undefined}
                  onNext={currentIndex < flat.length - 1 ? () => goTo(flat[currentIndex + 1].id) : undefined}
                  hasPrev={currentIndex > 0}
                  hasNext={currentIndex < flat.length - 1}
                />
              ) : (
                <div className="rounded-xl border border-slate-200 bg-white p-8 text-center dark:border-slate-800 dark:bg-slate-900">
                  <p className="text-sm font-medium text-slate-700 dark:text-slate-200">{currentKp.title}</p>
                  <p className="mt-2 text-xs text-slate-400">该知识点暂无学习内容。</p>
                </div>
              )
            ) : (
              <div className="rounded-xl border border-slate-200 bg-white p-8 text-center dark:border-slate-800 dark:bg-slate-900">
                <p className="text-sm font-medium text-slate-700 dark:text-slate-200">
                  从左侧选择一个小节中的知识点开始学习
                </p>
                <p className="mt-2 text-xs text-slate-400">
                  每个知识点包含 7 部分：通俗解释 → 语法规则 → 典型例题 → 对比学习 → 交互演示 → 考试关联 → 即时检测。
                  掌握度由答题表现决定。
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
