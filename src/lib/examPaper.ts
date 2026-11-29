import type { ExamPaper, ExamMode } from '../domain/exam'
import type { Question, QuestionType } from '../domain/question'
import { questions as sampleQuestions } from '../data/questions'
import { bankQuestions } from '../data/bank'
import type { KpMastery } from '../domain/mastery'
import { computeMastery } from './mastery'
import type { MistakeRecord } from '../domain/mistake'

// 考试结构：题型 → 题数（顺序固定）
const STRUCTURE: { type: QuestionType; count: number }[] = [
  { type: 'choice', count: 20 },
  { type: 'judge', count: 20 },
  { type: 'correction', count: 5 },
  { type: 'completion', count: 5 },
  { type: 'reading', count: 5 },
]

// 可复现的伪随机数生成器（mulberry32）
function mulberry32(seed: number) {
  let a = seed >>> 0
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function shuffle<T>(arr: T[], rng: () => number): T[] {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

// 从题库按题型选取 count 题，避免同卷知识点高度重复
function selectByType(pool: Question[], type: QuestionType, count: number, rng: () => number, usedKp: Map<string, number>): Question[] {
  const candidates = pool.filter((q) => q.type === type)
  const result: Question[] = []
  const shuffled = shuffle(candidates, rng)
  for (const q of shuffled) {
    if (result.length >= count) break
    const primary = q.knowledgePointIds[0]
    const used = usedKp.get(primary) ?? 0
    if (used >= 2) continue // 同一主知识点最多出现 2 次，避免高度重复
    result.push(q)
    usedKp.set(primary, used + 1)
    for (const k of q.knowledgePointIds) usedKp.set(k, (usedKp.get(k) ?? 0) + 1)
  }
  // 若不够则放宽重复限制补齐
  for (const q of shuffled) {
    if (result.length >= count) break
    if (!result.includes(q)) result.push(q)
  }
  return result
}

function assemble(mode: ExamMode, questions: Question[], durationMinutes: number, seed?: number): ExamPaper {
  return { id: mode + '-' + (seed ?? Date.now()), mode, title: '', questions, durationMinutes, createdAt: Date.now(), seed }
}

// 原卷模拟：完整 55 道样卷原题
export function buildOriginalPaper(durationMinutes = 90): ExamPaper {
  const paper = assemble('original', [...sampleQuestions], durationMinutes)
  paper.title = '原卷模拟 · 样卷 55 题'
  return paper
}

// 全真模拟：从生成题库随机抽题（难度与样卷相近）
export function buildMockPaper(seed: number, durationMinutes = 90): ExamPaper {
  const rng = mulberry32(seed)
  const usedKp = new Map<string, number>()
  const picked: Question[] = []
  for (const s of STRUCTURE) {
    picked.push(...selectByType(bankQuestions, s.type, s.count, rng, usedKp))
  }
  const paper = assemble('mock', picked, durationMinutes, seed)
  paper.title = '全真模拟 · 第 ' + (seed % 100) + ' 套'
  return paper
}

// 薄弱专项模拟：优先薄弱知识点
export function buildWeaknessPaper(mastery: Record<string, KpMastery>, durationMinutes = 90): ExamPaper {
  const rng = mulberry32(Date.now() % 0xffffffff)
  const weakKp = new Set<string>()
  const kpScore = new Map<string, number>()
  for (const [kpId, m] of Object.entries(mastery)) {
    const s = computeMastery(m)
    if (s.totalAttempts > 0 && s.score < 50) { weakKp.add(kpId); kpScore.set(kpId, s.score) }
  }
  const picked: Question[] = []
  for (const s of STRUCTURE) {
    const candidates = bankQuestions.filter((q) => q.type === s.type)
    const weak = shuffle(candidates.filter((q) => q.knowledgePointIds.some((k) => weakKp.has(k))), rng)
    const normal = shuffle(candidates.filter((q) => !q.knowledgePointIds.some((k) => weakKp.has(k))), rng)
    const chosen = [...weak.slice(0, Math.ceil(s.count / 2)), ...normal].slice(0, s.count)
    picked.push(...chosen)
  }
  const paper = assemble('weakness', picked, durationMinutes)
  paper.title = '薄弱专项模拟'
  return paper
}

// 考前冲刺：未掌握核心 + 高频易错
export function buildSprintPaper(mastery: Record<string, KpMastery>, mistakes: MistakeRecord[], durationMinutes = 90): ExamPaper {
  const rng = mulberry32(Date.now() % 0xffffffff)
  const focusKp = new Set<string>()
  for (const [kpId, m] of Object.entries(mastery)) {
    const s = computeMastery(m)
    if (s.totalAttempts === 0 || s.score < 70) focusKp.add(kpId)
  }
  for (const m of mistakes) for (const k of m.knowledgePointIds) focusKp.add(k)
  const picked: Question[] = []
  for (const s of STRUCTURE) {
    const candidates = bankQuestions.filter((q) => q.type === s.type)
    const focus = shuffle(candidates.filter((q) => q.knowledgePointIds.some((k) => focusKp.has(k))), rng)
    const normal = shuffle(candidates.filter((q) => !q.knowledgePointIds.some((k) => focusKp.has(k))), rng)
    picked.push(...[...focus, ...normal].slice(0, s.count))
  }
  const paper = assemble('sprint', picked, durationMinutes)
  paper.title = '考前冲刺模拟'
  return paper
}

export function buildPaper(mode: ExamMode, opts: { seed?: number; durationMinutes?: number; mastery?: Record<string, KpMastery>; mistakes?: MistakeRecord[] }): ExamPaper {
  switch (mode) {
    case 'original': return buildOriginalPaper(opts.durationMinutes ?? 90)
    case 'mock': return buildMockPaper(opts.seed ?? Math.floor(Math.random() * 100000), opts.durationMinutes ?? 90)
    case 'weakness': return buildWeaknessPaper(opts.mastery ?? {}, opts.durationMinutes ?? 90)
    case 'sprint': return buildSprintPaper(opts.mastery ?? {}, opts.mistakes ?? [], opts.durationMinutes ?? 90)
  }
}
