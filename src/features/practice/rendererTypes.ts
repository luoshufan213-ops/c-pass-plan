import type { Question } from '../../domain/question'

export interface RendererProps {
  q: Question
  answer: any
  revealed: boolean
  onAnswer: (a: any) => void
  onSubmit: () => void
  hasAnswer: boolean
  canSubmit: boolean
  onHintUsed?: () => void
}
