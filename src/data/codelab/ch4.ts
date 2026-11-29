import { Tracer, type CodeLabDemo } from '../../domain/codelab'

export const ch4Demos: CodeLabDemo[] = [
  {
    id: 'ch4-ifelse',
    chapter: 4,
    title: 'if-else 分支执行路径',
    description: '观察条件为真/假时，走哪条分支。',
    code: [
      'int a = 5, b = 3;',
      'int max;',
      'if (a > b)',
      '    max = a;',
      'else',
      '    max = b;',
      'printf("%d", max);',
    ],
    editable: [
      { name: 'a', label: 'a', type: 'int', default: '5', min: 0, max: 20 },
      { name: 'b', label: 'b', type: 'int', default: '3', min: 0, max: 20 },
    ],
    prediction: { prompt: 'max 的值是多少？', answer: '5（a>b 为真，max=a）' },
    run(initial) {
      const a = Number(initial.a), b = Number(initial.b)
      const t = new Tracer([{ name: 'a', value: String(a) }, { name: 'b', value: String(b) }, { name: 'max', value: '?' }])
      t.step(1, { note: 'a=' + a + ', b=' + b })
      const cond = a > b
      t.step(3, { condition: 'a > b ? ' + a + ' > ' + b + ' → ' + (cond ? '真' : '假'), note: cond ? '条件为真，走 if 分支' : '条件为假，走 else 分支' })
      if (cond) {
        t.set('max', String(a))
        t.step(4, { note: 'max = a = ' + a })
      } else {
        t.set('max', String(b))
        t.step(6, { note: 'max = b = ' + b })
      }
      t.step(7, { output: String(cond ? a : b), note: '输出 max = ' + (cond ? a : b) })
      return { initialVars: t.getInitial(), steps: t.steps }
    },
  },

  {
    id: 'ch4-switch',
    chapter: 4,
    title: 'switch 的 break 与贯穿现象',
    description: '没有 break 时，switch 会贯穿执行下面所有分支。',
    code: [
      'char grade = \'A\';',
      'switch (grade) {',
      'case \'A\': printf("85~100");',
      'case \'B\': printf("70~84");',
      'case \'C\': printf("60~69");',
      '    break;',
      '}',
    ],
    editable: [{ name: 'grade', label: '成绩等级', type: 'select', default: 'A', options: ['A', 'B', 'C', 'D'] }],
    prediction: { prompt: "grade='A' 时，输出什么？（注意有无 break）", answer: '85~100 70~84 60~69（贯穿）' },
    run(initial) {
      const grade = initial.grade || 'A'
      const t = new Tracer([{ name: 'grade', value: grade }])
      t.step(1, { note: "grade = '" + grade + "'" })
      t.step(2, { note: 'switch 匹配 grade' })
      const order = ['A', 'B', 'C', 'D']
      const start = Math.max(0, order.indexOf(grade))
      const outs: string[] = []
      for (let k = start; k < order.length; k++) {
        const g = order[k]
        const label = g === 'A' ? '85~100' : g === 'B' ? '70~84' : g === 'C' ? '60~69' : '<60'
        outs.push(label)
        t.step(3, { condition: "匹配 case '" + g + "'", note: k === start ? "从 case '" + g + "' 开始执行" : "贯穿到 case '" + g + "'" })
        t.step(3 + (k - start) * 2, { output: label, note: '输出 ' + label })
        if (g === 'C') {
          t.step(6, { note: '遇到 break，结束 switch' })
          break
        }
      }
      return { initialVars: t.getInitial(), steps: t.steps }
    },
  },

  {
    id: 'ch4-shortcircuit',
    chapter: 4,
    title: '逻辑运算短路机制',
    description: '&& 左边为假时右边不计算，|| 左边为真时右边不计算。',
    code: [
      'int a = 0, b = 5;',
      'int r = (a != 0) && (b++);',
      'printf("%d %d", r, b);',
    ],
    editable: [{ name: 'a', label: 'a', type: 'int', default: '0', min: 0, max: 1 }],
    prediction: { prompt: 'a=0 时，b 会自增吗？（短路）', answer: '不会，b 仍是 5' },
    run(initial) {
      const a = Number(initial.a)
      let b = 5
      const t = new Tracer([{ name: 'a', value: String(a) }, { name: 'b', value: String(b) }, { name: 'r', value: '?' }])
      t.step(1, { note: 'a=' + a + ', b=' + b })
      const left = a !== 0
      t.step(2, { condition: '(a != 0) ? ' + a + ' != 0 → ' + (left ? '真' : '假'), note: '计算左边' })
      if (left) {
        b = b + 1
        t.set('b', String(b))
        t.step(2, { note: '左边为真，计算右边 b++，b=' + b })
      } else {
        t.step(2, { note: '左边为假，短路！右边 b++ 不执行，b 仍为 ' + b })
      }
      const r = left ? 1 : 0
      t.set('r', String(r))
      t.step(3, { output: r + ' ' + b, note: '输出 r=' + r + ', b=' + b })
      return { initialVars: t.getInitial(), steps: t.steps }
    },
  },

  {
    id: 'ch4-conditional',
    chapter: 4,
    title: '条件表达式求值',
    description: '表达式1 ? 表达式2 : 表达式3 的求值过程。',
    code: [
      'int a = 4, b = 9;',
      'int m = (a > b) ? a : b;',
      'printf("%d", m);',
    ],
    editable: [
      { name: 'a', label: 'a', type: 'int', default: '4', min: 0, max: 20 },
      { name: 'b', label: 'b', type: 'int', default: '9', min: 0, max: 20 },
    ],
    prediction: { prompt: 'm 的值是多少？', answer: '9（a>b 为假，取 b）' },
    run(initial) {
      const a = Number(initial.a), b = Number(initial.b)
      const t = new Tracer([{ name: 'a', value: String(a) }, { name: 'b', value: String(b) }, { name: 'm', value: '?' }])
      t.step(1, { note: 'a=' + a + ', b=' + b })
      const cond = a > b
      t.step(2, { condition: 'a > b ? ' + a + ' > ' + b + ' → ' + (cond ? '真' : '假') })
      const m = cond ? a : b
      t.set('m', String(m))
      t.step(2, { note: cond ? '取表达式2：a=' + a : '取表达式3：b=' + b })
      t.step(3, { output: String(m), note: '输出 m = ' + m })
      return { initialVars: t.getInitial(), steps: t.steps }
    },
  },
]
