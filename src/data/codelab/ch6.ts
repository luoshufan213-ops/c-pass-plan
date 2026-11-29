import { Tracer, type CodeLabDemo } from '../../domain/codelab'

export const ch6Demos: CodeLabDemo[] = [
  {
    id: 'ch6-array',
    chapter: 6,
    title: '一维数组内存排列与下标定位',
    description: '数组连续存放，下标从 0 开始，a[i] 是第 i+1 个元素。',
    code: [
      'int a[5] = {10, 20, 30, 40, 50};',
      'int x = a[2];',
      'printf("%d", x);',
    ],
    editable: [{ name: 'idx', label: '访问的下标', type: 'int', default: '2', min: 0, max: 4 }],
    prediction: { prompt: 'a[2] 的值是多少？', answer: '30' },
    run(initial) {
      const idx = Number(initial.idx)
      const arr = ['10', '20', '30', '40', '50']
      const t = new Tracer([
        { name: 'a', value: '[10,20,30,40,50]', kind: 'array', elements: arr, address: '0x3000' },
        { name: 'x', value: '?' },
      ])
      t.step(1, { note: '数组 a 连续存放，首地址 0x3000，每个 int 占 4 字节' })
      if (idx >= 0 && idx < 5) {
        t.set('a', '[' + arr.join(',') + ']', { kind: 'array', elements: arr, target: String(idx) })
        t.step(2, { note: 'a[' + idx + '] 的地址 = 0x3000 + ' + idx + '×4' })
        t.set('x', arr[idx])
        t.step(2, { note: 'x = a[' + idx + '] = ' + arr[idx] })
        t.step(3, { output: arr[idx], note: '输出 ' + arr[idx] })
      } else {
        t.step(2, { warning: '下标 ' + idx + ' 越界！数组下标范围是 0~4，访问 a[' + idx + '] 是未定义行为' })
      }
      return { initialVars: t.getInitial(), steps: t.steps }
    },
  },

  {
    id: 'ch6-bubble',
    chapter: 6,
    title: '冒泡排序逐步比较与交换',
    description: '相邻两两比较，大数逐轮「沉淀」到末尾。',
    code: [
      'int a[5] = {5, 2, 4, 1, 3};',
      'for (j = 0; j < 4; j++)',
      '    for (i = 0; i < 4-j; i++)',
      '        if (a[i] > a[i+1]) {',
      '            t = a[i]; a[i] = a[i+1]; a[i+1] = t;',
      '        }',
    ],
    editable: [],
    prediction: { prompt: '排序后数组是什么？', answer: '1 2 3 4 5' },
    run() {
      let a = [5, 2, 4, 1, 3]
      const t = new Tracer([{ name: 'a', value: '[' + a.join(',') + ']', kind: 'array', elements: a.map(String) }])
      t.step(1, { note: '初始数组 [' + a.join(', ') + ']' })
      for (let j = 0; j < 4; j++) {
        t.step(2, { note: '第 ' + (j + 1) + ' 轮（j=' + j + '）' })
        for (let i = 0; i < 4 - j; i++) {
          t.set('a', '[' + a.join(',') + ']', { kind: 'array', elements: a.map(String), target: String(i) })
          t.step(3, { condition: 'a[' + i + '] > a[' + (i + 1) + '] ? ' + a[i] + ' > ' + a[i + 1] + ' → ' + (a[i] > a[i + 1] ? '真' : '假') })
          if (a[i] > a[i + 1]) {
            const tmp = a[i]; a[i] = a[i + 1]; a[i + 1] = tmp
            t.set('a', '[' + a.join(',') + ']', { kind: 'array', elements: a.map(String) })
            t.step(5, { note: '交换后 [' + a.join(', ') + ']' })
          }
        }
      }
      return { initialVars: t.getInitial(), steps: t.steps }
    },
  },

  {
    id: 'ch6-strlen',
    chapter: 6,
    title: 'strlen 测字符串长度',
    description: '指针从首字符走到 \\0 结束标志，计数即长度。',
    code: [
      'char s[] = "China";',
      'int n = 0;',
      'char *p = s;',
      'while (*p != \'\\0\') {',
      '    n++;',
      '    p++;',
      '}',
      'printf("%d", n);',
    ],
    editable: [{ name: 'str', label: '字符串', type: 'text', default: 'China' }],
    prediction: { prompt: 'strlen("China") 是多少？', answer: '5' },
    run(initial) {
      const str = initial.str || 'China'
      const chars = str.split('')
      const t = new Tracer([
        { name: 's', value: '"' + str + '"', kind: 'string', elements: [...chars, '\\0'] },
        { name: 'n', value: '0' },
        { name: 'p', value: '&s[0]', kind: 'pointer', target: 's' },
      ])
      t.step(1, { note: 's = "' + str + '"（末尾有 \\0）' })
      t.step(3, { note: 'p 指向 s[0]' })
      let n = 0
      for (let k = 0; k < chars.length; k++) {
        t.set('p', '&s[' + k + ']', { kind: 'pointer', target: 's' })
        t.step(4, { condition: "*p != '\\0' ? '" + chars[k] + "' != '\\0' → 真" })
        n++
        t.set('n', String(n))
        t.step(5, { note: 'n = ' + n })
        t.set('p', '&s[' + (k + 1) + ']', { kind: 'pointer', target: 's' })
        t.step(6, { note: 'p++ 指向下一字符' })
      }
      t.step(4, { condition: "*p == '\\0' → 假（结束）", note: '遇到 \\0，循环结束' })
      t.step(8, { output: String(n), note: '输出长度 ' + n })
      return { initialVars: t.getInitial(), steps: t.steps }
    },
  },
]
