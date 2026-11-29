import { useState } from 'react'
import { C_API_URL } from '../../lib/config'

interface RunResult {
  ok: boolean
  exitCode?: number
  signal?: string | null
  stdout?: string
  stderr?: string
  timedOut?: boolean
  compileError?: string
  runError?: string
}

const DEFAULT_CODE = '#include <stdio.h>\nint main() {\n    int a, b;\n    printf("请输入两个整数：");\n    scanf("%d %d", &a, &b);\n    printf("和 = %d\\n", a + b);\n    return 0;\n}\n'

export function ArbitraryCode() {
  const [code, setCode] = useState(DEFAULT_CODE)
  const [stdin, setStdin] = useState('3 7')
  const [result, setResult] = useState<RunResult | null>(null)
  const [running, setRunning] = useState(false)
  const [note, setNote] = useState('')

  async function run() {
    setRunning(true)
    setResult(null)
    setNote('')
    try {
      const res = await fetch(C_API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code, stdin, timeoutMs: 3000 }),
      })
      const data = (await res.json()) as RunResult
      setResult(data)
      if (data.timedOut) setNote('程序运行超时（可能是死循环）。')
      else if (!data.ok) setNote('编译失败，请检查代码。')
      else if (data.exitCode !== 0) setNote('程序异常退出（退出码 ' + data.exitCode + '，可能是段错误/越界等未定义行为）。')
    } catch (e) {
      setNote('无法连接 C 编译后端，请稍后重试。' + (e as Error).message)
    } finally {
      setRunning(false)
    }
  }

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <div>
        <div className="mb-2 flex items-center justify-between">
          <span className="text-sm font-semibold">C 代码（真实编译执行）</span>
          <span className="text-xs text-slate-400">TCC 编译器 · 非 JS 模拟</span>
        </div>
        <textarea
          value={code}
          onChange={(e) => setCode(e.target.value)}
          spellCheck={false}
          className="h-72 w-full resize-none rounded-lg border border-slate-700 bg-slate-900 p-3 font-mono text-sm text-slate-100"
        />
        <label className="mt-3 block text-xs text-slate-500">程序输入（stdin，可选）</label>
        <input
          value={stdin}
          onChange={(e) => setStdin(e.target.value)}
          className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 font-mono text-sm dark:border-slate-700 dark:bg-slate-900"
        />
        <button
          onClick={run}
          disabled={running}
          className="mt-3 rounded-lg bg-primary-600 px-5 py-2 text-sm font-medium text-white hover:bg-primary-700 disabled:opacity-40"
        >
          {running ? '编译运行中…' : '编译并运行'}
        </button>
      </div>

      <div>
        <div className="mb-2 text-sm font-semibold">运行结果</div>
        <div className="min-h-[288px] whitespace-pre-wrap rounded-lg border border-slate-700 bg-slate-900 p-3 font-mono text-sm text-slate-100">
          {result ? (
            <>
              {result.compileError && <div className="text-rose-400">{result.compileError}</div>}
              {result.runError && <div className="text-rose-400">{result.runError}</div>}
              {result.stdout && <div className="text-emerald-300">{result.stdout}</div>}
              {result.stderr && <div className="text-amber-300">{result.stderr}</div>}
              {result.timedOut && <div className="text-rose-400">[超时]</div>}
              {result.ok && !result.compileError && !result.runError && !result.timedOut && result.exitCode === 0 && (
                <div className="text-slate-500">—— 程序正常结束（退出码 0）——</div>
              )}
            </>
          ) : (
            <div className="text-slate-500">点击「编译并运行」查看真实输出。</div>
          )}
        </div>
        {note && <p className="mt-2 text-xs text-amber-600 dark:text-amber-400">{note}</p>}
        <p className="mt-3 text-xs leading-relaxed text-slate-400">
          说明：任意代码由 TCC 真实编译执行，输出为程序真实结果。未定义行为、数组越界、无效指针可能导致程序崩溃或输出不确定，这里如实显示编译/运行结果，不伪造固定答案。
        </p>
      </div>
    </div>
  )
}
