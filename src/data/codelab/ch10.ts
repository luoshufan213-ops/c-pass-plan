import { Tracer, type CodeLabDemo } from '../../domain/codelab'

export const ch10Demos: CodeLabDemo[] = [
  {
    id: 'ch10-file',
    chapter: 10,
    title: '文件打开、写入、关闭全过程',
    description: 'fopen 打开 → fputc 写入 → fclose 关闭。',
    code: [
      'FILE *fp;',
      'fp = fopen("data.txt", "w");',
      'fputc(\'A\', fp);',
      'fputc(\'B\', fp);',
      'fclose(fp);',
    ],
    editable: [{ name: 'mode', label: '打开模式', type: 'select', default: 'w', options: ['w', 'a', 'r'] }],
    prediction: { prompt: 'w 模式写入 AB 后，文件内容是什么？', answer: 'AB（w 先清空再写）' },
    run(initial) {
      const mode = initial.mode || 'w'
      const t = new Tracer([
        { name: 'fp', value: '?', kind: 'pointer' },
        { name: '文件', value: '（空）', kind: 'string', elements: [] },
      ])
      t.step(1, { note: '定义文件指针 fp' })
      t.set('fp', '文件信息区', { kind: 'pointer', target: 'data.txt' })
      if (mode === 'w') {
        t.step(2, { note: 'fopen("data.txt","w")：w 模式，清空已有内容（若存在）' })
      } else if (mode === 'a') {
        t.step(2, { note: 'fopen("data.txt","a")：a 模式，追加到文件末尾' })
      } else {
        t.step(2, { note: 'fopen("data.txt","r")：r 模式，只读（文件须存在）', warning: '若文件不存在，fopen 返回 NULL' })
      }
      if (mode !== 'r') {
        t.set('文件', 'A', { kind: 'string', elements: ['A'] })
        t.step(3, { note: 'fputc(\'A\')：写入字符 A' })
        t.set('文件', 'AB', { kind: 'string', elements: ['A', 'B'] })
        t.step(4, { note: 'fputc(\'B\')：写入字符 B' })
      }
      t.set('fp', '已关闭', { kind: 'pointer' })
      t.step(5, { note: 'fclose(fp)：关闭文件，释放资源' })
      return { initialVars: t.getInitial(), steps: t.steps }
    },
  },
]
