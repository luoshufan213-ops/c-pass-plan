import { useMemo, useState } from 'react'
import { pitfalls, buildFlashcards } from '../../data/pitfalls'
import type { ReviewRecord } from '../../domain/pitfall'
import { loadReviewRecords, saveReviewRecords, rateReview, dueFlashcards } from '../../lib/review'
import { PageHeader } from '../../components/PageHeader'
import { PairCard, FlashcardDeck } from './components'

export function PitfallsPage() {
  const [tab, setTab] = useState<'study' | 'flashcard'>('study')
  const [expanded, setExpanded] = useState<string | null>(null)
  const [records, setRecords] = useState<Record<string, ReviewRecord>>(() => loadReviewRecords())

  const flashcards = useMemo(() => buildFlashcards(), [])
  const due = useMemo(() => dueFlashcards(flashcards, records), [flashcards, records])
  const dueCards = flashcards.filter((c) => due.includes(c.id))

  const onRate = (id: string, status: ReviewRecord['status']) => {
    setRecords((prev) => {
      const next = { ...prev, [id]: rateReview(prev[id], status) }
      saveReviewRecords(next)
      return next
    })
  }

  const dueCount = dueCards.length
  const totalCount = flashcards.length

  return (
    <div>
      <PageHeader title="易错知识点" description="高频混淆知识的对比记忆卡片 · 主动回忆 + 间隔复习" />

      {/* 标签页 */}
      <div className="mb-4 flex items-center gap-2 rounded-lg border border-slate-200 bg-white p-1.5 dark:border-slate-700 dark:bg-slate-900 w-fit">
        <button type="button" onClick={() => setTab('study')}
          className={'rounded-md px-4 py-1.5 text-sm font-medium transition-colors ' + (tab === 'study' ? 'bg-primary-600 text-white' : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800')}>
          对比学习
        </button>
        <button type="button" onClick={() => setTab('flashcard')}
          className={'rounded-md px-4 py-1.5 text-sm font-medium transition-colors ' + (tab === 'flashcard' ? 'bg-primary-600 text-white' : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800')}>
          翻转记忆卡片 {dueCount > 0 && <span className="ml-1 rounded-full bg-emerald-100 px-2 text-xs text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300">{dueCount} 待复习</span>}
        </button>
      </div>

      {tab === 'study' ? (
        <div className="space-y-4">
          <div className="text-sm text-slate-500">共 {pitfalls.length} 组易错知识点。点击展开完整对比。复习卡片共 {totalCount} 张。</div>
          {pitfalls.map((p) => {
            const isOpen = expanded === p.id
            return (
              <div key={p.id}>
                <button
                  type="button"
                  onClick={() => setExpanded(isOpen ? null : p.id)}
                  className="flex w-full items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3 text-left hover:border-primary-400 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-primary-500"
                >
                  <span className="font-medium text-slate-800 dark:text-slate-100">{p.title}</span>
                  <span className="text-sm text-slate-400">{isOpen ? '收起 ▲' : '展开 ▼'}</span>
                </button>
                {isOpen && <div className="mt-3"><PairCard pair={p} /></div>}
              </div>
            )
          })}
        </div>
      ) : (
        <div>
          <div className="mb-3 text-sm text-slate-500">正面先主动回忆，再点击翻面看答案；翻面后按掌握程度评级，系统据此安排下次复习。</div>
          <FlashcardDeck cards={dueCards} records={records} onRate={onRate} />
        </div>
      )}
    </div>
  )
}
