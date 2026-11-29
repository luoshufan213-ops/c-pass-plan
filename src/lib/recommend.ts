import type { MistakeRecord } from '../domain/mistake'
import type { KpMastery, MasterySnapshot } from '../domain/mastery'
import { computeMastery } from './mastery'
import type { Chapter } from '../domain/chapter'

export interface Recommendation {
  kind: 'due' | 'high_error' | 'unlearned' | 'forgetting'
  kpId?: string
  questionId?: string
  title: string
  reason: string
  priority: number
}

// 自适应推荐：到期复习 > 高错误率 > 未学重点 > 遗忘风险
export function recommend(
  mistakes: MistakeRecord[],
  mastery: Record<string, KpMastery>,
  chapters: Chapter[],
): Recommendation[] {
  const out: Recommendation[] = []
  const now = Date.now()

  // 1. 到期复习
  const due = mistakes.filter((m) => !m.mastered && m.nextReviewAt <= now)
  for (const m of due.slice(0, 5)) {
    out.push({ kind: 'due', kpId: m.knowledgePointIds[0], questionId: m.questionId, title: m.stem.slice(0, 30), reason: '到期待复习', priority: 100 })
  }

  // 2. 高错误率知识点（掌握度低但练过）
  const snaps: { kpId: string; s: MasterySnapshot }[] = []
  for (const [kpId, m] of Object.entries(mastery)) {
    const s = computeMastery(m)
    if (s.totalAttempts > 0 && s.score < 50) snaps.push({ kpId, s })
  }
  snaps.sort((a, b) => a.s.score - b.s.score)
  for (const { kpId, s } of snaps.slice(0, 5)) {
    out.push({ kind: 'high_error', kpId, title: kpId, reason: '错误率高（掌握度 ' + s.score + '）', priority: 80 })
  }

  // 3. 未学习重点知识（P0 且无练习记录）
  const attempted = new Set(Object.keys(mastery))
  for (const c of chapters) {
    for (const sec of c.sections) {
      for (const kp of sec.knowledgePoints) {
        if (kp.priority === 'P0' && !attempted.has(kp.id)) {
          out.push({ kind: 'unlearned', kpId: kp.id, title: kp.title, reason: '重点知识尚未学习', priority: 60 })
        }
      }
    }
  }

  // 4. 近期遗忘风险高（已掌握但久未复习）
  for (const [kpId, m] of Object.entries(mastery)) {
    const s = computeMastery(m)
    if (s.score >= 70 && now - m.updatedAt > 7 * 86400000) {
      out.push({ kind: 'forgetting', kpId, title: kpId, reason: '久未复习，有遗忘风险', priority: 40 })
    }
  }

  out.sort((a, b) => b.priority - a.priority)
  return out.slice(0, 12)
}
