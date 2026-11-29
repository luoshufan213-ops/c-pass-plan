import { Tracer, type CodeLabDemo } from '../../domain/codelab'

export const extraDemos: CodeLabDemo[] = [
  {
    id: 'ch5-dowhile',
    chapter: 5,
    title: 'do-while 循环逐步执行',
    description: 'do-while 先执行循环体再判断，至少执行一次。',
    code: [
      'int i = 1, sum = 0;',
      'do {',
      '    sum = sum + i;',
      '    i++;',
      '} while (i <= 4);',
      'printf("%d", sum);',
    ],
    editable: [{ name: 'n', label: '上界 n', type: 'int', default: '4', min: 1, max: 8 }],
    prediction: { prompt: '1~4 的和是多少？', answer: '10' },
    run(initial) {
      const n = Number(initial.n)
      const t = new Tracer([{ name: 'i', value: '1' }, { name: 'sum', value: '0' }])
      t.step(1, { note: 'i=1, sum=0' })
      let i = 1, sum = 0
      do {
        t.step(2, { note: 'do：直接进入循环体' })
        sum = sum + i
        t.set('sum', String(sum))
        t.step(3, { note: 'sum = ' + (sum - i) + ' + ' + i + ' = ' + sum })
        i++
        t.set('i', String(i))
        t.step(4, { note: 'i++ → i = ' + i })
        t.step(5, { condition: 'i <= ' + n + ' ? ' + i + ' <= ' + n + ' → ' + (i <= n ? '真' : '假') })
      } while (i <= n)
      t.step(6, { output: String(sum), note: '输出 sum = ' + sum })
      return { initialVars: t.getInitial(), steps: t.steps }
    },
  },

  {
    id: 'ch6-select',
    chapter: 6,
    title: '选择排序逐步比较与交换',
    description: '每轮找最小元素下标 k，再与 a[i] 交换。',
    code: [
      'int a[5] = {5, 2, 4, 1, 3};',
      'for (i = 0; i < 4; i++) {',
      '    k = i;',
      '    for (j = i+1; j < 5; j++)',
      '        if (a[j] < a[k]) k = j;',
      '    t = a[i]; a[i] = a[k]; a[k] = t;',
      '}',
    ],
    editable: [],
    prediction: { prompt: '排序后数组是什么？', answer: '1 2 3 4 5' },
    run() {
      const a = [5, 2, 4, 1, 3]
      const t = new Tracer([{ name: 'a', value: '[' + a.join(',') + ']', kind: 'array', elements: a.map(String) }, { name: 'k', value: '?' }])
      t.step(1, { note: '初始 [' + a.join(', ') + ']' })
      for (let i = 0; i < 4; i++) {
        t.step(2, { note: '第 ' + (i + 1) + ' 轮' })
        let k = i
        t.set('k', String(k))
        t.step(3, { note: 'k = ' + i + '（假设 a[' + i + '] 最小）' })
        for (let j = i + 1; j < 5; j++) {
          t.set('a', '[' + a.join(',') + ']', { kind: 'array', elements: a.map(String), target: String(j) })
          t.step(4, { condition: 'a[' + j + '] < a[' + k + '] ? ' + a[j] + ' < ' + a[k] + ' → ' + (a[j] < a[k] ? '真' : '假') })
          if (a[j] < a[k]) {
            k = j
            t.set('k', String(k))
            t.step(5, { note: '找到更小，k = ' + j })
          }
        }
        const tmp = a[i]; a[i] = a[k]; a[k] = tmp
        t.set('a', '[' + a.join(',') + ']', { kind: 'array', elements: a.map(String) })
        t.step(6, { note: '交换 a[' + i + '] 与 a[' + k + ']，结果 [' + a.join(', ') + ']' })
      }
      return { initialVars: t.getInitial(), steps: t.steps }
    },
  },

  {
    id: 'ch6-matrix',
    chapter: 6,
    title: '二维数组内存排列',
    description: '二维数组按行连续存储，a[i][j] 定位到第 i 行第 j 列。',
    code: [
      'int a[3][3] = {{1,2,3},{4,5,6},{7,8,9}};',
      'int x = a[1][2];',
      'printf("%d", x);',
    ],
    editable: [{ name: 'i', label: '行 i', type: 'int', default: '1', min: 0, max: 2 }, { name: 'j', label: '列 j', type: 'int', default: '2', min: 0, max: 2 }],
    prediction: { prompt: 'a[1][2] 的值是多少？', answer: '6' },
    run(initial) {
      const i = Number(initial.i), j = Number(initial.j)
      const m = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]
      const t = new Tracer([{ name: 'a', value: '[3×3 矩阵]', kind: 'array', elements: ['1','2','3','4','5','6','7','8','9'], target: String(i * 3 + j) }])
      t.step(1, { note: '3×3 矩阵按行连续存储，内存顺序 1,2,3,4,5,6,7,8,9' })
      if (i >= 0 && i < 3 && j >= 0 && j < 3) {
        t.set('x', String(m[i][j]))
        t.step(2, { note: 'a[' + i + '][' + j + '] 是第 ' + i + ' 行第 ' + j + ' 列，内存下标 ' + (i * 3 + j) })
        t.step(3, { output: String(m[i][j]), note: '输出 ' + m[i][j] })
      } else {
        t.step(2, { warning: '下标越界！行列范围都是 0~2' })
      }
      return { initialVars: t.getInitial(), steps: t.steps }
    },
  },

  {
    id: 'ch6-strcpy',
    chapter: 6,
    title: 'strcpy 字符串复制',
    description: '逐字符复制直到 \\0，并补上结束标志。',
    code: [
      'char a[] = "China";',
      'char b[10];',
      'strcpy(b, a);',
      'printf("%s", b);',
    ],
    editable: [{ name: 'src', label: '源字符串', type: 'text', default: 'China' }],
    prediction: { prompt: '复制后 b 的内容是什么？', answer: 'China' },
    run(initial) {
      const src = initial.src || 'China'
      const t = new Tracer([{ name: 'a', value: '"' + src + '"', kind: 'string', elements: [...src.split(''), '\\0'] }, { name: 'b', value: '空', kind: 'string', elements: [] }])
      t.step(1, { note: 'a = "' + src + '"' })
      t.step(2, { note: 'b 已分配空间' })
      const chars = src.split('')
      let b = ''
      for (let k = 0; k < chars.length; k++) {
        b += chars[k]
        t.set('b', '"' + b + '"', { kind: 'string', elements: [...b.split('')] })
        t.step(3, { note: '复制第 ' + (k + 1) + ' 个字符：b = "' + b + '"' })
      }
      t.set('b', '"' + b + '"', { kind: 'string', elements: [...b.split(''), '\\0'] })
      t.step(3, { note: '补上结束标志 \\0' })
      t.step(4, { output: src, note: '输出 b = "' + src + '"' })
      return { initialVars: t.getInitial(), steps: t.steps }
    },
  },

  {
    id: 'ch6-strcat',
    chapter: 6,
    title: 'strcat 字符串连接',
    description: '把串 2 接到串 1 末尾（strcmp 比较两串，返回 0/正/负）。',
    code: [
      'char s1[20] = "Hello ";',
      'char s2[] = "world";',
      'strcat(s1, s2);',
      'printf("%s", s1);',
    ],
    editable: [{ name: 's1', label: '字符串1', type: 'text', default: 'Hello' }, { name: 's2', label: '字符串2', type: 'text', default: 'world' }],
    prediction: { prompt: '连接后 s1 是什么？', answer: 'Helloworld' },
    run(initial) {
      const s1 = initial.s1 || 'Hello', s2 = initial.s2 || 'world'
      const t = new Tracer([{ name: 's1', value: '"' + s1 + '"', kind: 'string', elements: [...s1.split(''), '\\0'] }, { name: 's2', value: '"' + s2 + '"', kind: 'string', elements: [...s2.split(''), '\\0'] }])
      t.step(1, { note: 's1 = "' + s1 + '", s2 = "' + s2 + '"' })
      t.step(3, { note: '找到 s1 的 \\0 位置' })
      t.set('s1', '"' + s1 + s2 + '"', { kind: 'string', elements: [...(s1 + s2).split(''), '\\0'] })
      t.step(3, { note: '把 s2 接到 s1 末尾：s1 = "' + s1 + s2 + '"' })
      t.step(4, { output: s1 + s2, note: '输出 "' + s1 + s2 + '"（strcmp 用于比较，返回 0=相等）' })
      return { initialVars: t.getInitial(), steps: t.steps }
    },
  },

  {
    id: 'ch7-scope',
    chapter: 7,
    title: '局部变量与 static 生存期',
    description: 'auto 局部变量每次调用重新初始化，static 保留上次的值。',
    code: [
      'int f() {',
      '    static int s = 1;',
      '    s = s + 1;',
      '    return s;',
      '}',
      'f(); f(); f();  // 2, 3, 4',
    ],
    editable: [],
    prediction: { prompt: '三次调用 f() 的返回值依次是？', answer: '2、3、4（static 保留）' },
    run() {
      const t = new Tracer([{ name: 's(static)', value: '1' }])
      t.step(2, { note: 'static int s = 1：只在第一次调用时初始化' })
      let s = 1
      for (let k = 1; k <= 3; k++) {
        s = s + 1
        t.set('s(static)', String(s))
        t.step(3, { note: '第 ' + k + ' 次调用：s = s + 1 = ' + s })
        t.step(4, { note: '返回 ' + s })
      }
      t.step(6, { output: '2 3 4', note: '若用 auto int s=1 则每次都从 1 开始，三次都返回 2' })
      return { initialVars: t.getInitial(), steps: t.steps }
    },
  },

  {
    id: 'ch8-swap',
    chapter: 8,
    title: '通过指针修改实参（swap）',
    description: '传地址才能交换实参的值，传值则不行。',
    code: [
      'void swap(int *p1, int *p2) {',
      '    int t = *p1;',
      '    *p1 = *p2;',
      '    *p2 = t;',
      '}',
      'int a = 5, b = 9;',
      'swap(&a, &b);',
    ],
    editable: [{ name: 'a', label: 'a', type: 'int', default: '5', min: 0, max: 20 }, { name: 'b', label: 'b', type: 'int', default: '9', min: 0, max: 20 }],
    prediction: { prompt: '交换后 a、b 的值是多少？', answer: 'a=9, b=5' },
    run(initial) {
      let a = Number(initial.a), b = Number(initial.b)
      const t = new Tracer([{ name: 'a', value: String(a) }, { name: 'b', value: String(b) }, { name: 'p1', value: '&a', kind: 'pointer', target: 'a' }, { name: 'p2', value: '&b', kind: 'pointer', target: 'b' }])
      t.step(6, { note: 'a=' + a + ', b=' + b })
      t.step(7, { note: 'swap(&a, &b)：p1 指向 a，p2 指向 b' })
      t.set('t', String(a))
      t.step(2, { note: 't = *p1 = ' + a })
      const tmp = a; a = b
      t.set('a', String(a))
      t.step(3, { note: '*p1 = *p2：a 变为 ' + a })
      b = tmp
      t.set('b', String(b))
      t.step(4, { note: '*p2 = t：b 变为 ' + b })
      t.step(7, { output: a + ' ' + b, note: '交换完成：a=' + a + ', b=' + b })
      return { initialVars: t.getInitial(), steps: t.steps }
    },
  },

  {
    id: 'ch8-arraymove',
    chapter: 8,
    title: '指针在数组中的移动',
    description: 'p++ 让指针指向下一个元素，*p 修改所指元素。',
    code: [
      'int a[3] = {10, 20, 30};',
      'int *p = a;',
      'p++;',
      '*p = 99;',
      'printf("%d", a[1]);',
    ],
    editable: [],
    prediction: { prompt: '执行后 a[1] 的值是多少？', answer: '99' },
    run() {
      const a = [10, 20, 30]
      const t = new Tracer([{ name: 'a', value: '[10,20,30]', kind: 'array', elements: ['10', '20', '30'] }, { name: 'p', value: '&a[0]', kind: 'pointer', target: 'a[0]' }])
      t.step(1, { note: 'a = [10, 20, 30]' })
      t.step(2, { note: 'p = a，指向 a[0]' })
      t.set('p', '&a[1]', { kind: 'pointer', target: 'a[1]' })
      t.step(3, { note: 'p++：p 指向下一个元素 a[1]' })
      a[1] = 99
      t.set('a', '[10,99,30]', { kind: 'array', elements: ['10', '99', '30'], target: '1' })
      t.step(4, { note: '*p = 99：等价 a[1] = 99' })
      t.step(5, { output: '99', note: '输出 a[1] = 99' })
      return { initialVars: t.getInitial(), steps: t.steps }
    },
  },

  {
    id: 'ch9-list',
    chapter: 9,
    title: '链表节点及指针连接',
    description: '结点含数据域 + next 指针域，next 指向下一结点。',
    code: [
      'struct Node { int data; struct Node *next; };',
      'struct Node a = {1, NULL}, b = {2, NULL}, c = {3, NULL};',
      'a.next = &b;',
      'b.next = &c;',
      '// 链表：a → b → c → NULL',
    ],
    editable: [],
    prediction: { prompt: '链表尾结点 c 的 next 是什么？', answer: 'NULL' },
    run() {
      const t = new Tracer([
        { name: 'a', value: '{1, →b}', kind: 'struct' },
        { name: 'b', value: '{2, →c}', kind: 'struct' },
        { name: 'c', value: '{3, NULL}', kind: 'struct' },
      ])
      t.step(1, { note: '定义结点类型：数据域 data + 指针域 next' })
      t.step(2, { note: '定义三个结点 a、b、c' })
      t.set('a', '{1, →b}', { kind: 'struct' })
      t.step(3, { note: 'a.next = &b' })
      t.set('b', '{2, →c}', { kind: 'struct' })
      t.step(4, { note: 'b.next = &c' })
      t.step(5, { note: '链表：a → b → c → NULL', output: '遍历：1 → 2 → 3' })
      return { initialVars: t.getInitial(), steps: t.steps }
    },
  },

  {
    id: 'ch10-random',
    chapter: 10,
    title: '顺序读写与随机读写',
    description: 'rewind/fseek 移动文件位置指针，实现随机定位。',
    code: [
      'FILE *fp = fopen("data", "r");',
      'fgetc(fp);   // 读第 1 个字符，位置后移',
      'rewind(fp);  // 位置指针回到文件头',
      'fgetc(fp);   // 又读到第 1 个字符',
    ],
    editable: [],
    prediction: { prompt: '第二次 fgetc 读到的是第几个字符？', answer: '第 1 个（rewind 回到文件头）' },
    run() {
      const t = new Tracer([
        { name: 'fp位置', value: '文件头', kind: 'scalar' },
        { name: '读到', value: '?' },
      ])
      t.step(1, { note: '打开文件，位置指针在文件头' })
      t.set('读到', 'A')
      t.set('fp位置', '第2字符')
      t.step(2, { note: 'fgetc 读 A，位置指针后移到第 2 个字符' })
      t.set('fp位置', '文件头')
      t.step(3, { note: 'rewind：位置指针回到文件头' })
      t.set('读到', 'A')
      t.set('fp位置', '第2字符')
      t.step(4, { note: 'fgetc 又读到 A（随机读可用 fseek 定位任意位置）' })
      return { initialVars: t.getInitial(), steps: t.steps }
    },
  },
]
