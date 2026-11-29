import type { PitfallPair, Flashcard } from '../../domain/pitfall'
import { pitfallPart1 } from './part1'
import { pitfallPart2 } from './part2'
import { pitfallPart3 } from './part3'

export const pitfalls: PitfallPair[] = [...pitfallPart1, ...pitfallPart2, ...pitfallPart3]

export function getPitfall(id: string): PitfallPair | undefined {
  return pitfalls.find((p) => p.id === id)
}

// 由易错点生成翻转记忆卡片：每组 1 张总结卡 + N 张检测卡
export function buildFlashcards(): Flashcard[] {
  const cards: Flashcard[] = []
  for (const p of pitfalls) {
    cards.push({
      id: p.id + '-summary',
      pairId: p.id,
      front: '「' + p.title + '」的核心区别与记忆口诀？',
      back: p.mnemonic + '\n\n' + p.left.name + '：' + p.left.concept + '\n' + p.right.name + '：' + p.right.concept,
    })
    p.quiz.forEach((q, i) => {
      cards.push({
        id: p.id + '-q' + i,
        pairId: p.id,
        front: q.stem + (q.code ? '\n\n' + q.code : ''),
        back: '答案：' + q.answer + '\n\n' + q.explanation,
      })
    })
  }
  return cards
}
