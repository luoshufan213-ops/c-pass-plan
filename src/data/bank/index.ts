import type { Question } from '../../domain/question'
import type { Chapter } from '../../domain/chapter'
import { ch2Questions } from './ch2'
import { ch3Questions } from './ch3'
import { ch4Questions } from './ch4'
import { ch5Questions } from './ch5'
import { ch6Questions } from './ch6'
import { ch7Questions } from './ch7'
import { ch8Questions } from './ch8'
import { ch9Questions } from './ch9'
import { ch10Questions } from './ch10'
import { readingQuestions } from './reading'
import { reading2Questions } from './reading2'
import { reading3Questions } from './reading3'
import { reading4Questions } from './reading4'
import { correctionQuestions } from './correction'
import { completionQuestions } from './completion'
import { correction2Questions } from './correction2'
import { completion2Questions } from './completion2'
import { correction3Questions } from './correction3'
import { completion3Questions } from './completion3'
import { correction4Questions } from './correction4'
import { completion4Questions } from './completion4'
import { correction5Questions } from './correction5'
import { completion5Questions } from './completion5'
import { enrichments } from './enrich'
import { correctionTestCases } from './testcases'
import { readingTraces } from './traces'
import { readingTraces2 } from './traces2'
import { counterexamples } from './counterexamples'
import { optionAnalyses } from './optionAnalysis'
import { optionAnalyses2 } from './optionAnalysis2'
import { optionAnalyses3 } from './optionAnalysis3'
import { optionAnalyses4 } from './optionAnalysis4'
import { optionAnalyses5 } from './optionAnalysis5'
import { optionAnalyses6 } from './optionAnalysis6'
import { blankEquivalents } from './blankEquivalents'

// 题库汇总（后续 ch3~ch10 在此追加）
const baseQuestions: Question[] = [
  ...ch2Questions,
  ...ch3Questions,
  ...ch4Questions,
  ...ch5Questions,
  ...ch6Questions,
  ...ch7Questions,
  ...ch8Questions,
  ...ch9Questions,
  ...ch10Questions,
  ...readingQuestions,
  ...reading2Questions,
  ...reading3Questions,
  ...reading4Questions,
  ...correctionQuestions,
  ...completionQuestions,
  ...correction2Questions,
  ...completion2Questions,
  ...correction3Questions,
  ...completion3Questions,
  ...correction4Questions,
  ...completion4Questions,
  ...correction5Questions,
  ...completion5Questions,
]

const allEnrichments = { ...enrichments }
for (const [id, tcs] of Object.entries(correctionTestCases)) {
  allEnrichments[id] = { ...(allEnrichments[id] ?? {}), testCases: tcs }
}
for (const [id, trace] of Object.entries({ ...readingTraces, ...readingTraces2 })) {
  allEnrichments[id] = { ...(allEnrichments[id] ?? {}), traceSteps: trace }
}
for (const [id, ce] of Object.entries(counterexamples)) {
  allEnrichments[id] = { ...(allEnrichments[id] ?? {}), counterexample: ce }
}
for (const [id, oa] of Object.entries({ ...optionAnalyses, ...optionAnalyses2, ...optionAnalyses3, ...optionAnalyses4, ...optionAnalyses5, ...optionAnalyses6 })) {
  allEnrichments[id] = { ...(allEnrichments[id] ?? {}), optionAnalysis: oa }
}

export const bankQuestions: Question[] = baseQuestions.map((q) => {
  const enriched = { ...q, ...(allEnrichments[q.id] ?? {}) }
  const eq = blankEquivalents[q.id]
  if (eq && enriched.blanks) {
    enriched.blanks = enriched.blanks.map((b, i) => ({ ...b, equivalents: eq[i] && eq[i].length ? eq[i] : b.equivalents }))
  }
  return enriched
})

export function bankByChapter(ch: string): Question[] {
  return bankQuestions.filter((q) => q.chapterIds.includes(ch))
}

export function bankByType(type: Question['type']): Question[] {
  return bankQuestions.filter((q) => q.type === type)
}

export interface KpCoverage {
  chapterId: string
  title: string
  total: number
  choice: number
  judge: number
  correction: number
  completion: number
  reading: number
}

export function coverageMatrix(chapters: Chapter[], questions: Question[]): Record<string, KpCoverage> {
  const count: Record<string, { total: number; choice: number; judge: number; correction: number; completion: number; reading: number }> = {}
  for (const q of questions) {
    for (const kp of q.knowledgePointIds) {
      const e = (count[kp] ??= { total: 0, choice: 0, judge: 0, correction: 0, completion: 0, reading: 0 })
      e.total++
      if (q.type === 'choice') e.choice++
      else if (q.type === 'judge') e.judge++
      else if (q.type === 'correction') e.correction++
      else if (q.type === 'completion') e.completion++
      else e.reading++
    }
  }
  const result: Record<string, KpCoverage> = {}
  for (const c of chapters) {
    for (const s of c.sections) {
      for (const kp of s.knowledgePoints) {
        const e = count[kp.id]
        result[kp.id] = {
          chapterId: c.id,
          title: kp.title,
          total: e?.total ?? 0,
          choice: e?.choice ?? 0,
          judge: e?.judge ?? 0,
          correction: e?.correction ?? 0,
          completion: e?.completion ?? 0,
          reading: e?.reading ?? 0,
        }
      }
    }
  }
  return result
}
