import { useState } from 'react'
import type { RendererProps } from './rendererTypes'
import { gradeCorrection, deriveHints } from '../../lib/training'
import { runC } from '../../lib/runC'
import { CodeEditor, DiffView, AnalysisPanel } from './components'

export function CorrectionAnswer({ q, answer, revealed, onAnswer, onSubmit, hasAnswer, canSubmit, onHintUsed }: RendererProps) {
  const [hintLevel, setHintLevel] = useState(0)
  const [runResult, setRunResult] = useState<{ stdin: string; output: string; ok: boolean; expected?: string } | null>(null)
  const [running, setRunning] = useState(false)
  const code = typeof answer === 'string' && answer ? answer : (q.code ?? '')
  const hints = deriveHints(q)
  const result = revealed ? gradeCorrection(q, code) : null

  const handleRun = async () => {
    setRunning(true)
    const tc = q.testCases && q.testCases.length > 0 ? q.testCases[0] : null
    const stdin = tc?.stdin ?? ''
    const r = await runC(code, stdin)
    setRunResult({ stdin, output: r.output, ok: r.ok, expected: tc?.expected })
    setRunning(false)
  }

  return (
    <div>
      <div className="mb-2 text-sm text-slate-500">程序中有 2 处错误，请直接在编辑器中定位并修改：</div>
      <CodeEditor value={code} onChange={(v) => onAnswer(v)} readOnly={revealed} />

      {!revealed && canSubmit && (
        <div className="mt-3 space-y-2">
          <div className="flex items-center gap-2">
            <button type="button" onClick={() => { setHintLevel((h) => Math.min(3, h + 1)); onHintUsed?.() }}
              className="rounded-lg border border-amber-300 bg-amber-50 px-4 py-1.5 text-sm text-amber-700 hover:bg-amber-100 dark:border-amber-500/40 dark:bg-amber-500/10 dark:text-amber-300">
              显示提示（已显示 {hintLevel}/3 级）
            </button>
          </div>
          {hintLevel >= 1 && <div className="rounded-md bg-slate-100 p-3 text-sm text-slate-700 dark:bg-slate-800 dark:text-slate-200"><span className="font-medium">提示1（错误类型）：</span>{hints[0]}</div>}
          {hintLevel >= 2 && <div className="rounded-md bg-slate-100 p-3 text-sm text-slate-700 dark:bg-slate-800 dark:text-slate-200"><span className="font-medium">提示2（所在区域）：</span>{hints[1]}</div>}
          {hintLevel >= 3 && <div className="rounded-md bg-slate-100 p-3 text-sm text-slate-700 dark:bg-slate-800 dark:text-slate-200"><span className="font-medium">提示3（修改思路）：</span>{hints[2]}</div>}
        </div>
      )}

      {!revealed && canSubmit && (
        <div className="mt-4 flex gap-2">
          <button type="button" onClick={onSubmit} disabled={!hasAnswer}
            className="rounded-lg bg-primary-600 px-6 py-2 text-sm font-medium text-white transition-colors hover:bg-primary-700 disabled:cursor-not-allowed disabled:opacity-40">
            提交答案
          </button>
          <button type="button" onClick={handleRun} disabled={running}
            className="rounded-lg border border-slate-300 px-4 py-2 text-sm text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800">
            {running ? '运行中…' : '试运行验证'}
          </button>
        </div>
      )}

      {runResult && (
        <div className="mt-3 rounded-md bg-slate-900 p-3 font-mono text-xs text-slate-200">
          <div className="text-slate-500">输入：{runResult.stdin === '' ? '(空)' : runResult.stdin}</div>
          <div className="mt-1 whitespace-pre-wrap">{runResult.output || '(无输出)'}</div>
          {runResult.expected !== undefined && (
            <div className="mt-1 text-emerald-400">期望输出：{runResult.expected}</div>
          )}
        </div>
      )}

      {revealed && result && (
        <div className="mt-4 space-y-3">
          <div className={'rounded-lg px-4 py-2 text-sm font-medium ' + (result.allFixed ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300' : 'bg-red-100 text-red-700 dark:bg-red-500/20 dark:text-red-300')}>
            {result.allFixed ? '两处错误均已改正' : '仍有错误未改正'}
          </div>
          {result.perError.map((e, i) => (
            <div key={i} className={'flex items-center gap-2 rounded-lg border px-3 py-2 text-sm ' +
              (e.fixed ? 'border-emerald-300 bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300' : 'border-red-300 bg-red-50 text-red-700 dark:bg-red-500/10 dark:text-red-300')}>
              <span>{e.fixed ? '✓' : '✗'}</span>
              <span>错误 {i + 1}：{e.fixed ? '已改正' : '未改正'}（应把「{e.wrong}」改为「{e.correct}」）</span>
            </div>
          ))}
          <div>
            <div className="mb-1 text-sm font-semibold text-slate-600 dark:text-slate-300">修改前后差异对比：</div>
            <DiffView diff={result.diff} />
          </div>
          <AnalysisPanel q={q} />
        </div>
      )}
    </div>
  )
}
