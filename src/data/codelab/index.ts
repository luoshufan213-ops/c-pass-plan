import type { CodeLabDemo } from '../../domain/codelab'
import { ch2Demos } from './ch2'
import { ch3Demos } from './ch3'
import { ch4Demos } from './ch4'
import { ch5Demos } from './ch5'
import { ch6Demos } from './ch6'
import { ch7Demos } from './ch7'
import { ch8Demos } from './ch8'
import { ch9Demos } from './ch9'
import { ch10Demos } from './ch10'
import { extraDemos } from './extra'
import { extra2Demos } from './extra2'

export const demos: CodeLabDemo[] = [
  ...ch2Demos,
  ...ch3Demos,
  ...ch4Demos,
  ...ch5Demos,
  ...ch6Demos,
  ...ch7Demos,
  ...ch8Demos,
  ...ch9Demos,
  ...ch10Demos,
  ...extraDemos,
  ...extra2Demos,
]

export const codelabChapters = [2, 3, 4, 5, 6, 7, 8, 9, 10]

export function demosByChapter(ch: number): CodeLabDemo[] {
  return demos.filter((d) => d.chapter === ch)
}
