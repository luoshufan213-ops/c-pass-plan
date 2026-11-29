import { useState } from 'react'
import { Link } from 'react-router-dom'
import { chapters } from '../../data'
import { getLearningContent } from '../../data/learning'
import { store } from '../../lib/store'
import { chapterRate } from '../../lib/progress'
import { PageHeader } from '../../components/PageHeader'
import { ProgressBar } from '../../components/ProgressBar'
import { Badge } from '../../components/Badge'

interface SearchResult {
  chapterId: string
  kpId: string
  kpTitle: string
  sectionTitle: string
  chapterTitle: string
}

export function ChapterList() {
  const records = store.getLearningRecords()
  const [query, setQuery] = useState('')

  const results: SearchResult[] = []
  const q = query.trim()
  if (q.length > 0) {
    for (const c of chapters) {
      for (const s of c.sections) {
        for (const kp of s.knowledgePoints) {
          const content = getLearningContent(kp.id)
          const hay = kp.title + ' ' + (content?.plain ?? '') + ' ' + s.title + ' ' + c.title
          if (hay.toLowerCase().includes(q.toLowerCase())) {
            results.push({
              chapterId: c.id,
              kpId: kp.id,
              kpTitle: kp.title,
              sectionTitle: s.title,
              chapterTitle: c.title,
            })
          }
        }
      }
    }
  }

  return (
    <div>
      <PageHeader title="章节学习" description="第2-10章完整课程 · 逐知识点学习 + 主动回忆检测" />

      <div className="mb-4">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="搜索知识点（如：while、指针、strlen…）"
          className="w-full rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-900"
        />
        {q.length > 0 && (
          <div className="mt-2 rounded-lg border border-slate-200 bg-white p-2 dark:border-slate-800 dark:bg-slate-900">
            <p className="px-2 py-1 text-xs text-slate-400">
              {results.length > 0 ? '搜索结果（点击跳转）' : '未找到匹配的知识点'}
            </p>
            {results.slice(0, 12).map((r) => (
              <Link
                key={r.kpId}
                to={'/chapters/' + r.chapterId + '?kp=' + r.kpId}
                className="flex items-center justify-between rounded-md px-2 py-1.5 text-sm hover:bg-slate-50 dark:hover:bg-slate-800"
              >
                <span className="text-slate-700 dark:text-slate-200">{r.kpTitle}</span>
                <span className="text-xs text-slate-400">
                  第{r.chapterId}章 · {r.sectionTitle}
                </span>
              </Link>
            ))}
            {results.length > 12 && (
              <p className="px-2 py-1 text-xs text-slate-400">还有 {results.length - 12} 条结果，请细化关键词</p>
            )}
          </div>
        )}
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {chapters.map((c) => (
          <Link
            key={c.id}
            to={'/chapters/' + c.id}
            className="rounded-xl border border-slate-200 bg-white p-4 transition-colors hover:border-primary-300 hover:shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:hover:border-primary-500/40"
          >
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-slate-800 dark:text-slate-100">
                第 {c.order} 章
              </span>
              <Badge tone="slate">{chapterRate(c, records)}%</Badge>
            </div>
            <div className="mt-1 text-sm text-slate-500 dark:text-slate-400">{c.title}</div>
            <div className="mt-2 text-xs text-slate-400">
              {c.sections.length} 小节
            </div>
            <ProgressBar value={chapterRate(c, records)} className="mt-2" />
          </Link>
        ))}
      </div>
    </div>
  )
}
