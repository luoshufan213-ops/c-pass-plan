import { C_API_URL } from './config'

export interface RunResult {
  ok: boolean
  output: string
  timedOut?: boolean
}

export async function runC(code: string, stdin = ''): Promise<RunResult> {
  try {
    const res = await fetch(C_API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ code, stdin, timeoutMs: 3000 }),
    })
    const data = await res.json()
    if (!data.ok) {
      return { ok: false, output: data.compileError || data.runError || '运行失败' }
    }
    if (data.timedOut) {
      return { ok: false, output: (data.stdout ?? '') + '\n[超时]', timedOut: true }
    }
    const out = (data.stdout ?? '') + (data.stderr ? '\n[stderr] ' + data.stderr : '')
    return { ok: true, output: out }
  } catch {
    return { ok: false, output: '无法连接编译后端，请稍后重试。' }
  }
}
