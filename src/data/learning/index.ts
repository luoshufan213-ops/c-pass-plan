import type { LearningContent } from '../../domain/learning'
import { ch2a } from './ch2a'
import { ch2b } from './ch2b'
import { ch3a } from './ch3a'
import { ch3b } from './ch3b'
import { ch4a } from './ch4a'
import { ch4b } from './ch4b'
import { ch5a } from './ch5a'
import { ch5b } from './ch5b'
import { ch6a } from './ch6a'
import { ch6b } from './ch6b'
import { ch7a } from './ch7a'
import { ch7b } from './ch7b'
import { ch8a } from './ch8a'
import { ch8b } from './ch8b'
import { ch9a } from './ch9a'
import { ch9b } from './ch9b'
import { ch10a } from './ch10a'
import { ch10b } from './ch10b'

// 第2-10章全部学习内容汇总（共 173 个知识点）
const all: LearningContent[] = [...ch2a, ...ch2b, ...ch3a, ...ch3b, ...ch4a, ...ch4b, ...ch5a, ...ch5b, ...ch6a, ...ch6b, ...ch7a, ...ch7b, ...ch8a, ...ch8b, ...ch9a, ...ch9b, ...ch10a, ...ch10b]

const map: Record<string, LearningContent> = {}
for (const c of all) map[c.kpId] = c

export function getLearningContent(kpId: string): LearningContent | undefined {
  return map[kpId]
}

export function hasLearningContent(kpId: string): boolean {
  return kpId in map
}

export const learningContentCount = all.length
