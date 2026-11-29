export interface ChapterMastery {
  chapterId: string
  mastered: number
  total: number
  rate: number
}

export interface QuestionTypeStats {
  type: string
  total: number
  correct: number
  rate: number
}

export interface StudyReport {
  chapterMastery: ChapterMastery[]
  questionTypeStats: QuestionTypeStats[]
  totalMistakes: number
  pendingReviews: number
}
