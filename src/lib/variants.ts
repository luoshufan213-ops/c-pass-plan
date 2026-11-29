import type { Question, QuestionType } from '../domain/question'
import { bankQuestions } from '../data/bank'
import { questions } from '../data/questions'

const pool: Question[] = [...bankQuestions, ...questions]

// 围绕同一知识点找不同题型的变式（排除原题）
export function findVariants(kpIds: string[], excludeQuestionId: string, limit = 4): Question[] {
  const order: QuestionType[] = ['choice', 'judge', 'reading', 'correction', 'completion']
  const result: Question[] = []
  const seen = new Set<string>()
  for (const type of order) {
    for (const q of pool) {
      if (q.id === excludeQuestionId) continue
      if (q.type !== type) continue
      if (!q.knowledgePointIds.some((k) => kpIds.includes(k))) continue
      if (seen.has(q.id)) continue
      seen.add(q.id)
      result.push(q)
      if (result.length >= limit) return result
    }
  }
  return result
}
