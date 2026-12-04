import type { SourceTag } from './chapter'

export type QuestionType = 'choice' | 'judge' | 'correction' | 'completion' | 'reading'
export type Difficulty = 'basic' | 'standard' | 'advanced'

export interface CorrectionError {
  wrong: string
  correct: string
  /** 额外可接受的正确写法 */
  corrects?: string[]
  /** 正则匹配（用于「新增声明」这类无法用子串判定的修复） */
  correctRegex?: string
  /** replace=替换型（默认，要求 wrong 已消除）；add=新增型（不检查 wrong 残留） */
  mode?: 'replace' | 'add'
}

export interface CompletionBlank {
  answer: string
  hint?: string
  equivalents?: string[]
}

export interface TraceStep {
  line: number
  vars: Record<string, string>
  note?: string
  output?: string
}

export interface TestCase {
  stdin?: string
  expected: string
}

export interface Question {
  id: string
  type: QuestionType
  chapterIds: string[]
  knowledgePointIds: string[]
  difficulty: Difficulty
  source: SourceTag
  stem: string
  options?: string[]
  answer: string
  explanation?: string
  errorReasons?: string[]
  whyWrong?: string
  correctStatement?: string
  code?: string
  errors?: CorrectionError[]
  blanks?: CompletionBlank[]
  // 专项训练扩展字段
  optionAnalysis?: string[]
  counterexample?: string
  hints?: [string, string, string]
  traceSteps?: TraceStep[]
  testCases?: TestCase[]
}

export const QUESTION_TYPE_LABELS: Record<QuestionType, string> = {
  choice: '选择题',
  judge: '判断题',
  correction: '程序改错题',
  completion: '补全程序题',
  reading: '阅读程序写结果题',
}

export const DIFFICULTY_LABELS: Record<Difficulty, string> = {
  basic: '基础',
  standard: '考试',
  advanced: '综合',
}
