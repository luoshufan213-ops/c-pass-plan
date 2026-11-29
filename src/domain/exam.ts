import type { Question, QuestionType } from './question'

export type ExamMode = 'original' | 'mock' | 'weakness' | 'sprint'

export interface ExamPaper {
  id: string
  mode: ExamMode
  title: string
  questions: Question[]
  durationMinutes: number
  createdAt: number
  seed?: number
}

export interface ExamAnswerState {
  questionId: string
  answer: any
  marked: boolean
  selfEvaluated?: boolean
}

export interface SectionScore {
  type: QuestionType
  label: string
  total: number
  earned: number
  count: number
}

export interface ChapterScore {
  chapterId: string
  earned: number
  total: number
}

export interface LossReason {
  questionId: string
  typeLabel: string
  stem: string
  reason: string
}

export interface ExamResult {
  totalScore: number
  maxScore: number
  sectionScores: SectionScore[]
  chapterScores: ChapterScore[]
  lossReasons: LossReason[]
  suggestions: string[]
}
