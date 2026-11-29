import { Tracer, type CodeLabDemo } from '../../domain/codelab'

export const ch9Demos: CodeLabDemo[] = [
  {
    id: 'ch9-struct',
    chapter: 9,
    title: '结构体成员组织与点/箭头运算符',
    description: '结构体变量用 . 访问成员，结构体指针用 -> 访问。',
    code: [
      'struct Student { int id; float score; };',
      'struct Student s, *p = &s;',
      's.id = 10101;',
      's.score = 89.5;',
      'printf("%d %.1f", p->id, (*p).score);',
    ],
    editable: [{ name: 'id', label: '学号', type: 'int', default: '10101', min: 0, max: 99999 }],
    prediction: { prompt: 'p->id 输出什么？', answer: '10101' },
    run(initial) {
      const id = Number(initial.id)
      const t = new Tracer([
        { name: 's', value: '{id:?, score:?}', kind: 'struct' },
        { name: 'p', value: '&s', kind: 'pointer', target: 's' },
      ])
      t.step(1, { note: '声明结构体类型 Student' })
      t.step(2, { note: '定义 s，p 指向 s' })
      t.set('s', '{id:' + id + ', score:89.5}', { kind: 'struct' })
      t.step(3, { note: 's.id = ' + id + '（用 . 访问）' })
      t.step(5, { output: id + ' 89.5', note: 'p->id 等价 (*p).id，输出 ' + id + ' 89.5' })
      return { initialVars: t.getInitial(), steps: t.steps }
    },
  },
]
