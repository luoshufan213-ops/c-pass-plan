// 易错知识点对比记忆卡片数据模型
export interface PitfallSide {
  name: string
  concept: string
  example: string
}

export interface PitfallQuiz {
  type: 'choice' | 'judge'
  stem: string
  code?: string
  options?: string[]
  answer: string
  explanation: string
}

export interface PitfallExperiment {
  codeA: string
  codeB: string
  resultA: string
  resultB: string
  explanation: string
}

export interface PitfallPair {
  id: string
  title: string
  chapterIds: string[]
  left: PitfallSide
  right: PitfallSide
  commonMistake: { code: string; desc: string }
  correct: { code: string; reason: string }
  experiment: PitfallExperiment
  mnemonic: string
  quiz: PitfallQuiz[]
}

// 翻转记忆卡片（由 pair 生成）
export interface Flashcard {
  id: string
  pairId: string
  front: string
  back: string
}

// 复习记录（间隔重复）
export interface ReviewRecord {
  status: 'forgot' | 'fuzzy' | 'mastered'
  interval: number // 天
  dueAt: number    // 时间戳
  reps: number
}
