import type { ExamPaper, ExamResult, SectionScore, ChapterScore, LossReason } from '../domain/exam'
import type { Question, QuestionType } from '../domain/question'
import { QUESTION_TYPE_LABELS } from '../domain/question'
import { gradeChoice, gradeJudge, gradeCorrection, gradeCompletion, gradeReading } from './training'

export interface QuestionScoreDetail {
  questionId: string
  max: number
  earned: number
  correct: boolean
  perPart?: { label: string; correct: boolean }[]
  lossNote?: string
}

// 单题判分
export function scoreQuestion(q: Question, answer: any): QuestionScoreDetail {
  switch (q.type) {
    case 'choice': {
      const correct = gradeChoice(q, answer).correct
      return { questionId: q.id, max: 1, earned: correct ? 1 : 0, correct, lossNote: correct ? undefined : '正确答案 ' + q.answer }
    }
    case 'judge': {
      const correct = gradeJudge(q, answer)
      return { questionId: q.id, max: 1, earned: correct ? 1 : 0, correct, lossNote: correct ? undefined : '正确说法「' + q.answer + '」' }
    }
    case 'correction': {
      const r = gradeCorrection(q, typeof answer === 'string' ? answer : '')
      const perPart = r.perError.map((e) => ({ label: '「' + e.wrong + '」→「' + e.correct + '」', correct: e.fixed }))
      const earned = r.perError.filter((e) => e.fixed).length * 2
      return { questionId: q.id, max: 4, earned, correct: r.allFixed, perPart, lossNote: r.allFixed ? undefined : '有 ' + r.perError.filter((e) => !e.fixed).length + ' 处错误未改正' }
    }
    case 'completion': {
      const r = gradeCompletion(q, Array.isArray(answer) ? answer : [])
      const perPart = r.map((x, i) => ({ label: '空 ' + (i + 1) + '（' + x.answer + '）', correct: x.correct }))
      const earned = r.filter((x) => x.correct).length * 2
      return { questionId: q.id, max: 4, earned, correct: r.every((x) => x.correct), perPart, lossNote: r.every((x) => x.correct) ? undefined : '有 ' + r.filter((x) => !x.correct).length + ' 空未填对' }
    }
    case 'reading': {
      const correct = gradeReading(q, typeof answer === 'string' ? answer : '')
      return { questionId: q.id, max: 4, earned: correct ? 4 : 0, correct, lossNote: correct ? undefined : '正确结果「' + q.answer + '」' }
    }
  }
}

// 整卷判分
export function scorePaper(paper: ExamPaper, answers: Record<string, any>, selfEval: Record<string, number> = {}): ExamResult {
  const sectionMap = new Map<QuestionType, { total: number; earned: number; count: number }>()
  const chapterMap = new Map<string, { earned: number; total: number }>()
  const lossReasons: LossReason[] = []
  const lostKp = new Map<string, number>()

  for (const q of paper.questions) {
    const d = scoreQuestion(q, answers[q.id])
    let earned = d.earned
    // 人工自评覆盖（等价代码答案）
    if (selfEval[q.id] !== undefined) earned = Math.min(d.max, selfEval[q.id])

    const sec = sectionMap.get(q.type) ?? { total: 0, earned: 0, count: 0 }
    sec.total += d.max
    sec.earned += earned
    sec.count++
    sectionMap.set(q.type, sec)

    const ch = q.chapterIds[0]
    if (ch) {
      const c = chapterMap.get(ch) ?? { earned: 0, total: 0 }
      c.earned += earned
      c.total += d.max
      chapterMap.set(ch, c)
    }

    if (earned < d.max) {
      lossReasons.push({
        questionId: q.id,
        typeLabel: QUESTION_TYPE_LABELS[q.type],
        stem: q.stem.slice(0, 40),
        reason: d.lossNote ?? '未完全答对',
      })
      for (const k of q.knowledgePointIds) lostKp.set(k, (lostKp.get(k) ?? 0) + 1)
    }
  }

  const sectionScores: SectionScore[] = [...sectionMap.entries()].map(([type, v]) => ({ type, label: QUESTION_TYPE_LABELS[type], total: v.total, earned: v.earned, count: v.count }))
  const chapterScores: ChapterScore[] = [...chapterMap.entries()].map(([chapterId, v]) => ({ chapterId, earned: v.earned, total: v.total })).sort((a, b) => a.chapterId.localeCompare(b.chapterId))

  const suggestions = [...lostKp.entries()].sort((a, b) => b[1] - a[1]).slice(0, 5).map(([kpId, n]) => '建议复习知识点 ' + kpId + '（丢分 ' + n + ' 次）')

  const totalScore = sectionScores.reduce((s, x) => s + x.earned, 0)
  const maxScore = sectionScores.reduce((s, x) => s + x.total, 0)

  return { totalScore, maxScore, sectionScores, chapterScores, lossReasons, suggestions }
}
