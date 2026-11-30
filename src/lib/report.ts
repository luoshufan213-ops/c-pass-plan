import { chapters } from '../data/chapters'
import { store } from './store'
import { computeMastery } from './mastery'
import type { DailyTask } from '../domain/plan'
import type { QuestionType } from '../domain/question'
import { QUESTION_TYPE_LABELS } from '../domain/question'

// 单个知识点的综合掌握度分数（0-100，结合学习记录与答题表现）
// mastery/records 可传参以避免重复读 localStorage
export function kpScore(kpId: string, mastery?: Record<string, any>, records?: Record<string, any>): number {
  const m = (mastery ?? store.getMastery())[kpId]
  if (m && m.attempts.length > 0) {
    const s = computeMastery(m)
    if (s.totalAttempts > 0) return s.score
  }
  const rec = (records ?? store.getLearningRecords())[kpId]
  if (rec?.mastered) return 100
  if (rec && (rec.correctItems.length > 0 || rec.variantAttempted)) return 40
  return 0
}

export interface HomeReport {
  hasExamDate: boolean
  daysLeft: number | null
  totalKps: number
  learnedKps: number
  masteredKps: number
  chapterMastery: { chapterId: string; title: string; score: number; learned: number; mastered: number; total: number }[]
  typeAccuracy: { type: QuestionType; label: string; rate: number; attempts: number }[]
  weakKps: { kpId: string; title: string; chapterId: string; score: number }[]
  dueMistakes: number
  todayTasks: DailyTask[]
  examTrend: { title: string; score: number; at: number }[]
  hasAnyData: boolean
}

export function buildHomeReport(): HomeReport {
  const settings = store.getSettings()
  const mastery = store.getMastery()
  const records = store.getLearningRecords()
  const mistakes = store.getMistakes()
  const plan = store.getPlan()
  const history = store.getExamHistory()

  const hasExamDate = !!settings.examDate
  const daysLeft = hasExamDate ? Math.max(0, Math.ceil((settings.examDate! - Date.now()) / 86400000)) : null

  let totalKps = 0, learnedKps = 0, masteredKps = 0
  const weakKps: HomeReport['weakKps'] = []
  const chapterMap = new Map<string, { chapterId: string; title: string; score: number; learned: number; mastered: number; total: number }>()

  for (const c of chapters) {
    let chLearned = 0, chTotal = 0, chMastered = 0
    for (const s of c.sections) {
      for (const kp of s.knowledgePoints) {
        totalKps++
        chTotal++
        const score = kpScore(kp.id, mastery, records)
        const rec = records[kp.id]
        const attempted = mastery[kp.id]?.attempts.length ?? 0
        const started = attempted > 0 || (rec && (rec.correctItems.length > 0 || rec.variantAttempted || rec.selfRating != null))
        if (started) { learnedKps++; chLearned++ }
        if (score >= 70) { masteredKps++; chMastered++ }
        if (started && score < 50) weakKps.push({ kpId: kp.id, title: kp.title, chapterId: c.id, score })
      }
    }
    // 章节掌握度 = 该章已掌握知识点数 / 该章知识点总数（与知识点层面「已掌握」口径一致，不再用已学平均分）
    chapterMap.set(c.id, { chapterId: c.id, title: c.title, score: chTotal > 0 ? Math.round((chMastered / chTotal) * 100) : 0, learned: chLearned, mastered: chMastered, total: chTotal })
  }
  // 未学但有练习的 P0 也作为薄弱（还没练但属重点）
  for (const c of chapters) {
    for (const s of c.sections) {
      for (const kp of s.knowledgePoints) {
        if (kp.priority !== 'P0') continue
        const attempted = mastery[kp.id]?.attempts.length ?? 0
        const rec = records[kp.id]
        if (attempted === 0 && !rec?.mastered && !rec?.variantAttempted) {
          weakKps.push({ kpId: kp.id, title: kp.title, chapterId: c.id, score: 0 })
        }
      }
    }
  }
  weakKps.sort((a, b) => a.score - b.score)

  // 题型正确率（从掌握度 attempts 聚合）
  const typeAgg = new Map<QuestionType, { correct: number; total: number }>()
  for (const m of Object.values(mastery)) {
    for (const a of m.attempts) {
      const t = a.type as QuestionType
      const g = typeAgg.get(t) ?? { correct: 0, total: 0 }
      g.total++
      if (a.correct) g.correct++
      typeAgg.set(t, g)
    }
  }
  const typeAccuracy: HomeReport['typeAccuracy'] = (Object.keys(QUESTION_TYPE_LABELS) as QuestionType[]).map((t) => {
    const g = typeAgg.get(t)
    return { type: t, label: QUESTION_TYPE_LABELS[t], rate: g && g.total > 0 ? Math.round((g.correct / g.total) * 100) : -1, attempts: g?.total ?? 0 }
  })

  const dueMistakes = mistakes.filter((m) => !m.mastered && m.nextReviewAt <= Date.now()).length
  const todayTasks: DailyTask[] = plan ? (plan.dailyTasks[0] ?? []) : []
  const examTrend = history.slice(-10).map((h) => ({ title: h.title, score: h.score, at: h.at }))

  const hasAnyData = learnedKps > 0 || Object.keys(mastery).length > 0 || mistakes.length > 0 || history.length > 0 || !!plan

  return {
    hasExamDate, daysLeft, totalKps, learnedKps, masteredKps,
    chapterMastery: [...chapterMap.values()],
    typeAccuracy, weakKps: weakKps.slice(0, 10), dueMistakes, todayTasks, examTrend, hasAnyData,
  }
}
