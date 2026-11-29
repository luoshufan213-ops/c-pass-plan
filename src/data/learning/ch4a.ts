import type { LearningContent } from '../../domain/learning'

// 第4章 选择结构程序设计 · 学习内容（k4-01 ~ k4-07）
export const ch4a: LearningContent[] = [
  {
    kpId: 'k4-01',
    plain: '关系运算符用来比较两个值的大小，C 语言提供 6 种：<、<=、>、>=、==、!=。其中 <、<=、>、>= 的优先级相同（较高），== 和 != 的优先级相同（较低）。关系运算符的优先级低于算术运算符、高于赋值运算符。',
    syntax: {
      template: '<   <=   >   >=   （优先级高，相同）\n==  !=            （优先级低，相同）',
      points: [
        '6 种关系运算符：<、<=、>、>=、==、!=。',
        '< <= > >= 优先级相同（较高）。',
        '== != 优先级相同（较低）。',
        '优先级：算术 > 关系 > 赋值。',
      ],
    },
    example: {
      lines: [
        { code: 'c > a + b', note: '先算 a+b，再比较（算术优先）' },
        { code: 'a = b > c', note: '先算 b>c，再赋值（关系优先于赋值）' },
      ],
    },
    compare: [
      { a: '== 等于', b: '= 赋值', aDesc: '比较是否相等，返回 0/1', bDesc: '把右侧值赋给左侧，常见混淆' },
    ],
    demo: {
      kind: 'steps',
      title: '关系运算优先级',
      initialVars: [{ name: 'c>a+b', value: '?' }],
      steps: [
        { code: '先算 a+b', vars: [{ name: 'a+b', value: '和' }], note: '算术优先' },
        { code: '再比较 c > (a+b)', vars: [{ name: '结果', value: '0/1' }], note: '关系运算' },
      ],
    },
    exam: {
      type: '选择题',
      note: '关系运算符优先级与 ==/= 的区分是高频易混点。',
      stem: '下列运算符中，属于关系运算符且优先级最高的是（ ）。',
      answer: '<、<=、>、>=（较高一组）',
    },
    quiz: [
      { id: 'q1', type: 'choice', stem: '6 种关系运算符中，优先级较高的一组是（ ）。', options: ['< <= > >=', '== !=', '&& ||', '= +='], answer: 'A', explanation: '< <= > >= 优先级较高。' },
      { id: 'q2', type: 'judge', stem: '== 和 = 含义相同。', answer: '×', explanation: '== 是等于，= 是赋值。', misconception: '== 比较相等，= 是赋值，不能混淆。' },
      { id: 'q3', type: 'fill', stem: 'c > a + b 等效于 c > (____)。', answer: 'a+b', explanation: '算术优先于关系。' },
    ],
    variant: { id: 'v1', type: 'judge', stem: 'a == b 表示把 b 赋给 a。', answer: '×', explanation: '== 是比较相等。' },
  },

  {
    kpId: 'k4-02',
    plain: '关系表达式是用关系运算符把两个数值连接起来的式子，如 x>0、a+b>c。它的结果是一个「逻辑值」：真或假。在 C 语言里，用 1 表示真、0 表示假。例如 a>b 成立，值就是 1；不成立就是 0。',
    syntax: {
      template: 'x > 0        // 关系表达式\na > b        // 成立为 1，不成立为 0',
      points: [
        '关系表达式：用关系运算符连接两个数值。',
        '值是一个逻辑值：真或假。',
        'C 中用 1 表示真，0 表示假。',
        '例 a=3,b=2 时 a>b 值为 1。',
      ],
    },
    example: {
      lines: [
        { code: 'int a = 3, b = 2, c = 1;', note: '定义' },
        { code: 'a > b;', note: '3>2 成立，值为 1' },
        { code: 'b + c > a;', note: '3>3 不成立，值为 0' },
      ],
    },
    compare: [
      { a: '真（1）', b: '假（0）', aDesc: '关系成立，值为 1', bDesc: '关系不成立，值为 0' },
    ],
    demo: {
      kind: 'slider',
      title: 'a>b 的值随 a 变化',
      varLabel: 'a',
      min: 1,
      max: 5,
      points: [
        { n: 1, result: '1>3 为假，值 0' },
        { n: 2, result: '2>3 为假，值 0' },
        { n: 3, result: '3>3 为假，值 0' },
        { n: 4, result: '4>3 为真，值 1' },
        { n: 5, result: '5>3 为真，值 1' },
      ],
    },
    exam: {
      type: '选择题',
      note: '关系表达式值为 1/0 是基础考点。',
      stem: '若 a=3,b=2，则 a>b 的值是（ ）。',
      answer: '1',
    },
    quiz: [
      { id: 'q1', type: 'fill', stem: '关系表达式成立时值为____，不成立时值为____。', answer: '1|0', explanation: '真=1，假=0。' },
      { id: 'q2', type: 'choice', stem: 'a=3,b=2,c=1 时，b+c>a 的值是（ ）。', options: ['1', '0', '3', '不确定'], answer: 'B', explanation: '3>3 不成立，值 0。' },
      { id: 'q3', type: 'judge', stem: '关系表达式的值是逻辑值（真或假）。', answer: '√', explanation: '关系表达式结果为 0/1。' },
    ],
    variant: { id: 'v1', type: 'fill', stem: '若 x=5，则 x>3 的值是____。', answer: '1', explanation: '5>3 成立。' },
  },

  {
    kpId: 'k4-03',
    plain: '逻辑运算符有 3 种：&&（逻辑与）、||（逻辑或）、!（逻辑非）。&& 和 || 是双目运算符，! 是单目运算符。&& 只有两边都为真才为真；|| 只要一边为真就为真；! 取反。它们的真值表是判断复合条件的基础。',
    syntax: {
      template: 'a && b    // 与：都真才真\na || b    // 或：有真就真\n!a        // 非：取反',
      points: [
        '&& 逻辑与，|| 逻辑或，! 逻辑非。',
        '&& 和 || 是双目，! 是单目。',
        '&& 都真才真，|| 有真就真。',
        '! 真变假、假变真。',
      ],
    },
    example: {
      lines: [
        { code: 'int a = 1, b = 0;', note: '定义' },
        { code: 'a && b;', note: '1 && 0，值为 0' },
        { code: 'a || b;', note: '1 || 0，值为 1' },
        { code: '!a;', note: '!1，值为 0' },
      ],
    },
    compare: [
      { a: '&& 逻辑与', b: '|| 逻辑或', aDesc: '两边都真才为真', bDesc: '一边真就为真' },
    ],
    demo: {
      kind: 'steps',
      title: '逻辑运算真值表',
      initialVars: [{ name: 'a', value: '真' }, { name: 'b', value: '真' }],
      steps: [
        { code: 'a && b = 真', vars: [{ name: '&&', value: '真' }], note: '都真才真' },
        { code: 'a || b = 真', vars: [{ name: '||', value: '真' }], note: '有真就真' },
        { code: '!a = 假', vars: [{ name: '!a', value: '假' }], note: '取反' },
      ],
    },
    exam: {
      type: '选择题',
      note: '样卷选择第 5 题：3>2 && 2>1 的值为 1。',
      stem: '表达式 3>2 && 2>1 的值是（ ）。',
      answer: '1',
    },
    quiz: [
      { id: 'q1', type: 'fill', stem: '3 种逻辑运算符是 &&、|| 和____。', answer: '!', explanation: '逻辑非 !。' },
      { id: 'q2', type: 'choice', stem: '1 && 0 的值是（ ）。', options: ['0', '1', '2', '不确定'], answer: 'A', explanation: '有一边为假，&& 为假。' },
      { id: 'q3', type: 'choice', stem: '0 || 1 的值是（ ）。', options: ['0', '1', '2', '不确定'], answer: 'B', explanation: '有一边为真，|| 为真。' },
    ],
    variant: { id: 'v1', type: 'fill', stem: '!0 的值是____。', answer: '1', explanation: '非 0 取反为 1。' },
  },

  {
    kpId: 'k4-04',
    plain: '逻辑运算符之间的优先级：! 最高，然后依次是 &&、||。与其他运算符相比：! 高于算术运算符，算术高于关系运算符，关系高于 && 和 ||，&& 和 || 高于赋值运算符。所以 !a || a>b 可以写成 (!a) || (a>b)。',
    syntax: {
      template: '优先级从高到低：\n!  >  算术  >  关系  >  && 和 ||  >  赋值',
      points: [
        '! 是逻辑运算中优先级最高的。',
        '! > 算术 > 关系 > &&|| > 赋值。',
        '&& 高于 ||。',
        '(a>b) && (x>y) 可写成 a>b && x>y。',
      ],
    },
    example: {
      lines: [
        { code: '(a>b) && (x>y)', note: '可省略括号写成 a>b && x>y' },
        { code: '(!a) || (a>b)', note: '可写成 !a || a>b' },
      ],
    },
    compare: [
      { a: '!（最高）', b: '&&（高于 ||）', aDesc: '逻辑非优先级最高', bDesc: '逻辑与高于逻辑或' },
    ],
    demo: {
      kind: 'steps',
      title: '逻辑运算优先级',
      initialVars: [{ name: '表达式', value: '!a || a>b' }],
      steps: [
        { code: '先算 !a', vars: [{ name: '!a', value: '?' }], note: '! 最高' },
        { code: '再算 a>b', vars: [{ name: 'a>b', value: '?' }], note: '关系运算' },
        { code: '最后 ||', vars: [{ name: '||', value: '?' }], note: '|| 最低' },
      ],
    },
    exam: {
      type: '选择题',
      note: '逻辑运算优先级是复合条件的易错点。',
      stem: '下列运算符中优先级最高的是（ ）。',
      answer: '!（逻辑非）',
    },
    quiz: [
      { id: 'q1', type: 'choice', stem: '下列优先级最高的是（ ）。', options: ['!', '&&', '||', '='], answer: 'A', explanation: '! 最高。' },
      { id: 'q2', type: 'judge', stem: '&& 的优先级高于 ||。', answer: '√', explanation: '&& 高于 ||。' },
      { id: 'q3', type: 'fill', stem: '! 的优先级____（高于/低于）算术运算符。', answer: '高于', explanation: '! 高于算术。' },
    ],
    variant: { id: 'v1', type: 'judge', stem: '(a>b) && (x>y) 可以省略括号写成 a>b && x>y。', answer: '√', explanation: '关系优先于 &&。' },
  },

  {
    kpId: 'k4-05',
    plain: 'C 语言判断一个量是否为「真」的规则是：以 0 为假，非 0 为真。也就是说，任何非零的值（如 1、2、-1）都当作真。逻辑运算的结果仍用 1 表示真、0 表示假。所以 !4 的值是 0（4 非 0 是真，取反为假）。',
    syntax: {
      template: '判断真假：0 为假，非 0 为真\n!4 的值是 0（4 非 0 为真，取反为假）',
      points: [
        '判断真假：0 为假，非 0 为真。',
        '非零数值都当作真。',
        '逻辑结果仍用 1/0 表示。',
        '!4 = 0，因为 4 是真。',
      ],
    },
    example: {
      lines: [
        { code: 'int a = 4, b = 5;', note: '定义' },
        { code: '!a;', note: '4 为真，!4 为 0' },
        { code: 'a && b;', note: '都非 0，值为 1' },
      ],
    },
    compare: [
      { a: '0（假）', b: '非 0（真）', aDesc: '任何 0 值都是假', bDesc: '1、2、-1 等非零都算真' },
    ],
    demo: {
      kind: 'steps',
      title: '非 0 为真',
      initialVars: [{ name: 'a', value: '4' }],
      steps: [
        { code: '判断 !a', vars: [{ name: 'a', value: '4(真)' }], note: '4 非 0，为真' },
        { code: '!4 = 0', vars: [{ name: '!a', value: '0' }], note: '取反为假' },
      ],
    },
    exam: {
      type: '选择题',
      note: '非 0 为真是逻辑判断的重要规则。',
      stem: '若 a=4，则 !a 的值是（ ）。',
      answer: '0',
    },
    quiz: [
      { id: 'q1', type: 'fill', stem: '判断真假时，____为假，非 0 为真。', answer: '0', explanation: '0 为假。' },
      { id: 'q2', type: 'choice', stem: '!4 的值是（ ）。', options: ['0', '1', '4', '-4'], answer: 'A', explanation: '4 为真，取反为 0。' },
      { id: 'q3', type: 'choice', stem: '4 && 0 || 2 的值是（ ）。', options: ['0', '1', '2', '4'], answer: 'B', explanation: '4&&0=0，0||2=1（2 为真）。' },
    ],
    variant: { id: 'v1', type: 'fill', stem: '若 a=-3，则 !a 的值是____。', answer: '0', explanation: '-3 非 0 为真，取反为 0。' },
  },

  {
    kpId: 'k4-06',
    plain: '数学里的 1<x<10 不能直接照搬到 C 语言！C 会先算 1<x 得到 0 或 1，再用这个 0/1 与 10 比较，结果永远为真（因为 0 和 1 都小于 10）。正确写法是 1<x && x<10，用逻辑与连接两个关系表达式。',
    syntax: {
      template: '1 < x < 10      // 错误：先算 1<x 得 0/1，再与 10 比\n1 < x && x < 10  // 正确：且关系',
      points: [
        '1<x<10 不能可靠表示数学的 1<x<10。',
        'C 先算 1<x 得 0/1，再与 10 比较。',
        '正确写法：1<x && x<10。',
        '用 && 连接两个关系表达式。',
      ],
    },
    example: {
      lines: [
        { code: 'int x = 5;', note: '定义' },
        { code: '1 < x < 10;', note: '先算 1<5 得 1，再 1<10 得 1' },
        { code: '1 < x && x < 10;', note: '正确：1<5 且 5<10' },
      ],
    },
    compare: [
      { a: '1<x<10（错误）', b: '1<x && x<10（正确）', aDesc: '结果恒为真（0/1 都小于 10）', bDesc: '正确判断 x 在区间内' },
    ],
    demo: {
      kind: 'steps',
      title: '1<x<10 的陷阱',
      initialVars: [{ name: 'x', value: '5' }],
      steps: [
        { code: '先算 1<x → 1', vars: [{ name: '1<x', value: '1' }], note: '1<5 为真' },
        { code: '再算 1<10 → 1', vars: [{ name: '结果', value: '1' }], note: '1<10 恒为真' },
        { code: '即使 x=100 也恒为真', vars: [{ name: '结论', value: '错误' }], note: '必须用 &&' },
      ],
    },
    exam: {
      type: '判断题',
      note: '样卷判断第 5 题：1<x<10 不能可靠表示。',
      stem: '判断：表达式 1<x<10 能可靠表示数学上的 1<x<10。',
      answer: '×（应写 1<x && x<10）',
    },
    quiz: [
      { id: 'q1', type: 'judge', stem: '1<x<10 能可靠表示数学上的 1<x<10。', answer: '×', explanation: '应写 1<x && x<10。', misconception: 'C 中 1<x<10 先算 1<x 得 0/1，再与 10 比较，恒为真。' },
      { id: 'q2', type: 'fill', stem: '表示 1<x<10 应写 1<x ____ x<10。', answer: '&&', explanation: '用逻辑与。' },
      { id: 'q3', type: 'fill', stem: '1<x<10 会先计算____得到 0 或 1。', answer: '1<x', explanation: '先算关系 1<x。' },
    ],
    variant: { id: 'v1', type: 'fill', stem: '表示 x 在 [0,10] 区间（含端点）应写 0<=x ____ x<=10。', answer: '&&', explanation: '0<=x && x<=10。' },
  },

  {
    kpId: 'k4-07',
    plain: 'if 语句有两种形式：① if(表达式) 语句；② if(表达式) 语句1 else 语句2。表达式为真（非 0）执行 if 分支，为假（0）执行 else 分支（若有）。if 中的语句可以是简单语句、复合语句，或另一个 if 语句。',
    syntax: {
      template: 'if (表达式) 语句;                    // 形式一\nif (表达式) 语句1; else 语句2;      // 形式二',
      points: [
        '形式一：if(表达式) 语句。',
        '形式二：if(表达式) 语句1 else 语句2。',
        '表达式为真执行 if 分支，为假执行 else 分支。',
        '语句可为简单语句、复合语句或另一 if。',
      ],
    },
    example: {
      lines: [
        { code: 'if (a >= b) max = a;', note: '形式一：真则 max=a' },
        { code: 'if (a >= b) max = a;', note: '形式二开头' },
        { code: 'else max = b;', note: '假则 max=b' },
      ],
    },
    compare: [
      { a: 'if(表达式) 语句', b: 'if...else...', aDesc: '只有真分支，无 else', bDesc: '真、假各一个分支' },
    ],
    demo: {
      kind: 'steps',
      title: 'if-else 分支选择',
      initialVars: [{ name: '条件', value: 'a>=b' }],
      steps: [
        { code: '判断 a>=b', vars: [{ name: '条件', value: '真/假' }], note: '判断' },
        { code: '真 → max=a', vars: [{ name: 'max', value: 'a' }], note: '真分支' },
        { code: '假 → max=b', vars: [{ name: 'max', value: 'b' }], note: '假分支' },
      ],
    },
    exam: {
      type: '选择题',
      note: '样卷选择第 6 题：if-else 分支执行。',
      stem: 'int a=2,b=3; 使 x 为 3 的是（ ）。',
      answer: 'if(a>b) x=a; else x=b;',
    },
    quiz: [
      { id: 'q1', type: 'choice', stem: 'if 语句有几种形式？', options: ['1 种', '2 种', '3 种', '4 种'], answer: 'B', explanation: '有 else 和无 else 两种。' },
      { id: 'q2', type: 'judge', stem: 'if 表达式为假（0）时，执行 else 分支。', answer: '√', explanation: '为假执行 else。' },
      { id: 'q3', type: 'fill', stem: 'int a=2,b=3; if(a>b) x=a; else x=____。', answer: 'b', explanation: 'a>b 为假，x=b。' },
    ],
    variant: { id: 'v1', type: 'fill', stem: 'int a=5,b=3; if(a>b) x=a; else x=b; 后 x=____。', answer: '5', explanation: '5>3 为真，x=a=5。' },
  },
]
