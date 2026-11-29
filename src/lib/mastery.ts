import type { KpMastery, MasterySnapshot } from '../domain/mastery'
import type { AttemptLog } from '../domain/mistake'

// 记录一次作答（追加到最近 20 次）
export function recordAttempt(m: KpMastery | undefined, kpId: string, log: AttemptLog): KpMastery {
  const base = m ?? { kpId, attempts: [] as AttemptLog[], reviewStage: 0, updatedAt: Date.now() }
  const attempts = [...base.attempts, log].slice(-20)
  return { ...base, attempts, updatedAt: Date.now() }
}

// 计算掌握度快照（0-100 分数）
export function computeMastery(m: KpMastery | undefined): MasterySnapshot {
  if (!m || m.attempts.length === 0) {
    return { score: 0, totalAttempts: 0, correctAttempts: 0, recentCorrectRate: 0, firstIndependentCorrect: false, variantTypeCount: 0, hintCount: 0, reviewStage: 0 }
  }
  const attempts = m.attempts
  const total = attempts.length
  const correctAttempts = attempts.filter((a) => a.correct).length
  const recent5 = attempts.slice(-5)
  const recentCorrectRate = recent5.filter((a) => a.correct).length / recent5.length
  const firstIndependentCorrect = attempts[0].correct && !attempts[0].withHint
  const correctTypes = new Set(attempts.filter((a) => a.correct && !a.withHint).map((a) => a.type))
  const hintCount = attempts.filter((a) => a.withHint).length

  const firstRate = firstIndependentCorrect ? 1 : 0
  const variantRate = Math.min(1, correctTypes.size / 4)
  const reviewRate = Math.min(1, m.reviewStage / 4)
  const hintPenalty = hintCount > 0 ? 0.15 : 0
  let score = 100 * (0.25 * firstRate + 0.25 * recentCorrectRate + 0.20 * variantRate + 0.30 * reviewRate) * (1 - hintPenalty)
  score = Math.max(0, Math.min(100, Math.round(score)))

  return { score, totalAttempts: total, correctAttempts, recentCorrectRate, firstIndependentCorrect, variantTypeCount: correctTypes.size, hintCount, reviewStage: m.reviewStage }
}

// 仅多变式 + 间隔复习才标记已掌握
export function isMastered(s: MasterySnapshot): boolean {
  return s.variantTypeCount >= 3 && s.reviewStage >= 2 && s.score >= 70
}
