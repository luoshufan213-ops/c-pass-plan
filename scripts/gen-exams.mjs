import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const root = path.join(__dirname, '..')

// 从 bank TS 文件提取题目数据（id, type, kp）
function extractBank() {
  const files = ['ch2','ch3','ch4','ch5','ch6','ch7','ch8','ch9','ch10','correction','completion','correction2','completion2','correction3','completion3','correction4','completion4','correction5','completion5','reading','reading2','reading3','reading4']
  const qs = []
  for (const f of files) {
    const s = fs.readFileSync(path.join(root, 'src/data/bank', f + '.ts'), 'utf-8')
    const blocks = s.split(/id: 'b[a-z]?\d*-\d+'/)
    const ids = [...s.matchAll(/id: '(b[a-z]?\d*-\d+)'/g)].map(m => m[1])
    ids.forEach((id, i) => {
      const b = blocks[i + 1] ?? ''
      const type = b.match(/type: '([^']+)'/)?.[1]
      const kp = [...(b.match(/knowledgePointIds: \[([^\]]*)\]/)?.[1] ?? '').matchAll(/'k\d+-\d+'/g)].map(m => m[0].replace(/'/g, ''))
      if (type) qs.push({ id, type, kp })
    })
  }
  return qs
}

function mulberry32(seed) {
  let a = seed >>> 0
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
function shuffle(arr, rng) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [a[i], a[j]] = [a[j], a[i]] }
  return a
}
function select(pool, type, count, rng, usedKp) {
  const candidates = pool.filter(q => q.type === type)
  const result = []
  for (const q of shuffle(candidates, rng)) {
    if (result.length >= count) break
    const primary = q.kp[0]
    if ((usedKp.get(primary) ?? 0) >= 2) continue
    result.push(q)
    usedKp.set(primary, (usedKp.get(primary) ?? 0) + 1)
  }
  for (const q of shuffle(candidates, rng)) {
    if (result.length >= count) break
    if (!result.includes(q)) result.push(q)
  }
  return result
}

const STRUCTURE = [['choice', 20], ['judge', 20], ['correction', 5], ['completion', 5], ['reading', 5]]
const bank = extractBank()
console.log('bank 题目总数:', bank.length)
const typeCount = {}
for (const q of bank) typeCount[q.type] = (typeCount[q.type] ?? 0) + 1
console.log('各题型数量:', JSON.stringify(typeCount))

const papers = []
const seeds = [101,102,103,104,105,106,107,108,109,110]
for (const seed of seeds) {
  const rng = mulberry32(seed)
  const usedKp = new Map()
  const ids = []
  for (const [type, count] of STRUCTURE) {
    ids.push(...select(bank, type, count, rng, usedKp).map(q => q.id))
  }
  papers.push({ seed, ids })
}

// 验证：每套 55 题、结构正确、无重复
let ok = true
for (const p of papers) {
  const uniq = new Set(p.ids)
  const typeSplit = {}
  for (const id of p.ids) { const q = bank.find(x => x.id === id); typeSplit[q.type] = (typeSplit[q.type] ?? 0) + 1 }
  const valid = p.ids.length === 55 && uniq.size === 55 && typeSplit.choice === 20 && typeSplit.judge === 20 && typeSplit.correction === 5 && typeSplit.completion === 5 && typeSplit.reading === 5
  console.log('seed ' + p.seed + ': ' + p.ids.length + ' 题, 无重复=' + (uniq.size === 55) + ', 结构=' + (valid ? 'OK' : 'FAIL'))
  if (!valid) ok = false
}

// 验证：各套之间不高度重复
let maxOverlap = 0
for (let i = 0; i < papers.length; i++) {
  for (let j = i + 1; j < papers.length; j++) {
    const a = new Set(papers[i].ids)
    const overlap = papers[j].ids.filter(id => a.has(id)).length
    maxOverlap = Math.max(maxOverlap, overlap)
  }
}
console.log('套间最大重复题数:', maxOverlap, '(应较低)')

console.log(ok && maxOverlap < 30 ? '\n全部 10 套验证通过' : '\n验证未通过')
