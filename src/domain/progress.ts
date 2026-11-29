export type MasteryStatus = 'not_started' | 'learning' | 'mastered'

export interface ChapterProgress {
  chapterId: string
  knowledgePointStatus: Record<string, MasteryStatus>
  lastReviewedAt?: number
}

export interface StudyProgress {
  version: 1
  chapters: Record<string, ChapterProgress>
}

export function createEmptyProgress(): StudyProgress {
  return { version: 1, chapters: {} }
}
