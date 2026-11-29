import { spawnSync } from 'node:child_process'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const TMP_DIR = os.tmpdir()
const MAX_OUTPUT = 65536

// 候选编译器：环境变量 C_COMPILER > 打包进 api/ 的静态 tcc（推荐）> 系统 tcc/cc/gcc/clang
const COMPILERS = [
  process.env.C_COMPILER,
  path.join(__dirname, 'tcc'),
  'tcc', 'cc', 'gcc', 'clang',
].filter(Boolean)

function readBody(req) {
  return new Promise((resolve, reject) => {
    let data = ''
    req.on('data', (c) => { data += c; if (data.length > 1_000_000) { req.destroy(); reject(new Error('payload too large')) } })
    req.on('end', () => resolve(data))
    req.on('error', reject)
  })
}

function runC(code, stdin, timeoutMs) {
  const id = Date.now().toString(36) + Math.random().toString(36).slice(2, 6)
  const src = path.join(TMP_DIR, id + '.c')
  const exe = path.join(TMP_DIR, id + (process.platform === 'win32' ? '.exe' : ''))
  try {
    fs.writeFileSync(src, code, 'utf8')

    let compiled = null
    let lastCompileErr = ''
    for (const compiler of COMPILERS) {
      const r = spawnSync(compiler, [src, '-o', exe], { encoding: 'utf8', timeout: 15000 })
      if (!r.error && r.status === 0) { compiled = compiler; break }
      if (r.error) lastCompileErr = r.error.message
      else if (r.status !== 0) lastCompileErr = r.stderr || ('编译失败，退出码 ' + r.status)
    }

    if (!compiled) {
      return { ok: false, compileError: '编译后端不可用：' + (lastCompileErr || '未找到可用的 C 编译器（tcc/gcc/clang）') }
    }

    const run = spawnSync(exe, [], {
      input: typeof stdin === 'string' ? stdin : '',
      encoding: 'utf8',
      timeout: timeoutMs,
      maxBuffer: MAX_OUTPUT,
    })
    if (run.error) {
      if (run.error.code === 'ETIMEDOUT') {
        return { ok: true, timedOut: true, stdout: run.stdout ?? '', stderr: run.stderr ?? '' }
      }
      return { ok: false, runError: '运行进程错误: ' + run.error.message }
    }
    return { ok: true, exitCode: run.status, signal: run.signal, stdout: run.stdout ?? '', stderr: run.stderr ?? '', timedOut: false }
  } finally {
    try { fs.unlinkSync(src) } catch {}
    try { fs.unlinkSync(exe) } catch {}
  }
}

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'POST, GET, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type')

  if (req.method === 'OPTIONS') { res.status(204).end(); return }
  if (req.method === 'GET') { res.status(200).json({ ok: true, service: 'c-lab-backend', compilers: COMPILERS }); return }
  if (req.method !== 'POST') { res.status(405).json({ ok: false, compileError: '仅支持 POST' }); return }

  try {
    const body = JSON.parse(await readBody(req))
    const code = String(body.code ?? '')
    const stdin = String(body.stdin ?? '')
    const timeoutMs = Math.min(Math.max(Number(body.timeoutMs) || 3000, 100), 10000)
    if (code.trim() === '') {
      res.status(400).json({ ok: false, compileError: '代码为空' })
      return
    }
    const result = runC(code, stdin, timeoutMs)
    res.status(200).json(result)
  } catch (e) {
    res.status(500).json({ ok: false, compileError: '服务器错误: ' + e.message })
  }
}
