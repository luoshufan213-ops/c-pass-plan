import type { LearningContent } from '../../domain/learning'

// 第3章 最简单的C程序设计——顺序程序设计 · 学习内容（k3-11 ~ k3-20）
export const ch3b: LearningContent[] = [
  {
    kpId: 'k3-11',
    plain: 'printf 是格式输出函数，格式为 printf(格式控制, 输出表列)。格式控制里的「格式字符」决定输出形式：%d/%i 输出十进制整数，%c 输出字符，%s 输出字符串，%f 以小数输出实数，%e 以指数形式输出实数。',
    syntax: {
      template: 'printf(格式控制, 输出表列);\nprintf("%d %c %s %f", i, c, s, f);',
      points: [
        'printf 格式：printf(格式控制, 输出表列)。',
        '%d/%i 整数，%c 字符，%s 字符串。',
        '%f 小数形式实数，%e 指数形式实数。',
        '格式控制含格式声明和普通字符。',
      ],
    },
    example: {
      lines: [
        { code: 'printf("%d", 123);', note: '输出整数 123' },
        { code: 'printf("%c", \'a\');', note: '输出字符 a' },
        { code: 'printf("%s", "China");', note: '输出字符串 China' },
        { code: 'printf("%f", 3.14);', note: '输出小数 3.140000' },
      ],
    },
    compare: [
      { a: '%d 整数', b: '%f 实数', aDesc: '十进制整数', bDesc: '小数形式实数' },
    ],
    demo: {
      kind: 'steps',
      title: 'printf 格式符',
      initialVars: [{ name: '格式', value: '?' }],
      steps: [
        { code: '%d 输出 123', vars: [{ name: '输出', value: '123' }], note: '整数' },
        { code: '%c 输出 a', vars: [{ name: '输出', value: 'a' }], note: '字符' },
        { code: '%f 输出 3.140000', vars: [{ name: '输出', value: '3.140000' }], note: '小数' },
      ],
    },
    exam: {
      type: '选择题',
      note: 'printf 格式符是选择/改错的高频考点。',
      stem: '输出字符应使用格式符（ ）。',
      answer: '%c',
    },
    quiz: [
      { id: 'q1', type: 'choice', stem: '输出字符串的格式符是（ ）。', options: ['%c', '%s', '%d', '%f'], answer: 'B', explanation: '%s 字符串。' },
      { id: 'q2', type: 'fill', stem: '输出整数的格式符是 %d 或____。', answer: '%i', explanation: '%i 同 %d。' },
      { id: 'q3', type: 'judge', stem: '%e 以指数形式输出实数。', answer: '√', explanation: '%e 指数形式。' },
    ],
    variant: { id: 'v1', type: 'fill', stem: '输出实数（小数形式）的格式符是____。', answer: '%f', explanation: '%f 小数形式。' },
  },

  {
    kpId: 'k3-12',
    plain: 'scanf 是格式输入函数，格式为 scanf(格式控制, 地址表列)。与 printf 不同，scanf 的第二个参数必须是「地址」——要么是变量的地址（&a），要么是字符串的首地址（数组名）。这是 scanf 最容易出错的地方。',
    syntax: {
      template: 'scanf(格式控制, 地址表列);\nscanf("%d", &a);    // 变量要加 &\nscanf("%s", str);   // 数组名不加 &',
      points: [
        'scanf 格式：scanf(格式控制, 地址表列)。',
        '地址表列：变量地址或字符串首地址。',
        '变量加 &，数组名不加 &。',
        '这是 scanf 最易错处。',
      ],
    },
    example: {
      lines: [
        { code: 'int a;', note: '定义变量' },
        { code: 'scanf("%d", &a);', note: '正确：传 a 的地址' },
        { code: 'char s[10];', note: '字符数组' },
        { code: 'scanf("%s", s);', note: '正确：数组名不加 &' },
      ],
    },
    compare: [
      { a: '变量 scanf 加 &', b: '数组名 scanf 不加 &', aDesc: '&a 是变量地址', bDesc: '数组名已是首地址' },
    ],
    demo: {
      kind: 'steps',
      title: 'scanf 地址表列',
      initialVars: [{ name: 'a', value: '?' }],
      steps: [
        { code: 'scanf("%d", &a)', vars: [{ name: 'a', value: '读入值' }], note: '变量加 &' },
        { code: 'scanf("%s", s)', vars: [{ name: 's', value: '读入串' }], note: '数组名不加 &' },
      ],
    },
    exam: {
      type: '程序改错题',
      note: 'scanf 地址表列是改错题最高频错误点。',
      stem: '改错：scanf("%d", a); 的错误是（ ）。',
      answer: '漏写 &，应为 scanf("%d", &a);',
    },
    quiz: [
      { id: 'q1', type: 'judge', stem: 'scanf 的地址表列必须是变量地址或字符串首地址。', answer: '√', explanation: '地址表列。' },
      { id: 'q2', type: 'choice', stem: 'scanf("%d", a); 的错误是（ ）。', options: ['漏写 &', '多写 &', '格式错', '没有错'], answer: 'A', explanation: '变量应加 &。', misconception: 'scanf 中变量必须加 &，数组名不加 &。' },
      { id: 'q3', type: 'fill', stem: 'scanf 输入整型变量 a 应写 scanf("%d", ____a);', answer: '&', explanation: '&a 取地址。' },
    ],
    variant: { id: 'v1', type: 'judge', stem: 'scanf("%s", s); 中 s 应写成 &s。', answer: '×', explanation: '数组名不加 &。' },
  },

  {
    kpId: 'k3-13',
    plain: 'scanf 中 double 型变量要用 %lf，float 型变量用 %f。这是 scanf 与 printf 的重要区别：printf 中 %f 对 float 和 double 都适用，但 scanf 中 double 必须用 %lf。这也是选择题和改错题的高频考点。',
    syntax: {
      template: 'double x;  scanf("%lf", &x);   // double 用 %lf\nfloat f;    scanf("%f", &f);    // float 用 %f',
      points: [
        'scanf 中 double 用 %lf。',
        'scanf 中 float 用 %f。',
        'printf 中 %f 对 float、double 都适用。',
        'scanf 与 printf 的格式符有区别。',
      ],
    },
    example: {
      lines: [
        { code: 'double x;', note: '双精度变量' },
        { code: 'scanf("%lf", &x);', note: 'double 输入用 %lf' },
        { code: 'printf("%f", x);', note: 'printf 输出仍用 %f' },
      ],
    },
    compare: [
      { a: 'scanf 中 double=%lf', b: 'printf 中 double=%f', aDesc: '输入用 %lf', bDesc: '输出用 %f' },
    ],
    demo: {
      kind: 'steps',
      title: 'double 的 scanf 格式',
      initialVars: [{ name: 'x', value: '?' }],
      steps: [
        { code: 'scanf("%lf", &x)', vars: [{ name: 'x', value: '读入' }], note: 'double 用 %lf' },
        { code: 'printf("%f", x)', vars: [{ name: '输出', value: '值' }], note: '输出用 %f' },
      ],
    },
    exam: {
      type: '选择题',
      note: '样卷选择第 2 题：double 用 %lf。',
      stem: '若有 double x;，scanf 输入 x 的正确格式串是（ ）。',
      answer: '%lf',
    },
    quiz: [
      { id: 'q1', type: 'choice', stem: 'double x 用 scanf 输入的正确格式是（ ）。', options: ['%d', '%lf', '%f', '%c'], answer: 'B', explanation: 'double 用 %lf。', misconception: 'scanf 中 double 用 %lf，不是 %f。' },
      { id: 'q2', type: 'fill', stem: 'scanf 中 float 变量用____，double 变量用____。', answer: '%f|%lf', explanation: 'float=%f，double=%lf。' },
      { id: 'q3', type: 'judge', stem: 'printf 中 double 也可以用 %f 输出。', answer: '√', explanation: 'printf 中 %f 通用。' },
    ],
    variant: { id: 'v1', type: 'fill', stem: 'float f; scanf("%f", ____f);', answer: '&', explanation: 'float 用 %f，加 &。' },
  },

  {
    kpId: 'k3-14',
    plain: 'scanf 输入变量必须传地址（加 &），因为函数要通过地址把读入的值写回变量；而输入字符串（字符数组）时，数组名本身就代表首地址，所以不能加 &。scanf("%d", year) 漏 & 是改错题反复考的错误。',
    syntax: {
      template: 'scanf("%d", &year);   // 变量加 &\nscanf("%s", a);      // 数组名不加 &',
      points: [
        '变量输入必须加 &（传地址）。',
        '数组名已表示首地址，不加 &。',
        '漏 & 是改错题最高频错误。',
        'scanf 通过地址写回值。',
      ],
    },
    example: {
      lines: [
        { code: 'int year;', note: '变量' },
        { code: 'scanf("%d", &year);', note: '正确：加 &' },
        { code: 'char a[100];', note: '数组' },
        { code: 'scanf("%99s", a);', note: '正确：数组名不加 &' },
      ],
    },
    compare: [
      { a: 'scanf("%d", &year) 正确', b: 'scanf("%d", year) 错误', aDesc: '传地址，可写回', bDesc: '漏 &，传的是值', },
    ],
    demo: {
      kind: 'steps',
      title: 'scanf 传地址',
      initialVars: [{ name: 'year', value: '?' }],
      steps: [
        { code: 'scanf("%d", &year)', vars: [{ name: 'year', value: '写回值' }], note: '传地址写回' },
        { code: 'scanf("%d", year) 错', vars: [{ name: 'year', value: '报错' }], note: '漏 &' },
      ],
    },
    exam: {
      type: '程序改错题',
      note: '样卷改错第 1、5 题都有 scanf 漏 &。',
      stem: '改错：scanf("%d", year); 应改为（ ）。',
      answer: 'scanf("%d", &year);',
    },
    quiz: [
      { id: 'q1', type: 'judge', stem: 'scanf 输入变量必须加 &。', answer: '√', explanation: '传地址。' },
      { id: 'q2', type: 'judge', stem: 'scanf 输入字符数组时数组名要加 &。', answer: '×', explanation: '数组名不加 &。', misconception: '数组名已表示首地址，不能加 &。' },
      { id: 'q3', type: 'fill', stem: 'scanf("%d", year) 漏写了____。', answer: '&', explanation: '漏 &。' },
    ],
    variant: { id: 'v1', type: 'fill', stem: 'scanf 输入数组 a 应写 scanf("%s", ____)。', answer: 'a', explanation: '数组名 a，不加 &。' },
  },

  {
    kpId: 'k3-15',
    plain: 'float 型数据只能保证 6~7 位有效数字，double 型能保证 15~16 位有效数字。因为计算机存储实数的位数有限，超出有效位的数字会被舍去，所以输出的数字不一定绝对精确。这是实型数据的固有特点。',
    syntax: {
      template: 'float：约 6~7 位有效数字\ndouble：约 15~16 位有效数字',
      points: [
        'float 保证 6~7 位有效数字。',
        'double 保证 15~16 位有效数字。',
        '有效位以外数字被舍去，有误差。',
        '输出数字不都绝对精确。',
      ],
    },
    example: {
      lines: [
        { code: 'float a, b;', note: 'float 变量' },
        { code: 'a = 111111.111; b = 222222.222;', note: '大数小数' },
        { code: 'printf("%f", a + b);', note: '输出 333333.328125（有误差）' },
      ],
    },
    compare: [
      { a: 'float（6~7 位）', b: 'double（15~16 位）', aDesc: '精度较低，占 4 字节', bDesc: '精度较高，占 8 字节' },
    ],
    demo: {
      kind: 'steps',
      title: '有效数字位数',
      initialVars: [{ name: 'float', value: '6~7 位' }],
      steps: [
        { code: 'float 有效位有限', vars: [{ name: 'float', value: '6~7 位' }], note: '精度较低' },
        { code: 'double 有效位更多', vars: [{ name: 'double', value: '15~16 位' }], note: '精度较高' },
      ],
    },
    exam: {
      type: '选择题',
      note: 'float/double 有效位数是识记考点。',
      stem: 'float 型数据能保证的有效数字位数约为（ ）。',
      answer: '6~7 位',
    },
    quiz: [
      { id: 'q1', type: 'fill', stem: 'float 保证约____位有效数字。', answer: '6~7', explanation: '6~7 位。' },
      { id: 'q2', type: 'fill', stem: 'double 保证约____位有效数字。', answer: '15~16', explanation: '15~16 位。' },
      { id: 'q3', type: 'judge', stem: '计算机输出的实数都是绝对精确的。', answer: '×', explanation: '有效位有限，有误差。' },
    ],
    variant: { id: 'v1', type: 'judge', stem: 'double 的精度高于 float。', answer: '√', explanation: 'double 有效位更多。' },
  },

  {
    kpId: 'k3-16',
    plain: '顺序结构程序设计典型例题有三类：求三角形面积（海伦公式，需 sqrt）、大写转小写（ASCII 加 32）、求一元二次方程的根（求判别式 disc=b²-4ac）。这些例题综合了输入、计算、数学函数和输出。',
    syntax: {
      template: '// 三角形面积\ns = (a+b+c)/2.0;\narea = sqrt(s*(s-a)*(s-b)*(s-c));\n// 大写转小写\nc2 = c1 + 32;\n// 一元二次方程\ndisc = b*b - 4*a*c;',
      points: [
        '三角形面积：海伦公式 + sqrt。',
        '大写转小写：ASCII 加 32。',
        '一元二次方程：判别式 disc=b²-4ac。',
        '综合输入、计算、数学函数、输出。',
      ],
    },
    example: {
      lines: [
        { code: 'double a, b, c, s, area;', note: '变量' },
        { code: 's = (a + b + c) / 2.0;', note: '半周长（用 2.0）' },
        { code: 'area = sqrt(s*(s-a)*(s-b)*(s-c));', note: '海伦公式' },
        { code: 'printf("area=%f\\n", area);', note: '输出面积' },
      ],
    },
    compare: [
      { a: '大写转小写 +32', b: '小写转大写 -32', aDesc: 'c2 = c1 + 32', bDesc: 'c2 = c1 - 32' },
    ],
    demo: {
      kind: 'steps',
      title: '大写转小写',
      initialVars: [{ name: 'c1', value: 'A' }],
      steps: [
        { code: 'c1 = A（ASCII 65）', vars: [{ name: 'c1', value: 'A' }], note: '大写字母' },
        { code: 'c2 = c1 + 32', vars: [{ name: 'c2', value: 'a' }], note: 'ASCII 97' },
      ],
    },
    exam: {
      type: '阅读程序写结果',
      note: '大写转小写、三角形面积是经典顺序题。',
      stem: "输入大写 A，输出小写字母为（ ）。",
      answer: 'a',
    },
    quiz: [
      { id: 'q1', type: 'fill', stem: '大写字母转小写，ASCII 加____。', answer: '32', explanation: '大写+32=小写。' },
      { id: 'q2', type: 'fill', stem: '求三角形面积需用____函数（平方根）。', answer: 'sqrt', explanation: 'sqrt 求平方根。' },
      { id: 'q3', type: 'fill', stem: '一元二次方程判别式 disc = b*b - ____*a*c。', answer: '4', explanation: 'disc=b²-4ac。' },
    ],
    variant: { id: 'v1', type: 'fill', stem: '半周长 s = (a+b+c)/2.0，用 2.0 是为了避免____除法。', answer: '整数', explanation: '2.0 使结果为实数。' },
  },

  {
    kpId: 'k3-17',
    plain: '使用数学函数（如 sqrt 求平方根、log10 求对数）时，必须在程序开头 #include <math.h>。因为数学函数的声明在这个头文件里，不包含就无法正确使用。这是使用数学函数的前提条件。',
    syntax: {
      template: '#include <math.h>   // 使用 sqrt/log10 前必须包含\narea = sqrt(s);\nm = log10(p);',
      points: [
        '使用数学函数需 #include <math.h>。',
        'sqrt 求平方根。',
        'log10 求以 10 为底的对数。',
        '不包含 math.h 无法正确使用。',
      ],
    },
    example: {
      lines: [
        { code: '#include <math.h>', note: '包含数学头文件' },
        { code: 'area = sqrt(s * (s-a) * (s-b) * (s-c));', note: 'sqrt 求平方根' },
        { code: 'm = log10(p);', note: 'log10 求对数' },
      ],
    },
    compare: [
      { a: 'sqrt 平方根', b: 'log10 对数', aDesc: '求算术平方根', bDesc: '求以 10 为底的对数' },
    ],
    demo: {
      kind: 'steps',
      title: '数学函数需 math.h',
      initialVars: [{ name: 'sqrt', value: '可用' }],
      steps: [
        { code: '#include <math.h>', vars: [{ name: 'sqrt', value: '可用' }], note: '包含头文件' },
        { code: 'area = sqrt(16) = 4', vars: [{ name: 'area', value: '4' }], note: '计算平方根' },
      ],
    },
    exam: {
      type: '选择题',
      note: 'math.h 是使用数学函数的前提。',
      stem: '使用 sqrt 函数需包含的头文件是（ ）。',
      answer: 'math.h',
    },
    quiz: [
      { id: 'q1', type: 'fill', stem: '使用数学函数需 #include ____。', answer: 'math.h', explanation: 'math.h 头文件。' },
      { id: 'q2', type: 'choice', stem: '求平方根的函数是（ ）。', options: ['sqrt', 'pow', 'log', 'abs'], answer: 'A', explanation: 'sqrt 平方根。' },
      { id: 'q3', type: 'judge', stem: '不包含 math.h 也能正确使用 sqrt。', answer: '×', explanation: '需包含 math.h。' },
    ],
    variant: { id: 'v1', type: 'fill', stem: 'log10(p) 是求以____为底的对数。', answer: '10', explanation: 'log10 以 10 为底。' },
  },

  {
    kpId: 'k3-18',
    plain: '有符号整数赋给长度相同的无符号变量时，按字节原样赋值（符号位也作为数值）。例如把 -1（补码全 1）赋给 unsigned 变量，2 字节下得到 65535。这是「提高部分」的内容，理解「按位原样复制」即可。',
    syntax: {
      template: 'unsigned a; int b = -1;\na = b;          // 按字节原样赋值\na 的值：2 字节下为 65535',
      points: [
        '有符号→无符号：按字节原样赋值。',
        '符号位也作为数值一起传送。',
        '-1 赋给 unsigned 得 65535（2 字节）。',
        '数据可能失真。',
      ],
    },
    example: {
      lines: [
        { code: 'unsigned a; int b = -1;', note: '定义' },
        { code: 'a = b;', note: '按字节原样赋值' },
        { code: 'printf("%u", a);', note: '2 字节下输出 65535' },
      ],
    },
    compare: [
      { a: '有符号 -1', b: '无符号 65535', aDesc: '补码全 1', bDesc: '按无符号解读全 1' },
    ],
    demo: {
      kind: 'steps',
      title: '有符号赋给无符号',
      initialVars: [{ name: 'b', value: '-1' }],
      steps: [
        { code: 'b = -1（补码全 1）', vars: [{ name: 'b', value: '-1' }], note: '有符号' },
        { code: 'a = b 原样复制', vars: [{ name: 'a', value: '65535' }], note: '无符号解读' },
      ],
    },
    exam: {
      type: '选择题',
      note: '有符号/无符号赋值失真为提高部分。',
      stem: 'int b=-1; unsigned a; a=b; 2 字节下 a 的值是（ ）。',
      answer: '65535',
    },
    quiz: [
      { id: 'q1', type: 'judge', stem: '有符号整数赋给无符号变量时按字节原样赋值。', answer: '√', explanation: '原样复制。' },
      { id: 'q2', type: 'fill', stem: 'int b=-1; unsigned a=b; 2 字节下 a=____。', answer: '65535', explanation: '补码全 1。' },
      { id: 'q3', type: 'judge', stem: '有符号赋给无符号可能产生数据失真。', answer: '√', explanation: '符号位按数值解读。' },
    ],
    variant: { id: 'v1', type: 'fill', stem: '无符号赋给有符号时，不要超出有符号变量的____范围。', answer: '数值', explanation: '超出范围会出错。' },
  },

  {
    kpId: 'k3-19',
    plain: 'printf 有更丰富的格式控制（提高部分）：%md 指定输出宽度（左补空格）、%ld 输出长整型、%o 八进制、%x 十六进制、%u 无符号十进制、%m.nf 指定小数位数、%g 自动选 f/e 格式等。',
    syntax: {
      template: '%md   指定宽度，左补空格\n%o    八进制\n%x    十六进制\n%u    无符号\n%m.nf 总宽 m、n 位小数',
      points: [
        '%md：指定宽度，不足左补空格。',
        '%o 八进制，%x 十六进制，%u 无符号。',
        '%m.nf：总宽 m、n 位小数。',
        '%g 自动选 f/e，不输出无意义 0。',
      ],
    },
    example: {
      lines: [
        { code: 'printf("%4d", 123);', note: '输出 空123（右对齐）' },
        { code: 'printf("%o", 10);', note: '输出八进制 12' },
        { code: 'printf("%x", 10);', note: '输出十六进制 a' },
        { code: 'printf("%.2f", 3.14159);', note: '输出 3.14' },
      ],
    },
    compare: [
      { a: '%o 八进制', b: '%x 十六进制', aDesc: '以 8 进制输出', bDesc: '以 16 进制输出' },
    ],
    demo: {
      kind: 'steps',
      title: '格式控制',
      initialVars: [{ name: '10', value: '?' }],
      steps: [
        { code: '%o 输出 10', vars: [{ name: '输出', value: '12' }], note: '八进制' },
        { code: '%x 输出 10', vars: [{ name: '输出', value: 'a' }], note: '十六进制' },
      ],
    },
    exam: {
      type: '选择题',
      note: '格式控制为提高部分，识记型考点。',
      stem: '以八进制输出整数的格式符是（ ）。',
      answer: '%o',
    },
    quiz: [
      { id: 'q1', type: 'choice', stem: '八进制输出的格式符是（ ）。', options: ['%o', '%x', '%u', '%d'], answer: 'A', explanation: '%o 八进制。' },
      { id: 'q2', type: 'choice', stem: '十六进制输出的格式符是（ ）。', options: ['%o', '%x', '%u', '%d'], answer: 'B', explanation: '%x 十六进制。' },
      { id: 'q3', type: 'fill', stem: '%4d 中，4 表示输出____。', answer: '宽度', accepts: ['最小宽度', '输出宽度', '字段宽度', '最小字段宽度', '域宽', '最小域宽'], explanation: '4 是字段宽度（最小宽度）：右对齐，不足 4 位左边补空格，超过 4 位按实际长度输出、不截断。' },
    ],
    variant: { id: 'v1', type: 'fill', stem: '要把 3.14 输出成两位小数，格式控制符应写成 %.____f。', answer: '2', explanation: '%.2f 保留两位小数，3.14 输出为 3.14；若写成 %.1f 则输出 3.1。这里填的是「精度」（小数位数），不是输出结果。' },
  },

  {
    kpId: 'k3-20',
    plain: 'C++ 对 C 的输入输出做了简化（提高部分）：用 cin 输入、cout 输出，如 cout<<"a="<<a; 相当于 printf("a=%f",a)；cin>>a>>b; 相当于 scanf。另外 C++ 用 // 作为单行注释的标识。',
    syntax: {
      template: 'cout << "a=" << a;   // 相当于 printf\ncin >> a >> b;        // 相当于 scanf\n// 这是注释',
      points: [
        'C++ 用 cin 输入、cout 输出。',
        'cout<<"a="<<a 相当于 printf。',
        'cin>>a>>b 相当于 scanf。',
        'C++ 用 // 作单行注释。',
      ],
    },
    example: {
      lines: [
        { code: 'cout << "a=" << a;', note: 'C++ 输出' },
        { code: 'cin >> a >> b;', note: 'C++ 输入' },
        { code: '// 单行注释', note: 'C++ 注释' },
      ],
    },
    compare: [
      { a: 'printf("%f", a)', b: 'cout << a', aDesc: 'C 输出，需格式符', bDesc: 'C++ 输出，无需格式符' },
    ],
    demo: {
      kind: 'steps',
      title: 'C++ 输入输出',
      initialVars: [{ name: '方式', value: '?' }],
      steps: [
        { code: 'printf 需格式符', vars: [{ name: 'C', value: 'printf' }], note: 'C 方式' },
        { code: 'cout 无需格式符', vars: [{ name: 'C++', value: 'cout' }], note: 'C++ 方式' },
      ],
    },
    exam: {
      type: '选择题',
      note: 'C++ 输入输出为提高部分，识记即可。',
      stem: 'C++ 中用于输入的流对象是（ ）。',
      answer: 'cin',
    },
    quiz: [
      { id: 'q1', type: 'choice', stem: 'C++ 输入用（ ）。', options: ['cin', 'cout', 'scanf', 'printf'], answer: 'A', explanation: 'cin 输入。' },
      { id: 'q2', type: 'choice', stem: 'C++ 输出用（ ）。', options: ['cin', 'cout', 'scanf', 'printf'], answer: 'B', explanation: 'cout 输出。' },
      { id: 'q3', type: 'fill', stem: 'C++ 用____作单行注释标识。', answer: '//', explanation: '// 单行注释。' },
    ],
    variant: { id: 'v1', type: 'judge', stem: 'cout << a 相当于 printf 输出 a。', answer: '√', explanation: 'cout 输出等价。' },
  },
]
