import type { Question } from '../domain/question'
import type { PlacementResult } from '../domain/plan'
import { bankQuestions } from '../data/bank'
import { questions as sampleQuestions } from '../data/questions'
import { scoreQuestion } from './examScoring'

const pool: Question[] = [...sampleQuestions, ...bankQuestions]

// 摸底测试：15 题（5 题型 × 3），固定种子，尽量覆盖章节与重点知识点
export function buildPlacementTest(): Question[] {
  const types: Question['type'][] = ['choice', 'judge', 'reading', 'correction', 'completion']
  const picked: Question[] = []
  const usedCh = new Set<string>()
  for (const type of types) {
    const cands = pool.filter((q) => q.type === type)
    // 优先未出现章节
    const sorted = [...cands].sort((a, b) => (usedCh.has(a.chapterIds[0]) ? 1 : 0) - (usedCh.has(b.chapterIds[0]) ? 1 : 0))
    const chosen = sorted.slice(0, 3)
    for (const q of chosen) { picked.push(q); usedCh.add(q.chapterIds[0]) }
  }
  return picked
}

export function scorePlacement(questions: Question[], answers: Record<string, any>): PlacementResult {
  const chapterMap = new Map<string, { correct: number; total: number }>()
  const typeMap = new Map<string, { correct: number; total: number }>()
  let totalScore = 0, maxScore = 0
  for (const q of questions) {
    const d = scoreQuestion(q, answers[q.id])
    totalScore += d.earned
    maxScore += d.max
    const ch = q.chapterIds[0]
    if (ch) { const g = chapterMap.get(ch) ?? { correct: 0, total: 0 }; g.total++; if (d.correct) g.correct++; chapterMap.set(ch, g) }
    const g = typeMap.get(q.type) ?? { correct: 0, total: 0 }; g.total++; if (d.correct) g.correct++; typeMap.set(q.type, g)
  }
  return {
    completedAt: Date.now(),
    totalScore, maxScore,
    chapterScores: [...chapterMap.entries()].map(([chapterId, v]) => ({ chapterId, ...v })).sort((a, b) => a.chapterId.localeCompare(b.chapterId)),
    typeScores: [...typeMap.entries()].map(([type, v]) => ({ type, ...v })),
  }
}
