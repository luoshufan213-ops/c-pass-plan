import type { LearningContent } from '../../domain/learning'

// 第2章 数据的存储与运算 · 学习内容（k2-16 ~ k2-29）
export const ch2b: LearningContent[] = [
  {
    kpId: 'k2-16',
    plain: '字符数据与整型数据在一定条件下可以通用。因为字符本质上按 ASCII 码（整数）存放，所以 char c=\'a\'; 和 char c=97; 等价。字符可以参与整数运算，也可以按整数或字符两种形式输出。',
    syntax: {
      template: 'char c = \'a\';   // 等价 char c = 97;\n// 按 %c 输出字符，按 %d 输出整数',
      points: [
        '字符与整型在一定条件下通用。',
        "char c='a' 等价 char c=97。",
        '字符可按 %c 或 %d 输出。',
        '字符本质是 ASCII 整数。',
      ],
    },
    example: {
      lines: [
        { code: 'char c1 = 97, c2 = 98;', note: '用整数赋字符' },
        { code: 'printf("%c %c", c1, c2);', note: '按字符输出 a b' },
        { code: 'printf("%d %d", c1, c2);', note: '按整数输出 97 98' },
      ],
    },
    compare: [
      { a: '%c 按字符输出', b: '%d 按整数输出', aDesc: '97 输出为 a', bDesc: 'a 输出为 97' },
    ],
    demo: {
      kind: 'steps',
      title: '字符与整型通用',
      initialVars: [{ name: 'c', value: '97' }],
      steps: [
        { code: "char c = 97（='a'）", vars: [{ name: 'c', value: '97' }], note: '整数赋字符' },
        { code: '%c 输出 a', vars: [{ name: '输出', value: 'a' }], note: '字符形式' },
        { code: '%d 输出 97', vars: [{ name: '输出', value: '97' }], note: '整数形式' },
      ],
    },
    exam: {
      type: '选择题',
      note: '字符与整型通用是重要考点。',
      stem: "char c = 97; 等价于（ ）。",
      answer: "char c = 'a';",
    },
    quiz: [
      { id: 'q1', type: 'judge', stem: "char c='a'; 与 char c=97; 等价。", answer: '√', explanation: '字符 ASCII 整数。' },
      { id: 'q2', type: 'fill', stem: "字符 'a' 的 ASCII 码是____。", answer: '97', explanation: 'a=97。' },
      { id: 'q3', type: 'choice', stem: 'printf("%c", 98) 输出的是（ ）。', options: ['98', 'b', 'B', '错误'], answer: 'B', explanation: '98 的 ASCII 是 b。' },
    ],
    variant: { id: 'v1', type: 'fill', stem: 'printf("%d", \'a\') 输出____。', answer: '97', explanation: 'a 的 ASCII 97。' },
  },

  {
    kpId: 'k2-17',
    plain: '大小写转换利用 ASCII 码的规律：小写字母的 ASCII 码 = 大写字母的 ASCII 码 + 32。所以大写转小写用 c+32，小写转大写用 c-32。如 \'a\'=97，\'A\'=65，相差 32。',
    syntax: {
      template: '小写 = 大写 + 32\n大写 = 小写 - 32\n\'a\'(97) = \'A\'(65) + 32',
      points: [
        '小写 ASCII = 大写 ASCII + 32。',
        '大写转小写：c + 32。',
        '小写转大写：c - 32。',
        'a=97、A=65，相差 32。',
      ],
    },
    example: {
      lines: [
        { code: "char c1 = 'a';", note: '小写 a' },
        { code: 'c1 = c1 - 32;', note: '转大写 A' },
        { code: "char c2 = 'A'; c2 = c2 + 32;", note: '转小写 a' },
      ],
    },
    compare: [
      { a: '大写转小写 +32', b: '小写转大写 -32', aDesc: 'ASCII 加 32', bDesc: 'ASCII 减 32' },
    ],
    demo: {
      kind: 'steps',
      title: '大小写转换',
      initialVars: [{ name: 'c', value: 'A(65)' }],
      steps: [
        { code: 'c = A(65)', vars: [{ name: 'c', value: '65' }], note: '大写' },
        { code: 'c + 32 = 97', vars: [{ name: 'c', value: 'a', highlight: true }], note: '转小写 a' },
      ],
    },
    exam: {
      type: '阅读程序写结果',
      note: '大小写转换是字符运算经典题。',
      stem: "char c='A'; c=c+32; 后 c 是（ ）。",
      answer: "'a'",
    },
    quiz: [
      { id: 'q1', type: 'fill', stem: '大写转小写，ASCII 加____。', answer: '32', explanation: '+32。' },
      { id: 'q2', type: 'fill', stem: "'A' 的 ASCII 是 65，则 'B' 是____。", answer: '66', explanation: 'B=66。' },
      { id: 'q3', type: 'judge', stem: "'a' 的 ASCII 码比 'A' 大 32。", answer: '√', explanation: '97-65=32。' },
    ],
    variant: { id: 'v1', type: 'fill', stem: "char c='b'; c=c-32; 后 c 是____。", answer: 'B', explanation: 'b 减 32 得 B。' },
  },

  {
    kpId: 'k2-18',
    plain: '字符串常量是用双撇号括起来的字符序列，如 "How do you do."、"CHINA"。它与字符常量不同：\'a\' 是字符常量（一个字符），"a" 是字符串常量（含字符 a 和结束标志 \\0）。所以 char c; c="a"; 是错误的。',
    syntax: {
      template: '\'a\'  字符常量（一个字符，1 字节）\n"a"  字符串常量（a + \\0，2 字节）',
      points: [
        '字符串常量用双撇号括起来。',
        '字符串以 \\0 结束。',
        '\'a\' 是字符，"a" 是字符串，含义不同。',
        "char c; c=\"a\"; 是错误的。",
      ],
    },
    example: {
      lines: [
        { code: "char c; c = 'a';", note: '正确：字符赋给字符变量' },
        { code: 'char c; c = "a";', note: '错误：字符串不能赋给字符变量' },
      ],
    },
    compare: [
      { a: "'a' 字符常量", b: '"a" 字符串常量', aDesc: '1 个字符，1 字节', bDesc: 'a + \\0，2 字节' },
    ],
    demo: {
      kind: 'steps',
      title: '字符 vs 字符串',
      initialVars: [{ name: '类型', value: '?' }],
      steps: [
        { code: "'a' 字符（1 字节）", vars: [{ name: '类型', value: '字符' }], note: '字符常量' },
        { code: '"a" 字符串（a+\\0）', vars: [{ name: '类型', value: '字符串' }], note: '字符串常量' },
      ],
    },
    exam: {
      type: '选择题',
      note: "'a' 与 \"a\" 的区别是高频易混点。",
      stem: '关于 \'a\' 和 "a"，正确的是（ ）。',
      answer: '\'a\' 是字符常量，"a" 是字符串常量',
    },
    quiz: [
      { id: 'q1', type: 'judge', stem: "'a' 和 \"a\" 含义相同。", answer: '×', explanation: "字符 vs 字符串。", misconception: "'a' 字符 1 字节，\"a\" 字符串含 \\0。" },
      { id: 'q2', type: 'fill', stem: '"a" 字符串实际占____字节（含 \\0）。', answer: '2', explanation: 'a+\\0 共 2 字节。' },
      { id: 'q3', type: 'judge', stem: 'char c; c = "a"; 是正确的。', answer: '×', explanation: '字符串不能赋给字符变量。' },
    ],
    variant: { id: 'v1', type: 'fill', stem: '字符串常量用____撇号括起来。', answer: '双', explanation: '双撇号。' },
  },

  {
    kpId: 'k2-19',
    plain: '符号常量用 #define 定义，如 #define PI 3.1415926。注意：① #define 不是 C 语句，行末没有分号；② 它是「预编译命令」；③ 符号常量一般用大写以区别变量；④ 好处是含义清楚、改一处全改、保护数据。',
    syntax: {
      template: '#define PI 3.1415926   // 无分号\n// 使用 PI 代替 3.1415926',
      points: [
        '#define 定义符号常量。',
        '不是 C 语句，行末无分号。',
        '是预编译命令。',
        '一般用大写，改一处全改。',
      ],
    },
    example: {
      lines: [
        { code: '#define PI 3.1415926', note: '定义符号常量 PI' },
        { code: 'c = 2 * PI * r;', note: '用 PI 代替圆周率' },
        { code: 's = PI * r * r;', note: '含义清楚' },
      ],
    },
    compare: [
      { a: '#define 符号常量', b: '普通变量', aDesc: '预编译替换，无分号，值不变', bDesc: '运行时可改变值' },
    ],
    demo: {
      kind: 'steps',
      title: '符号常量',
      initialVars: [{ name: 'PI', value: '3.1415926' }],
      steps: [
        { code: '#define PI 3.1415926', vars: [{ name: 'PI', value: '3.1415926' }], note: '定义' },
        { code: '用 PI 计算', vars: [{ name: 'PI', value: '替换' }], note: '预编译替换' },
      ],
    },
    exam: {
      type: '选择题',
      note: '#define 符号常量是基础考点。',
      stem: '关于 #define，正确的是（ ）。',
      answer: '它是预编译命令，行末无分号',
    },
    quiz: [
      { id: 'q1', type: 'judge', stem: '#define 是 C 语句。', answer: '×', explanation: '是预编译命令。', misconception: '#define 不是语句，是预编译命令，无分号。' },
      { id: 'q2', type: 'fill', stem: '#define 行末____（有/无）分号。', answer: '无', explanation: '无分号。' },
      { id: 'q3', type: 'judge', stem: '符号常量一般用大写以区别变量。', answer: '√', explanation: '用大写。' },
    ],
    variant: { id: 'v1', type: 'fill', stem: '定义符号常量 PI 为 3.14 应写 #define PI ____。', answer: '3.14', explanation: '#define PI 3.14。' },
  },

  {
    kpId: 'k2-20',
    plain: '基本算术运算符有 5 个：+（加）、-（减）、*（乘）、/（除）、%（求余）。其中 % 要求两侧都是整数，如 19%4 结果为 3。注意 / 和 % 与数学中的除法、取余对应。',
    syntax: {
      template: '+  -  *  /  %\n19 % 4  → 3（% 两侧须整数）',
      points: [
        '算术运算符：+、-、*、/、%。',
        '% 求余，两侧须整数。',
        '19%4 结果为 3。',
        '* 乘法、/ 除法。',
      ],
    },
    example: {
      lines: [
        { code: '19 % 4;', note: '求余，结果 3' },
        { code: '2 * 3;', note: '乘法，结果 6' },
        { code: '7 - 2;', note: '减法，结果 5' },
      ],
    },
    compare: [
      { a: '/ 除法', b: '% 求余', aDesc: '得到商', bDesc: '得到余数，两侧须整数' },
    ],
    demo: {
      kind: 'steps',
      title: '算术运算符',
      initialVars: [{ name: '19 % 4', value: '?' }],
      steps: [
        { code: '19 / 4 = 4', vars: [{ name: '商', value: '4' }], note: '除法' },
        { code: '19 % 4 = 3', vars: [{ name: '余', value: '3' }], note: '求余' },
      ],
    },
    exam: {
      type: '选择题',
      note: '% 两侧须整数是易错点。',
      stem: '19 % 4 的结果是（ ）。',
      answer: '3',
    },
    quiz: [
      { id: 'q1', type: 'fill', stem: '19 % 4 的结果是____。', answer: '3', explanation: '19 除 4 余 3。' },
      { id: 'q2', type: 'judge', stem: '% 运算符两侧必须是整数。', answer: '√', explanation: '% 两侧整数。' },
      { id: 'q3', type: 'fill', stem: '求余运算符是____。', answer: '%', explanation: '% 求余。' },
    ],
    variant: { id: 'v1', type: 'fill', stem: '10 % 3 的结果是____。', answer: '1', explanation: '10 除 3 余 1。' },
  },

  {
    kpId: 'k2-21',
    plain: '两个整数相除，结果还是整数（舍去小数部分），如 5/3 结果是 1。若除数或被除数有负值，舍入方向不固定，但 VC++ 采用「向零取整」：5/3=1，-5/3=-1（向零靠拢，不四舍五入）。',
    syntax: {
      template: '5 / 3  → 1（舍去小数）\n-5 / 3 → -1（向零取整）',
      points: [
        '两个整数相除结果为整数。',
        '5/3=1，舍去小数部分。',
        '负数除法舍入方向不固定。',
        'VC++ 向零取整：-5/3=-1。',
      ],
    },
    example: {
      lines: [
        { code: '5 / 3;', note: '结果 1（舍去 0.666）' },
        { code: '-5 / 3;', note: '向零取整，结果 -1' },
      ],
    },
    compare: [
      { a: '5/3 = 1', b: '5.0/3 = 1.6667', aDesc: '整数除整数，得整数', bDesc: '有实数参与，得实数' },
    ],
    demo: {
      kind: 'steps',
      title: '整数除法向零取整',
      initialVars: [{ name: '5/3', value: '?' }],
      steps: [
        { code: '5/3 = 1', vars: [{ name: '5/3', value: '1' }], note: '舍去小数' },
        { code: '-5/3 = -1', vars: [{ name: '-5/3', value: '-1' }], note: '向零取整' },
      ],
    },
    exam: {
      type: '选择题',
      note: '整数除法结果是整数是易错点。',
      stem: '5 / 3 的结果是（ ）。',
      answer: '1',
    },
    quiz: [
      { id: 'q1', type: 'fill', stem: '5 / 3 的结果是____。', answer: '1', explanation: '舍去小数。' },
      { id: 'q2', type: 'judge', stem: '两个整数相除的结果是整数。', answer: '√', explanation: '整数除法。' },
      { id: 'q3', type: 'fill', stem: '-5 / 3 在 VC++ 下的结果是____。', answer: '-1', explanation: '向零取整。' },
    ],
    variant: { id: 'v1', type: 'fill', stem: '7 / 2 的结果是____。', answer: '3', explanation: '7 除 2 商 3。' },
  },

  {
    kpId: 'k2-22',
    plain: '自增 ++ 和自减 -- 使变量的值加 1 或减 1。分前缀和后缀：++i 先加 1 再用（值为加后的值），i++ 先用再加 1（值为原来的值）。这是最容易混淆的考点之一。',
    syntax: {
      template: '++i / --i：先用前先加(减)1\ni++ / i--：先用原值，再加(减)1',
      points: [
        '++ 自增、-- 自减。',
        '++i 前缀：先加 1 再用。',
        'i++ 后缀：先用原值再加 1。',
        '两者结果值不同。',
      ],
    },
    example: {
      lines: [
        { code: 'int x = 5;', note: '初始 5' },
        { code: 'x++;', note: '后缀：先取 5，后变 6' },
        { code: '++x;', note: '前缀：先变 6，后取 6' },
      ],
    },
    compare: [
      { a: 'i++ 后缀', b: '++i 前缀', aDesc: '先产生原值再加 1', bDesc: '先加 1 再产生新值' },
    ],
    demo: {
      kind: 'steps',
      title: '前后缀自增',
      initialVars: [{ name: 'x', value: '5' }],
      steps: [
        { code: 'x++ 的值为 5', vars: [{ name: 'x', value: '6' }], note: '先取原值 5，x 变 6' },
        { code: '++x 的值为 6', vars: [{ name: 'x', value: '6' }], note: '先变 6，再取 6' },
      ],
    },
    exam: {
      type: '选择题',
      note: '样卷选择第 3 题：x++ 的值为 5。',
      stem: 'int x=5; 表达式 x++ 的值是（ ）。',
      answer: '5',
    },
    quiz: [
      { id: 'q1', type: 'choice', stem: 'int x=5; x++ 的值是（ ）。', options: ['5', '6', '4', '不确定'], answer: 'A', explanation: '后缀先取原值 5。', misconception: 'i++ 取原值，++i 取加后的值。' },
      { id: 'q2', type: 'fill', stem: '++i 是____（前缀/后缀）自增。', answer: '前缀', explanation: '前缀。' },
      { id: 'q3', type: 'fill', stem: 'int x=5; ++x 的值是____。', answer: '6', explanation: '前缀先加 1。' },
    ],
    variant: { id: 'v1', type: 'fill', stem: 'int x=5; x-- 的值是____。', answer: '5', explanation: '后缀先取原值。' },
  },

  {
    kpId: 'k2-23',
    plain: '各类数值型数据混合运算时，会发生自动类型转换：char 和 short 先转 int，float 转 double，整型与 double 运算时整型也转 double。转换的目的是提高运算精度。',
    syntax: {
      template: 'char/short → int\nfloat → double\nint + double → double',
      points: [
        'char、short 转 int。',
        'float 转 double。',
        '整型与 double 运算转 double。',
        '转换为提高精度。',
      ],
    },
    example: {
      lines: [
        { code: "10 + 'a' + i * f - d / e", note: '混合表达式' },
        { code: "// 'a' 转 97，结果为 double", note: '逐级转换' },
      ],
    },
    compare: [
      { a: 'char/short → int', b: 'float → double', aDesc: '整型提升', bDesc: '实型提升' },
    ],
    demo: {
      kind: 'steps',
      title: '混合运算类型转换',
      initialVars: [{ name: "'a'", value: 'char' }],
      steps: [
        { code: "'a' → 97(int)", vars: [{ name: "'a'", value: '97' }], note: 'char 转 int' },
        { code: '与 double 运算 → double', vars: [{ name: '结果', value: 'double' }], note: '转 double' },
      ],
    },
    exam: {
      type: '选择题',
      note: '混合运算自动类型转换是易错点。',
      stem: '整型与 double 型数据运算，结果是（ ）。',
      answer: 'double',
    },
    quiz: [
      { id: 'q1', type: 'fill', stem: '混合运算中，char 和 short 先转为____。', answer: 'int', explanation: '转 int。' },
      { id: 'q2', type: 'fill', stem: '混合运算中，float 一律转为____。', answer: 'double', explanation: 'float 转 double。' },
      { id: 'q3', type: 'choice', stem: 'int 与 double 运算，结果是（ ）。', options: ['int', 'double', 'float', 'char'], answer: 'B', explanation: '整型转 double。' },
    ],
    variant: { id: 'v1', type: 'fill', stem: "'a' 参与算术运算时转换为整数____。", answer: '97', explanation: 'a 的 ASCII 97。' },
  },

  {
    kpId: 'k2-24',
    plain: '强制类型转换用（类型名）（表达式）的形式，把表达式强制转换为指定类型。如 (double)a 把 a 转 double，(int)(x+y) 把 x+y 转 int。注意：强制转换只是临时转换，不改变原变量本身的值。',
    syntax: {
      template: '(类型名)(表达式)\n(double)a\n(int)(x+y)\n(float)(5%3)',
      points: [
        '强制转换形式：(类型名)(表达式)。',
        '(double)a 转 double。',
        '(int)(x+y) 转 int。',
        '不改变原变量本身的值。',
      ],
    },
    example: {
      lines: [
        { code: 'float f = 3.6; int i;', note: '定义' },
        { code: 'i = (int)f;', note: 'i=3（截断小数）' },
        { code: '// f 仍是 3.6，不变', note: '不改变原值' },
      ],
    },
    compare: [
      { a: '自动类型转换', b: '强制类型转换', aDesc: '系统自动进行', bDesc: '(类型)(表达式) 手动指定' },
    ],
    demo: {
      kind: 'steps',
      title: '强制类型转换',
      initialVars: [{ name: 'f', value: '3.6' }],
      steps: [
        { code: 'i = (int)f', vars: [{ name: 'i', value: '3' }], note: '截断小数' },
        { code: 'f 仍是 3.6', vars: [{ name: 'f', value: '3.6' }], note: '原值不变' },
      ],
    },
    exam: {
      type: '选择题',
      note: '强制类型转换不改变原值是易错点。',
      stem: 'float f=3.6; int i=(int)f; 后 f 的值是（ ）。',
      answer: '3.6（不变）',
    },
    quiz: [
      { id: 'q1', type: 'fill', stem: '强制类型转换的形式是（类型名）(____)。', answer: '表达式', explanation: '(类型)(表达式)。' },
      { id: 'q2', type: 'fill', stem: '(int)3.9 的值是____。', answer: '3', explanation: '截断小数。' },
      { id: 'q3', type: 'judge', stem: '强制类型转换会改变原变量的值。', answer: '×', explanation: '不改变原值。', misconception: '强制转换是临时的，不改变原变量。' },
    ],
    variant: { id: 'v1', type: 'fill', stem: '(double)5 的值是____。', answer: '5.0', explanation: '5 转 double。' },
  },

  {
    kpId: 'k2-25',
    plain: 'C 语言共有 13 类运算符：算术、关系、逻辑、位、赋值、条件、逗号、指针(* &)、求字节(sizeof)、强制类型转换、成员(. ->)、下标([ ])、其他(函数调用)。这是对 C 运算符的整体认识。',
    syntax: {
      template: '算术 + - * / %\n关系 > < == >= <= !=\n逻辑 ! && ||\n赋值 = 及扩展赋值\n条件 ?:  逗号 ,\n指针 * &   sizeof  成员 . ->  下标 [ ]',
      points: [
        'C 共有 13 类运算符。',
        '含算术、关系、逻辑、位、赋值等。',
        '条件 ?:、逗号 ,、指针 * &、sizeof。',
        '成员 . ->、下标 [ ]。',
      ],
    },
    example: {
      lines: [
        { code: 'a + b;', note: '算术运算符' },
        { code: 'x > 0;', note: '关系运算符' },
        { code: 'a ? b : c;', note: '条件运算符' },
      ],
    },
    compare: [
      { a: '算术运算符', b: '关系运算符', aDesc: '做算术运算', bDesc: '比较大小' },
    ],
    demo: {
      kind: 'steps',
      title: '13 类运算符概览',
      initialVars: [{ name: '类别', value: '?' }],
      steps: [
        { code: '算术、关系、逻辑', vars: [{ name: '类别', value: '三类' }], note: '前几类' },
        { code: '赋值、条件、逗号...', vars: [{ name: '类别', value: '更多' }], note: '共 13 类' },
      ],
    },
    exam: {
      type: '选择题',
      note: '13 类运算符是整体认识考点。',
      stem: 'C 语言共有（ ）类运算符。',
      answer: '13',
    },
    quiz: [
      { id: 'q1', type: 'fill', stem: 'C 语言共有____类运算符。', answer: '13', explanation: '13 类。' },
      { id: 'q2', type: 'fill', stem: '求字节数运算符是____。', answer: 'sizeof', explanation: 'sizeof。' },
      { id: 'q3', type: 'judge', stem: '条件运算符是 ?:。', answer: '√', explanation: '?: 条件运算符。' },
    ],
    variant: { id: 'v1', type: 'fill', stem: '成员运算符是 . 和____。', answer: '->', explanation: '. 和 ->。' },
  },

  {
    kpId: 'k2-26',
    plain: 'C 有 5 类表达式：算术表达式、关系表达式、逻辑表达式、赋值表达式、逗号表达式。逗号表达式用逗号连接若干表达式，顺序执行，整个表达式的值是「最后一个表达式」的值。如 a=3,y=4,z=8 的值为 8。',
    syntax: {
      template: '算术：2 + 6.7 * 3.5\n关系：x > 0\n逻辑：x>0 && y>0\n赋值：a = 5.6\n逗号：a=3, y=4, z=8（值为 8）',
      points: [
        '5 类表达式：算术、关系、逻辑、赋值、逗号。',
        '逗号表达式顺序执行各表达式。',
        '逗号表达式值为最后一个表达式的值。',
        'a=3,y=4,z=8 值为 8。',
      ],
    },
    example: {
      lines: [
        { code: 'x > 0;', note: '关系表达式' },
        { code: 'x > 0 && y > 0;', note: '逻辑表达式' },
        { code: 'a = 3, y = 4, z = 8;', note: '逗号表达式，值为 8' },
      ],
    },
    compare: [
      { a: '逗号表达式', b: '赋值表达式', aDesc: '取最后一个表达式的值', bDesc: '取右侧值赋给左侧' },
    ],
    demo: {
      kind: 'steps',
      title: '逗号表达式取值',
      initialVars: [{ name: 'a=3,y=4,z=8', value: '?' }],
      steps: [
        { code: '顺序执行 a=3, y=4, z=8', vars: [{ name: 'z', value: '8' }], note: '依次执行' },
        { code: '整个表达式值 = 8', vars: [{ name: '值', value: '8' }], note: '取最后一个' },
      ],
    },
    exam: {
      type: '选择题',
      note: '逗号表达式取值是易错点。',
      stem: '表达式 a=3, y=4, z=8 的值是（ ）。',
      answer: '8（最后一个表达式的值）',
    },
    quiz: [
      { id: 'q1', type: 'fill', stem: 'C 共有____类表达式。', answer: '5', explanation: '5 类。' },
      { id: 'q2', type: 'fill', stem: '逗号表达式的值是____个表达式的值。', answer: '最后一', explanation: '取最后一个。' },
      { id: 'q3', type: 'choice', stem: 'a=3, y=4, z=8 的值是（ ）。', options: ['3', '4', '8', '15'], answer: 'C', explanation: '取 z=8。' },
    ],
    variant: { id: 'v1', type: 'fill', stem: 'b = (a=1, a+2); 则 b 的值是____。', answer: '3', explanation: '最后一个 a+2=3。' },
  },

  {
    kpId: 'k2-27',
    plain: '运算符有优先级和结合性：先按优先级高低执行，优先级相同再按结合方向（左结合/右结合）。例如乘除优先级高于加减，* 高于 +、&&、=。理解优先级是正确分析表达式的关键。',
    syntax: {
      template: '优先级：* > + > 关系 > && > =\n结合性：同级按结合方向处理',
      points: [
        '先按优先级高低执行。',
        '优先级相同按结合方向。',
        '* 优先级高于 +、&&、=。',
        '乘除高于加减，算术高于赋值。',
      ],
    },
    example: {
      lines: [
        { code: 'a + b * c;', note: '先算 b*c，再算 +' },
        { code: 'x = a + b;', note: '先算 a+b，再赋值' },
      ],
    },
    compare: [
      { a: '* 高优先级', b: '= 低优先级', aDesc: '乘除先算', bDesc: '赋值最后' },
    ],
    demo: {
      kind: 'steps',
      title: '运算符优先级',
      initialVars: [{ name: 'a+b*c', value: '?' }],
      steps: [
        { code: '先算 b*c', vars: [{ name: '中间', value: 'b*c' }], note: '* 优先' },
        { code: '再算 a + 结果', vars: [{ name: '结果', value: '和' }], note: '+ 其次' },
      ],
    },
    exam: {
      type: '选择题',
      note: '样卷选择第 4 题：优先级最高的是 *。',
      stem: '下列运算符中优先级最高的是（ ）。',
      answer: '*',
    },
    quiz: [
      { id: 'q1', type: 'choice', stem: '下列优先级最高的是（ ）。', options: ['+', '&&', '=', '*'], answer: 'D', explanation: '* 最高。', misconception: '乘除 > 加减 > 关系 > 逻辑 > 赋值。' },
      { id: 'q2', type: 'judge', stem: '乘除的优先级高于加减。', answer: '√', explanation: '* 高于 +。' },
      { id: 'q3', type: 'fill', stem: '优先级相同时按____方向处理。', answer: '结合', explanation: '结合方向。' },
    ],
    variant: { id: 'v1', type: 'fill', stem: 'a = b + c; 中先算____再赋值。', answer: 'b+c', explanation: '算术优先于赋值。' },
  },

  {
    kpId: 'k2-28',
    plain: '求负数补码的方法：① 取该数（不考虑符号）的二进制形式，即原码；② 对原码逐位取反（0 变 1、1 变 0），得反码；③ 反码加 1，得补码。正数的补码就是原码本身。',
    syntax: {
      template: '原码 → 逐位取反 → 反码 → 加 1 → 补码\n-1：00000001 → 11111110 → 11111111',
      points: [
        '正数补码 = 原码。',
        '负数补码 = 原码逐位取反（反码）+1。',
        '原码：不考虑符号的二进制。',
        '反码：原码逐位取反。',
      ],
    },
    example: {
      lines: [
        { code: '// -1 的补码', note: '求负数补码' },
        { code: '// 原码 00000001', note: '1 的二进制' },
        { code: '// 反码 11111110', note: '逐位取反' },
        { code: '// 补码 11111111', note: '反码加 1' },
      ],
    },
    compare: [
      { a: '原码', b: '补码', aDesc: '符号 + 数值的二进制', bDesc: '反码加 1（计算机实际存储）' },
    ],
    demo: {
      kind: 'steps',
      title: '求 -1 的补码',
      initialVars: [{ name: '原码', value: '00000001' }],
      steps: [
        { code: '原码 00000001', vars: [{ name: '原码', value: '00000001' }], note: '原码' },
        { code: '取反 11111110', vars: [{ name: '反码', value: '11111110' }], note: '反码' },
        { code: '加 1 → 11111111', vars: [{ name: '补码', value: '11111111' }], note: '补码' },
      ],
    },
    exam: {
      type: '选择题',
      note: '补码求法为提高部分。',
      stem: '负数补码 = 原码逐位取反（反码）再____。',
      answer: '加 1',
    },
    quiz: [
      { id: 'q1', type: 'fill', stem: '负数补码 = 反码____1。', answer: '加', explanation: '反码加 1。' },
      { id: 'q2', type: 'fill', stem: '反码是原码逐位____。', answer: '取反', explanation: '逐位取反。' },
      { id: 'q3', type: 'judge', stem: '正数的补码就是它的原码。', answer: '√', explanation: '正数补码=原码。' },
    ],
    variant: { id: 'v1', type: 'fill', stem: '-10 的补码：原码 00001010，反码____。', answer: '11110101', explanation: '逐位取反。' },
  },

  {
    kpId: 'k2-29',
    plain: 'C 语言可以定义和使用 6 种整型变量：有符号/无符号 × 基本/短/长整型，即 [signed] int、unsigned int、[signed] short、unsigned short、[signed] long、unsigned long。有符号能表示负数，无符号只表示非负数，表示范围有限。',
    syntax: {
      template: '[signed] int      unsigned int\n[signed] short    unsigned short\n[signed] long     unsigned long',
      points: [
        '6 种整型变量。',
        '有符号/无符号 × 基本/短/长。',
        'int 表示范围有限。',
        'unsigned 只表示非负数。',
      ],
    },
    example: {
      lines: [
        { code: 'int a;', note: '有符号基本整型' },
        { code: 'unsigned int b;', note: '无符号基本整型' },
        { code: 'long c;', note: '有符号长整型' },
      ],
    },
    compare: [
      { a: '有符号 signed', b: '无符号 unsigned', aDesc: '可表示负数', bDesc: '只表示非负数' },
    ],
    demo: {
      kind: 'steps',
      title: '6 种整型变量',
      initialVars: [{ name: '类型', value: '?' }],
      steps: [
        { code: 'int / unsigned int', vars: [{ name: '基本', value: '两种' }], note: '基本整型' },
        { code: 'short / long 各两种', vars: [{ name: '短/长', value: '四种' }], note: '共 6 种' },
      ],
    },
    exam: {
      type: '判断题',
      note: '样卷判断第 4 题：int 范围有限。',
      stem: '判断：int 型变量可以准确保存任意大小的整数。',
      answer: '×（范围有限）',
    },
    quiz: [
      { id: 'q1', type: 'judge', stem: 'int 型变量可以准确保存任意大小的整数。', answer: '×', explanation: 'int 范围有限。', misconception: 'int 表示范围有限，超出不能正确表示。' },
      { id: 'q2', type: 'fill', stem: 'C 语言共有____种整型变量。', answer: '6', explanation: '6 种。' },
      { id: 'q3', type: 'fill', stem: '无符号基本整型的类型名是 unsigned ____。', answer: 'int', explanation: 'unsigned int。' },
    ],
    variant: { id: 'v1', type: 'fill', stem: '无符号短整型是 unsigned ____。', answer: 'short', explanation: 'unsigned short。' },
  },
]
