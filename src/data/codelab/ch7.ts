import { Tracer, type CodeLabDemo } from '../../domain/codelab'

export const ch7Demos: CodeLabDemo[] = [
  {
    id: 'ch7-call',
    chapter: 7,
    title: '函数调用与参数传递',
    description: '实参的值复制给形参，函数内改形参不影响实参。',
    code: [
      'int max(int x, int y) {',
      '    return x > y ? x : y;',
      '}',
      'int main() {',
      '    int a = 4, b = 9;',
      '    int m = max(a, b);',
      '    printf("%d", m);',
      '}',
    ],
    editable: [
      { name: 'a', label: 'a', type: 'int', default: '4', min: 0, max: 20 },
      { name: 'b', label: 'b', type: 'int', default: '9', min: 0, max: 20 },
    ],
    prediction: { prompt: 'm 的值是多少？', answer: '9' },
    run(initial) {
      const a = Number(initial.a), b = Number(initial.b)
      const t = new Tracer([{ name: 'a', value: String(a) }, { name: 'b', value: String(b) }, { name: 'm', value: '?' }])
      t.step(5, { note: 'main 中 a=' + a + ', b=' + b })
      t.set('x', String(a))
      t.set('y', String(b))
      t.step(6, { note: '调用 max(a, b)：把 a=' + a + ' 复制给形参 x，b=' + b + ' 复制给形参 y' })
      t.step(1, { note: '进入 max 函数，x=' + a + ', y=' + b })
      const m = a > b ? a : b
      t.step(2, { condition: 'x > y ? ' + a + ' > ' + b + ' → ' + (a > b ? '真' : '假'), note: '返回 ' + m })
      t.set('m', String(m))
      t.step(7, { note: 'max 返回 ' + m + '，m = ' + m })
      t.step(8, { output: String(m), note: '输出 m = ' + m })
      return { initialVars: t.getInitial(), steps: t.steps }
    },
  },

  {
    id: 'ch7-recursion',
    chapter: 7,
    title: '递归调用栈与返回过程',
    description: '递归逐层深入直到边界，再逐层返回。',
    code: [
      'int fac(int n) {',
      '    if (n == 1) return 1;',
      '    return n * fac(n-1);',
      '}',
      'int main() {',
      '    printf("%d", fac(4));',
      '}',
    ],
    editable: [{ name: 'n', label: 'n', type: 'int', default: '4', min: 2, max: 6 }],
    prediction: { prompt: 'fac(4) 的结果是多少？', answer: '24' },
    run(initial) {
      const n = Number(initial.n)
      const t = new Tracer([{ name: '调用栈', value: '[]', kind: 'array', elements: [] }])
      t.step(6, { note: '调用 fac(' + n + ')' })
      const stack: string[] = []
      const calls: number[] = []
      let cur = n
      while (cur > 1) {
        stack.push('fac(' + cur + ')')
        calls.push(cur)
        t.set('调用栈', '[' + stack.join(', ') + ']', { kind: 'array', elements: [...stack] })
        t.step(1, { note: '进入 fac(' + cur + ')', condition: 'n == 1 ? ' + cur + ' == 1 → 假' })
        t.step(3, { note: '递归：' + cur + ' * fac(' + (cur - 1) + ')' })
        cur = cur - 1
      }
      stack.push('fac(1)')
      t.set('调用栈', '[' + stack.join(', ') + ']', { kind: 'array', elements: [...stack] })
      t.step(2, { condition: 'n == 1 → 真', note: '到达边界，fac(1) 返回 1' })
      let result = 1
      for (let k = calls.length - 1; k >= 0; k--) {
        result = result * calls[k]
        stack.pop()
        t.set('调用栈', '[' + stack.join(', ') + ']', { kind: 'array', elements: [...stack] })
        t.step(3, { note: '返回：fac(' + calls[k] + ') = ' + result })
      }
      t.step(6, { output: String(result), note: '输出 fac(' + n + ') = ' + result })
      return { initialVars: t.getInitial(), steps: t.steps }
    },
  },
]
