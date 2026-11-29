import { Tracer, type CodeLabDemo } from '../../domain/codelab'

export const extra2Demos: CodeLabDemo[] = [
  {
    id: 'ch6-strcmp',
    chapter: 6,
    title: 'strcmp 字符串比较',
    description: '自左至右逐字符比较，返回 0/正/负。',
    code: [
      'char s1[] = "abc";',
      'char s2[] = "abd";',
      'int r = strcmp(s1, s2);',
      'printf("%d", r);',
    ],
    editable: [{ name: 's1', label: '字符串1', type: 'text', default: 'abc' }, { name: 's2', label: '字符串2', type: 'text', default: 'abd' }],
    prediction: { prompt: 'strcmp("abc","abd") 返回什么？', answer: '负数（c < d）' },
    run(initial) {
      const s1 = initial.s1 || 'abc', s2 = initial.s2 || 'abd'
      const t = new Tracer([{ name: 's1', value: '"' + s1 + '"', kind: 'string', elements: [...s1.split(''), '\\0'] }, { name: 's2', value: '"' + s2 + '"', kind: 'string', elements: [...s2.split(''), '\\0'] }, { name: 'r', value: '?' }])
      t.step(1, { note: 's1 = "' + s1 + '", s2 = "' + s2 + '"' })
      let result = 0
      let cmpNote = '两串相等'
      const len = Math.max(s1.length, s2.length)
      for (let k = 0; k < len; k++) {
        const c1 = s1[k] ?? '', c2 = s2[k] ?? ''
        t.step(3, { condition: "比较 '" + c1 + "' 与 '" + c2 + "'" })
        if (c1 < c2) { result = -1; cmpNote = "s1 < s2"; t.step(3, { note: "'" + c1 + "' < '" + c2 + "'，返回负" }); break }
        if (c1 > c2) { result = 1; cmpNote = "s1 > s2"; t.step(3, { note: "'" + c1 + "' > '" + c2 + "'，返回正" }); break }
      }
      if (result === 0) t.step(3, { note: '逐字符都相同，返回 0' })
      t.set('r', result === 0 ? '0' : result < 0 ? '负' : '正')
      t.step(4, { output: result === 0 ? '0' : result < 0 ? '负' : '正', note: cmpNote })
      return { initialVars: t.getInitial(), steps: t.steps }
    },
  },

  {
    id: 'ch9-structarray',
    chapter: 9,
    title: '结构体数组与结构体指针',
    description: '结构体数组元素用 stu[i].成员，结构体指针用 p->成员。',
    code: [
      'struct Student { int id; int score; };',
      'struct Student stu[3] = {{1,90},{2,85},{3,98}};',
      'struct Student *p = &stu[0];',
      'printf("%d %d", p->id, stu[2].score);',
    ],
    editable: [],
    prediction: { prompt: 'p->id 和 stu[2].score 分别是什么？', answer: '1 和 98' },
    run() {
      const t = new Tracer([
        { name: 'stu', value: '[3 个元素]', kind: 'array', elements: ['{1,90}', '{2,85}', '{3,98}'] },
        { name: 'p', value: '&stu[0]', kind: 'pointer', target: 'stu[0]' },
      ])
      t.step(1, { note: '定义结构体类型 Student' })
      t.step(2, { note: '结构体数组 stu[3]，每个元素是结构体' })
      t.step(3, { note: 'p 指向 stu[0]' })
      t.step(4, { output: '1 98', note: 'p->id 等价 (*p).id = 1；stu[2].score 用 . 访问 = 98' })
      return { initialVars: t.getInitial(), steps: t.steps }
    },
  },

  {
    id: 'ch8-strptr',
    chapter: 8,
    title: '指针与字符串的关系',
    description: '字符指针存字符串首地址，*(p+1) 取第 2 个字符。',
    code: [
      'char *p = "ABCD";',
      'char c = *(p + 1);',
      'printf("%c", c);',
    ],
    editable: [{ name: 'k', label: '偏移 k（0~3）', type: 'int', default: '1', min: 0, max: 3 }],
    prediction: { prompt: '*(p+1) 的值是多少？', answer: "'B'" },
    run(initial) {
      const k = Number(initial.k)
      const s = 'ABCD'
      const t = new Tracer([
        { name: 'p', value: '&s[0]', kind: 'pointer', target: 's' },
        { name: 's', value: '"ABCD"', kind: 'string', elements: ['A', 'B', 'C', 'D', '\\0'], target: String(k) },
        { name: 'c', value: '?' },
      ])
      t.step(1, { note: 'p 指向字符串首字符 A' })
      t.set('p', '&s[' + k + ']', { kind: 'pointer', target: 's' })
      t.step(2, { note: 'p + ' + k + ' 指向第 ' + (k + 1) + ' 个字符 ' + s[k] })
      t.set('c', s[k])
      t.step(3, { output: s[k], note: 'c = *(' + (k === 0 ? 'p' : 'p+' + k) + ') = ' + s[k] })
      return { initialVars: t.getInitial(), steps: t.steps }
    },
  },
]
