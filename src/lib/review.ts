import type { ReviewRecord } from '../domain/pitfall'

const KEY = 'c-pass-review-records'
const DAY = 24 * 60 * 60 * 1000

export function loadReviewRecords(): Record<string, ReviewRecord> {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? '{}')
  } catch {
    return {}
  }
}

export function saveReviewRecords(records: Record<string, ReviewRecord>): void {
  localStorage.setItem(KEY, JSON.stringify(records))
}

// 根据「忘记了/模糊/熟练」安排下次复习（简易 SM-2）
export function rateReview(prev: ReviewRecord | undefined, status: ReviewRecord['status']): ReviewRecord {
  const reps = (prev?.reps ?? 0) + 1
  let interval: number
  if (status === 'forgot') {
    interval = 1
  } else if (status === 'fuzzy') {
    interval = Math.max(1, Math.round((prev?.interval ?? 1) * 1.5))
  } else {
    interval = (prev?.interval ?? 1) * 2
  }
  return { status, interval, reps, dueAt: Date.now() + interval * DAY }
}

// 到期待复习的卡片
export function dueFlashcards(cards: { id: string }[], records: Record<string, ReviewRecord>): string[] {
  const now = Date.now()
  return cards.filter((c) => {
    const r = records[c.id]
    return !r || r.dueAt <= now
  }).map((c) => c.id)
}
