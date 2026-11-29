import { useState } from 'react'
import type { RendererProps } from './rendererTypes'
import { gradeReading } from '../../lib/training'
import { LineNumberedCode, AnalysisPanel } from './components'

export function ReadingAnswer({ q, answer, revealed, onAnswer, onSubmit, hasAnswer, canSubmit }: RendererProps) {
  const [showDraft, setShowDraft] = useState(false)
  const [draft, setDraft] = useState('')
  const [vars, setVars] = useState<{ name: string; value: string }[]>([])
  const result = typeof answer === 'string' ? answer : ''
  const correct = revealed ? gradeReading(q, result) : null

  return (
    <div>
      <div className="mb-2 text-sm text-slate-500">阅读以下程序，在下方填写运行结果：</div>
      <LineNumberedCode code={q.code ?? ''} />

      <button type="button" onClick={() => setShowDraft((s) => !s)}
        className="mt-3 text-sm text-primary-600 hover:underline dark:text-primary-400">
        {showDraft ? '收起' : '展开'}草稿区与变量推演表
      </button>

      {showDraft && (
        <div className="mt-2 grid gap-3 sm:grid-cols-2">
          <div>
            <div className="mb-1 text-xs font-medium text-slate-500">草稿区</div>
            <textarea value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="在此打草稿…"
              className="h-28 w-full resize-none rounded-lg border border-slate-300 bg-white p-2 font-mono text-xs text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200" />
          </div>
          <div>
            <div className="mb-1 text-xs font-medium text-slate-500">变量推演表</div>
            <div className="space-y-1">
              {vars.map((v, i) => (
                <div key={i} className="flex gap-1">
                  <input value={v.name} onChange={(e) => { const n = [...vars]; n[i] = { ...v, name: e.target.value }; setVars(n) }}
                    className="w-24 rounded border border-slate-300 px-2 py-1 font-mono text-xs dark:border-slate-700 dark:bg-slate-900" placeholder="变量" />
                  <input value={v.value} onChange={(e) => { const n = [...vars]; n[i] = { ...v, value: e.target.value }; setVars(n) }}
                    className="flex-1 rounded border border-slate-300 px-2 py-1 font-mono text-xs dark:border-slate-700 dark:bg-slate-900" placeholder="值" />
                </div>
              ))}
              <button type="button" onClick={() => setVars((v) => [...v, { name: '', value: '' }])}
                className="text-xs text-primary-600 hover:underline dark:text-primary-400">+ 添加一行</button>
            </div>
          </div>
        </div>
      )}

      <div className="mt-3">
        <div className="mb-1 text-sm font-medium text-slate-600 dark:text-slate-300">运行结果：</div>
        <textarea value={result} onChange={(e) => onAnswer(e.target.value)} disabled={revealed} placeholder="输入程序运行结果…"
          className="h-20 w-full resize-none rounded-lg border border-slate-300 bg-white p-2 font-mono text-sm text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200" />
      </div>

      {!revealed && canSubmit && (
        <button type="button" onClick={onSubmit} disabled={!hasAnswer}
          className="mt-3 rounded-lg bg-primary-600 px-6 py-2 text-sm font-medium text-white transition-colors hover:bg-primary-700 disabled:cursor-not-allowed disabled:opacity-40">
          提交答案
        </button>
      )}

      {revealed && (
        <div className="mt-4 space-y-3">
          <div className={'rounded-lg px-4 py-2 text-sm font-medium ' + (correct ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300' : 'bg-red-100 text-red-700 dark:bg-red-500/20 dark:text-red-300')}>
            {correct ? '回答正确' : '回答错误，正确结果是：'} {!correct && <span className="font-mono">{q.answer}</span>}
          </div>
          {q.traceSteps && q.traceSteps.length > 0 && (
            <div className="overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-700">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-slate-100 text-left text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                    <th className="px-3 py-2 font-medium">步骤</th>
                    <th className="px-3 py-2 font-medium">变量变化</th>
                    <th className="px-3 py-2 font-medium">说明</th>
                  </tr>
                </thead>
                <tbody>
                  {q.traceSteps.map((s, i) => (
                    <tr key={i} className="border-t border-slate-200 dark:border-slate-700">
                      <td className="px-3 py-2 font-mono text-slate-500">{s.line}</td>
                      <td className="px-3 py-2 font-mono text-slate-700 dark:text-slate-200">{Object.entries(s.vars).map(([k, v]) => k + '=' + v).join('  ')}</td>
                      <td className="px-3 py-2 text-slate-600 dark:text-slate-300">{s.note ?? ''}{s.output ? ' 输出：' + s.output : ''}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          <AnalysisPanel q={q} />
        </div>
      )}
    </div>
  )
}
