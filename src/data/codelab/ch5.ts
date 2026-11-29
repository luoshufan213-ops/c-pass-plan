import { Tracer, type CodeLabDemo } from '../../domain/codelab'

export const ch5Demos: CodeLabDemo[] = [
  {
    id: 'ch5-for',
    chapter: 5,
    title: 'for 循环逐步执行',
    description: '观察 for 循环的初始化、条件判断、循环体、调整四步。',
    code: [
      'int i, sum = 0;',
      'for (i = 1; i <= 3; i++)',
      '    sum = sum + i;',
      'printf("%d", sum);',
    ],
    editable: [{ name: 'n', label: '循环上界 n', type: 'int', default: '3', min: 1, max: 6 }],
    prediction: { prompt: '1+2+3 的和是多少？', answer: '6' },
    run(initial) {
      const n = Number(initial.n)
      const t = new Tracer([{ name: 'i', value: '?' }, { name: 'sum', value: '0' }])
      t.step(1, { note: 'sum = 0' })
      let sum = 0
      let i = 1
      t.set('i', String(i))
      t.step(2, { note: '表达式1：i = ' + i + '（只执行一次）' })
      for (; i <= n; i++) {
        t.step(2, { condition: 'i <= ' + n + ' ? ' + i + ' <= ' + n + ' → 真', note: '进入循环体' })
        sum = sum + i
        t.set('sum', String(sum))
        t.step(3, { note: 'sum = ' + (sum - i) + ' + ' + i + ' = ' + sum })
        t.set('i', String(i + 1))
        t.step(2, { note: '表达式3：i++ → i = ' + (i + 1) })
      }
      t.step(2, { condition: 'i <= ' + n + ' ? ' + i + ' <= ' + n + ' → 假', note: '循环结束' })
      t.step(4, { output: String(sum), note: '输出 sum = ' + sum })
      return { initialVars: t.getInitial(), steps: t.steps }
    },
  },

  {
    id: 'ch5-sum',
    chapter: 5,
    title: '循环变量与累加变量动态变化',
    description: '观察循环变量 i 与累加变量 sum 的同步变化。',
    code: [
      'int i = 1, sum = 0;',
      'while (i <= 4) {',
      '    sum = sum + i;',
      '    i++;',
      '}',
      'printf("%d", sum);',
    ],
    editable: [{ name: 'n', label: '循环上界 n', type: 'int', default: '4', min: 1, max: 8 }],
    prediction: { prompt: '1~4 的和是多少？', answer: '10' },
    run(initial) {
      const n = Number(initial.n)
      const t = new Tracer([{ name: 'i', value: '1' }, { name: 'sum', value: '0' }])
      t.step(1, { note: 'i=1, sum=0' })
      let i = 1, sum = 0
      while (i <= n) {
        t.step(2, { condition: 'i <= ' + n + ' ? ' + i + ' <= ' + n + ' → 真' })
        sum = sum + i
        t.set('sum', String(sum))
        t.step(3, { note: 'sum = ' + (sum - i) + ' + ' + i + ' = ' + sum })
        i++
        t.set('i', String(i))
        t.step(4, { note: 'i++ → i = ' + i })
      }
      t.step(2, { condition: 'i <= ' + n + ' ? ' + i + ' <= ' + n + ' → 假', note: '循环结束' })
      t.step(6, { output: String(sum), note: '输出 sum = ' + sum })
      return { initialVars: t.getInitial(), steps: t.steps }
    },
  },

  {
    id: 'ch5-nested',
    chapter: 5,
    title: '嵌套循环执行矩阵',
    description: '外层每执行一次，内层完整执行一遍。',
    code: [
      'int i, j;',
      'for (i = 1; i <= 3; i++) {',
      '    for (j = 1; j <= 3; j++)',
      '        printf("%d,%d ", i, j);',
      '    printf("\\n");',
      '}',
    ],
    editable: [{ name: 'n', label: '方阵边长 n', type: 'int', default: '3', min: 1, max: 4 }],
    prediction: { prompt: '3×3 矩阵共输出多少个数？', answer: '9 个（3 行 × 3 列）' },
    run(initial) {
      const n = Number(initial.n)
      const t = new Tracer([{ name: 'i', value: '?' }, { name: 'j', value: '?' }])
      t.step(1, { note: '定义 i、j' })
      let out = ''
      for (let i = 1; i <= n; i++) {
        t.set('i', String(i))
        t.step(2, { note: '外层 i = ' + i })
        let row = ''
        for (let j = 1; j <= n; j++) {
          t.set('j', String(j))
          t.step(3, { note: '内层 j = ' + j })
          row += i + ',' + j + ' '
          t.step(4, { output: i + ',' + j + ' ', note: '输出 ' + i + ',' + j })
        }
        out += row.trim() + '\n'
        t.step(5, { output: '\\n', note: '内层执行完，换行' })
      }
      return { initialVars: t.getInitial(), steps: t.steps }
    },
  },

  {
    id: 'ch5-breakcontinue',
    chapter: 5,
    title: 'break 与 continue 执行路径对比',
    description: 'break 结束整个循环，continue 只结束本次循环。',
    code: [
      'int i;',
      'for (i = 1; i <= 5; i++) {',
      '    if (i == 3) continue;',
      '    if (i == 5) break;',
      '    printf("%d ", i);',
      '}',
    ],
    editable: [{ name: 'mode', label: '演示', type: 'select', default: '两者', options: ['两者', '只有break', '只有continue'] }],
    prediction: { prompt: '输出是什么？', answer: '1 2 4（3 被 continue 跳过，5 被 break 截断）' },
    run(initial) {
      const mode = initial.mode || '两者'
      const t = new Tracer([{ name: 'i', value: '?' }])
      t.step(1, { note: '定义 i' })
      let out = ''
      for (let i = 1; i <= 5; i++) {
        t.set('i', String(i))
        t.step(2, { note: 'i = ' + i })
        if (mode !== '只有break' && i === 3) {
          t.step(3, { condition: 'i == 3 → 真', note: 'continue：跳过本轮剩余语句' })
          continue
        }
        if (mode !== '只有continue' && i === 5) {
          t.step(4, { condition: 'i == 5 → 真', note: 'break：结束整个循环' })
          break
        }
        out += i + ' '
        t.step(5, { output: i + ' ', note: '输出 ' + i })
      }
      return { initialVars: t.getInitial(), steps: t.steps }
    },
  },
]
