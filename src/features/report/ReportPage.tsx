import { useMemo } from 'react'
import { buildHomeReport } from '../../lib/report'
import { PageHeader } from '../../components/PageHeader'
import { ProgressBar } from '../../components/ProgressBar'
import { Badge } from '../../components/Badge'

export function ReportPage() {
  const report = useMemo(() => buildHomeReport(), [])

  return (
    <div>
      <PageHeader title="学习报告" description="章节掌握度、题型正确率与薄弱知识点（与首页口径一致）" />

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <h2 className="text-sm font-semibold">章节掌握度</h2>
          <div className="mt-3 space-y-3">
            {report.chapterMastery.map((c) => (
              <div key={c.chapterId}>
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium text-slate-700 dark:text-slate-200">第 {c.chapterId} 章 · {c.title}</span>
                  <span className="text-xs text-slate-400">{c.learned > 0 ? c.score + '%' : '未开始'} · 已掌握 {c.mastered}/{c.total}</span>
                </div>
                <ProgressBar value={c.score} className="mt-1" tone={c.score >= 70 ? 'emerald' : c.score >= 40 ? 'amber' : 'indigo'} />
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <h2 className="text-sm font-semibold">五种题型正确率</h2>
          <div className="mt-3 space-y-3">
            {report.typeAccuracy.map((t) => (
              <div key={t.type}>
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium text-slate-700 dark:text-slate-200">{t.label}</span>
                  <span className="text-xs text-slate-400">{t.attempts === 0 ? '未练习' : t.rate + '%（' + t.attempts + ' 次）'}</span>
                </div>
                <ProgressBar value={t.rate >= 0 ? t.rate : 0} className="mt-1" tone={t.rate >= 70 ? 'emerald' : t.rate >= 40 ? 'amber' : 'indigo'} />
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-4 rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
        <h2 className="text-sm font-semibold">当前薄弱知识点</h2>
        {report.weakKps.length === 0 ? (
          <p className="mt-3 text-sm text-slate-400">{report.hasAnyData ? '暂无薄弱点。' : '完成答题后自动识别薄弱点。'}</p>
        ) : (
          <ul className="mt-3 space-y-2">
            {report.weakKps.map((w) => (
              <li key={w.kpId} className="flex items-center gap-2 text-sm">
                <Badge tone="rose">第{w.chapterId}章</Badge>
                <span className="text-slate-700 dark:text-slate-200">{w.title}</span>
                {w.score > 0 && <span className="text-xs text-slate-400">掌握度 {w.score}</span>}
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="mt-4 rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
        <h2 className="text-sm font-semibold">复习建议</h2>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
          {report.hasAnyData
            ? '结合薄弱知识点与错题本（' + report.dueMistakes + ' 道到期），优先复习上方的薄弱知识点，并通过间隔复习巩固。'
            : '完成摸底测试或开始答题后，这里会生成针对性复习建议。'}
        </p>
      </div>
    </div>
  )
}
