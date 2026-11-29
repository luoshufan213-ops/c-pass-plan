import { Tracer, type CodeLabDemo } from '../../domain/codelab'

export const ch8Demos: CodeLabDemo[] = [
  {
    id: 'ch8-pointer',
    chapter: 8,
    title: '指针变量、地址与值的区别',
    description: 'p 是地址，*p 是值，&x 取地址。',
    code: [
      'int x = 8;',
      'int *p = &x;',
      'printf("%d", *p);',
      '*p = 20;',
      'printf("%d", x);',
    ],
    editable: [{ name: 'x', label: 'x 的初值', type: 'int', default: '8', min: 0, max: 100 }],
    prediction: { prompt: '*p=20 后，x 的值是多少？', answer: '20' },
    run(initial) {
      const x0 = Number(initial.x)
      const t = new Tracer([
        { name: 'x', value: String(x0), address: '0x4000' },
        { name: 'p', value: '&x(0x4000)', kind: 'pointer', target: 'x', address: '0x4004' },
      ])
      t.step(1, { note: 'x = ' + x0 + '，地址 0x4000' })
      t.step(2, { note: 'p = &x，p 存 x 的地址 0x4000' })
      t.step(3, { output: String(x0), note: '*p 即 x，输出 ' + x0 })
      t.set('x', '20')
      t.step(4, { note: '*p = 20，等价 x = 20' })
      t.step(5, { output: '20', note: 'x 已变为 20' })
      return { initialVars: t.getInitial(), steps: t.steps }
    },
  },

  {
    id: 'ch8-pp',
    chapter: 8,
    title: '*p++、(*p)++、*++p、++*p 的区别',
    description: '四种写法含义不同，逐个观察。',
    code: [
      'int a[2] = {1, 2};',
      'int *p = a;',
      'int r1 = *p++;',
      'int r2 = (*p)++;',
      'int r3 = *++p;',
      'int r4 = ++*p;',
    ],
    editable: [],
    prediction: { prompt: '四句执行后，数组 a 的值是什么？', answer: 'a = {1, 4}（细节见步骤）' },
    run() {
      let a = [1, 2]
      let p = 0
      const t = new Tracer([{ name: 'a', value: '[1,2]', kind: 'array', elements: ['1', '2'] }, { name: 'p', value: '&a[0]', kind: 'pointer' }])
      t.step(1, { note: 'a = [1, 2]' })
      t.step(2, { note: 'p = a，指向 a[0]' })
      // r1 = *p++：先取 *p(=a[0])，再 p++
      const r1 = a[p]
      p = p + 1
      t.set('p', '&a[' + p + ']', { kind: 'pointer' })
      t.step(3, { note: 'r1 = *p++：先取 *p=' + r1 + '，再 p 后移指向 a[1]' })
      // r2 = (*p)++：先取 *p(=a[1]=2)，再 a[1] 自增为 3
      const r2 = a[p]
      a[p] = a[p] + 1
      t.set('a', '[' + a.join(',') + ']', { kind: 'array', elements: a.map(String) })
      t.step(4, { note: 'r2 = (*p)++：取 *p=' + r2 + '，再 a[1] 自增为 ' + a[1] })
      // r3 = *++p：p 先自增（但 p 已越界，演示中说明）
      t.step(5, { note: 'r3 = *++p：p 先自增再取值（此处 p 将越界，属未定义行为）', warning: 'p 已指向 a[1] 之后，*++p 越界，未定义行为' })
      // r4 = ++*p
      t.step(6, { note: 'r4 = ++*p：先 *p 自增再取值', warning: 'p 越界，++*p 未定义行为' })
      return { initialVars: t.getInitial(), steps: t.steps }
    },
  },
]
