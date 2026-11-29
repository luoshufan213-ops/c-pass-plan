export type ErrorReasonCode = 'concept' | 'syntax' | 'calculation' | 'logic' | 'boundary' | 'careless' | 'custom'

export const ERROR_REASON_LABELS: Record<ErrorReasonCode, string> = {
  concept: '概念不清',
  syntax: '语法错误',
  calculation: '计算错误',
  logic: '逻辑错误',
  boundary: '边界条件错误',
  careless: '粗心错误',
  custom: '自定义',
}

export interface ErrorReason {
  code: ErrorReasonCode
  note?: string
}

// 单次作答记录
export interface AttemptLog {
  correct: boolean
  withHint: boolean
  type: string      // 题型
  at: number
}

// 错题记录（每个源题目一条）
export interface MistakeRecord {
  id: string                // 用 questionId 作唯一 id
  questionId: string
  questionType: string
  knowledgePointIds: string[]
  stem: string              // 题干摘要（展示用）
  wrongAnswers: string[]    // 历史错误答案
  correctAnswer: string
  wrongCount: number
  totalAttempts: number
  timeSpentMs: number       // 最近一次耗时
  errorReasons: ErrorReason[]
  occurredAt: number        // 首次收录时间
  lastPracticeAt: number
  reviewStage: number       // 0=新收录待首次复习, 1..4=已完成第几次间隔复习
  nextReviewAt: number
  consecutiveCorrectVariants: number
  firstAttemptCorrect: boolean
  withHint: boolean
  uncertain: boolean
  mastered: boolean
}

export function createMistakeRecord(partial: Partial<MistakeRecord> & { questionId: string }): MistakeRecord {
  const now = Date.now()
  return {
    id: partial.questionId,
    questionId: partial.questionId,
    questionType: partial.questionType ?? 'choice',
    knowledgePointIds: partial.knowledgePointIds ?? [],
    stem: partial.stem ?? '',
    wrongAnswers: partial.wrongAnswers ?? [],
    correctAnswer: partial.correctAnswer ?? '',
    wrongCount: partial.wrongCount ?? 1,
    totalAttempts: partial.totalAttempts ?? 1,
    timeSpentMs: partial.timeSpentMs ?? 0,
    errorReasons: partial.errorReasons ?? [],
    occurredAt: partial.occurredAt ?? now,
    lastPracticeAt: partial.lastPracticeAt ?? now,
    reviewStage: partial.reviewStage ?? 0,
    nextReviewAt: partial.nextReviewAt ?? now,
    consecutiveCorrectVariants: partial.consecutiveCorrectVariants ?? 0,
    firstAttemptCorrect: partial.firstAttemptCorrect ?? false,
    withHint: partial.withHint ?? false,
    uncertain: partial.uncertain ?? false,
    mastered: partial.mastered ?? false,
  }
}
