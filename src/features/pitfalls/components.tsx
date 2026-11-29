import { useState } from 'react'
import type { PitfallPair, PitfallQuiz, PitfallExperiment, Flashcard, ReviewRecord } from '../../domain/pitfall'
import { runC } from '../../lib/runC'
import { CodeBlock } from '../../components/CodeBlock'
import { Badge } from '../../components/Badge'

// ---------- 交互实验 ----------
export function ExperimentPanel({ exp }: { exp: PitfallExperiment }) {
  const [running, setRunning] = useState(false)
  const [result, setResult] = useState<{ a: string; b: string } | null>(null)

  const run = async () => {
    setRunning(true)
    const [ra, rb] = await Promise.all([runC(exp.codeA), runC(exp.codeB)])
    setResult({ a: ra.output, b: rb.output })
    setRunning(false)
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <div className="text-sm font-semibold text-slate-700 dark:text-slate-200">相似代码 · 不同结果（交互实验）</div>
        <button type="button" onClick={run} disabled={running}
          className="rounded-lg bg-primary-600 px-4 py-1.5 text-sm font-medium text-white hover:bg-primary-700 disabled:opacity-40">
          {running ? '运行中…' : '运行实验'}
        </button>
      </div>
      <div className="grid gap-3 md:grid-cols-2">
        <div>
          <div className="mb-1 text-xs font-medium text-slate-500">代码 A</div>
          <CodeBlock code={exp.codeA} />
          {result && <div className="mt-1 rounded-md bg-slate-900 p-2 font-mono text-xs text-emerald-300">输出：{result.a || '(无)'}</div>}
        </div>
        <div>
          <div className="mb-1 text-xs font-medium text-slate-500">代码 B</div>
          <CodeBlock code={exp.codeB} />
          {result && <div className="mt-1 rounded-md bg-slate-900 p-2 font-mono text-xs text-emerald-300">输出：{result.b || '(无)'}</div>}
        </div>
      </div>
      {exp.explanation && <p className="text-sm text-slate-600 dark:text-slate-300">{exp.explanation}</p>}
    </div>
  )
}

