import type { Chapter } from '../domain/chapter'
import type { MasteryStatus } from '../domain/progress'
import type { KpLearningRecord } from '../domain/learning'

export type LearningRecords = Record<string, KpLearningRecord>

export function deriveMastery(rec?: KpLearningRecord): MasteryStatus {
  if (!rec) return 'not_started'
  if (rec.mastered) return 'mastered'
  const started = rec.correctItems.length > 0 || rec.variantAttempted || rec.selfRating != null
  return started ? 'learning' : 'not_started'
}

export function countKnowledgePoints(chapter: Chapter): number {
  return chapter.sections.reduce((sum, s) => sum + s.knowledgePoints.length, 0)
}

export function chapterMasteredCount(chapter: Chapter, records: LearningRecords): number {
  let n = 0
  for (const s of chapter.sections) {
    for (const kp of s.knowledgePoints) {
      if (deriveMastery(records[kp.id]) === 'mastered') n++
    }
  }
  return n
}

export function chapterRate(chapter: Chapter, records: LearningRecords): number {
  const total = countKnowledgePoints(chapter)
  if (total === 0) return 0
  return Math.round((chapterMasteredCount(chapter, records) / total) * 100)
}

export function totalKnowledgePoints(chapters: Chapter[]): number {
  return chapters.reduce((sum, c) => sum + countKnowledgePoints(c), 0)
}

export function totalMastered(chapters: Chapter[], records: LearningRecords): number {
  return chapters.reduce((sum, c) => sum + chapterMasteredCount(c, records), 0)
}

export function overallRate(chapters: Chapter[], records: LearningRecords): number {
  const total = totalKnowledgePoints(chapters)
  if (total === 0) return 0
  return Math.round((totalMastered(chapters, records) / total) * 100)
}
