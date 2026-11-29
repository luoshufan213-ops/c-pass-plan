import { Tracer, type CodeLabDemo } from '../../domain/codelab'

export const ch3Demos: CodeLabDemo[] = [
  {
    id: 'ch3-printf',
    chapter: 3,
    title: 'printf 格式化输出模拟',
    description: '观察 %d、%c、%f、%s 如何把内存中的值按不同格式输出。',
    code: [
      'int i = 65;',
      'char c = \'A\';',
      'float f = 3.14159;',
      'printf("%d %c %f", i, c, f);',
    ],
    editable: [{ name: 'i', label: '整数 i', type: 'int', default: '65', min: 0, max: 255 }],
    prediction: { prompt: 'printf("%d %c %f", 65, \'A\', 3.14159) 输出什么？', answer: '65 A 3.141590' },
    run(initial) {
      const i = Number(initial.i)
      const t = new Tracer([
        { name: 'i', value: String(i) }, { name: 'c', value: String.fromCharCode(i) }, { name: 'f', value: '3.14159' },
      ])
      t.step(1, { note: 'i = ' + i })
      t.step(2, { note: "c = 'A'（ASCII " + i + '）' })
      t.step(3, { note: 'f = 3.14159' })
      t.step(4, { output: i + ' ' + String.fromCharCode(i) + ' 3.141590', note: '%d 输出整数，%c 输出字符，%f 输出小数' })
      return { initialVars: t.getInitial(), steps: t.steps }
    },
  },

  {
    id: 'ch3-scanf',
    chapter: 3,
    title: 'scanf 格式控制与地址匹配',
    description: 'scanf 必须传变量地址 &a，把输入值写进变量。',
    code: [
      'int a;',
      'scanf("%d", &a);',
      'printf("%d", a);',
    ],
    editable: [{ name: 'input', label: '输入的值', type: 'int', default: '42', min: -999, max: 999 }],
    prediction: { prompt: '输入 42 后，变量 a 的值是多少？', answer: '42' },
    run(initial) {
      const input = Number(initial.input)
      const t = new Tracer([
        { name: 'a', value: '?', kind: 'scalar', address: '0x2000' },
      ])
      t.step(1, { note: '定义 int a，地址 0x2000' })
      t.step(2, { note: 'scanf("%d", &a)：把输入 ' + input + ' 写入地址 0x2000' })
      t.set('a', String(input))
      t.step(2, { note: 'a 的值变为 ' + input })
      t.step(3, { output: String(input), note: '输出 a = ' + input })
      return { initialVars: t.getInitial(), steps: t.steps }
    },
  },

  {
    id: 'ch3-ascii',
    chapter: 3,
    title: '字符与 ASCII 编码转换',
    description: '字符按 ASCII 码存放，\'A\' 就是整数 65，可以互相转换。',
    code: [
      'char c = \'A\';',
      'int code = c;',
      'char c2 = code + 32;',
      'printf("%c %d %c", c, code, c2);',
    ],
    editable: [{ name: 'ch', label: '字符', type: 'text', default: 'A' }],
    prediction: { prompt: "输入 'A'，输出什么？", answer: 'A 65 a' },
    run(initial) {
      const ch = (initial.ch || 'A').charAt(0)
      const code = ch.charCodeAt(0)
      const c2 = String.fromCharCode(code + 32)
      const t = new Tracer([
        { name: 'c', value: ch }, { name: 'code', value: '?' }, { name: 'c2', value: '?' },
      ])
      t.step(1, { note: "c = '" + ch + "'（ASCII " + code + '）' })
      t.set('code', String(code))
      t.step(2, { note: 'code = c = ' + code + '（字符转整数）' })
      t.set('c2', c2)
      t.step(3, { note: 'c2 = code + 32 = ' + (code + 32) + " → '" + c2 + "'（大写转小写）" })
      t.step(4, { output: ch + ' ' + code + ' ' + c2, note: '输出字符、整数、转换后的字符' })
      return { initialVars: t.getInitial(), steps: t.steps }
    },
  },
]
