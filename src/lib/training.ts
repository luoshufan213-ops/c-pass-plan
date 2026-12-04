import type { Question } from '../domain/question'

// ---- 答案规范化：忽略首尾空白、折叠内部连续空白、统一换行 ----
export function normalizeAnswer(s: string): string {
  return (s ?? '')
    .replace(/\r\n/g, '\n')
    .replace(/[\t ]+/g, ' ')
    .split('\n')
    .map((l) => l.trim())
    .join('\n')
    .trim()
}

// 对输出结果进一步宽松化：折叠所有空白（用于阅读题对空格/换行容忍）
export function looseNormalize(s: string): string {
  return (s ?? '')
    .replace(/\r\n/g, '\n')
    .replace(/\s+/g, '')
    .trim()
}

// ---- 选择题判分 ----
export interface ChoiceResult {
  selectedIndex: number
  correct: boolean
  correctIndex: number
  optionAnalysis: string[]
}

export function gradeChoice(q: Question, selectedIndex: number): ChoiceResult {
  const correctIndex = q.answer.charCodeAt(0) - 65
  const correct = selectedIndex === correctIndex
  const opts = q.options ?? []
  const analysis: string[] = []
  for (let i = 0; i < opts.length; i++) {
    if (q.optionAnalysis && q.optionAnalysis[i]) {
      analysis.push(q.optionAnalysis[i])
    } else if (i === correctIndex) {
      analysis.push('正确：' + opts[i] + '。' + (q.explanation ?? ''))
    } else {
      const label = String.fromCharCode(65 + i)
      analysis.push('错误选项 ' + label + '（' + opts[i] + '）：这是常见误区，不是正确答案。正确答案是 ' + q.answer + '。')
    }
  }
  return { selectedIndex, correct, correctIndex, optionAnalysis: analysis }
}

// ---- 判断题判分 ----
export function gradeJudge(q: Question, userAnswer: 'correct' | 'wrong'): boolean {
  const truth = q.answer === '√'
  return (userAnswer === 'correct') === truth
}

// ---- 改错题：三级提示（从 errors 字段推导） ----
export function deriveHints(q: Question): [string, string, string] {
  if (q.hints) return q.hints
  const errs = q.errors ?? []
  const lines = (q.code ?? '').split('\n')
  const typeHint = errs.map((e, i) => {
    const t = classifyError(e.wrong, e.correct)
    return '错误 ' + (i + 1) + '：' + t
  }).join('；')
  const regionHint = errs.map((e) => {
    const lineIdx = lines.findIndex((l) => l.includes(e.wrong))
    return '第 ' + (lineIdx >= 0 ? lineIdx + 1 : '?') + ' 行附近'
  }).join('、')
  const fixHint = errs.map((e) => '把「' + e.wrong + '」改为「' + e.correct + '」').join('；')
  return [typeHint, regionHint, fixHint]
}

function classifyError(wrong: string, correct: string): string {
  if (correct.includes('&')) return '取地址/传参问题'
  if (wrong.includes('=') && !wrong.includes('==') && correct.includes('==')) return '赋值号与比较号混淆'
  if (wrong.includes('<') || wrong.includes('<=') || wrong.includes('>') || wrong.includes('>=')) return '循环边界/比较条件问题'
  if (correct.includes('\0')) return '字符串结束标志问题'
  if (wrong.includes('0') && correct.includes('1')) return '累加/累乘初值问题'
  if (correct.startsWith('int ') || correct.startsWith('void ') || correct.startsWith('long ') || correct.startsWith('float ')) return '变量类型/声明问题'
  if (wrong.includes('->') || correct.includes('->') || wrong.includes('.') && correct.includes('->')) return '成员访问符问题'
  if (wrong.includes('*p') || correct.includes('*p') || wrong.includes('p;') ) return '指针解引用问题'
  return '语法/逻辑问题'
}

// ---- 改错题：逐错误独立判分 ----
export interface CorrectionResult {
  perError: { fixed: boolean; wrong: string; correct: string }[]
  allFixed: boolean
  diff: DiffLine[]
}

