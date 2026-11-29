import type { AttemptLog } from './mistake'

// 每个知识点的掌握度状态（0-100 由 attempts + reviewStage 计算）
export interface KpMastery {
  kpId: string
  attempts: AttemptLog[]   // 最近最多 20 次
  reviewStage: number      // 0-4（间隔复习完成情况）
  updatedAt: number
}

export function createKpMastery(kpId: string): KpMastery {
  return { kpId, attempts: [], reviewStage: 0, updatedAt: Date.now() }
}

export interface MasterySnapshot {
  score: number
  totalAttempts: number
  correctAttempts: number
  recentCorrectRate: number
  firstIndependentCorrect: boolean
  variantTypeCount: number
  hintCount: number
  reviewStage: number
}
