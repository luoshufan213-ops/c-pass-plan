import { useEffect, useMemo, useState } from 'react'
import { demos, demosByChapter, codelabChapters } from '../../data/codelab'
import type { CodeLabDemo, VarState } from '../../domain/codelab'
import { ArbitraryCode } from './ArbitraryCode'
import { PageHeader } from '../../components/PageHeader'
import { Badge } from '../../components/Badge'

type Mode = 'demo' | 'code'

export function CodeLabPage() {
  const [mode, setMode] = useState<Mode>('demo')
  const [chapter, setChapter] = useState(2)
  const [demoId, setDemoId] = useState<string | null>(null)
  const demo = demos.find((d) => d.id === demoId) ?? null

  return (
    <div>
      <PageHeader
        title="代码实验室"
        description="可视化演示 C 代码执行过程：高亮当前行、变量变化、条件结果与输出"
        action={
          <div className="flex rounded-lg border border-slate-200 p-0.5 dark:border-slate-700">
            <button
              onClick={() => setMode('demo')}
              className={'rounded-md px-3 py-1.5 text-xs font-medium ' + (mode === 'demo' ? 'bg-primary-600 text-white' : 'text-slate-500')}
            >
              教学演示
            </button>
            <button
              onClick={() => setMode('code')}
              className={'rounded-md px-3 py-1.5 text-xs font-medium ' + (mode === 'code' ? 'bg-primary-600 text-white' : 'text-slate-500')}
            >
              任意代码（真实编译）
            </button>
          </div>
        }
      />

      {mode === 'code' ? (
        <ArbitraryCode />
      ) : demo ? (
        <DemoRunner key={demo.id} demo={demo} onBack={() => setDemoId(null)} />
      ) : (
        <div>
          <div className="mb-4 flex flex-wrap gap-2">
            {codelabChapters.map((ch) => (
              <button
                key={ch}
                onClick={() => setChapter(ch)}
                className={
                  'rounded-full px-4 py-1.5 text-sm font-medium ' +
                  (chapter === ch ? 'bg-primary-600 text-white' : 'bg-white text-slate-600 hover:bg-slate-100 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800')
                }
              >
                第{ch}章
              </button>
            ))}
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {demosByChapter(chapter).map((d) => (
              <button
                key={d.id}
                onClick={() => setDemoId(d.id)}
                className="rounded-xl border border-slate-200 bg-white p-4 text-left transition-colors hover:border-primary-300 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-primary-500/40"
              >
                <div className="text-sm font-semibold text-slate-800 dark:text-slate-100">{d.title}</div>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{d.description}</p>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

function DemoRunner({ demo, onBack }: { demo: CodeLabDemo; onBack: () => void }) {
  const [values, setValues] = useState<Record<string, string>>(() =>
    Object.fromEntries(demo.editable.map((e) => [e.name, e.default])),
  )
  const [stepIndex, setStepIndex] = useState(-1)
  const [playing, setPlaying] = useState(false)
  const [prediction, setPrediction] = useState('')

  const trace = useMemo(() => demo.run(values), [demo, values])

  useEffect(() => {
    setStepIndex(-1)
    setPlaying(false)
    setPrediction('')
  }, [demo.id, values])

  const steps = trace.steps
  const done = stepIndex >= steps.length
  const currentStep = stepIndex >= 0 && stepIndex < steps.length ? steps[stepIndex] : undefined
  const currentVars = stepIndex < 0 ? trace.initialVars : currentStep?.vars ?? steps[steps.length - 1]?.vars ?? trace.initialVars
  const currentLine = currentStep?.line ?? 0

  let output = ''
  const last = Math.min(stepIndex, steps.length - 1)
  for (let i = 0; i <= last; i++) if (steps[i].outputDelta) output += steps[i].outputDelta

  useEffect(() => {
    if (!playing) return
    if (stepIndex >= steps.length) {
      setPlaying(false)
      return
    }
    const timer = setInterval(() => {
      setStepIndex((i) => {
        if (i >= steps.length) {
          setPlaying(false)
          return i
        }
        return i + 1
      })
    }, 800)
    return () => clearInterval(timer)
  }, [playing, steps.length])

  function step() {
    setStepIndex((i) => Math.min(steps.length, i + 1))
  }
  function back() {
    setStepIndex((i) => Math.max(-1, i - 1))
  }

  const predictionCorrect = prediction.trim().replace(/\s+/g, ' ') === demo.prediction.answer.trim().replace(/\s+/g, ' ')

  return (
    <div>
      <div className="mb-3 flex items-center justify-between">
        <button onClick={onBack} className="text-sm text-slate-500 hover:text-slate-700 dark:hover:text-slate-300">
          ← 返回演示列表
        </button>
        <div className="text-sm font-semibold">
          第{demo.chapter}章 · {demo.title}
        </div>
      </div>

      {demo.editable.length > 0 && (
        <div className="mb-3 flex flex-wrap gap-3 rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-900">
          <span className="self-center text-xs font-medium text-slate-500">初始数据：</span>
          {demo.editable.map((e) => (
            <label key={e.name} className="flex items-center gap-1.5 text-sm">
              <span className="text-slate-500">{e.label}</span>
              {e.type === 'select' ? (
                <select
                  value={values[e.name]}
                  onChange={(ev) => setValues({ ...values, [e.name]: ev.target.value })}
                  className="rounded border border-slate-200 bg-white px-2 py-1 text-sm dark:border-slate-700 dark:bg-slate-900"
                >
                  {(e.options ?? []).map((o) => (
                    <option key={o} value={o}>{o}</option>
                  ))}
                </select>
              ) : (
                <input
                  value={values[e.name]}
                  onChange={(ev) => setValues({ ...values, [e.name]: ev.target.value })}
                  type={e.type === 'int' || e.type === 'float' ? 'number' : 'text'}
                  min={e.min}
                  max={e.max}
                  className="w-20 rounded border border-slate-200 bg-white px-2 py-1 font-mono text-sm dark:border-slate-700 dark:bg-slate-900"
                />
              )}
            </label>
          ))}
        </div>
      )}

      <div className="mb-3 rounded-lg border border-primary-200 bg-primary-50/50 p-3 dark:border-primary-500/30 dark:bg-primary-500/5">
        <div className="text-xs font-semibold text-primary-700 dark:text-primary-300">执行前预测</div>
        <p className="mt-1 text-sm text-slate-700 dark:text-slate-200">{demo.prediction.prompt}</p>
        <div className="mt-2 flex gap-2">
          <input
            value={prediction}
            onChange={(e) => setPrediction(e.target.value)}
            placeholder="写下你的预测…"
            className="flex-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm dark:border-slate-700 dark:bg-slate-900"
          />
          {done && (
            <span className={'self-center rounded-lg px-3 py-1.5 text-sm font-medium ' + (predictionCorrect ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700')}>
              {predictionCorrect ? '✓ 预测正确' : '✗ 实际：' + demo.prediction.answer}
            </span>
          )}
        </div>
      </div>

      <div className="mb-3 flex flex-wrap items-center gap-2">
        <button onClick={() => setStepIndex(steps.length)} className="rounded-lg bg-emerald-600 px-4 py-1.5 text-sm font-medium text-white hover:bg-emerald-700">开始运行</button>
        <button onClick={step} disabled={done} className="rounded-lg bg-primary-600 px-4 py-1.5 text-sm font-medium text-white hover:bg-primary-700 disabled:opacity-40">单步执行</button>
        <button onClick={back} disabled={stepIndex < 0} className="rounded-lg border border-slate-200 px-4 py-1.5 text-sm text-slate-600 hover:bg-slate-50 disabled:opacity-40 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800">上一步</button>
        <button onClick={() => setPlaying((p) => !p)} disabled={done} className="rounded-lg border border-slate-200 px-4 py-1.5 text-sm text-slate-600 hover:bg-slate-50 disabled:opacity-40 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800">
          {playing ? '暂停' : '自动播放'}
        </button>
        <button onClick={() => setStepIndex(-1)} className="rounded-lg border border-slate-200 px-4 py-1.5 text-sm text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800">重置</button>
        <span className="ml-auto text-xs text-slate-400">步骤 {Math.max(0, stepIndex)} / {steps.length}</span>
      </div>

      <div className="grid gap-3 lg:grid-cols-2">
        <CodePanel code={demo.code} line={currentLine} />
        <VarPanel vars={currentVars} />
        <VizPanel vars={currentVars} />
        <OutputPanel output={output} note={currentStep?.note} condition={currentStep?.condition} warning={currentStep?.warning} />
      </div>
    </div>
  )
}

function CodePanel({ code, line }: { code: string[]; line: number }) {
  return (
    <div className="rounded-lg border border-slate-700 bg-slate-900">
      <div className="border-b border-slate-700 px-3 py-1.5 text-xs text-slate-400">代码</div>
      <pre className="overflow-x-auto p-3 text-sm leading-6">
        {code.map((ln, i) => {
          const num = i + 1
          const active = num === line
          return (
            <div key={i} className={'flex ' + (active ? 'rounded bg-primary-500/20' : '')}>
              <span className="w-8 shrink-0 select-none text-right text-slate-500">{num}</span>
              <span className={'ml-3 whitespace-pre font-mono ' + (active ? 'text-amber-300' : 'text-slate-200')}>{ln}</span>
            </div>
          )
        })}
      </pre>
    </div>
  )
}

function VarPanel({ vars }: { vars: VarState[] }) {
  return (
    <div className="rounded-lg border border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-900">
      <div className="border-b border-slate-200 px-3 py-1.5 text-xs text-slate-400 dark:border-slate-700">变量监视</div>
      <div className="p-2">
        {vars.length === 0 && <p className="p-2 text-sm text-slate-400">无变量</p>}
        {vars.map((v) => (
          <div key={v.name} className={'flex items-center gap-2 rounded px-2 py-1 font-mono text-sm ' + (v.changed ? 'bg-amber-50 dark:bg-amber-500/10' : '')}>
            <span className="text-slate-500">{v.name}</span>
            <span className="flex-1 text-right font-semibold text-slate-800 dark:text-slate-100">{v.value}</span>
            {v.kind === 'pointer' && <Badge tone="sky">指针</Badge>}
            {v.kind === 'array' && <Badge tone="indigo">数组</Badge>}
            {v.kind === 'struct' && <Badge tone="emerald">结构体</Badge>}
          </div>
        ))}
      </div>
    </div>
  )
}

function VizPanel({ vars }: { vars: VarState[] }) {
  return (
    <div className="rounded-lg border border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-900">
      <div className="border-b border-slate-200 px-3 py-1.5 text-xs text-slate-400 dark:border-slate-700">可视化演示</div>
      <div className="space-y-3 p-3">
        {vars.filter((v) => v.kind === 'array' || v.kind === 'string').map((v) => (
          <div key={v.name}>
            <div className="mb-1 text-xs text-slate-500">{v.name}（{v.kind === 'array' ? '数组' : '字符串'}）</div>
            <div className="flex flex-wrap gap-1">
              {(v.elements ?? []).map((el, i) => (
                <div key={i} className="flex flex-col items-center">
                  <div className={'flex h-9 min-w-9 items-center justify-center rounded border px-2 font-mono text-sm ' + (v.target === String(i) ? 'border-primary-400 bg-primary-50 text-primary-700 dark:bg-primary-500/10' : 'border-slate-200 text-slate-700 dark:border-slate-600 dark:text-slate-200')}>
                    {el}
                  </div>
                  <span className="text-[10px] text-slate-400">[{i}]</span>
                </div>
              ))}
            </div>
          </div>
        ))}
        {vars.filter((v) => v.kind === 'pointer').map((v) => (
          <div key={v.name} className="flex items-center gap-2 text-sm">
            <span className="rounded bg-slate-100 px-2 py-1 font-mono text-slate-600 dark:bg-slate-800 dark:text-slate-300">{v.name}</span>
            <span className="text-slate-400">──▶</span>
            <span className="rounded bg-slate-100 px-2 py-1 font-mono text-slate-600 dark:bg-slate-800 dark:text-slate-300">{v.target ?? v.value}</span>
          </div>
        ))}
        {vars.filter((v) => v.kind === 'scalar' && v.address).map((v) => (
          <div key={v.name} className="flex items-center gap-2 text-xs font-mono">
            <span className="rounded bg-slate-100 px-2 py-1 text-slate-500 dark:bg-slate-800">{v.address}</span>
            <span>→</span>
            <span className="rounded border border-slate-200 px-2 py-1 text-slate-700 dark:border-slate-600 dark:text-slate-200">{v.name} = {v.value}</span>
          </div>
        ))}
        {vars.every((v) => v.kind !== 'array' && v.kind !== 'string' && v.kind !== 'pointer' && !v.address) && (
          <p className="text-sm text-slate-400">本演示的变量以标量为主，可视化侧重变量监视区。</p>
        )}
      </div>
    </div>
  )
}

function OutputPanel({ output, note, condition, warning }: { output: string; note?: string; condition?: string; warning?: string }) {
  return (
    <div className="rounded-lg border border-slate-700 bg-slate-900">
      <div className="border-b border-slate-700 px-3 py-1.5 text-xs text-slate-400">输出</div>
      <div className="min-h-[80px] whitespace-pre-wrap p-3 font-mono text-sm text-emerald-300">
        {output || <span className="text-slate-500">（暂无输出）</span>}
      </div>
      {condition && (
        <div className="border-t border-slate-700 px-3 py-1.5 text-xs text-sky-300">条件：{condition}</div>
      )}
      {note && (
        <div className="border-t border-slate-700 px-3 py-1.5 text-xs text-slate-300">说明：{note}</div>
      )}
      {warning && (
        <div className="border-t border-slate-700 bg-rose-900/30 px-3 py-1.5 text-xs text-rose-300">⚠ {warning}</div>
      )}
    </div>
  )
}
