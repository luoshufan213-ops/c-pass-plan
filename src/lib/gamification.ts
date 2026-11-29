import { chapters } from '../data/chapters'
import { store } from './store'
import { kpScore } from './report'

export interface Achievement {
  id: string
  title: string
  desc: string
  icon: string
  unlocked: boolean
}

// 记录每日活动，更新连续学习天数
export function recordDailyActivity(): number {
  const g = store.getGamification()
  const today = new Date().toISOString().slice(0, 10)
  if (g.lastActiveDate === today) return g.streakDays
  const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10)
  g.streakDays = g.lastActiveDate === yesterday ? g.streakDays + 1 : 1
  g.lastActiveDate = today
  store.saveGamification(g)
  return g.streakDays
}

function masteredKpCount(mastery: Record<string, any>, records: Record<string, any>): number {
  let n = 0
  for (const c of chapters) {
    for (const s of c.sections) {
      for (const kp of s.knowledgePoints) {
        if (kpScore(kp.id, mastery, records) >= 70) n++
      }
    }
  }
  return n
}

function clearedChapterCount(mastery: Record<string, any>, records: Record<string, any>): number {
  let n = 0
  for (const c of chapters) {
    const p0 = c.sections.flatMap((s) => s.knowledgePoints).filter((k) => k.priority === 'P0')
    if (p0.length > 0 && p0.every((k) => kpScore(k.id, mastery, records) >= 70)) n++
  }
  return n
}

// 依据真实掌握数据计算成就（非刷题量/时长/点击）
export function computeAchievements(): Achievement[] {
  const g = store.getGamification()
  const mistakes = store.getMistakes()
  const history = store.getExamHistory()
  const mastery = store.getMastery()
  const records = store.getLearningRecords()
  const mastered = masteredKpCount(mastery, records)
  const cleared = clearedChapterCount(mastery, records)

  return [
    { id: 'kp1', title: '初窥门径', desc: '掌握 1 个知识点', icon: '🌱', unlocked: mastered >= 1 },
    { id: 'kp5', title: '小有所成', desc: '掌握 5 个知识点', icon: '🌿', unlocked: mastered >= 5 },
    { id: 'kp20', title: '融会贯通', desc: '掌握 20 个知识点', icon: '🌳', unlocked: mastered >= 20 },
    { id: 'kp50', title: '百炼成钢', desc: '掌握 50 个知识点', icon: '🏆', unlocked: mastered >= 50 },
    { id: 'streak3', title: '坚持学习', desc: '连续学习 3 天', icon: '🔥', unlocked: g.streakDays >= 3 },
    { id: 'streak7', title: '持之以恒', desc: '连续学习 7 天', icon: '⛰️', unlocked: g.streakDays >= 7 },
    { id: 'mistake', title: '错题克星', desc: '连续答对 3 个错题变式', icon: '🎯', unlocked: mistakes.some((m) => m.consecutiveCorrectVariants >= 3) },
    { id: 'exam1', title: '首战告捷', desc: '完成 1 次模拟考试', icon: '📝', unlocked: history.length >= 1 },
    { id: 'exam5', title: '久经沙场', desc: '完成 5 次模拟考试', icon: '⚔️', unlocked: history.length >= 5 },
    { id: 'chapter', title: '章节通关', desc: '任意一章 P0 知识点全部掌握', icon: '🚩', unlocked: cleared >= 1 },
    { id: 'all', title: '全卷通关', desc: '全部 9 章 P0 知识点掌握', icon: '👑', unlocked: cleared >= 9 },
  ]
}