// ---------- 检测题 ----------
function QuizItem({ quiz, index }: { quiz: PitfallQuiz; index: number }) {
  const [selected, setSelected] = useState<string | null>(null)
  const revealed = selected !== null
  const correct = revealed && selected === quiz.answer

  return (
    <div className="rounded-lg border border-slate-200 p-3 dark:border-slate-700">
      <div className="text-sm font-medium text-slate-700 dark:text-slate-200">
        第 {index + 1} 题（{quiz.type === 'choice' ? '选择' : '判断'}）：{quiz.stem}
      </div>
      {quiz.code && <CodeBlock code={quiz.code} />}
      {quiz.type === 'choice' ? (
        <div className="mt-2 flex flex-wrap gap-2">
          {(quiz.options ?? []).map((o, i) => {
            const letter = String.fromCharCode(65 + i)
            const isSel = selected === letter
            let cls = 'border-slate-300 bg-white text-slate-700 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200'
            if (revealed && letter === quiz.answer) cls = 'border-emerald-500 bg-emerald-50 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300'
            else if (revealed && isSel) cls = 'border-red-500 bg-red-50 text-red-700 dark:bg-red-500/20 dark:text-red-300'
            else if (isSel) cls = 'border-primary-500 bg-primary-50 text-primary-700 dark:bg-primary-500/20'
            return (
              <button key={i} type="button" disabled={revealed} onClick={() => setSelected(letter)}
                className={'rounded-lg border px-3 py-1.5 text-sm transition-colors ' + cls}>
                {letter}. {o}
              </button>
            )
          })}
        </div>
      ) : (
        <div className="mt-2 flex gap-2">
          {(['√', '×'] as const).map((v) => {
            const isSel = selected === v
            let cls = 'border-slate-300 bg-white text-slate-700 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200'
            if (revealed && v === quiz.answer) cls = 'border-emerald-500 bg-emerald-50 text-emerald-700 dark:bg-emerald-500/20'
            else if (revealed && isSel) cls = 'border-red-500 bg-red-50 text-red-700 dark:bg-red-500/20'
            else if (isSel) cls = 'border-primary-500 bg-primary-50 text-primary-700 dark:bg-primary-500/20'
            return (
              <button key={v} type="button" disabled={revealed} onClick={() => setSelected(v)}
                className={'rounded-lg border px-5 py-1.5 text-sm font-medium transition-colors ' + cls}>
                {v}
              </button>
            )
          })}
        </div>
      )}
      {revealed && (
        <div className={'mt-2 text-sm ' + (correct ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-600 dark:text-red-400')}>
          {correct ? '✓ 正确' : '✗ 错误，答案：' + quiz.answer}。{quiz.explanation}
        </div>
      )}
    </div>
  )
}

export function QuizPanel({ quiz }: { quiz: PitfallQuiz[] }) {
  return (
    <div className="space-y-2">
      <div className="text-sm font-semibold text-slate-700 dark:text-slate-200">检测题</div>
      {quiz.map((q, i) => <QuizItem key={i} quiz={q} index={i} />)}
    </div>
  )
}

// ---------- 对比卡片 ----------
export function PairCard({ pair }: { pair: PitfallPair }) {
  return (
    <div className="space-y-5 rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-lg font-bold text-slate-800 dark:text-slate-100">{pair.title}</span>
        {pair.chapterIds.map((c) => <Badge key={c} tone="rose">第{c}章</Badge>)}
      </div>

      {/* 左右对比 */}
      <div className="grid gap-3 md:grid-cols-2">
        <div className="rounded-lg border border-sky-200 bg-sky-50/50 p-4 dark:border-sky-500/30 dark:bg-sky-500/10">
          <div className="font-semibold text-sky-700 dark:text-sky-300">{pair.left.name}</div>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{pair.left.concept}</p>
          {pair.left.example && <CodeBlock code={pair.left.example} />}
        </div>
        <div className="rounded-lg border border-violet-200 bg-violet-50/50 p-4 dark:border-violet-500/30 dark:bg-violet-500/10">
          <div className="font-semibold text-violet-700 dark:text-violet-300">{pair.right.name}</div>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{pair.right.concept}</p>
          {pair.right.example && <CodeBlock code={pair.right.example} />}
        </div>
      </div>

      {/* 易错写法 */}
      <div className="rounded-lg border border-red-200 bg-red-50/50 p-4 dark:border-red-500/30 dark:bg-red-500/10">
        <div className="font-semibold text-red-700 dark:text-red-300">最容易出现的错误写法</div>
        {pair.commonMistake.code && <CodeBlock code={pair.commonMistake.code} />}
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{pair.commonMistake.desc}</p>
      </div>

      {/* 正确写法 */}
      <div className="rounded-lg border border-emerald-200 bg-emerald-50/50 p-4 dark:border-emerald-500/30 dark:bg-emerald-500/10">
        <div className="font-semibold text-emerald-700 dark:text-emerald-300">正确写法与底层原因</div>
        {pair.correct.code && <CodeBlock code={pair.correct.code} />}
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{pair.correct.reason}</p>
      </div>

      {/* 记忆口诀 */}
      <div className="rounded-lg bg-amber-50 p-4 dark:bg-amber-500/10">
        <div className="font-semibold text-amber-700 dark:text-amber-300">记忆口诀</div>
        <p className="mt-1 text-base font-medium text-amber-800 dark:text-amber-200">{pair.mnemonic}</p>
      </div>

      <ExperimentPanel exp={pair.experiment} />
      <QuizPanel quiz={pair.quiz} />
    </div>
  )
}

// ---------- 翻转记忆卡片 ----------
export function FlashcardDeck({ cards, onRate }: {
  cards: Flashcard[]
  records: Record<string, ReviewRecord>
  onRate: (id: string, status: ReviewRecord['status']) => void
}) {
  const [index, setIndex] = useState(0)
  const [flipped, setFlipped] = useState(false)
  const current = cards[index]

  if (!current) {
    return <div className="rounded-lg bg-slate-100 p-8 text-center text-sm text-slate-500 dark:bg-slate-800/60">暂无待复习的卡片，全部完成！</div>
  }

  const rate = (status: ReviewRecord['status']) => {
    onRate(current.id, status)
    setFlipped(false)
    setIndex((i) => Math.min(cards.length - 1, i + 1))
  }

  return (
    <div className="mx-auto max-w-xl">
      <div className="mb-3 text-center text-sm text-slate-500">第 {index + 1} / {cards.length} 张</div>

      {/* 卡片 */}
      <div
        onClick={() => !flipped && setFlipped(true)}
        className={'min-h-[220px] cursor-pointer select-none rounded-2xl border-2 p-6 transition-all ' +
          (flipped
            ? 'border-emerald-400 bg-emerald-50 dark:border-emerald-500/40 dark:bg-emerald-500/10'
            : 'border-primary-300 bg-white hover:border-primary-500 dark:border-primary-500/40 dark:bg-slate-900')}
      >
        {!flipped ? (
          <div className="flex h-full min-h-[180px] flex-col items-center justify-center">
            <div className="mb-3 text-xs text-slate-400">正面（先回忆，再翻面）</div>
            <div className="whitespace-pre-wrap text-center text-lg font-medium text-slate-800 dark:text-slate-100">{current.front}</div>
            <div className="mt-4 text-sm text-primary-600 dark:text-primary-400">点击卡片翻面查看答案</div>
          </div>
        ) : (
          <div className="flex h-full min-h-[180px] flex-col items-center justify-center">
            <div className="mb-3 text-xs text-slate-400">背面（答案与解析）</div>
            <div className="whitespace-pre-wrap text-center text-base text-slate-700 dark:text-slate-200">{current.back}</div>
          </div>
        )}
      </div>

      {/* 复习评级 */}
      {flipped && (
        <div className="mt-4 flex justify-center gap-3">
          <button type="button" onClick={() => rate('forgot')}
            className="rounded-lg border border-red-300 bg-red-50 px-5 py-2 text-sm font-medium text-red-700 hover:bg-red-100 dark:border-red-500/40 dark:bg-red-500/10 dark:text-red-300">
            忘记了
          </button>
          <button type="button" onClick={() => rate('fuzzy')}
            className="rounded-lg border border-amber-300 bg-amber-50 px-5 py-2 text-sm font-medium text-amber-700 hover:bg-amber-100 dark:border-amber-500/40 dark:bg-amber-500/10 dark:text-amber-300">
            模糊
          </button>
          <button type="button" onClick={() => rate('mastered')}
            className="rounded-lg border border-emerald-300 bg-emerald-50 px-5 py-2 text-sm font-medium text-emerald-700 hover:bg-emerald-100 dark:border-emerald-500/40 dark:bg-emerald-500/10 dark:text-emerald-300">
            熟练
          </button>
        </div>
      )}
    </div>
  )
}
