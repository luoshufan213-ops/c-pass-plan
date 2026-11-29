import { spawnSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const TCC = 'C:/Users/Lyaphne/Documents/deepseek-harness/default-workspace/tools/tcc/tcc.exe'
const TMP = path.join(__dirname, 'tmp')
if (!fs.existsSync(TMP)) fs.mkdirSync(TMP, { recursive: true })

const casesFile = process.argv[2]
const cases = JSON.parse(fs.readFileSync(casesFile, 'utf-8'))
let passCount = 0
for (const c of cases) {
  const src = path.join(TMP, c.name + '.c')
  const exe = path.join(TMP, c.name + '.exe')
  fs.writeFileSync(src, c.code, 'utf8')
  const comp = spawnSync(TCC, [src, '-o', exe], { encoding: 'utf8' })
  if (comp.status !== 0) {
    console.log('COMPILE_FAIL ' + c.name + ' :: ' + (comp.stderr || '').split('\n')[0])
    try { fs.unlinkSync(src) } catch {}
    continue
  }
  const run = spawnSync(exe, [], { input: c.stdin ?? '', encoding: 'utf8', timeout: 5000 })
  const actual = (run.stdout ?? '').replace(/\r\n/g, '\n').trim()
  const expected = String(c.expected ?? '').replace(/\r\n/g, '\n').trim()
  const ok = actual === expected && run.status === 0 && !run.signal
  if (ok) passCount++
  console.log((ok ? 'PASS ' : 'FAIL ') + c.name + ' | exp="' + expected + '" act="' + actual + '" st=' + run.status + (run.signal ? ' sig=' + run.signal : ''))
  try { fs.unlinkSync(src) } catch {}
  try { fs.unlinkSync(exe) } catch {}
}
console.log('\nRESULT: ' + passCount + '/' + cases.length + ' passed')
