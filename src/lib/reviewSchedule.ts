// 间隔复习调度（默认间隔 + 考前冲刺压缩）
const INTERVALS_DAYS = [0.007, 1, 3, 7, 14] // stage 0≈10分钟（讲解后隔几题），1/3/7/14 天

export const REVIEW_INTERVAL_LABELS = ['讲解后隔几题', '1 天', '3 天', '7 天', '14 天']

export interface ScheduleResult {
  nextStage: number
  nextReviewAt: number
  intervalDays: number
}

export function scheduleNextReview(stage: number, correct: boolean, examDate?: number): ScheduleResult {
  // 答对前进、答错回退
  const nextStage = correct ? Math.min(4, stage + 1) : Math.max(0, stage - 1)
  let intervalDays = INTERVALS_DAYS[nextStage]
  // 考前冲刺：按剩余天数压缩间隔
  if (examDate && examDate > Date.now()) {
    const remainingDays = (examDate - Date.now()) / 86400000
    if (remainingDays < 14) {
      intervalDays = Math.max(0.003, intervalDays * (remainingDays / 14))
    }
  }
  return { nextStage, nextReviewAt: Date.now() + intervalDays * 86400000, intervalDays }
}
