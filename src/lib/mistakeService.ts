import { store } from './store'
import { createMistakeRecord, type MistakeRecord, type ErrorReason } from '../domain/mistake'
import { createKpMastery } from '../domain/mastery'
import { recordAttempt, computeMastery, isMastered } from './mastery'
import { scheduleNextReview } from './reviewSchedule'

export function setExamDate(date?: number): void {
  const s = store.getSettings()
  s.examDate = date
  store.saveSettings(s)
}

export function getExamDate(): number | undefined {
  return store.getSettings().examDate
}

// 记录一次作答：更新掌握度，答错/用提示/不确定时收录错题
export function recordAnswer(params: {
  questionId: string
  questionType: string
  knowledgePointIds: string[]
  stem: string
  userAnswer: string
  correctAnswer: string
  correct: boolean
  withHint: boolean
  timeSpentMs: number
  uncertain?: boolean
}): void {
  const mastery = store.getMastery()
  for (const kpId of params.knowledgePointIds) {
    if (!mastery[kpId]) mastery[kpId] = createKpMastery(kpId)
    mastery[kpId] = recordAttempt(mastery[kpId], kpId, { correct: params.correct, withHint: params.withHint, type: params.questionType, at: Date.now() })
  }
  store.saveMastery(mastery)

  const mistakes = store.getMistakes()
  const existing = mistakes.find((m) => m.id === params.questionId)
  const shouldRecord = !params.correct || params.withHint || params.uncertain
  if (!shouldRecord && !existing) return // 首次独立答对且未用提示，不收录

  let record = existing ?? createMistakeRecord({
    questionId: params.questionId,
    questionType: params.questionType,
    knowledgePointIds: params.knowledgePointIds,
    stem: params.stem,
    correctAnswer: params.correctAnswer,
    firstAttemptCorrect: params.correct && !params.withHint,
  })
  record.totalAttempts++
  if (!params.correct) {
    record.wrongCount++
    record.wrongAnswers.push(params.userAnswer)
  }
  if (params.withHint) record.withHint = true
  if (params.uncertain) record.uncertain = true
  record.timeSpentMs = params.timeSpentMs
  record.lastPracticeAt = Date.now()

  const schedule = scheduleNextReview(record.reviewStage, params.correct, getExamDate())
  record.reviewStage = schedule.nextStage
  record.nextReviewAt = schedule.nextReviewAt
  if (params.correct) record.consecutiveCorrectVariants++
  else record.consecutiveCorrectVariants = 0
  record.mastered = false

  if (existing) {
    const idx = mistakes.findIndex((m) => m.id === params.questionId)
    mistakes[idx] = record
  } else {
    mistakes.push(record)
  }
  store.saveMistakes(mistakes)
}

// 复习错题（用变式作答后调用）：更新间隔阶段与掌握度
export function reviewMistake(mistakeId: string, correct: boolean, withHint: boolean, variantType: string): void {
  const mistakes = store.getMistakes()
  const record = mistakes.find((m) => m.id === mistakeId)
  if (!record) return
  const mastery = store.getMastery()

  for (const kpId of record.knowledgePointIds) {
    if (!mastery[kpId]) mastery[kpId] = createKpMastery(kpId)
    mastery[kpId] = recordAttempt(mastery[kpId], kpId, { correct, withHint, type: variantType, at: Date.now() })

    const schedule = scheduleNextReview(record.reviewStage, correct, getExamDate())
    record.reviewStage = schedule.nextStage
    record.nextReviewAt = schedule.nextReviewAt
    mastery[kpId].reviewStage = Math.max(mastery[kpId].reviewStage, record.reviewStage)

    if (correct) {
      record.consecutiveCorrectVariants++
      record.mastered = isMastered(computeMastery(mastery[kpId]))
    } else {
      record.consecutiveCorrectVariants = 0
      record.wrongCount++
      record.mastered = false
    }
    record.lastPracticeAt = Date.now()
  }

  store.saveMastery(mastery)
  const idx = mistakes.findIndex((m) => m.id === mistakeId)
  mistakes[idx] = record
  store.saveMistakes(mistakes)
}

// 设置/更新错误原因
export function setErrorReason(mistakeId: string, reasons: ErrorReason[]): void {
  const mistakes = store.getMistakes()
  const record = mistakes.find((m) => m.id === mistakeId)
  if (!record) return
  record.errorReasons = reasons
  store.saveMistakes(mistakes)
}

export function removeMistake(mistakeId: string): void {
  const mistakes = store.getMistakes().filter((m) => m.id !== mistakeId)
  store.saveMistakes(mistakes)
}

export function getDueMistakes(): MistakeRecord[] {
  const now = Date.now()
  return store.getMistakes().filter((m) => !m.mastered && m.nextReviewAt <= now)
}