// 去除字符串/字符字面量之外的空白，避免 "..." 内的空格（如 "%d %d"）被误删
function stripWsOutsideStrings(s: string): string {
  let out = ''
  let quote: string | null = null
  for (let i = 0; i < s.length; i++) {
    const ch = s[i]
    if (quote) {
      out += ch
      if (ch === '\\') { out += s[i + 1] ?? ''; i++; continue }
      if (ch === quote) quote = null
      continue
    }
    if (ch === '"' || ch === "'") { quote = ch; out += ch; continue }
    if (/\s/.test(ch)) continue
    out += ch
  }
  return out
}

export function gradeCorrection(q: Question, userCode: string): CorrectionResult {
  const errs = q.errors ?? []
  const userNorm = stripWsOutsideStrings(userCode)
  const perError = errs.map((e) => {
    const accepted = [e.correct, ...(e.corrects ?? [])].map((c) => stripWsOutsideStrings(c))
    const byString = accepted.some((c) => userNorm.includes(c))
    const byRegex = e.correctRegex ? new RegExp(e.correctRegex).test(userCode) : false
    const hasCorrect = byString || byRegex
    const wrongNorm = e.wrong ? stripWsOutsideStrings(e.wrong) : ''
    const wrongPresent = wrongNorm !== '' && userNorm.includes(wrongNorm)
    const fixed = e.mode === 'add' ? hasCorrect : hasCorrect && !wrongPresent
    return { fixed, wrong: e.wrong, correct: e.correct }
  })
  const allFixed = perError.every((e) => e.fixed)
  const diff = computeDiff(q.code ?? '', userCode)
  return { perError, allFixed, diff }
}

// ---- 补全题：逐空独立判分（支持等价答案） ----
export interface BlankResult {
  correct: boolean
  answer: string
  equivalents: string[]
  userAnswer: string
}

export function gradeCompletion(q: Question, userAnswers: string[]): BlankResult[] {
  const blanks = q.blanks ?? []
  return blanks.map((b, i) => {
    const user = userAnswers[i] ?? ''
    const accept = [b.answer, ...(b.equivalents ?? [])]
    const correct = accept.some((a) => normalizeAnswer(a) === normalizeAnswer(user) || looseNormalize(a) === looseNormalize(user))
    return { correct, answer: b.answer, equivalents: b.equivalents ?? [], userAnswer: user }
  })
}

// ---- 阅读题判分（对空格/换行容忍） ----
export function gradeReading(q: Question, userResult: string): boolean {
  return looseNormalize(q.answer) === looseNormalize(userResult)
}

// ---- 简单行级 diff ----
export interface DiffLine {
  type: 'same' | 'add' | 'remove'
  text: string
}

export function computeDiff(original: string, updated: string): DiffLine[] {
  const a = original.split('\n')
  const b = updated.split('\n')
  // LCS
  const n = a.length, m = b.length
  const dp: number[][] = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0))
  for (let i = n - 1; i >= 0; i--) {
    for (let j = m - 1; j >= 0; j--) {
      dp[i][j] = a[i] === b[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1])
    }
  }
  const result: DiffLine[] = []
  let i = 0, j = 0
  while (i < n && j < m) {
    if (a[i] === b[j]) { result.push({ type: 'same', text: a[i] }); i++; j++ }
    else if (dp[i + 1][j] >= dp[i][j + 1]) { result.push({ type: 'remove', text: a[i] }); i++ }
    else { result.push({ type: 'add', text: b[j] }); j++ }
  }
  while (i < n) { result.push({ type: 'remove', text: a[i] }); i++ }
  while (j < m) { result.push({ type: 'add', text: b[j] }); j++ }
  return result
}

// ---- 补全题：把【1】【2】占位符替换为用户答案，得到完整程序 ----
export function fillCompletionCode(q: Question, userAnswers: string[]): string {
  let code = q.code ?? ''
  const blanks = q.blanks ?? []
  blanks.forEach((_, i) => {
    const placeholder = '【' + (i + 1) + '】'
    code = code.replace(placeholder, userAnswers[i] ?? '')
  })
  return code
}
