// 章节学习模块的数据结构：每个知识点 7 部分学习内容 + 答题驱动的掌握度记录

export type SelfRating = 'mastered' | 'uncertain' | 'unknown'

export interface QuizItem {
  id: string
  type: 'choice' | 'judge' | 'fill'
  stem: string
  options?: string[]
  answer: string
  /** 填空题可接受的等价答案（归一后比较）：单空为等价答案列表；多空为 "a|b" 形式的完整备选答案 */
  accepts?: string[]
  explanation: string
  misconception?: string
}

export interface VarState {
  name: string
  value: string
  highlight?: boolean
}

export interface StepRow {
  code: string
  vars: VarState[]
  note?: string
}

export interface SliderPoint {
  n: number
  result: string
  note?: string
}

export type DemoSpec =
  | { kind: 'steps'; title: string; initialVars: VarState[]; steps: StepRow[] }
  | { kind: 'slider'; title: string; varLabel: string; min: number; max: number; points: SliderPoint[] }

export interface ComparePair {
  a: string
  b: string
  aDesc: string
  bDesc: string
}

export interface ExampleLine {
  code: string
  note: string
}

export interface ExamLink {
  type: string
  note: string
  stem?: string
  code?: string
  answer?: string
}

export interface LearningContent {
  kpId: string
  plain: string
  syntax: { template?: string; points: string[] }
  example: { lines: ExampleLine[] }
  compare: ComparePair[]
  demo: DemoSpec
  exam: ExamLink
  quiz: QuizItem[]
  variant: QuizItem
}

export interface KpLearningRecord {
  kpId: string
  correctItems: string[]
  variantCorrect: boolean
  variantAttempted: boolean
  selfRating: SelfRating | null
  mastered: boolean
  lastStudiedAt: number
}

export function createEmptyRecord(kpId: string): KpLearningRecord {
  return {
    kpId,
    correctItems: [],
    variantCorrect: false,
    variantAttempted: false,
    selfRating: null,
    mastered: false,
    lastStudiedAt: Date.now(),
  }
}
