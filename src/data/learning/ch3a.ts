import type { LearningContent } from '../../domain/learning'

// 第3章 最简单的C程序设计——顺序程序设计 · 学习内容（k3-01 ~ k3-10）
export const ch3a: LearningContent[] = [
  {
    kpId: 'k3-01',
    plain: '一个程序包含两方面内容：对数据的描述（数据结构）和对操作的描述（算法）。著名计算机科学家沃思提出公式：算法 + 数据结构 = 程序。算法解决「做什么、怎么做」，数据结构解决「数据怎么组织」。',
    syntax: {
      template: '算法 + 数据结构 = 程序',
      points: [
        '程序 = 对数据的描述（数据结构）+ 对操作的描述（算法）。',
        '沃思公式：算法 + 数据结构 = 程序。',
        '算法解决做什么、怎么做。',
        '不了解算法就谈不上程序设计。',
      ],
    },
    example: {
      lines: [
        { code: '// 数据结构：int a[10]', note: '数据的组织形式' },
        { code: '// 算法：for(i=0;i<10;i++) sum+=a[i]', note: '操作的步骤' },
        { code: '// 两者结合 = 程序', note: '算法+数据结构' },
      ],
    },
    compare: [
      { a: '算法', b: '数据结构', aDesc: '操作步骤，做什么、怎么做', bDesc: '数据如何组织和描述' },
    ],
    demo: {
      kind: 'steps',
      title: '程序的两个要素',
      initialVars: [{ name: '程序', value: '= 算法 + 数据结构' }],
      steps: [
        { code: '数据结构：定义数据', vars: [{ name: '数据', value: '组织' }], note: '对数据的描述' },
        { code: '算法：操作步骤', vars: [{ name: '操作', value: '步骤' }], note: '对操作的描述' },
      ],
    },
    exam: {
      type: '选择题',
      note: '算法+数据结构=程序是基础概念考点。',
      stem: '沃思提出的公式是（ ）。',
      answer: '算法 + 数据结构 = 程序',
    },
    quiz: [
      { id: 'q1', type: 'fill', stem: '沃思公式：算法 + ____ = 程序。', answer: '数据结构', explanation: '算法+数据结构=程序。' },
      { id: 'q2', type: 'choice', stem: '程序包括（ ）。', options: ['对数据的描述和对操作的描述', '只有算法', '只有数据结构', '只有代码'], answer: 'A', explanation: '数据描述+操作描述。' },
      { id: 'q3', type: 'judge', stem: '算法解决「做什么」和「怎么做」的问题。', answer: '√', explanation: '算法描述操作。' },
    ],
    variant: { id: 'v1', type: 'fill', stem: '程序中的操作语句是____的体现。', answer: '算法', explanation: '操作语句是算法的体现。' },
  },

  {
    kpId: 'k3-02',
    plain: '表示算法有四种方法：① 自然语言（通俗但易有歧义）；② 流程图（用图框表示操作，直观）；③ N-S 流程图（结构化的流程图）；④ 伪代码（介于自然语言和计算机语言之间）。简单问题用自然语言，复杂问题常用流程图或伪代码。',
    syntax: {
      template: '1. 自然语言\n2. 流程图\n3. N-S 流程图\n4. 伪代码',
      points: [
        '四种表示法：自然语言、流程图、N-S 流程图、伪代码。',
        '自然语言通俗，但易歧义。',
        '流程图用图框表示操作，直观形象。',
        '伪代码无固定语法，可中英文混用。',
      ],
    },
    example: {
      lines: [
        { code: '// 伪代码：输出 x 的绝对值', note: '伪代码示例' },
        { code: 'if x is positive then print x', note: '为真输出 x' },
        { code: 'else print -x', note: '为假输出 -x' },
      ],
    },
    compare: [
      { a: '流程图', b: '伪代码', aDesc: '图形化，直观', bDesc: '文字化，接近代码' },
    ],
    demo: {
      kind: 'steps',
      title: '四种算法表示法',
      initialVars: [{ name: '方法', value: '?' }],
      steps: [
        { code: '自然语言', vars: [{ name: '方法', value: '通俗' }], note: '易歧义' },
        { code: '流程图 / N-S 图', vars: [{ name: '方法', value: '图形' }], note: '直观' },
        { code: '伪代码', vars: [{ name: '方法', value: '文字' }], note: '接近代码' },
      ],
    },
    exam: {
      type: '选择题',
      note: '四种算法表示法是基础识记考点。',
      stem: '下列不属于算法表示法的是（ ）。',
      answer: '机器语言（四种是：自然语言/流程图/N-S图/伪代码）',
    },
    quiz: [
      { id: 'q1', type: 'judge', stem: '用自然语言表示算法通俗易懂，但容易出现歧义。', answer: '√', explanation: '自然语言易歧义。' },
      { id: 'q2', type: 'fill', stem: '四种算法表示法是自然语言、流程图、N-S 流程图和____。', answer: '伪代码', explanation: '伪代码。' },
      { id: 'q3', type: 'judge', stem: '伪代码有固定的严格语法规则。', answer: '×', explanation: '伪代码无固定语法。' },
    ],
    variant: { id: 'v1', type: 'fill', stem: '用图形表示算法、直观形象的表示法是____。', answer: '流程图', explanation: '流程图直观。' },
  },

  {
    kpId: 'k3-03',
    plain: '程序有三种基本结构：顺序结构（各步骤顺序执行）、选择结构（按条件选一种操作）、循环结构（在一定条件下反复执行）。任何复杂的程序都可以由这三种基本结构组合构成，这样构成的程序叫「结构化程序」。',
    syntax: {
      template: '1. 顺序结构：A 然后 B\n2. 选择结构：条件成立走 A，否则走 B\n3. 循环结构：条件成立反复执行 A',
      points: [
        '三种基本结构：顺序、选择、循环。',
        '顺序：各操作顺序执行。',
        '选择：按条件二选一。',
        '循环：条件成立反复执行。',
      ],
    },
    example: {
      lines: [
        { code: '// 顺序', note: 'A; B; 依次执行' },
        { code: '// 选择', note: 'if(条件) A; else B;' },
        { code: '// 循环', note: 'while(条件) A;' },
      ],
    },
    compare: [
      { a: '顺序结构', b: '选择/循环结构', aDesc: '无分支无重复，最简单', bDesc: '有分支或重复' },
    ],
    demo: {
      kind: 'steps',
      title: '三种基本结构',
      initialVars: [{ name: '结构', value: '?' }],
      steps: [
        { code: '顺序：A → B', vars: [{ name: '结构', value: '顺序' }], note: '依次执行' },
        { code: '选择：条件 ? A : B', vars: [{ name: '结构', value: '选择' }], note: '二选一' },
        { code: '循环：反复 A', vars: [{ name: '结构', value: '循环' }], note: '重复执行' },
      ],
    },
    exam: {
      type: '判断题',
      note: '三种基本结构是结构化程序设计的基础。',
      stem: '判断：任何复杂程序都可以由三种基本结构组成。',
      answer: '√',
    },
    quiz: [
      { id: 'q1', type: 'fill', stem: '三种基本结构是顺序结构、选择结构和____结构。', answer: '循环', explanation: '循环结构。' },
      { id: 'q2', type: 'judge', stem: '顺序结构是最简单的一种基本结构。', answer: '√', explanation: '顺序最简单。' },
      { id: 'q3', type: 'judge', stem: '由三种基本结构构成的程序叫结构化程序。', answer: '√', explanation: '结构化程序。' },
    ],
    variant: { id: 'v1', type: 'fill', stem: '根据条件从两组操作中选一种执行，是____结构。', answer: '选择', explanation: '选择结构。' },
  },

  {
    kpId: 'k3-04',
    plain: 'C 语句分为 5 类：① 控制语句（if、switch、for、while、do-while、continue、break、return、goto）；② 函数调用语句；③ 表达式语句（表达式加分号）；④ 空语句（只有一个分号）；⑤ 复合语句（用花括号括起来的语句块）。',
    syntax: {
      template: '1. 控制语句\n2. 函数调用语句\n3. 表达式语句\n4. 空语句\n5. 复合语句',
      points: [
        '5 类 C 语句。',
        '控制语句：if、switch、for、while、do-while、continue、break、return、goto。',
        '表达式语句：表达式 + 分号。',
        '复合语句：{ } 括起来的语句块。',
      ],
    },
    example: {
      lines: [
        { code: 'if (x > 0) ...', note: '控制语句' },
        { code: 'printf("hi");', note: '函数调用语句' },
        { code: 'a = 5;', note: '表达式语句' },
        { code: ';', note: '空语句' },
        { code: '{ a=1; b=2; }', note: '复合语句' },
      ],
    },
    compare: [
      { a: '表达式语句 a=5;', b: '空语句 ;', aDesc: '表达式加分号', bDesc: '只有分号，什么都不做' },
    ],
    demo: {
      kind: 'steps',
      title: '5 类 C 语句',
      initialVars: [{ name: '语句', value: '?' }],
      steps: [
        { code: '控制语句', vars: [{ name: 'if', value: '控制' }], note: '①' },
        { code: '函数调用语句', vars: [{ name: 'printf', value: '调用' }], note: '②' },
        { code: '表达式/空/复合语句', vars: [{ name: '其余', value: '③④⑤' }], note: '后三类' },
      ],
    },
    exam: {
      type: '选择题',
      note: '5 类 C 语句是基础识记考点。',
      stem: '下列属于控制语句的是（ ）。',
      answer: 'if、for、while、break 等',
    },
    quiz: [
      { id: 'q1', type: 'fill', stem: 'C 语句共分____类。', answer: '5', explanation: '5 类。' },
      { id: 'q2', type: 'choice', stem: 'a = 5; 属于（ ）。', options: ['控制语句', '表达式语句', '空语句', '复合语句'], answer: 'B', explanation: '表达式+分号。' },
      { id: 'q3', type: 'judge', stem: '用花括号 { } 括起来的语句块是复合语句。', answer: '√', explanation: '复合语句。' },
    ],
    variant: { id: 'v1', type: 'fill', stem: '只有一个分号的语句是____语句。', answer: '空', explanation: '空语句 ;。' },
  },

  {
    kpId: 'k3-05',
    plain: '赋值运算符是「=」，作用是把一个数据（或表达式的值）赋给变量。赋值表达式的一般形式是：变量 赋值运算符 表达式。求解过程：先求右边表达式的值，再赋给左边的变量。注意 a=b 和 b=a 含义不同。',
    syntax: {
      template: '变量 = 表达式;\na = 3 * 5;    // 值为 15',
      points: [
        '= 是赋值运算符。',
        '赋值表达式：变量 = 表达式。',
        '先求右边值，再赋给左边变量。',
        'a=b 与 b=a 含义不同。',
      ],
    },
    example: {
      lines: [
        { code: 'a = 3 * 5;', note: '先算 3*5=15，再赋给 a' },
        { code: 'a = (b = 5);', note: 'a 和 b 都变成 5' },
        { code: 'a = b = 5;', note: '等价于上句' },
      ],
    },
    compare: [
      { a: 'a = b', b: 'b = a', aDesc: '把 b 的值赋给 a', bDesc: '把 a 的值赋给 b，方向相反' },
    ],
    demo: {
      kind: 'steps',
      title: '赋值表达式求值',
      initialVars: [{ name: 'a', value: '?' }],
      steps: [
        { code: 'a = 3*5', vars: [{ name: '右边', value: '15' }], note: '先求右边' },
        { code: 'a 得到 15', vars: [{ name: 'a', value: '15' }], note: '赋给左边' },
      ],
    },
    exam: {
      type: '选择题',
      note: '赋值表达式求值顺序是基础考点。',
      stem: 'a = (b = 5); 执行后 a 和 b 的值是（ ）。',
      answer: 'a=5, b=5',
    },
    quiz: [
      { id: 'q1', type: 'fill', stem: '赋值表达式 a = 3*5 的值为____。', answer: '15', explanation: '表达式值=右侧值 15。' },
      { id: 'q2', type: 'judge', stem: 'a=b 与 b=a 含义相同。', answer: '×', explanation: '赋值方向不同。', misconception: '= 是把右边赋给左边，方向不能反。' },
      { id: 'q3', type: 'fill', stem: '赋值表达式的求解过程：先求____边表达式的值，再赋给____边。', answer: '右|左', explanation: '先右后左。' },
    ],
    variant: { id: 'v1', type: 'fill', stem: 'a = (b = 5) 等价于 a = b = ____。', answer: '5', explanation: '都赋 5。' },
  },

  {
    kpId: 'k3-06',
    plain: '复合赋值运算符是在「=」前面加上其他运算符构成的，如 +=、-=、*=、/=、%=。a += 3 等价于 a = a + 3。它把运算和赋值合二为一，写起来更简洁。',
    syntax: {
      template: 'a += 3;   // 等价 a = a + 3\na -= 3;   // 等价 a = a - 3\na *= 2;   // 等价 a = a * 2',
      points: [
        '复合赋值：+=、-=、*=、/=、%= 等。',
        'a += 3 等价 a = a + 3。',
        '运算与赋值合一。',
        '写法更简洁。',
      ],
    },
    example: {
      lines: [
        { code: 'int a = 5;', note: '初值 5' },
        { code: 'a += 3;', note: '等价 a = a + 3，a 变 8' },
        { code: 'a *= 2;', note: '等价 a = a * 2，a 变 16' },
      ],
    },
    compare: [
      { a: 'a += 3', b: 'a = a + 3', aDesc: '复合赋值，简洁', bDesc: '普通赋值+运算，等价' },
    ],
    demo: {
      kind: 'steps',
      title: '复合赋值运算符',
      initialVars: [{ name: 'a', value: '5' }],
      steps: [
        { code: 'a += 3', vars: [{ name: 'a', value: '8' }], note: '5+3=8' },
        { code: 'a *= 2', vars: [{ name: 'a', value: '16' }], note: '8×2=16' },
      ],
    },
    exam: {
      type: '选择题',
      note: '复合赋值运算符是基础识记考点。',
      stem: 'a += 3 等价于（ ）。',
      answer: 'a = a + 3',
    },
    quiz: [
      { id: 'q1', type: 'fill', stem: 'a += 3 等价于 a = a + ____。', answer: '3', explanation: '+= 加后赋值。' },
      { id: 'q2', type: 'choice', stem: 'a *= 2 等价于（ ）。', options: ['a = a * 2', 'a = a + 2', 'a = 2', 'a * 2'], answer: 'A', explanation: '*= 乘后赋值。' },
      { id: 'q3', type: 'judge', stem: 'a -= 5 等价于 a = a - 5。', answer: '√', explanation: '-= 减后赋值。' },
    ],
    variant: { id: 'v1', type: 'fill', stem: 'a /= 2 等价于 a = a ____ 2。', answer: '/', explanation: '/= 除后赋值。' },
  },

  {
    kpId: 'k3-07',
    plain: '赋值语句就是「赋值表达式 + 分号」。赋值表达式末尾没有分号，赋值语句有分号。要注意：一个表达式里可以包含赋值表达式，但绝不能包含赋值语句。这是表达式和语句的区别。',
    syntax: {
      template: 'a = 5;    // 赋值语句（有分号）\na = 5     // 赋值表达式（无分号）',
      points: [
        '赋值语句 = 赋值表达式 + 分号。',
        '赋值表达式无分号，赋值语句有分号。',
        '表达式可含赋值表达式。',
        '表达式不能含赋值语句。',
      ],
    },
    example: {
      lines: [
        { code: 'a = 5;', note: '赋值语句，有分号' },
        { code: 'a = 5', note: '赋值表达式，无分号' },
        { code: 'b = (a = 5) * 2;', note: '表达式内含赋值表达式（合法）' },
      ],
    },
    compare: [
      { a: '赋值表达式 a=5', b: '赋值语句 a=5;', aDesc: '无分号，可嵌套在表达式中', bDesc: '有分号，不能嵌在表达式中' },
    ],
    demo: {
      kind: 'steps',
      title: '表达式与语句',
      initialVars: [{ name: 'a', value: '?' }],
      steps: [
        { code: 'a = 5（表达式）', vars: [{ name: 'a', value: '5' }], note: '无分号' },
        { code: 'a = 5;（语句）', vars: [{ name: 'a', value: '5' }], note: '有分号' },
      ],
    },
    exam: {
      type: '选择题',
      note: '赋值表达式与语句的区别是易混点。',
      stem: '赋值语句与赋值表达式的区别是（ ）。',
      answer: '赋值语句末尾有分号',
    },
    quiz: [
      { id: 'q1', type: 'fill', stem: '赋值语句 = 赋值表达式 + ____。', answer: '分号', explanation: '加 ;。' },
      { id: 'q2', type: 'judge', stem: '赋值表达式末尾有分号。', answer: '×', explanation: '表达式无分号，语句有分号。' },
      { id: 'q3', type: 'judge', stem: '表达式里可以包含赋值语句。', answer: '×', explanation: '表达式只能含赋值表达式，不能含语句。' },
    ],
    variant: { id: 'v1', type: 'judge', stem: 'b = (a = 5) * 2; 是合法的。', answer: '√', explanation: '含赋值表达式，合法。' },
  },

  {
    kpId: 'k3-08',
    plain: '给变量设初值有两种方式：用赋值语句，或在定义变量的同时初始化。后者更方便：int a, b, c = 5; 相当于先定义 a、b、c，再执行 c = 5;。定义时初始化是常见做法。',
    syntax: {
      template: 'int a, b, c = 5;\n// 相当于 int a, b, c; c = 5;',
      points: [
        '设初值：赋值语句 或 定义时初始化。',
        '定义时初始化更便捷。',
        'int a,b,c=5 相当于定义后 c=5。',
        '只有 c 被初始化，a、b 未初始化。',
      ],
    },
    example: {
      lines: [
        { code: 'int a, b, c = 5;', note: '定义时给 c 赋初值' },
        { code: '// 相当于 int a, b, c; c = 5;', note: '等价写法' },
      ],
    },
    compare: [
      { a: '定义时初始化 int c=5', b: '赋值语句 c=5;', aDesc: '定义同时赋初值，便捷', bDesc: '定义后再赋值' },
    ],
    demo: {
      kind: 'steps',
      title: '变量赋初值',
      initialVars: [{ name: 'c', value: '?' }],
      steps: [
        { code: 'int a, b, c = 5;', vars: [{ name: 'c', value: '5' }], note: 'c 初始化 5' },
        { code: 'a、b 未初始化', vars: [{ name: 'a', value: '不确定' }], note: '仅 c 有初值' },
      ],
    },
    exam: {
      type: '选择题',
      note: '定义时初始化是基础考点。',
      stem: 'int a, b, c = 5; 中，被初始化的是（ ）。',
      answer: '只有 c',
    },
    quiz: [
      { id: 'q1', type: 'choice', stem: 'int a,b,c=5; 中被初始化的是（ ）。', options: ['a', 'b', 'c', '全部'], answer: 'C', explanation: '只有 c=5。' },
      { id: 'q2', type: 'judge', stem: 'int a,b,c=5 相当于定义后 c=5。', answer: '√', explanation: '定义时初始化。' },
      { id: 'q3', type: 'judge', stem: '定义时初始化比赋值语句更便捷。', answer: '√', explanation: '一步完成。' },
    ],
    variant: { id: 'v1', type: 'fill', stem: 'int x = 10; 中 x 的初值是____。', answer: '10', explanation: '初始化 10。' },
  },

  {
    kpId: 'k3-09',
    plain: 'C 语言本身不提供输入输出语句，输入输出是由 C 函数库里的函数实现的。printf、scanf、putchar、getchar、puts、gets 都不是关键字，而是库函数。使用系统库函数时，要在程序开头用 #include 预处理命令包含相应头文件。',
    syntax: {
      template: '#include <stdio.h>   // 使用 printf/scanf 等\n// printf、scanf 不是关键字，是库函数',
      points: [
        'C 语言本身不提供输入输出语句。',
        '输入输出由库函数实现。',
        'printf、scanf、putchar、getchar 不是关键字。',
        '使用库函数需 #include 头文件。',
      ],
    },
    example: {
      lines: [
        { code: '#include <stdio.h>', note: '包含标准输入输出头文件' },
        { code: 'printf("%d", a);', note: '库函数输出' },
        { code: 'scanf("%d", &a);', note: '库函数输入' },
      ],
    },
    compare: [
      { a: '关键字(如 int)', b: '库函数(如 printf)', aDesc: '语言本身规定，不能改', bDesc: '函数库提供，需 #include' },
    ],
    demo: {
      kind: 'steps',
      title: '输入输出由库函数实现',
      initialVars: [{ name: 'printf', value: '库函数' }],
      steps: [
        { code: '#include <stdio.h>', vars: [{ name: '头文件', value: '包含' }], note: '包含头文件' },
        { code: 'printf/scanf 使用', vars: [{ name: 'printf', value: '可用' }], note: '库函数生效' },
      ],
    },
    exam: {
      type: '选择题',
      note: 'printf/scanf 非关键字是基础考点。',
      stem: '下列不属于关键字的是（ ）。',
      answer: 'printf（是库函数）',
    },
    quiz: [
      { id: 'q1', type: 'judge', stem: 'C 语言本身提供输入输出语句。', answer: '×', explanation: '由库函数实现。', misconception: '输入输出由库函数实现，非关键字。' },
      { id: 'q2', type: 'judge', stem: 'printf 是 C 语言的关键字。', answer: '×', explanation: 'printf 是库函数。' },
      { id: 'q3', type: 'fill', stem: '使用系统库函数需用____命令包含头文件。', answer: '#include', explanation: '#include 包含头文件。' },
    ],
    variant: { id: 'v1', type: 'judge', stem: '使用 printf 前需 #include <stdio.h>。', answer: '√', explanation: 'printf 在 stdio.h 中。' },
  },

  {
    kpId: 'k3-10',
    plain: 'putchar 输出一个字符，getchar 输入一个字符。putchar(c) 把字符 c 输出到显示器；getchar() 从键盘读入一个字符。它们可以配合使用，如 putchar(getchar()) 表示读入一个字符立即输出。putchar 还能输出转义字符（如 putchar(\'\\n\') 换行）。',
    syntax: {
      template: 'putchar(c);       // 输出一个字符\nc = getchar();     // 输入一个字符',
      points: [
        'putchar(c)：向显示器输出一个字符。',
        'getchar()：向计算机输入一个字符。',
        'putchar(getchar())：读入并输出。',
        'putchar 可输出转义字符（\\n 等）。',
      ],
    },
    example: {
      lines: [
        { code: 'char a = \'B\';', note: '字符变量 B' },
        { code: 'putchar(a);', note: '输出 B' },
        { code: 'putchar(\'\\n\');', note: '输出换行' },
        { code: 'a = getchar();', note: '读入一个字符' },
      ],
    },
    compare: [
      { a: 'putchar 输出', b: 'getchar 输入', aDesc: '向显示器输出字符', bDesc: '从键盘输入字符' },
    ],
    demo: {
      kind: 'steps',
      title: 'putchar/getchar',
      initialVars: [{ name: 'a', value: '?' }],
      steps: [
        { code: "putchar('B')", vars: [{ name: '输出', value: 'B' }], note: '输出 B' },
        { code: 'a = getchar()', vars: [{ name: 'a', value: '输入字符' }], note: '读入字符' },
      ],
    },
    exam: {
      type: '选择题',
      note: 'putchar/getchar 是字符输入输出的基础。',
      stem: '向显示器输出一个字符应使用（ ）。',
      answer: 'putchar',
    },
    quiz: [
      { id: 'q1', type: 'choice', stem: '输出一个字符的函数是（ ）。', options: ['putchar', 'getchar', 'printf', 'scanf'], answer: 'A', explanation: 'putchar 输出字符。' },
      { id: 'q2', type: 'choice', stem: '输入一个字符的函数是（ ）。', options: ['putchar', 'getchar', 'printf', 'scanf'], answer: 'B', explanation: 'getchar 输入字符。' },
      { id: 'q3', type: 'fill', stem: 'putchar(getchar()) 的作用是读入一个字符并____。', answer: '输出', explanation: '读入并立即输出。' },
    ],
    variant: { id: 'v1', type: 'fill', stem: "putchar('\\n') 输出的是____。", answer: '换行', explanation: '\\n 换行。' },
  },
]
