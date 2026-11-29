import type { LearningContent } from '../../domain/learning'

// 第7章 用函数实现模块化程序设计 · 学习内容（k7-13 ~ k7-24）
export const ch7b: LearningContent[] = [
  {
    kpId: 'k7-13',
    plain: '数组元素可以像普通变量一样作为函数的实参。因为实参可以是表达式，而数组元素 a[i] 就是表达式的组成部分。用数组元素作实参时，和用普通变量作实参一样，属于「值传递」。',
    syntax: {
      template: 'int higher(int x, int y) { ... }\n// 调用：数组元素作实参\nhigher(a[i], b[i]);   // 把 a[i]、b[i] 的值传给形参',
      points: [
        '数组元素可作函数实参。',
        '实参可为表达式，数组元素是表达式组成部分。',
        '与普通变量作实参一样，值传递。',
        '常用于逐个比较/处理数组元素。',
      ],
    },
    example: {
      lines: [
        { code: 'int higher(int x, int y)', note: '比较两数大小的函数' },
        { code: '{ if (x>y) return 1; ... }', note: '函数体' },
        { code: 'for (i=0; i<10; i++)', note: '遍历数组' },
        { code: '    higher(a[i], b[i]);', note: '数组元素作实参，逐对比较' },
      ],
    },
    compare: [
      { a: '数组元素 a[i] 作实参', b: '数组名 a 作实参', aDesc: '传单个元素的值（值传递）', bDesc: '传整个数组首地址（地址传递）' },
    ],
    demo: {
      kind: 'steps',
      title: '数组元素作实参',
      initialVars: [{ name: 'a[0]', value: '5' }, { name: 'x', value: '?' }],
      steps: [
        { code: 'higher(a[0], b[0])', vars: [{ name: 'x', value: '5' }], note: 'a[0]=5 传给形参 x' },
        { code: '函数内比较 x,y', vars: [{ name: 'x', value: '5' }], note: '用元素的值参与运算' },
      ],
    },
    exam: {
      type: '选择题',
      note: '数组元素作实参是数组与函数的结合点。',
      stem: '数组元素 a[i] 作函数实参时，传递的是（ ）。',
      answer: 'a[i] 的值（值传递）',
    },
    quiz: [
      { id: 'q1', type: 'judge', stem: '数组元素可以作为函数的实参。', answer: '√', explanation: '数组元素是表达式，可作实参。' },
      { id: 'q2', type: 'choice', stem: '数组元素作实参，属于（ ）。', options: ['值传递', '地址传递', '引用传递', '指针传递'], answer: 'A', explanation: '与普通变量一样，值传递。' },
      { id: 'q3', type: 'judge', stem: '数组元素作实参与普通变量作实参用法相同。', answer: '√', explanation: '都是值传递。' },
    ],
    variant: { id: 'v1', type: 'judge', stem: '函数 f(int x) 可接受数组元素 a[i] 作实参。', answer: '√', explanation: 'a[i] 是 int 型，可作 int 形参的实参。' },
  },

  {
    kpId: 'k7-14',
    plain: '当希望函数处理「整个数组」时，可以用数组名作函数实参。数组名代表数组首元素的地址，所以传数组名其实是把「首地址」传给形参（形参应是指针变量或数组形式）。函数内对数组的修改会直接作用到原数组。',
    syntax: {
      template: 'float average(float array[], int n) { ... }\n// 调用：数组名作实参\naverage(score, 10);',
      points: [
        '数组名作实参，传的是数组首元素地址。',
        '形参可用数组形式（float array[]）或指针。',
        '函数内改数组，原数组也改变（共享存储）。',
        '可额外传一个 n 参数指定元素个数。',
      ],
    },
    example: {
      lines: [
        { code: 'float average(float array[], int n)', note: '形参是数组形式 + 个数 n' },
        { code: '{', note: '函数体' },
        { code: '    for (i=0; i<n; i++) sum += array[i];', note: '累加数组元素' },
        { code: '    return sum / n;', note: '返回平均值' },
        { code: 'average(score, 10);', note: '数组名 score 作实参' },
      ],
    },
    compare: [
      { a: '数组名作实参', b: '数组元素作实参', aDesc: '传首地址，函数处理整个数组', bDesc: '传单个元素值，函数处理一个元素' },
    ],
    demo: {
      kind: 'steps',
      title: '数组名传首地址',
      initialVars: [{ name: 'score', value: '[5,8,3]' }, { name: 'array', value: '?' }],
      steps: [
        { code: 'average(score, 3)', vars: [{ name: 'array', value: '指向 score[0]' }], note: 'array 指向 score 首元素' },
        { code: 'array[0] 即 score[0]', vars: [{ name: 'array[0]', value: '5' }], note: '共享同一存储' },
      ],
    },
    exam: {
      type: '选择题',
      note: '数组名传首地址是数组与函数的核心考点。',
      stem: '数组名作函数实参时，传递的是（ ）。',
      answer: '数组首元素地址',
    },
    quiz: [
      { id: 'q1', type: 'choice', stem: '数组名作函数实参时，传递的是（ ）。', options: ['数组全部元素的值', '数组首元素地址', '数组长度', '数组名'], answer: 'B', explanation: '传首地址。' },
      { id: 'q2', type: 'judge', stem: '数组名作实参时，函数内修改数组会改变原数组。', answer: '√', explanation: '共享存储，修改会作用到原数组。' },
      { id: 'q3', type: 'fill', stem: '函数处理整个数组时，常额外传一个参数____指定元素个数。', answer: 'n', explanation: '如 average(array, n)。' },
    ],
    variant: { id: 'v1', type: 'judge', stem: 'float f(float a[]) 中的形参 a 是数组形式。', answer: '√', explanation: '形参可用数组形式接收数组名。' },
  },

  {
    kpId: 'k7-15',
    plain: '局部变量（内部变量）是在函数或复合语句内定义的变量，只在「本函数或本复合语句」内有效，出了这个范围就不能使用。形式参数也是局部变量。不同函数里可以用同名变量，互不干扰。',
    syntax: {
      template: 'void f() {\n    int a;      // 局部变量，只在 f 内有效\n    {\n        int b;  // 只在复合语句内有效\n    }\n}',
      points: [
        '函数或复合语句内定义的变量是局部变量。',
        '只在本函数/复合语句内有效。',
        '形参也是局部变量。',
        '不同函数可用同名变量，互不干扰。',
      ],
    },
    example: {
      lines: [
        { code: 'void f1() { int x = 1; }', note: 'x 只在 f1 内有效' },
        { code: 'void f2() { int x = 2; }', note: '同名 x 在 f2 内，互不干扰' },
        { code: 'int main() {', note: '主函数' },
        { code: '    int y;', note: 'y 只在 main 内有效' },
      ],
    },
    compare: [
      { a: '局部变量', b: '全局变量', aDesc: '函数/复合语句内定义，范围小', bDesc: '函数外定义，范围大' },
    ],
    demo: {
      kind: 'steps',
      title: '局部变量的作用域',
      initialVars: [{ name: 'f1.x', value: '1' }, { name: 'f2.x', value: '2' }],
      steps: [
        { code: 'f1 内 x=1', vars: [{ name: 'f1.x', value: '1' }], note: '只在 f1 内' },
        { code: 'f2 内 x=2', vars: [{ name: 'f2.x', value: '2' }], note: '同名但互不干扰' },
      ],
    },
    exam: {
      type: '选择题',
      note: '样卷选择第 13 题：函数内变量默认是局部变量。',
      stem: '在一个函数内部定义的变量，若没有 static 修饰，默认是（ ）。',
      answer: '局部变量',
    },
    quiz: [
      { id: 'q1', type: 'choice', stem: '函数内定义的普通变量属于（ ）。', options: ['全局变量', '局部变量', '外部变量', '静态变量'], answer: 'B', explanation: '函数内默认是局部变量。' },
      { id: 'q2', type: 'judge', stem: '局部变量只在本函数或复合语句内有效。', answer: '√', explanation: '作用域限于定义处到结束。' },
      { id: 'q3', type: 'judge', stem: '形式参数也是局部变量。', answer: '√', explanation: '形参是局部变量。' },
    ],
    variant: { id: 'v1', type: 'judge', stem: '不同函数中可以使用同名变量，互不干扰。', answer: '√', explanation: '作用域不同，互不干扰。' },
  },

  {
    kpId: 'k7-16',
    plain: '全局变量（外部变量）是在「函数之外」定义的变量，有效范围从定义处到本源文件结束，本文件所有函数都能共用。注意：如果局部变量与全局变量同名，在局部变量的作用范围内，全局变量被「屏蔽」。',
    syntax: {
      template: 'int g;           // 全局变量\nvoid f() { g = 1; }  // f 内可用 g\nint main() { g = 2; return 0; }',
      points: [
        '函数之外定义的变量是全局变量。',
        '有效范围从定义处到本源文件结束。',
        '本文件所有函数可共用。',
        '同名时局部变量屏蔽全局变量。',
      ],
    },
    example: {
      lines: [
        { code: 'int Row, Column;', note: '全局变量' },
        { code: 'void f() { Row = 2; Column = 3; }', note: '函数内修改全局变量' },
        { code: 'int main() {', note: '主函数' },
        { code: '    f(); printf("%d %d", Row, Column);', note: '输出 2 3' },
      ],
    },
    compare: [
      { a: '全局变量', b: '局部变量', aDesc: '函数外定义，全文件共用', bDesc: '函数内定义，仅本函数内有效' },
    ],
    demo: {
      kind: 'steps',
      title: '全局变量与同名屏蔽',
      initialVars: [{ name: '全局 g', value: '1' }],
      steps: [
        { code: 'int g = 1; 全局', vars: [{ name: '全局 g', value: '1' }], note: '全局变量 g' },
        { code: '函数内 int g = 2;', vars: [{ name: '局部 g', value: '2', highlight: true }], note: '局部 g 屏蔽全局 g' },
        { code: '函数内用 g 得 2', vars: [{ name: '当前 g', value: '2' }], note: '局部优先' },
      ],
    },
    exam: {
      type: '选择题',
      note: '全局变量作用域与同名屏蔽是理解型考点。',
      stem: '若局部变量与全局变量同名，在局部变量作用范围内，起作用的是（ ）。',
      answer: '局部变量（屏蔽全局）',
    },
    quiz: [
      { id: 'q1', type: 'choice', stem: '函数之外定义的变量是（ ）。', options: ['局部变量', '全局变量', '自动变量', '形参'], answer: 'B', explanation: '函数外定义是全局变量。' },
      { id: 'q2', type: 'judge', stem: '全局变量从定义处到本源文件结束都有效。', answer: '√', explanation: '作用域为定义处到文件尾。' },
      { id: 'q3', type: 'judge', stem: '局部变量与全局变量同名时，局部变量屏蔽全局变量。', answer: '√', explanation: '同名时局部优先。' },
    ],
    variant: { id: 'v1', type: 'judge', stem: '建议不必要时尽量少用全局变量。', answer: '√', explanation: '全局变量会降低可读性。' },
  },

  {
    kpId: 'k7-17',
    plain: '变量的「生存期」是变量值存在的时间。有两种存储方式：静态存储方式（程序运行期间分配固定空间，如全局变量）和动态存储方式（根据需要动态分配释放，如函数内的局部变量）。生存期和作用域是两个不同角度。',
    syntax: {
      template: '// 全局变量：静态存储（全程存在）\n// 函数内局部变量：动态存储（调用时分配，结束时释放）',
      points: [
        '生存期：变量值存在的时间。',
        '静态存储：运行期间分配固定空间。',
        '动态存储：按需动态分配释放。',
        '作用域看空间，生存期看时间。',
      ],
    },
    example: {
      lines: [
        { code: 'int g;', note: '全局变量，静态存储' },
        { code: 'void f() { int x; }', note: '局部变量，动态存储' },
        { code: '// 调用 f：x 分配；返回：x 释放', note: '动态分配释放' },
      ],
    },
    compare: [
      { a: '静态存储方式', b: '动态存储方式', aDesc: '运行期间固定空间（全局变量）', bDesc: '按需分配释放（函数局部变量）' },
    ],
    demo: {
      kind: 'steps',
      title: '生存期示意',
      initialVars: [{ name: '全局 g', value: '全程存在' }],
      steps: [
        { code: '程序开始：分配全局变量', vars: [{ name: '全局 g', value: '已分配' }], note: '静态存储' },
        { code: '调用 f：分配局部 x', vars: [{ name: 'x', value: '分配' }], note: '动态分配' },
        { code: 'f 返回：释放 x', vars: [{ name: 'x', value: '释放' }], note: '动态释放' },
      ],
    },
    exam: {
      type: '选择题',
      note: '存储方式与生存期是理解型考点。',
      stem: '函数内普通局部变量采用（ ）存储方式。',
      answer: '动态存储方式',
    },
    quiz: [
      { id: 'q1', type: 'choice', stem: '全局变量采用（ ）存储方式。', options: ['动态', '静态', '寄存器', '临时'], answer: 'B', explanation: '全局变量静态存储。' },
      { id: 'q2', type: 'fill', stem: '生存期是变量值存在的____。', answer: '时间', explanation: '生存期是时间角度。' },
      { id: 'q3', type: 'judge', stem: '函数内普通局部变量采用动态存储方式。', answer: '√', explanation: '调用分配、结束释放。' },
    ],
    variant: { id: 'v1', type: 'judge', stem: '作用域和生存期是同一回事。', answer: '×', explanation: '作用域是空间角度，生存期是时间角度。' },
  },

  {
    kpId: 'k7-18',
    plain: 'auto 用来声明「自动变量」——函数里的形参和在函数中定义的变量默认都是 auto（自动变量）。调用函数时分配存储空间，函数结束就自动释放。关键字 auto 通常可以省略，所以我们平时写的局部变量其实就是自动变量。',
    syntax: {
      template: 'int f(int a) {\n    auto int b, c = 3;   // auto 可省略\n    // 等价 int b, c = 3;\n}',
      points: [
        'auto 声明自动变量。',
        '函数形参与函数内变量默认是 auto。',
        '调用时分配，结束自动释放。',
        'auto 关键字通常省略。',
      ],
    },
    example: {
      lines: [
        { code: 'int f(int a)', note: '形参 a 是自动变量' },
        { code: '{', note: '函数体' },
        { code: '    auto int b = 1;', note: 'auto 显式声明自动变量' },
        { code: '    // 等价 int b = 1;', note: 'auto 可省略' },
      ],
    },
    compare: [
      { a: 'auto 自动变量', b: 'static 静态变量', aDesc: '函数结束即释放，值不保留', bDesc: '函数结束值保留' },
    ],
    demo: {
      kind: 'steps',
      title: '自动变量的分配释放',
      initialVars: [{ name: 'b', value: '未分配' }],
      steps: [
        { code: '调用 f：分配 b', vars: [{ name: 'b', value: '分配' }], note: '进入函数分配' },
        { code: 'f 返回：释放 b', vars: [{ name: 'b', value: '释放' }], note: '结束自动释放' },
      ],
    },
    exam: {
      type: '选择题',
      note: 'auto 是默认存储类别，识记型考点。',
      stem: '函数内未加 static 的变量默认是（ ）。',
      answer: 'auto 自动变量',
    },
    quiz: [
      { id: 'q1', type: 'choice', stem: 'auto 声明的变量是（ ）。', options: ['自动变量', '静态变量', '寄存器变量', '全局变量'], answer: 'A', explanation: 'auto 声明自动变量。' },
      { id: 'q2', type: 'judge', stem: '函数内普通变量默认就是 auto 自动变量。', answer: '√', explanation: 'auto 可省略，默认即自动变量。' },
      { id: 'q3', type: 'judge', stem: '自动变量在函数调用结束后不释放。', answer: '×', explanation: '自动变量调用结束即释放。' },
    ],
    variant: { id: 'v1', type: 'fill', stem: '函数形参默认属于____（auto/static）变量。', answer: 'auto', explanation: '形参是自动变量。' },
  },

  {
    kpId: 'k7-19',
    plain: 'static 局部变量（静态局部变量）在函数调用结束后「值不会消失」，下次调用仍保留上次的值。它在编译时只赋初值一次；若不赋初值，自动为 0。经典例子是用 static 累乘求 1~5 的阶乘。注意它仍是局部变量，别的函数不能引用。',
    syntax: {
      template: 'int fac(int n) {\n    static int f = 1;   // 只赋初值一次，之后保留\n    f = f * n;\n    return f;\n}',
      points: [
        'static 局部变量调用结束后值保留。',
        '编译时只赋初值一次。',
        '不赋初值自动为 0（数值型）。',
        '仍是局部变量，别的函数不能引用。',
      ],
    },
    example: {
      lines: [
        { code: 'int fac(int n)', note: '累乘函数' },
        { code: '{', note: '函数体' },
        { code: '    static int f = 1;', note: '静态局部变量，只初始化一次' },
        { code: '    f = f * n;', note: '保留上次值继续乘' },
        { code: '    return f;', note: '第1次1，第2次2，第3次6…' },
      ],
    },
    compare: [
      { a: 'static 局部变量', b: 'auto 局部变量', aDesc: '调用结束值保留，只初始化一次', bDesc: '调用结束释放，每次重新初始化' },
    ],
    demo: {
      kind: 'steps',
      title: 'static 累乘求阶乘',
      initialVars: [{ name: 'f', value: '1' }],
      steps: [
        { code: '第1次调用 fac(1)：f=1', vars: [{ name: 'f', value: '1' }], note: '初值 1' },
        { code: '第2次调用 fac(2)：f=2', vars: [{ name: 'f', value: '2', highlight: true }], note: 'f 保留，再乘 2' },
        { code: '第3次调用 fac(3)：f=6', vars: [{ name: 'f', value: '6', highlight: true }], note: '保留 2，乘 3' },
      ],
    },
    exam: {
      type: '判断题',
      note: '样卷判断第 15 题：static 局部变量调用结束后保留。',
      stem: '判断：static 局部变量的值在函数调用结束后仍然保留。',
      answer: '√',
    },
    quiz: [
      { id: 'q1', type: 'judge', stem: 'static 局部变量的值在函数调用结束后仍然保留。', answer: '√', explanation: '静态存储期，值保留。' },
      { id: 'q2', type: 'judge', stem: 'static 局部变量每次调用都重新赋初值。', answer: '×', explanation: '只在编译时赋初值一次。', misconception: 'static 只赋初值一次，之后保留原值。' },
      { id: 'q3', type: 'fill', stem: '不赋初值的 static 局部变量自动为____。', answer: '0', explanation: '数值型自动为 0。' },
    ],
    variant: { id: 'v1', type: 'judge', stem: 'static 局部变量可以被其他函数引用。', answer: '×', explanation: '仍是局部变量，别的函数不能引用。' },
  },

  {
    kpId: 'k7-20',
    plain: 'register 用来声明「寄存器变量」：把使用频繁的局部变量的值放在 CPU 的寄存器里，加快访问速度。不过现在的编译器能自动识别频繁使用的变量并优化，一般不需要手动指定 register。',
    syntax: {
      template: 'register int i;   // 建议把 i 放寄存器\nfor (i=0; i<100000; i++) { ... }',
      points: [
        'register 声明寄存器变量。',
        '把频繁使用的局部变量放寄存器提速。',
        '现代编译器可自动优化，通常无需手动指定。',
        '只能用于局部变量（自动变量）。',
      ],
    },
    example: {
      lines: [
        { code: 'register int i;', note: '声明寄存器变量' },
        { code: 'for (i = 0; i < 100000; i++)', note: '循环大量使用 i' },
        { code: '    sum += i;', note: 'i 放寄存器访问更快' },
      ],
    },
    compare: [
      { a: 'register 变量', b: '普通 auto 变量', aDesc: '放 CPU 寄存器，访问快', bDesc: '放内存，访问相对慢' },
    ],
    demo: {
      kind: 'steps',
      title: '寄存器变量的作用',
      initialVars: [{ name: 'i', value: '寄存器' }],
      steps: [
        { code: 'register int i;', vars: [{ name: 'i', value: '在寄存器' }], note: 'i 放入寄存器' },
        { code: '循环反复访问 i', vars: [{ name: 'i', value: '快速访问' }], note: '寄存器访问更快' },
      ],
    },
    exam: {
      type: '选择题',
      note: 'register 为识记型考点，理解即可。',
      stem: 'register 关键字的作用是（ ）。',
      answer: '声明寄存器变量，把频繁使用的变量放寄存器',
    },
    quiz: [
      { id: 'q1', type: 'choice', stem: 'register 用于声明（ ）。', options: ['寄存器变量', '全局变量', '静态变量', '外部变量'], answer: 'A', explanation: 'register 声明寄存器变量。' },
      { id: 'q2', type: 'judge', stem: '现代编译器能自动优化频繁使用的变量，通常无需手动指定 register。', answer: '√', explanation: '编译器可自动识别。' },
      { id: 'q3', type: 'judge', stem: 'register 可以用于全局变量。', answer: '×', explanation: 'register 只能用于局部变量。' },
    ],
    variant: { id: 'v1', type: 'fill', stem: 'register 变量的值放在____（内存/寄存器）中。', answer: '寄存器', explanation: '寄存器变量放寄存器。' },
  },

  {
    kpId: 'k7-21',
    plain: 'extern 用来「声明外部变量」，扩展外部变量的作用域。有两种用途：① 在一个文件内，若外部变量定义在函数之后，在定义点之前想引用它，用 extern 声明；② 把外部变量的作用域扩展到其他文件（跨文件共享）。',
    syntax: {
      template: 'extern int a;   // 声明外部变量 a（不分配空间）\n// 真正的定义 int a; 在某处',
      points: [
        'extern 声明外部变量，扩展作用域。',
        '文件内定义点之前引用，用 extern 声明。',
        '跨文件共享外部变量，用 extern 声明。',
        'extern 是声明，不分配存储空间。',
      ],
    },
    example: {
      lines: [
        { code: 'extern int a;', note: '声明外部变量 a' },
        { code: 'void f() { a = 1; }', note: '定义点之前即可用 a' },
        { code: 'int a;', note: '真正的定义在后面' },
      ],
    },
    compare: [
      { a: 'extern（声明）', b: '定义 int a;', aDesc: '只声明，不分配空间', bDesc: '真正分配存储空间' },
    ],
    demo: {
      kind: 'steps',
      title: 'extern 扩展作用域',
      initialVars: [{ name: 'a', value: '未定义' }],
      steps: [
        { code: 'extern int a; 声明', vars: [{ name: 'a', value: '可引用' }], note: '声明后即可用' },
        { code: 'int a; 定义（后面）', vars: [{ name: 'a', value: '分配空间' }], note: '真正的定义' },
      ],
    },
    exam: {
      type: '选择题',
      note: 'extern 为理解型考点，跨文件共享是重点。',
      stem: 'extern 关键字的作用是（ ）。',
      answer: '声明外部变量，扩展其作用域',
    },
    quiz: [
      { id: 'q1', type: 'choice', stem: 'extern 用于（ ）。', options: ['声明外部变量', '声明静态变量', '声明寄存器变量', '定义函数'], answer: 'A', explanation: 'extern 声明外部变量。' },
      { id: 'q2', type: 'judge', stem: 'extern 声明会分配存储空间。', answer: '×', explanation: 'extern 是声明，不分配空间。' },
      { id: 'q3', type: 'judge', stem: '跨文件共享外部变量可以用 extern 声明。', answer: '√', explanation: 'extern 扩展作用域到其他文件。' },
    ],
    variant: { id: 'v1', type: 'fill', stem: '在文件内定义点之前引用外部变量，需先用____声明。', answer: 'extern', explanation: 'extern 扩展作用域。' },
  },

  {
    kpId: 'k7-22',
    plain: '函数分内部函数和外部函数：内部函数用 static 声明，只能被本文件的其他函数调用；外部函数（默认，或加 extern）可供其他文件调用。用 static 把函数局部化，能提高程序的可靠性。',
    syntax: {
      template: 'static int f(int a) { ... }   // 内部函数，仅本文件可用\nextern int g(int a) { ... }  // 外部函数（extern 可省略）',
      points: [
        '内部函数：static 声明，只能本文件调用。',
        '外部函数：默认（extern 可省略），其他文件可调用。',
        '内部函数又称静态函数。',
        '用 static 局部化可提高可靠性。',
      ],
    },
    example: {
      lines: [
        { code: 'static int helper(int x)', note: '内部函数，仅本文件用' },
        { code: '{ return x * 2; }', note: '函数体' },
        { code: 'extern int work(int x)', note: '外部函数，其他文件可用' },
        { code: '{ return helper(x) + 1; }', note: '内部调用' },
      ],
    },
    compare: [
      { a: '内部函数 static', b: '外部函数 extern(默认)', aDesc: '只能本文件调用', bDesc: '可供其他文件调用' },
    ],
    demo: {
      kind: 'steps',
      title: '内部函数与外部函数',
      initialVars: [{ name: '文件1', value: 'f 可见' }, { name: '文件2', value: 'f 不可见' }],
      steps: [
        { code: 'static int f();', vars: [{ name: '文件1', value: '可调用 f' }], note: '本文件可用' },
        { code: '其他文件调用 f', vars: [{ name: '文件2', value: '不可调用 f' }], note: 'static 限本文件' },
      ],
    },
    exam: {
      type: '选择题',
      note: '内部/外部函数为提高部分，理解型考点。',
      stem: '只能被本文件函数调用的函数是（ ）。',
      answer: '内部函数（static）',
    },
    quiz: [
      { id: 'q1', type: 'choice', stem: '内部函数用（ ）声明。', options: ['static', 'extern', 'register', 'auto'], answer: 'A', explanation: '内部函数用 static。' },
      { id: 'q2', type: 'judge', stem: '外部函数默认可被其他文件调用。', answer: '√', explanation: 'extern 可省略，默认外部函数。' },
      { id: 'q3', type: 'judge', stem: '内部函数又称静态函数。', answer: '√', explanation: '用 static 声明的内部函数也叫静态函数。' },
    ],
    variant: { id: 'v1', type: 'judge', stem: 'extern 关键字在定义外部函数时可以省略。', answer: '√', explanation: '省略 extern 默认为外部函数。' },
  },

  {
    kpId: 'k7-23',
    plain: '当函数有多个实参时，这些实参的「求值顺序」并不确定：有的系统从左到右求值，有的系统（如 Turbo C、VC++）从右到左求值。所以不要依赖实参求值的先后顺序，避免写出结果不确定的代码。',
    syntax: {
      template: 'f(i++, i);   // 两个实参的求值顺序不确定\n// 有的先算 i++，有的先算 i',
      points: [
        '多个实参的求值顺序不确定。',
        '有的系统自左至右，有的自右至左。',
        'TC/VC 采用自右至左求值。',
        '不要写出依赖实参求值顺序的代码。',
      ],
    },
    example: {
      lines: [
        { code: 'int i = 1;', note: '初始 i=1' },
        { code: 'f(i, i++);', note: '两个实参，求值顺序不确定' },
        { code: '// 结果可能因编译器而异', note: '避免这样写' },
      ],
    },
    compare: [
      { a: '自左至右求值', b: '自右至左求值', aDesc: '先算左边实参', bDesc: '先算右边实参（TC/VC）' },
    ],
    demo: {
      kind: 'steps',
      title: '实参求值顺序不确定',
      initialVars: [{ name: 'i', value: '1' }],
      steps: [
        { code: 'f(i, i++) 自左至右', vars: [{ name: '结果', value: 'f(1,1)' }], note: '先算 i 得 1，再 i++' },
        { code: 'f(i, i++) 自右至左', vars: [{ name: '结果', value: 'f(2,1)' }], note: '先 i++ 得 1，再算 i 得 2' },
        { code: '两者结果不同！', vars: [{ name: '结论', value: '不确定' }], note: '避免依赖求值顺序' },
      ],
    },
    exam: {
      type: '选择题',
      note: '实参求值顺序为提高部分，理解「不确定」即可。',
      stem: '函数有多个实参时，实参求值顺序（ ）。',
      answer: '不确定（因系统而异）',
    },
    quiz: [
      { id: 'q1', type: 'judge', stem: '多个实参的求值顺序在所有系统上都相同。', answer: '×', explanation: '求值顺序不确定，因系统而异。' },
      { id: 'q2', type: 'judge', stem: 'TC/VC 编译器对实参采用自右至左求值。', answer: '√', explanation: 'TC/VC 自右至左。' },
      { id: 'q3', type: 'judge', stem: '应避免写出依赖实参求值顺序的代码。', answer: '√', explanation: '避免结果不确定。' },
    ],
    variant: { id: 'v1', type: 'judge', stem: '有的编译器对实参采用自左至右求值。', answer: '√', explanation: '不同系统求值顺序不同。' },
  },

  {
    kpId: 'k7-24',
    plain: '汉诺塔（Hanoi）是递归的经典例子：把 n 个盘子从 A 柱借助 B 柱移到 C 柱，可分解为三步——先把 n-1 个从 A 借 C 移到 B，再把最大的 1 个从 A 移到 C，最后把 n-1 个从 B 借 A 移到 C。用 hanoi 函数实现递归，move 函数实现单盘移动。',
    syntax: {
      template: 'void hanoi(int n, char x, char y, char z) {\n    if (n == 1) move(x, z);\n    else {\n        hanoi(n-1, x, z, y);\n        move(x, z);\n        hanoi(n-1, y, x, z);\n    }\n}',
      points: [
        '汉诺塔：n 个盘从 A 借 B 移到 C。',
        '三步：n-1 到 B → 1 个到 C → n-1 到 C。',
        'hanoi 实现递归，move 实现单盘移动。',
        'n==1 是递归结束条件。',
      ],
    },
    example: {
      lines: [
        { code: 'void hanoi(int n, char x, char y, char z)', note: '递归函数' },
        { code: '{', note: '函数体' },
        { code: '    if (n == 1) move(x, z);', note: '边界：1 个直接移' },
        { code: '    else {', note: '递归分解' },
        { code: '        hanoi(n-1, x, z, y);', note: 'n-1 个移到 B' },
        { code: '        move(x, z);', note: '最大盘移到 C' },
        { code: '        hanoi(n-1, y, x, z);', note: 'n-1 个移到 C' },
      ],
    },
    compare: [
      { a: 'hanoi(n,...)', b: 'move(a,b)', aDesc: '递归移动 n 个盘', bDesc: '移动 1 个盘（基础操作）' },
    ],
    demo: {
      kind: 'steps',
      title: '汉诺塔三步分解',
      initialVars: [{ name: '盘子', value: '3 个' }],
      steps: [
        { code: 'hanoi(2, A, C, B)：2 个到 B', vars: [{ name: 'A→B', value: '2个' }], note: '第一步' },
        { code: 'move(A, C)：1 个到 C', vars: [{ name: 'A→C', value: '1个' }], note: '第二步' },
        { code: 'hanoi(2, B, A, C)：2 个到 C', vars: [{ name: 'B→C', value: '2个' }], note: '第三步' },
      ],
    },
    exam: {
      type: '选择题 / 阅读程序',
      note: '汉诺塔为提高部分，理解递归分解即可。',
      stem: '汉诺塔递归的结束条件是（ ）。',
      answer: 'n == 1',
    },
    quiz: [
      { id: 'q1', type: 'fill', stem: '汉诺塔递归的结束条件是 n==____。', answer: '1', explanation: '只剩 1 个盘直接移。' },
      { id: 'q2', type: 'choice', stem: '汉诺塔移动 n 个盘，第一步是（ ）。', options: ['n-1 个移到辅助柱', '1 个移到目标柱', 'n 个直接移', '无'], answer: 'A', explanation: '先把 n-1 个移到辅助柱。' },
      { id: 'q3', type: 'judge', stem: 'hanoi 函数实现递归，move 函数实现单盘移动。', answer: '√', explanation: '两者分工。' },
    ],
    variant: { id: 'v1', type: 'fill', stem: '汉诺塔把 n 个盘从 A 移到 C，需借助____柱。', answer: 'B', explanation: '借助 B 柱。' },
  },
]
