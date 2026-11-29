export interface GamificationState {
  streakDays: number
  lastActiveDate: string   // YYYY-MM-DD
  achievements: string[]   // 已解锁成就 id
  chapterCleared: string[] // 已通关章节 id
  stageCleared: string[]   // 已完成的阶段挑战 id
}

export function createGamification(): GamificationState {
  return { streakDays: 0, lastActiveDate: '', achievements: [], chapterCleared: [], stageCleared: [] }
}
