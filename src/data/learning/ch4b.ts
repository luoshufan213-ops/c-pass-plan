import type { LearningContent } from '../../domain/learning'

// 第4章 选择结构程序设计 · 学习内容（k4-08 ~ k4-14）
export const ch4b: LearningContent[] = [
  {
    kpId: 'k4-08',
    plain: 'if 语句的 else 部分可以省略。如果只需要在条件成立时执行某操作、条件不成立时什么都不做，就可以只写 if 而不写 else。例如 if(x>0) printf("%d", x); 只在 x 为正时输出。',
    syntax: {
      template: 'if (表达式) 语句;   // else 可省略\nif (x > 0) printf("%d", x);',
      points: [
        'else 部分可以省略。',
        '只在条件成立时执行操作时，可不写 else。',
        '省略 else 后，条件不成立时什么都不做。',
        '形式一 if(表达式) 语句 就没有 else。',
      ],
    },
    example: {
      lines: [
        { code: 'if (x > 0)', note: '判断 x 是否为正' },
        { code: '    printf("%d", x);', note: '为正才输出，无 else' },
        { code: '// x<=0 时什么都不做', note: '省略 else' },
      ],
    },
    compare: [
      { a: '有 else', b: '无 else', aDesc: '真假各执行一个分支', bDesc: '仅真时执行，假时跳过' },
    ],
    demo: {
      kind: 'steps',
      title: 'else 可省略',
      initialVars: [{ name: 'x', value: '-1' }],
      steps: [
        { code: 'if(x>0) 判断', vars: [{ name: 'x>0', value: '假' }], note: 'x=-1 为假' },
        { code: '无 else，什么都不做', vars: [{ name: '结果', value: '跳过' }], note: '条件不成立跳过' },
      ],
    },
    exam: {
      type: '判断题',
      note: '样卷判断第 6 题：else 可以省略。',
      stem: '判断：if 语句的 else 部分可以省略。',
      answer: '√',
    },
    quiz: [
      { id: 'q1', type: 'judge', stem: 'if 语句的 else 部分可以省略。', answer: '√', explanation: '只需真分支时可省略 else。' },
      { id: 'q2', type: 'choice', stem: '省略 else 后，条件不成立时会（ ）。', options: ['执行空操作', '什么都不做', '程序报错', '执行 if 分支'], answer: 'B', explanation: '假时跳过，什么都不做。' },
      { id: 'q3', type: 'fill', stem: 'if(x>0) printf("%d",x); 当 x=0 时____（输出/不输出）。', answer: '不输出', explanation: '0>0 为假，无 else 不执行。' },
    ],
    variant: { id: 'v1', type: 'fill', stem: 'if(x>0) printf("%d",x); 当 x=3 时输出____。', answer: '3', explanation: '3>0 为真，输出 3。' },
  },

  {
    kpId: 'k4-09',
    plain: 'if 语句里可以再嵌一个 if 语句，形成嵌套 if，实现多层判断。关键规则是：else 总是与它上面「最近的、未配对的」if 配对。写嵌套 if 时要注意缩进和括号，避免 else 配错对象。',
    syntax: {
      template: 'if (条件1)\n    if (条件2) 语句1;\n    else 语句2;    // else 与最近的内层 if 配对',
      points: [
        '嵌套 if：if 里再含 if。',
        'else 与最近未配对的 if 配对。',
        '实现多层判断（如分档折扣）。',
        '注意缩进与括号，避免配错。',
      ],
    },
    example: {
      lines: [
        { code: 'if (number >= 500) cost = 0.15;', note: '第一层' },
        { code: 'else if (number >= 300) cost = 0.10;', note: 'else 接内层 if' },
        { code: 'else if (number >= 100) cost = 0.075;', note: '继续嵌套' },
        { code: 'else cost = 0;', note: '最后兜底' },
      ],
    },
    compare: [
      { a: '嵌套 if', b: 'else-if 链', aDesc: 'if 内再嵌 if', bDesc: 'else 后紧跟 if，形成多分支' },
    ],
    demo: {
      kind: 'steps',
      title: 'else 配对规则',
      initialVars: [{ name: 'number', value: '350' }],
      steps: [
        { code: '350>=500? 假', vars: [{ name: 'cost', value: '?' }], note: '第一层不成立' },
        { code: '350>=300? 真', vars: [{ name: 'cost', value: '0.10', highlight: true }], note: '命中 10% 档' },
      ],
    },
    exam: {
      type: '选择题',
      note: 'else 与最近未配对 if 配对是经典陷阱。',
      stem: 'else 总是与它上面（ ）的 if 配对。',
      answer: '最近的、未配对的',
    },
    quiz: [
      { id: 'q1', type: 'choice', stem: 'else 与（ ）if 配对。', options: ['最近的未配对', '最远的', '第一个', '任意'], answer: 'A', explanation: '最近未配对。' },
      { id: 'q2', type: 'judge', stem: 'if 语句中可以嵌套另一个 if 语句。', answer: '√', explanation: '嵌套 if 合法。' },
      { id: 'q3', type: 'fill', stem: '嵌套 if 用于实现____层判断。', answer: '多', explanation: '多层判断。' },
    ],
    variant: { id: 'v1', type: 'fill', stem: 'else if 链中，各条件应____（重叠/互斥）。', answer: '互斥', explanation: '各分支条件互斥，避免歧义。' },
  },

  {
    kpId: 'k4-10',
    plain: 'switch 语句实现「多分支选择」。它根据一个表达式的值，跳到匹配的 case 分支执行。一般形式：switch(表达式){ case 常量1: 语句1; case 常量2: 语句2; ... default: 语句n+1; }。各 case 后的常量不能相同。',
    syntax: {
      template: 'switch (表达式) {\n    case 常量1: 语句1; break;\n    case 常量2: 语句2; break;\n    default: 语句n+1;\n}',
      points: [
        'switch 用于多分支选择。',
        'case 后是常量表达式，不能相同。',
        'default 是可选的兜底分支。',
        '每个分支常配合 break 结束。',
      ],
    },
    example: {
      lines: [
        { code: 'switch (grade)', note: '根据 grade 分支' },
        { code: '{', note: 'switch 体' },
        { code: "    case 'A': printf(\"85~100\"); break;", note: 'A 等' },
        { code: "    case 'B': printf(\"70~84\"); break;", note: 'B 等' },
        { code: '    default: printf("error");', note: '其他' },
      ],
    },
    compare: [
      { a: 'switch 多分支', b: 'if-else 多分支', aDesc: '按相等值跳转，适合离散值', bDesc: '按条件真假判断，适合范围' },
    ],
    demo: {
      kind: 'steps',
      title: 'switch 跳转分支',
      initialVars: [{ name: 'grade', value: 'A' }],
      steps: [
        { code: 'switch(grade) 匹配', vars: [{ name: '匹配', value: 'case A' }], note: '跳到 A 分支' },
        { code: '执行 A 分支', vars: [{ name: '输出', value: '85~100' }], note: '执行语句' },
      ],
    },
    exam: {
      type: '选择题',
      note: 'switch 一般形式是基础考点。',
      stem: 'switch 语句中，各 case 后的常量（ ）。',
      answer: '不能相同',
    },
    quiz: [
      { id: 'q1', type: 'choice', stem: 'switch 语句中 case 后的常量（ ）。', options: ['可以相同', '不能相同', '必须是变量', '必须是小数'], answer: 'B', explanation: 'case 常量不能相同。' },
      { id: 'q2', type: 'fill', stem: 'switch 中可选的兜底分支关键字是____。', answer: 'default', explanation: 'default 兜底。' },
      { id: 'q3', type: 'judge', stem: 'switch 语句实现多分支选择结构。', answer: '√', explanation: 'switch 是多分支。' },
    ],
    variant: { id: 'v1', type: 'judge', stem: 'case 后可以跟变量。', answer: '×', explanation: 'case 后是常量表达式。' },
  },

  {
    kpId: 'k4-11',
    plain: 'switch 的 case 后面必须是「编译期可确定的整型常量表达式」（或字符常量），不能是运行时才能确定的变量。例如 case 5 合法，case i（i 是变量）不合法。这是判断题的高频考点。',
    syntax: {
      template: 'case 5:      // 合法：整型常量\ncase \'A\':    // 合法：字符常量\ncase i:      // 非法：i 是变量',
      points: [
        'case 后必须是编译期整型常量表达式。',
        '不能是运行时由变量输入决定的值。',
        '字符常量也可作 case（本质是整数）。',
        'case 不能相同。',
      ],
    },
    example: {
      lines: [
        { code: 'switch (n)', note: 'n 是表达式' },
        { code: '{', note: 'switch 体' },
        { code: '    case 1: ... break;', note: '合法常量' },
        { code: '    // case x: ... 非法', note: 'x 是变量不行' },
      ],
    },
    compare: [
      { a: 'case 常量（合法）', b: 'case 变量（非法）', aDesc: '编译期确定，如 5、A', bDesc: '运行时才确定，不允许' },
    ],
    demo: {
      kind: 'steps',
      title: 'case 后必须常量',
      initialVars: [{ name: 'case 5', value: '合法' }],
      steps: [
        { code: 'case 5: 合法', vars: [{ name: 'case 5', value: '合法' }], note: '编译期常量' },
        { code: 'case x: 非法', vars: [{ name: 'case x', value: '报错' }], note: 'x 是变量' },
      ],
    },
    exam: {
      type: '判断题',
      note: '样卷判断第 7 题：case 后不能由变量输入决定。',
      stem: '判断：case 后的常量表达式在程序运行时可以由变量输入决定。',
      answer: '×（须为编译期常量）',
    },
    quiz: [
      { id: 'q1', type: 'judge', stem: 'case 后的表达式可以是由变量输入决定的。', answer: '×', explanation: '须为编译期整型常量。', misconception: 'case 后是编译期常量，不能是运行时变量。' },
      { id: 'q2', type: 'choice', stem: '下列合法的 case 是（ ）。', options: ['case i', 'case 5', 'case x+y', 'case 1.5'], answer: 'B', explanation: '5 是整型常量。' },
      { id: 'q3', type: 'judge', stem: '字符常量可以作 case 标签。', answer: '√', explanation: '字符本质是整数。' },
    ],
    variant: { id: 'v1', type: 'fill', stem: 'case 后必须是编译期可确定的____常量表达式。', answer: '整型', explanation: '整型常量表达式。' },
  },

  {
    kpId: 'k4-12',
    plain: 'switch 中如果不写 break，会发生「贯穿」：执行完一个 case 后，会继续执行下面所有 case 的语句，直到遇到 break 或 switch 结束。所以通常每个 case 末尾都要写 break 来结束该分支。',
    syntax: {
      template: 'case \'A\': printf(\"85~100\"); break;\ncase \'B\': printf(\"70~84\"); break;',
      points: [
        '无 break 时发生「贯穿」。',
        '执行完一个 case 继续执行下面分支。',
        '用 break 结束每个分支。',
        '贯穿在特殊场景可被利用（多个 case 共用语句）。',
      ],
    },
    example: {
      lines: [
        { code: "switch(grade) { case 'A':", note: '匹配 A' },
        { code: '    printf(\"85~100\");', note: '输出 A 等' },
        { code: '    // 无 break，贯穿', note: '继续执行下面' },
        { code: "    case 'B': printf(\"70~84\");", note: '又输出 B 等' },
        { code: '    break; }', note: '到 break 才停' },
      ],
    },
    compare: [
      { a: '有 break', b: '无 break', aDesc: '执行完本分支即跳出', bDesc: '贯穿执行下面所有分支' },
    ],
    demo: {
      kind: 'steps',
      title: 'switch 贯穿现象',
      initialVars: [{ name: 'grade', value: 'A' }],
      steps: [
        { code: 'case A 执行', vars: [{ name: '输出', value: '85~100' }], note: 'A 分支' },
        { code: '无 break，贯穿到 B', vars: [{ name: '输出', value: '70~84' }], note: '继续输出' },
        { code: '贯穿到 C、D、default', vars: [{ name: '输出', value: '全部' }], note: '直到 break/结束' },
      ],
    },
    exam: {
      type: '选择题',
      note: '贯穿现象是 switch 的经典易错点。',
      stem: 'switch 中无 break 时，会（ ）。',
      answer: '贯穿执行下面所有分支',
    },
    quiz: [
      { id: 'q1', type: 'judge', stem: 'switch 中无 break 会发生贯穿，继续执行下面分支。', answer: '√', explanation: '贯穿现象。' },
      { id: 'q2', type: 'choice', stem: '避免贯穿，应在每个 case 末尾写（ ）。', options: ['continue', 'break', 'return', 'default'], answer: 'B', explanation: 'break 结束分支。' },
      { id: 'q3', type: 'judge', stem: '贯穿现象一定是有害的，不能利用。', answer: '×', explanation: '多个 case 共用语句时可利用贯穿。' },
    ],
    variant: { id: 'v1', type: 'fill', stem: 'case 2: case 3: 语句; 表示 case 2 和 case 3 共用同一段语句，利用了____现象。', answer: '贯穿', explanation: '贯穿共用。' },
  },

  {
    kpId: 'k4-13',
    plain: '判断闰年的条件是：能被 4 整除但不能被 100 整除，或者能被 400 整除。用逻辑表达式写为 (year%4==0 && year%100!=0) || year%400==0。注意 && 的优先级高于 ||，两边的括号和 != 不能写错。',
    syntax: {
      template: '(year % 4 == 0 && year % 100 != 0) || year % 400 == 0',
      points: [
        '闰年：能被 4 整除且不能被 100 整除。',
        '或能被 400 整除。',
        '表达式：(year%4==0 && year%100!=0) || year%400==0。',
        '注意 && 高于 ||，用 != 不是 ==。',
      ],
    },
    example: {
      lines: [
        { code: 'int year = 2008;', note: '输入年份' },
        { code: 'if ((year%4==0 && year%100!=0) || year%400==0)', note: '判断闰年' },
        { code: '    printf("leap year");', note: '是闰年' },
      ],
    },
    compare: [
      { a: '能被 4 整除但不能被 100 整除', b: '能被 400 整除', aDesc: '普通闰年（2008）', bDesc: '世纪闰年（2000）' },
    ],
    demo: {
      kind: 'slider',
      title: '拖动 year 判断闰年',
      varLabel: 'year',
      min: 1999,
      max: 2008,
      points: [
        { n: 1999, result: '1999 不是闰年' },
        { n: 2000, result: '2000 是闰年（400 整除）' },
        { n: 2001, result: '2001 不是闰年' },
        { n: 2004, result: '2004 是闰年（4 整除非 100）' },
        { n: 2008, result: '2008 是闰年' },
      ],
    },
    exam: {
      type: '程序改错题',
      note: '样卷改错第 1 题正是闰年判断。',
      stem: '闰年条件是（ ）。',
      answer: '(year%4==0 && year%100!=0) || year%400==0',
    },
    quiz: [
      { id: 'q1', type: 'fill', stem: '闰年条件：能被 4 整除且不能被____整除，或能被 400 整除。', answer: '100', explanation: '不能被 100 整除。' },
      { id: 'q2', type: 'choice', stem: '下列哪个是闰年？', options: ['1900', '2000', '2100', '2021'], answer: 'B', explanation: '2000 能被 400 整除。' },
      { id: 'q3', type: 'fill', stem: '闰年表达式用到的运算符是 &&、|| 和____。', answer: '!=', explanation: 'year%100!=0 用 !=。' },
    ],
    variant: { id: 'v1', type: 'fill', stem: '1900 是闰年吗？____（是/否）。', answer: '否', explanation: '1900 能被 100 整除但不能被 400 整除。' },
  },

  {
    kpId: 'k4-14',
    plain: '条件运算符 ?: 是三目运算符，可以简洁地实现「二选一」：表达式1 ? 表达式2 : 表达式3。若表达式1 为真取表达式2，为假取表达式3。它优先于赋值运算符，结合方向自右至左。max=(a>b)?a:b 等价于 if-else 赋值。',
    syntax: {
      template: '表达式1 ? 表达式2 : 表达式3\n// 真取表达式2，假取表达式3\nmax = (a > b) ? a : b;',
      points: [
        '?: 是三目运算符。',
        '真取表达式2，假取表达式3。',
        '优先于赋值运算符。',
        '结合方向自右至左。',
      ],
    },
    example: {
      lines: [
        { code: 'if (a > b) max = a;', note: 'if-else 写法' },
        { code: 'else max = b;', note: 'else 分支' },
        { code: 'max = (a > b) ? a : b;', note: '等价的条件表达式' },
      ],
    },
    compare: [
      { a: 'if-else 赋值', b: '条件表达式 ?:', aDesc: '多行，清晰', bDesc: '一行，简洁' },
    ],
    demo: {
      kind: 'steps',
      title: '条件表达式求值',
      initialVars: [{ name: 'a', value: '4' }, { name: 'b', value: '9' }],
      steps: [
        { code: '判断 a>b（4>9 假）', vars: [{ name: '条件', value: '假' }], note: '条件为假' },
        { code: '取表达式3：b', vars: [{ name: '结果', value: '9' }], note: '取 b' },
      ],
    },
    exam: {
      type: '阅读程序写结果',
      note: '样卷阅读第 4 题：f(4,9) 用条件表达式得 5。',
      stem: 'int f(int a,int b){return a>b?a-b:b-a;} 求 f(4,9)。',
      answer: '5（a<b 取 b-a）',
    },
    quiz: [
      { id: 'q1', type: 'fill', stem: '条件运算符 ?: 是____目运算符。', answer: '三', explanation: '三目运算符。' },
      { id: 'q2', type: 'choice', stem: '表达式 1?2:3 中，条件为真时取（ ）。', options: ['2', '3', '1', '不确定'], answer: 'A', explanation: '真取表达式2。' },
      { id: 'q3', type: 'fill', stem: 'max=(a>b)?a:b 中，若 a=5,b=3，则 max=____。', answer: '5', explanation: '5>3 真，取 a=5。' },
    ],
    variant: { id: 'v1', type: 'fill', stem: '(3>5) ? 10 : 20 的值是____。', answer: '20', explanation: '3>5 假，取 20。' },
  },
]
