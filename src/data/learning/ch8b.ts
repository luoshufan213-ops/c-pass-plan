import type { LearningContent } from '../../domain/learning'

// 第8章 善于使用指针 · 学习内容（k8-12 ~ k8-21）
export const ch8b: LearningContent[] = [
  {
    kpId: 'k8-12',
    plain: '字符指针可以做偏移：如果 char *p="ABCD";，p 指向首字符 A，那么 p+1 指向 B，*(p+1) 就是字符 B。所以 *(p+1) 等价于 p[1]，都取第二个字符。注意偏移是从 0 开始，p 指向第 0 个。',
    syntax: {
      template: 'char *p = "ABCD";\np;       // 指向 A\np + 1;   // 指向 B\n*(p+1);  // 字符 B',
      points: [
        'p 指向字符串首字符（第 0 个）。',
        'p+1 指向第二个字符，*(p+1) 取其值。',
        '*(p+1) 等价 p[1]。',
        '偏移从 0 开始。',
      ],
    },
    example: {
      lines: [
        { code: 'char *p = "ABCD";', note: 'p 指向 A' },
        { code: '*(p + 1);', note: 'p+1 指向 B，取值 B' },
        { code: '*(p + 2);', note: 'C' },
      ],
    },
    compare: [
      { a: '*(p+1)', b: 'p[1]', aDesc: '指针偏移后取值', bDesc: '下标访问，两者等价' },
    ],
    demo: {
      kind: 'steps',
      title: '字符指针偏移',
      initialVars: [{ name: 'p', value: 'A B C D' }],
      steps: [
        { code: 'p 指向 A', vars: [{ name: '*p', value: 'A' }], note: '第 0 个字符' },
        { code: 'p+1 指向 B', vars: [{ name: '*(p+1)', value: 'B', highlight: true }], note: '第 1 个字符' },
        { code: 'p+2 指向 C', vars: [{ name: '*(p+2)', value: 'C' }], note: '第 2 个字符' },
      ],
    },
    exam: {
      type: '选择题',
      note: '样卷选择第 16 题：*(p+1) 的值是 B。',
      stem: '若有 char *p="ABCD";，则 *(p+1) 的值是（ ）。',
      answer: "'B'",
    },
    quiz: [
      { id: 'q1', type: 'choice', stem: 'char *p="ABCD"; 则 *(p+1) 是（ ）。', options: ["'A'", "'B'", "'C'", "'D'"], answer: 'B', explanation: 'p+1 指向 B。', misconception: 'p 指向 A，p+1 才指向 B，不要从 1 数起。' },
      { id: 'q2', type: 'judge', stem: '*(p+1) 等价于 p[1]。', answer: '√', explanation: '指针法与下标法等价。' },
      { id: 'q3', type: 'fill', stem: 'char *p="XY"; 则 *p 是____。', answer: 'X', explanation: 'p 指向首字符 X。' },
    ],
    variant: { id: 'v1', type: 'fill', stem: 'char *p="ABCD"; 则 *(p+3) 是____。', answer: 'D', explanation: 'p+3 指向第 4 个字符 D。' },
  },

  {
    kpId: 'k8-13',
    plain: '用字符指针遍历字符串：让 p 指向字符串首字符，只要 *p 不是结束标志 \\0，就处理当前字符并让 p 后移（p++）。当 *p 等于 \\0 时停止。这就是 while(*p != \\0) { ...; p++; } 的经典模式，常用于求字符串长度、复制等。',
    syntax: {
      template: 'int mystrlen(char *p) {\n    int n = 0;\n    while (*p != \'\\0\') {   // 未到结尾\n        n++;\n        p++;               // 指向下一字符\n    }\n    return n;\n}',
      points: [
        '遍历：p 从首字符开始，逐个后移。',
        '条件 *p != \\0 判断是否到字符串结尾。',
        '循环内 p++ 移动指针。',
        '用于求长度、复制、查找等。',
      ],
    },
    example: {
      lines: [
        { code: 'int mystrlen(char *p)', note: '求字符串长度' },
        { code: '{ int n = 0;', note: '计数器' },
        { code: '    while (*p != \'\\0\')', note: '没到结尾就继续' },
        { code: '    { n++; p++; }', note: '计数并后移' },
        { code: '    return n; }', note: '返回长度' },
      ],
    },
    compare: [
      { a: '*p != \\0', b: 'p != NULL', aDesc: '判断所指字符是否到结尾', bDesc: '判断指针本身是否空（不同含义）' },
    ],
    demo: {
      kind: 'steps',
      title: '指针遍历字符串',
      initialVars: [{ name: 'p', value: 'C' }],
      steps: [
        { code: 'p 指向 C，*p=C != \\0', vars: [{ name: 'n', value: '1' }, { name: 'p', value: '→' }], note: '计数 1，后移' },
        { code: 'p 指向 h，*p=h != \\0', vars: [{ name: 'n', value: '2' }, { name: 'p', value: '→' }], note: '计数 2，后移' },
        { code: '*p == \\0 停止', vars: [{ name: 'n', value: '5' }], note: 'China 长度 5' },
      ],
    },
    exam: {
      type: '补全程序题',
      note: '样卷补全第 3 题正是「指针统计字符串长度」。',
      stem: '补全：while (【1】) { n++; 【2】; }',
      answer: '【1】*p != \\0 【2】p++',
    },
    quiz: [
      { id: 'q1', type: 'fill', stem: '遍历字符串的循环条件是 *p != ____。', answer: '\\0', explanation: '\\0 是结束标志。' },
      { id: 'q2', type: 'fill', stem: '遍历字符串时，让指针后移应写 p____。', answer: '++', explanation: 'p++ 指向下一字符。' },
      { id: 'q3', type: 'judge', stem: 'while(*p) 等价于 while(*p != \\0)。', answer: '√', explanation: '非 0 即真，\\0 为假。' },
    ],
    variant: { id: 'v1', type: 'fill', stem: 'while(*p) { n++; p++; } 中，当 *p 等于____时退出循环。', answer: '\\0', explanation: '\\0 为假，退出。' },
  },

  {
    kpId: 'k8-14',
    plain: '字符指针可以作函数参数，实现「把一个字符串从主调函数传给被调函数」。因为传的是字符串首地址，被调函数里可以改变字符串内容，主调函数也能引用改变后的结果。实参和形参可以是字符数组名或字符指针，两者可自由对应。',
    syntax: {
      template: 'void copy_string(char *from, char *to) {\n    for ( ; *from != \'\\0\'; from++, to++)\n        *to = *from;\n    *to = \'\\0\';\n}\n// 调用 copy_string(a, b);',
      points: [
        '字符指针作参数，传字符串首地址。',
        '被调函数可改变字符串内容。',
        '实参/形参可为数组名或字符指针。',
        '复制后要补 \\0。',
      ],
    },
    example: {
      lines: [
        { code: 'void copy_string(char *from, char *to)', note: '字符指针形参' },
        { code: '{', note: '函数体' },
        { code: '    for ( ; *from != \'\\0\'; from++, to++)', note: '逐字符复制' },
        { code: '        *to = *from;', note: '复制一个字符' },
        { code: '    *to = \'\\0\';', note: '补结束标志' },
      ],
    },
    compare: [
      { a: '字符数组名作实参', b: '字符指针作实参', aDesc: 'char a[] 传首地址', bDesc: 'char *p 传首地址，两者等价' },
    ],
    demo: {
      kind: 'steps',
      title: '字符指针复制字符串',
      initialVars: [{ name: 'from', value: 'I am' }, { name: 'to', value: '空' }],
      steps: [
        { code: '逐字符 *to = *from', vars: [{ name: 'to', value: 'I' }], note: '复制 I' },
        { code: 'from++，to++ 继续', vars: [{ name: 'to', value: 'I ' }], note: '复制空格' },
        { code: '最后补 \\0', vars: [{ name: 'to', value: 'I am\\0' }], note: '补结束标志' },
      ],
    },
    exam: {
      type: '程序改错 / 补全程序',
      note: '字符串复制/连接的手工实现是高频题。',
      stem: '复制字符串后，必须补充的语句是（ ）。',
      answer: '*to = \\0（补结束标志）',
    },
    quiz: [
      { id: 'q1', type: 'judge', stem: '字符指针可以作函数参数传递字符串。', answer: '√', explanation: '传首地址即可。' },
      { id: 'q2', type: 'fill', stem: '复制字符串后必须补上____结束标志。', answer: '\\0', explanation: '补 *to = \\0。' },
      { id: 'q3', type: 'choice', stem: '字符指针作形参时，传递的是（ ）。', options: ['整个字符串', '首字符地址', '字符串长度', '字符串副本'], answer: 'B', explanation: '传首地址。' },
    ],
    variant: { id: 'v1', type: 'fill', stem: 'void f(char *p) 中形参 p 接收的是字符串____地址。', answer: '首', explanation: '字符指针收首地址。' },
  },

  {
    kpId: 'k8-15',
    plain: '字符数组和字符指针都能存字符串，但有重要区别：① 数组存字符、指针存地址；② 数组不能整体赋值（str="..."错误），指针可以（a="..."）；③ 数组名是常量不能改，指针值可变；④ 数组元素可改，指针指向的字符串常量不可改。',
    syntax: {
      template: 'char str[14]; str = "I love";  // 错误：数组不能整体赋值\nchar *a; a = "I love";        // 正确：指针可赋值\nchar *b = "House"; b[2] = \'r\';  // 错误：常量不可改',
      points: [
        '数组存字符，指针存地址。',
        '数组不能整体赋值，指针可以。',
        '数组名是常量，指针值可变。',
        '数组元素可改，指针指向的常量不可改。',
      ],
    },
    example: {
      lines: [
        { code: 'char str[14];', note: '字符数组' },
        { code: '// str = "I love China!"; 错误', note: '数组不能整体赋值' },
        { code: 'char *a; a = "I love China!";', note: '指针可赋值' },
        { code: 'a = a + 7;', note: '指针值可变，指向改变' },
      ],
    },
    compare: [
      { a: '字符数组 char s[]', b: '字符指针 char *p', aDesc: '存字符，元素可改，名不可改', bDesc: '存地址，值可改，指向常量不可改' },
    ],
    demo: {
      kind: 'steps',
      title: '数组与指针的赋值差异',
      initialVars: [{ name: '数组 s', value: '?' }, { name: '指针 p', value: '?' }],
      steps: [
        { code: 's = "Hi"; 错误', vars: [{ name: '数组 s', value: '报错' }], note: '数组不能整体赋值' },
        { code: 'p = "Hi"; 正确', vars: [{ name: '指针 p', value: '&H' }], note: '指针可赋值' },
      ],
    },
    exam: {
      type: '选择题 / 判断题',
      note: '字符数组与字符指针的区别是高频易混点。',
      stem: '判断：char str[14]; str="I love"; 是正确的。',
      answer: '×（数组不能整体赋值）',
    },
    quiz: [
      { id: 'q1', type: 'judge', stem: 'char str[14]; str = "I love China!"; 是正确的。', answer: '×', explanation: '数组不能整体赋值。', misconception: '数组整体赋值必须用 strcpy，指针才能直接 =。' },
      { id: 'q2', type: 'judge', stem: '字符指针的值是可以改变的。', answer: '√', explanation: '指针变量可重新指向。' },
      { id: 'q3', type: 'judge', stem: 'char *b="House"; b[2]=\'r\'; 是正确的。', answer: '×', explanation: '指向字符串常量，不可修改。' },
    ],
    variant: { id: 'v1', type: 'judge', stem: 'char a[]="House"; a[2]=\'r\'; 是正确的。', answer: '√', explanation: '数组元素可修改。' },
  },

  {
    kpId: 'k8-16',
    plain: '指针有一些简洁的「惯用写法」，比如复制字符串可以写成一行：while((*to++=*from++)!=\'\\0\');。它先取 *from 赋给 *to，再让两个指针都后移，直到复制到 \\0 为止。这种写法紧凑但需要理解自增与解引用的结合。',
    syntax: {
      template: 'while (*to++ = *from++)\n    ;   // 等价于逐字符复制并后移',
      points: [
        '*to++ = *from++：复制一个字符并同时后移两指针。',
        '当复制到 \\0 时，值为 0，循环结束。',
        '这是复制字符串的紧凑写法。',
        '需要理解自增与解引用的结合顺序。',
      ],
    },
    example: {
      lines: [
        { code: 'while (*to++ = *from++)', note: '复制并后移' },
        { code: '    ;', note: '空语句（循环体）' },
        { code: '// 等价于 for(;*from!=\'\\0\';from++,to++) *to=*from;', note: '展开等价' },
      ],
    },
    compare: [
      { a: '逐行复制写法', b: '紧凑写法 *to++=*from++', aDesc: '可读性好', bDesc: '代码短，需理解优先级' },
    ],
    demo: {
      kind: 'steps',
      title: '紧凑复制写法',
      initialVars: [{ name: 'from', value: 'Hi' }, { name: 'to', value: '空' }],
      steps: [
        { code: '*to++ = *from++（复制 H）', vars: [{ name: 'to', value: 'H' }, { name: 'from', value: '→' }], note: '复制 H 并后移' },
        { code: '复制 i', vars: [{ name: 'to', value: 'Hi' }], note: '继续复制' },
        { code: '复制 \\0 后循环结束', vars: [{ name: 'to', value: 'Hi\\0' }], note: '遇 \\0 结束' },
      ],
    },
    exam: {
      type: '选择题',
      note: '指针使用技巧为提高部分，理解即可。',
      stem: 'while(*to++=*from++); 的作用是（ ）。',
      answer: '复制字符串',
    },
    quiz: [
      { id: 'q1', type: 'choice', stem: 'while(*to++=*from++); 实现的功能是（ ）。', options: ['比较字符串', '复制字符串', '求长度', '连接字符串'], answer: 'B', explanation: '逐字符复制。' },
      { id: 'q2', type: 'judge', stem: '*to++ 表示先取 *to 再让 to 自增。', answer: '√', explanation: '后缀自增先取后加。' },
      { id: 'q3', type: 'fill', stem: 'while(*to++=*from++) 当复制到____时循环结束。', answer: '\\0', explanation: '\\0 为假退出。' },
    ],
    variant: { id: 'v1', type: 'judge', stem: 'while(*from++); 可以遍历字符串到结尾。', answer: '√', explanation: '遇 \\0 停止。' },
  },

  {
    kpId: 'k8-17',
    plain: '指针也可以指向多维数组。int (*p)[4] 是一个「指向一维数组的指针变量」，p=a+1 表示 p 指向二维数组 a 的第 1 行的开头。注意区分：int (*p)[4] 是指向数组的指针，int *p[4] 是含 4 个指针的数组，两者完全不同。',
    syntax: {
      template: 'int (*p)[4];   // 指向含 4 个 int 的一维数组的指针\np = a + 1;      // p 指向 a[1] 行的开头',
      points: [
        'int (*p)[4] 是指向一维数组的指针。',
        'p=a+1 指向 a[1] 行的开头。',
        'int (*p)[4]（数组指针）≠ int *p[4]（指针数组）。',
        '用于指向多维数组的某一行。',
      ],
    },
    example: {
      lines: [
        { code: 'int a[3][4];', note: '二维数组' },
        { code: 'int (*p)[4];', note: '指向一维数组的指针' },
        { code: 'p = a + 1;', note: 'p 指向 a[1] 行开头' },
      ],
    },
    compare: [
      { a: 'int (*p)[4]', b: 'int *p[4]', aDesc: '数组指针：指向含 4 个 int 的数组', bDesc: '指针数组：含 4 个指针的数组' },
    ],
    demo: {
      kind: 'steps',
      title: '指向行的指针',
      initialVars: [{ name: 'a', value: '3行4列' }, { name: 'p', value: '?' }],
      steps: [
        { code: 'int (*p)[4];', vars: [{ name: 'p', value: '数组指针' }], note: '指向一维数组' },
        { code: 'p = a + 1;', vars: [{ name: 'p', value: 'a[1] 行' }], note: '指向第 1 行开头' },
      ],
    },
    exam: {
      type: '选择题',
      note: '多维数组指针为提高部分，区分两种写法。',
      stem: 'int (*p)[4] 表示（ ）。',
      answer: '指向含 4 个 int 的一维数组的指针',
    },
    quiz: [
      { id: 'q1', type: 'choice', stem: 'int (*p)[4] 是（ ）。', options: ['数组指针', '指针数组', '指向函数的指针', '普通变量'], answer: 'A', explanation: '数组指针。' },
      { id: 'q2', type: 'judge', stem: 'int (*p)[4] 与 int *p[4] 含义相同。', answer: '×', explanation: '前者数组指针，后者指针数组。' },
      { id: 'q3', type: 'fill', stem: 'p=a+1 中，p 指向 a 的第____行。', answer: '1', explanation: 'a+1 即第 1 行。' },
    ],
    variant: { id: 'v1', type: 'judge', stem: 'int *p[4] 是含 4 个指针的数组。', answer: '√', explanation: '指针数组。' },
  },

  {
    kpId: 'k8-18',
    plain: '函数在编译时也会分配一段存储空间，其起始地址称为「函数的指针」。可以定义指向函数的指针变量，如 int (*p)(int,int);，然后让 p=max，用 (*p)(a,b) 调用函数，等价于 max(a,b)。',
    syntax: {
      template: 'int (*p)(int, int);   // 指向函数的指针\np = max;                 // p 指向 max\nc = (*p)(a, b);          // 等价 c = max(a, b)',
      points: [
        '函数也有地址（函数的指针）。',
        'int (*p)(int,int) 是指向函数的指针变量。',
        'p=max 让 p 指向函数。',
        '(*p)(a,b) 等价 max(a,b)。',
      ],
    },
    example: {
      lines: [
        { code: 'int (*p)(int, int);', note: '定义函数指针' },
        { code: 'p = max;', note: '指向 max 函数' },
        { code: 'c = (*p)(a, b);', note: '通过指针调用' },
        { code: '// 等价 c = max(a, b);', note: '两者相同' },
      ],
    },
    compare: [
      { a: 'int (*p)(int,int)', b: 'int *p(int,int)', aDesc: '函数指针（有括号）', bDesc: '返回指针的函数（无括号）' },
    ],
    demo: {
      kind: 'steps',
      title: '函数指针调用',
      initialVars: [{ name: 'p', value: '?' }],
      steps: [
        { code: 'p = max;', vars: [{ name: 'p', value: 'max 入口' }], note: 'p 指向函数' },
        { code: '(*p)(a,b)', vars: [{ name: '结果', value: 'max(a,b)' }], note: '调用函数' },
      ],
    },
    exam: {
      type: '选择题',
      note: '指向函数的指针为提高部分，区分括号位置。',
      stem: 'int (*p)(int,int) 表示（ ）。',
      answer: '指向函数的指针变量',
    },
    quiz: [
      { id: 'q1', type: 'choice', stem: 'int (*p)(int,int) 是（ ）。', options: ['函数指针', '返回指针的函数', '指针数组', '数组指针'], answer: 'A', explanation: '函数指针。' },
      { id: 'q2', type: 'judge', stem: 'p=max 后，(*p)(a,b) 等价 max(a,b)。', answer: '√', explanation: '函数指针调用。' },
      { id: 'q3', type: 'fill', stem: '定义函数指针时，*p 两侧要有____。', answer: '括号', explanation: '(*p) 有括号才是函数指针。' },
    ],
    variant: { id: 'v1', type: 'judge', stem: 'int *p(int,int) 表示函数指针。', answer: '×', explanation: '无括号，是返回指针的函数。' },
  },

  {
    kpId: 'k8-19',
    plain: '函数也可以返回「指针型」数据。例如 int *a(int x,int y); 表示 a 是函数名，* 表示函数值是指针，最前面的 int 表示返回的指针指向 int。注意它与函数指针的区别：这里 * 两侧没有括号。',
    syntax: {
      template: 'int *a(int x, int y);   // 返回指向 int 的指针\n// 注意：* 两侧无括号',
      points: [
        '返回指针值的函数：类型名 *函数名(参数)。',
        'int *a(...) 返回指向 int 的指针。',
        '* 两侧无括号。',
        '有括号 int (*p)(...) 则是函数指针。',
      ],
    },
    example: {
      lines: [
        { code: 'int *a(int x, int y)', note: '函数返回 int 指针' },
        { code: '{', note: '函数体' },
        { code: '    return &some_int;', note: '返回地址' },
        { code: '}', note: '调用后得到指针' },
      ],
    },
    compare: [
      { a: '返回指针的函数 int *f()', b: '函数指针 int (*p)()', aDesc: '* 无括号，返回指针', bDesc: '* 有括号，指向函数' },
    ],
    demo: {
      kind: 'steps',
      title: '返回指针的函数',
      initialVars: [{ name: '函数', value: 'int *a(...)' }],
      steps: [
        { code: '调用 a(x,y)', vars: [{ name: '返回', value: '指针' }], note: '得到指向 int 的指针' },
      ],
    },
    exam: {
      type: '选择题',
      note: '返回指针的函数为提高部分，区分括号。',
      stem: 'int *a(int x,int y) 表示（ ）。',
      answer: '返回指针值的函数',
    },
    quiz: [
      { id: 'q1', type: 'choice', stem: 'int *a(int x,int y) 是（ ）。', options: ['返回指针的函数', '函数指针', '指针数组', '数组指针'], answer: 'A', explanation: '返回 int 指针。' },
      { id: 'q2', type: 'judge', stem: '返回指针的函数，* 两侧有括号。', answer: '×', explanation: '* 无括号。' },
      { id: 'q3', type: 'fill', stem: 'int *a(...) 返回的指针指向____型数据。', answer: 'int', explanation: '最前面的 int 指定。' },
    ],
    variant: { id: 'v1', type: 'fill', stem: 'char *f(...) 返回的指针指向____型数据。', answer: 'char', explanation: '最前面的 char 指定。' },
  },

  {
    kpId: 'k8-20',
    plain: '指针数组是「元素全是指针的数组」，如 int *p[4] 表示 p 是含 4 个元素的数组，每个元素是一个指向 int 的指针。它特别适合指向多个长度不同的字符串，比二维字符数组更省内存。',
    syntax: {
      template: 'int *p[4];        // 含 4 个 int 指针的数组\nchar *name[] = {"Great Wall", "FORTRAN", "BASIC"};',
      points: [
        '指针数组：元素均为指针的数组。',
        'int *p[4] 有 4 个指针元素。',
        '适合指向多个长度不同的字符串。',
        '比二维数组省内存。',
      ],
    },
    example: {
      lines: [
        { code: 'char *name[3];', note: '含 3 个字符指针' },
        { code: 'name[0] = "Great Wall";', note: '指向第一个字符串' },
        { code: 'name[1] = "FORTRAN";', note: '指向第二个字符串' },
      ],
    },
    compare: [
      { a: '指针数组 int *p[4]', b: '数组指针 int (*p)[4]', aDesc: '含 4 个指针的数组', bDesc: '指向含 4 个 int 的数组的指针' },
    ],
    demo: {
      kind: 'steps',
      title: '指针数组指向多个字符串',
      initialVars: [{ name: 'name', value: '[3 个指针]' }],
      steps: [
        { code: 'name[0] = "Great Wall"', vars: [{ name: 'name[0]', value: 'Great Wall' }], note: '第 0 个指针' },
        { code: 'name[1] = "FORTRAN"', vars: [{ name: 'name[1]', value: 'FORTRAN' }], note: '第 1 个指针' },
      ],
    },
    exam: {
      type: '选择题',
      note: '指针数组为提高部分，区分数组指针。',
      stem: 'int *p[4] 表示（ ）。',
      answer: '含 4 个指针的数组',
    },
    quiz: [
      { id: 'q1', type: 'choice', stem: 'int *p[4] 是（ ）。', options: ['指针数组', '数组指针', '函数指针', '返回指针的函数'], answer: 'A', explanation: '含 4 个指针的数组。' },
      { id: 'q2', type: 'judge', stem: '指针数组适合指向多个长度不同的字符串。', answer: '√', explanation: '各串长度可不同，省内存。' },
      { id: 'q3', type: 'fill', stem: 'int *p[4] 中有____个指针元素。', answer: '4', explanation: '数组长度 4。' },
    ],
    variant: { id: 'v1', type: 'judge', stem: '指针数组比二维字符数组更省内存（当字符串长度不等时）。', answer: '√', explanation: '二维数组每行定长会浪费。' },
  },

  {
    kpId: 'k8-21',
    plain: '多重指针是「指向指针的指针」。char **p 就是一个指向 char * 的指针，即 p 指向一个指针，那个指针再指向字符。它常用于处理指针数组，如 char **p; p=name+2; 让 p 指向 name 数组的第 2 个元素。',
    syntax: {
      template: 'char **p;        // 指向指针的指针\np = name + 2;    // 指向 name[2]',
      points: [
        '多重指针：指向另一个指针数据的指针。',
        'char **p 指向 char *（指针的指针）。',
        '常用于处理指针数组。',
        'p=name+2 让 p 指向 name[2]。',
      ],
    },
    example: {
      lines: [
        { code: 'char **p;', note: '指向指针的指针' },
        { code: 'p = name + 2;', note: 'p 指向 name[2]' },
        { code: '*p 即 name[2]', note: '再解引用得字符串' },
      ],
    },
    compare: [
      { a: 'char *p（一级指针）', b: 'char **p（二级指针）', aDesc: '指向字符', bDesc: '指向字符指针' },
    ],
    demo: {
      kind: 'steps',
      title: '指向指针的指针',
      initialVars: [{ name: 'name', value: '指针数组' }, { name: 'p', value: '?' }],
      steps: [
        { code: 'char **p;', vars: [{ name: 'p', value: '二级指针' }], note: '指向 char*' },
        { code: 'p = name + 2;', vars: [{ name: 'p', value: 'name[2]' }], note: '指向 name[2]' },
        { code: '*p 得到字符串', vars: [{ name: '*p', value: '字符串' }], note: '解引用' },
      ],
    },
    exam: {
      type: '选择题',
      note: '多重指针为提高部分，理解指向关系。',
      stem: 'char **p 表示（ ）。',
      answer: '指向指针的指针',
    },
    quiz: [
      { id: 'q1', type: 'choice', stem: 'char **p 是（ ）。', options: ['指向指针的指针', '指向字符的指针', '字符数组', '函数指针'], answer: 'A', explanation: '二级指针。' },
      { id: 'q2', type: 'judge', stem: 'char **p 可以指向一个 char * 指针。', answer: '√', explanation: '二级指针指向一级指针。' },
      { id: 'q3', type: 'fill', stem: 'p = name + 2 后，*p 即 name[____]。', answer: '2', explanation: 'p 指向 name[2]。' },
    ],
    variant: { id: 'v1', type: 'judge', stem: '多重指针常用于处理指针数组。', answer: '√', explanation: '指向指针数组元素。' },
  },
]
