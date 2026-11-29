import { Tracer, type CodeLabDemo } from '../../domain/codelab'

export const ch2Demos: CodeLabDemo[] = [
  {
    id: 'ch2-radix',
    chapter: 2,
    title: '进制转换（十进制 → 二进制）',
    description: '用「除 2 取余」把十进制数转成二进制，余数从下往上读。',
    code: [
      'int n = 13;',
      'int bits[8] = {0};',
      'int i = 0;',
      'while (n > 0) {',
      '    bits[i] = n % 2;',
      '    n = n / 2;',
      '    i++;',
      '}',
      '// 倒序输出 bits 即二进制',
    ],
    editable: [{ name: 'n', label: '十进制数 n', type: 'int', default: '13', min: 1, max: 255 }],
    prediction: { prompt: '十进制 13 的二进制是多少？', answer: '1101' },
    run(initial) {
      let n = Number(initial.n)
      const t = new Tracer([
        { name: 'n', value: String(n), kind: 'scalar' },
        { name: 'bits', value: '[]', kind: 'array', elements: [] },
        { name: 'i', value: '0', kind: 'scalar' },
      ])
      t.step(1, { note: 'n = ' + n })
      t.step(3, { note: 'i = 0' })
      let bits: string[] = []
      let i = 0
      while (n > 0) {
        t.step(4, { condition: 'n > 0 ? ' + n + ' > 0 → 真', note: '进入循环' })
        const r = n % 2
        bits.push(String(r))
        t.set('bits', '[' + bits.join(', ') + ']', { elements: [...bits] })
        t.step(5, { note: 'bits[' + i + '] = ' + n + ' % 2 = ' + r })
        n = Math.floor(n / 2)
        t.set('n', String(n))
        t.step(6, { note: 'n = ' + n + ' / 2 = ' + n })
        i++
        t.set('i', String(i))
        t.step(7, { note: 'i = ' + i })
      }
      t.step(4, { condition: 'n > 0 ? ' + n + ' > 0 → 假', note: '循环结束' })
      const bin = bits.join('')
      t.step(9, { output: '二进制 = ' + bin, note: '余数倒序：' + bits.slice().reverse().join('') })
      return { initialVars: t.getInitial(), steps: t.steps }
    },
  },

  {
    id: 'ch2-memory',
    chapter: 2,
    title: '数据类型与内存存储',
    description: 'int、char、float 在内存中占用的字节数与存储形式。',
    code: [
      'int a = 65;',
      'char c = \'A\';',
      'float f = 1.5;',
      '// int 占 4 字节，char 占 1 字节，float 占 4 字节',
      '// A 的 ASCII 码是 65，与 a 存储的 65 相同',
    ],
    editable: [{ name: 'a', label: '整数 a', type: 'int', default: '65', min: 0, max: 255 }],
    prediction: { prompt: "char c='A' 与 int a=65 在内存中的值相同吗？", answer: '相同（都是 65 的二进制）' },
    run(initial) {
      const a = Number(initial.a)
      const t = new Tracer([
        { name: 'a', value: String(a), kind: 'scalar', address: '0x1000' },
        { name: 'c', value: 'A', kind: 'scalar', address: '0x1004' },
        { name: 'f', value: '1.5', kind: 'scalar', address: '0x1008' },
      ])
      t.step(1, { note: 'int a 占 4 字节，地址 0x1000' })
      t.step(2, { note: 'char c 占 1 字节，存 ASCII 65' })
      t.step(3, { note: 'float f 占 4 字节，指数形式存储' })
      t.step(5, { output: 'a 与 c 存储的值都是 65（二进制 01000001）', note: 'int 65 与 char A 内存值相同' })
      return { initialVars: t.getInitial(), steps: t.steps }
    },
  },

  {
    id: 'ch2-precedence',
    chapter: 2,
    title: '运算符优先级分步计算',
    description: '乘除优先于加减，观察表达式 a + b * c 的计算顺序。',
    code: [
      'int a = 2, b = 3, c = 4;',
      'int r = a + b * c;',
      'printf("%d", r);',
    ],
    editable: [
      { name: 'a', label: 'a', type: 'int', default: '2', min: 0, max: 10 },
      { name: 'b', label: 'b', type: 'int', default: '3', min: 0, max: 10 },
      { name: 'c', label: 'c', type: 'int', default: '4', min: 0, max: 10 },
    ],
    prediction: { prompt: 'a + b * c 的计算结果是多少？（注意优先级）', answer: '14（先 3×4=12 再 2+12=14）' },
    run(initial) {
      const a = Number(initial.a), b = Number(initial.b), c = Number(initial.c)
      const t = new Tracer([
        { name: 'a', value: String(a) }, { name: 'b', value: String(b) }, { name: 'c', value: String(c) }, { name: 'r', value: '?' },
      ])
      t.step(1, { note: '初始化 a=' + a + ', b=' + b + ', c=' + c })
      const tmp = b * c
      t.step(2, { note: '第一步：先算 b * c = ' + b + ' × ' + c + ' = ' + tmp + '（乘除优先）', condition: 'b * c = ' + tmp })
      const r = a + tmp
      t.set('r', String(r))
      t.step(2, { note: '第二步：再算 a + ' + tmp + ' = ' + r, condition: 'r = ' + r })
      t.step(3, { output: String(r), note: '输出 r = ' + r })
      return { initialVars: t.getInitial(), steps: t.steps }
    },
  },

  {
    id: 'ch2-increment',
    chapter: 2,
    title: '前置自增与后置自增',
    description: '++i 先加后用，i++ 先用后加，观察两者的执行过程。',
    code: [
      'int a = 5;',
      'int b = a++;',
      'int c = ++a;',
      'printf("%d %d %d", a, b, c);',
    ],
    editable: [{ name: 'a0', label: 'a 的初值', type: 'int', default: '5', min: 0, max: 20 }],
    prediction: { prompt: '执行后 a、b、c 的值分别是多少？', answer: 'a=7, b=5, c=7' },
    run(initial) {
      let a = Number(initial.a0)
      const t = new Tracer([
        { name: 'a', value: String(a) }, { name: 'b', value: '?' }, { name: 'c', value: '?' },
      ])
      t.step(1, { note: 'a = ' + a })
      const b = a
      t.set('b', String(b))
      t.step(2, { note: 'b = a++：先取 a 的旧值 ' + b + ' 赋给 b', condition: 'a++ 的值为 ' + b })
      a = a + 1
      t.set('a', String(a))
      t.step(2, { note: '然后 a 自增为 ' + a })
      a = a + 1
      t.set('a', String(a))
      t.step(3, { note: 'c = ++a：先 a 自增为 ' + a })
      const c = a
      t.set('c', String(c))
      t.step(3, { note: '再取 a 的新值 ' + c + ' 赋给 c', condition: '++a 的值为 ' + c })
      t.step(4, { output: a + ' ' + b + ' ' + c, note: '输出 a=' + a + ', b=' + b + ', c=' + c })
      return { initialVars: t.getInitial(), steps: t.steps }
    },
  },

  {
    id: 'ch2-division',
    chapter: 2,
    title: '整数除法与浮点数除法',
    description: '整数相除得整数（舍去小数），有浮点数参与则得浮点数。',
    code: [
      'int a = 5, b = 2;',
      'int r1 = a / b;',
      'float r2 = a / b;',
      'float r3 = a / 2.0;',
      'printf("%d %f %f", r1, r2, r3);',
    ],
    editable: [
      { name: 'a', label: 'a', type: 'int', default: '5', min: 1, max: 20 },
      { name: 'b', label: 'b', type: 'int', default: '2', min: 1, max: 10 },
    ],
    prediction: { prompt: 'r1、r2、r3 的值分别是多少？', answer: 'r1=2, r2=2.0, r3=2.5' },
    run(initial) {
      const a = Number(initial.a), b = Number(initial.b)
      const t = new Tracer([
        { name: 'a', value: String(a) }, { name: 'b', value: String(b) },
        { name: 'r1', value: '?' }, { name: 'r2', value: '?' }, { name: 'r3', value: '?' },
      ])
      t.step(1, { note: 'a=' + a + ', b=' + b })
      const r1 = Math.floor(a / b)
      t.set('r1', String(r1))
      t.step(2, { note: 'r1 = ' + a + ' / ' + b + ' = ' + r1 + '（整数除法，舍去小数）' })
      t.set('r2', String(r1) + '.0')
      t.step(3, { note: 'r2 = a / b 仍是整数除法，得 ' + r1 + '，再转 float 为 ' + r1 + '.0' })
      const r3 = a / b
      t.set('r3', r3.toFixed(1))
      t.step(4, { note: 'r3 = a / 2.0：有浮点数参与，得 ' + r3.toFixed(1) })
      t.step(5, { output: r1 + ' ' + r1 + '.000000 ' + r3.toFixed(6), note: '输出 r1=' + r1 + ', r2=' + r1 + '.0, r3=' + r3.toFixed(1) })
      return { initialVars: t.getInitial(), steps: t.steps }
    },
  },
]
