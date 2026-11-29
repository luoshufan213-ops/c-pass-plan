export interface PlacementScore {
  chapterId: string
  correct: number
  total: number
}

export interface PlacementTypeScore {
  type: string
  correct: number
  total: number
}

export interface PlacementResult {
  completedAt: number
  totalScore: number
  maxScore: number
  chapterScores: PlacementScore[]
  typeScores: PlacementTypeScore[]
  skipped?: boolean
}

export type DailyTaskKind = 'new' | 'recall' | 'experiment' | 'practice' | 'mistake'

export interface DailyTask {
  kind: DailyTaskKind
  title: string
  description: string
  link: string
  kpIds: string[]
  done: boolean
}

export interface StudyPlan {
  days: number
  createdAt: number
  examDate: number
  dailyTasks: DailyTask[][]
}
