import { useState } from 'react'
import type { DemoSpec, VarState } from '../../../domain/learning'

export function DemoRenderer({ demo }: { demo: DemoSpec }) {
  if (demo.kind === 'steps') return <StepsDemo demo={demo} />
  return <SliderDemo demo={demo} />
}

function VarChip({ v }: { v: VarState }) {
  return (
    <div
      className={
        'rounded-md border px-2.5 py-1 font-mono text-sm ' +
        (v.highlight
          ? 'border-primary-400 bg-primary-50 text-primary-700 dark:bg-primary-500/10 dark:text-primary-300'
          : 'border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200')
      }
    >
      <span className="text-slate-400">{v.name}</span>
      <span className="ml-1.5 font-semibold">{v.value}</span>
    </div>
  )
}

function StepsDemo({ demo }: { demo: Extract<DemoSpec, { kind: 'steps' }> }) {
  const [step, setStep] = useState(-1)
  const finished = step >= demo.steps.length
  const active = step >= 0 && step < demo.steps.length ? demo.steps[step] : null
  const lastVars = demo.steps.length > 0 ? demo.steps[demo.steps.length - 1].vars : demo.initialVars
  const vars = active ? active.vars : finished ? lastVars : demo.initialVars
  const codeLine = active ? active.code : finished ? '// 执行结束' : '// 点击「下一步」逐行执行'

  return (
    <div className="rounded-lg border border-slate-200 p-4 dark:border-slate-700">
      <div className="flex items-center justify-between gap-2">
        <span className="text-sm font-medium text-slate-700 dark:text-slate-200">{demo.title}</span>
        <div className="flex gap-2">
          <button
            onClick={() => setStep(-1)}
            disabled={step < 0}
            className="rounded-md border border-slate-200 px-2.5 py-1 text-xs text-slate-500 hover:bg-slate-50 disabled:opacity-40 dark:border-slate-700 dark:hover:bg-slate-800"
          >
            重置
          </button>
          <button
            onClick={() => setStep((s) => s + 1)}
            disabled={finished}
            className="rounded-md bg-primary-600 px-3 py-1 text-xs font-medium text-white hover:bg-primary-700 disabled:opacity-40"
          >
            {finished ? '已完成' : '下一步'}
          </button>
        </div>
      </div>

      <div className="mt-3 rounded-md bg-slate-900 px-3 py-2.5 font-mono text-sm text-slate-100">
        {codeLine}
      </div>

      {active?.note && <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">{active.note}</p>}
      {finished && <p className="mt-2 text-sm font-medium text-emerald-600">✓ 执行完成</p>}

      <div className="mt-3 flex flex-wrap gap-2">
        {vars.map((v) => (
          <VarChip key={v.name} v={v} />
        ))}
      </div>
    </div>
  )
}

function SliderDemo({ demo }: { demo: Extract<DemoSpec, { kind: 'slider' }> }) {
  const [n, setN] = useState(demo.min)
  const pt = demo.points.find((p) => p.n === n)

  return (
    <div className="rounded-lg border border-slate-200 p-4 dark:border-slate-700">
      <div className="flex items-center justify-between gap-2">
        <span className="text-sm font-medium text-slate-700 dark:text-slate-200">{demo.title}</span>
        <span className="font-mono text-sm text-primary-600 dark:text-primary-300">
          {demo.varLabel} = {n}
        </span>
      </div>
      <input
        type="range"
        min={demo.min}
        max={demo.max}
        step={1}
        value={n}
        onChange={(e) => setN(Number(e.target.value))}
        className="mt-3 w-full accent-primary-600"
      />
      <div className="mt-3 rounded-md bg-slate-50 p-3 font-mono text-sm dark:bg-slate-800">
        {pt ? <span className="text-slate-700 dark:text-slate-200">结果：{pt.result}</span> : null}
      </div>
      {pt?.note && <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">{pt.note}</p>}
    </div>
  )
}
