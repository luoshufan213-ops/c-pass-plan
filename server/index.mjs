import http from 'node:http'
import { spawnSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const TCC = 'C:/Users/Lyaphne/Documents/deepseek-harness/default-workspace/tools/tcc/tcc.exe'
const TMP_DIR = path.join(__dirname, 'tmp')
const PORT = 8787
const MAX_OUTPUT = 65536

if (!fs.existsSync(TMP_DIR)) fs.mkdirSync(TMP_DIR, { recursive: true })

function readBody(req) {
  return new Promise((resolve, reject) => {
    let data = ''
    req.on('data', (c) => {
      data += c
      if (data.length > 1_000_000) { req.destroy(); reject(new Error('payload too large')) }
    })
    req.on('end', () => resolve(data))
    req.on('error', reject)
  })
}

function runC(code, stdin, timeoutMs) {
  const id = Date.now().toString(36) + Math.random().toString(36).slice(2, 6)
  const src = path.join(TMP_DIR, id + '.c')
  const exe = path.join(TMP_DIR, id + '.exe')
  try {
    fs.writeFileSync(src, code, 'utf8')

    const compile = spawnSync(TCC, [src, '-o', exe], { encoding: 'utf8', timeout: 15000 })
    if (compile.error) {
      return { ok: false, compileError: '编译进程错误: ' + compile.error.message }
    }
    if (compile.status !== 0) {
      return { ok: false, compileError: compile.stderr || ('编译失败，退出码 ' + compile.status) }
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
    return {
      ok: true,
      exitCode: run.status,
      signal: run.signal,
      stdout: run.stdout ?? '',
      stderr: run.stderr ?? '',
      timedOut: false,
    }
  } finally {
    try { fs.unlinkSync(src) } catch {}
    try { fs.unlinkSync(exe) } catch {}
  }
}

const server = http.createServer(async (req, res) => {
  const cors = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'POST, GET, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
  }
  if (req.method === 'OPTIONS') {
    res.writeHead(204, cors)
    res.end()
    return
  }
  if (req.method === 'POST' && req.url === '/api/run') {
    try {
      const body = JSON.parse(await readBody(req))
      const code = String(body.code ?? '')
      const stdin = String(body.stdin ?? '')
      const timeoutMs = Math.min(Math.max(Number(body.timeoutMs) || 3000, 100), 10000)
      if (code.trim() === '') {
        res.writeHead(400, { ...cors, 'Content-Type': 'application/json' })
        res.end(JSON.stringify({ ok: false, compileError: '代码为空' }))
        return
      }
      const result = runC(code, stdin, timeoutMs)
      res.writeHead(200, { ...cors, 'Content-Type': 'application/json' })
      res.end(JSON.stringify(result))
    } catch (e) {
      res.writeHead(500, { ...cors, 'Content-Type': 'application/json' })
      res.end(JSON.stringify({ ok: false, compileError: '服务器错误: ' + e.message }))
    }
    return
  }
  res.writeHead(200, { ...cors, 'Content-Type': 'application/json' })
  res.end(JSON.stringify({ ok: true, service: 'c-lab-backend', compiler: 'tcc 0.9.27' }))
})

server.listen(PORT, () => {
  console.log('C code lab backend listening on http://localhost:' + PORT)
})
