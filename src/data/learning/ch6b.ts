import type { LearningContent } from '../../domain/learning'

// 第6章 利用数组处理批量数据 · 学习内容（k6-12 ~ k6-21）
export const ch6b: LearningContent[] = [
  {
    kpId: 'k6-12',
    plain: 'C 语言里没有专门的「字符串」类型，字符串是当作「字符数组」来处理的。为了知道字符串到底有多长，C 语言规定用一个特殊字符 \\0 作为「字符串结束标志」。\\0 的 ASCII 码是 0，是一个不可显示的「空操作符」，它本身不算有效字符，只起标记作用。',
    syntax: {
      template: 'char c[] = "China";   // 实际存储为 C h i n a \\0',
      points: [
        '字符串在 C 中作为字符数组处理。',
        '\\0 是字符串结束标志，ASCII 码为 0。',
        '\\0 是不可显示的空操作符，只起标记作用。',
        '关心的是字符串有效长度，而不是字符数组长度。',
      ],
    },
    example: {
      lines: [
        { code: 'char c[10] = "China";', note: '前 5 个元素放 C h i n a' },
        { code: '// c[5] = \\0', note: '第 6 个元素是结束标志' },
        { code: '// c[6]~c[9] 也都是 \\0', note: '其余未初始化元素补 \\0' },
      ],
    },
    compare: [
      { a: '字符串 "China"', b: '字符数组长度 10', aDesc: '有效长度 5（不含 \\0）', bDesc: '数组实际分配 10 个元素' },
    ],
    demo: {
      kind: 'steps',
      title: '字符串结束标志 \\0',
      initialVars: [{ name: 'c', value: 'C h i n a ?' }],
      steps: [
        { code: 'char c[]="China" 存储 C,h,i,n,a', vars: [{ name: 'c[0..4]', value: 'China' }], note: '前 5 个是有效字符' },
        { code: 'c[5] = \\0', vars: [{ name: 'c[5]', value: '\\0', highlight: true }], note: '\\0 是结束标志，不算字符' },
        { code: 'strlen 测长为 5', vars: [{ name: '长度', value: '5' }], note: '\\0 不计入长度' },
      ],
    },
    exam: {
      type: '判断题',
      note: '\\0 的作用与「是否计入长度」是高频考点。',
      stem: '判断：字符串结束标志 \\0 会被 strlen 计入字符串长度。',
      answer: '×（strlen 不计 \\0）',
    },
    quiz: [
      { id: 'q1', type: 'fill', stem: '字符串结束标志是____。', answer: '\\0', explanation: '\\0 表示字符串结束。' },
      { id: 'q2', type: 'judge', stem: '\\0 的 ASCII 码是 0，是不可显示字符。', answer: '√', explanation: '\\0 是 ASCII 为 0 的空操作符。' },
      { id: 'q3', type: 'choice', stem: '"China" 作为字符串，实际占用的字符数（含 \\0）是（ ）。', options: ['5', '6', '4', '不确定'], answer: 'B', explanation: '5 个有效字符 + 1 个 \\0 = 6。' },
    ],
    variant: { id: 'v1', type: 'fill', stem: '"AB" 作为字符串，实际占用____个字符（含 \\0）。', answer: '3', explanation: '2 个字符 + \\0 = 3。' },
  },

  {
    kpId: 'k6-13',
    plain: '字符数组可以用「字符串常量」直接初始化：char str[]="C" 会自动在末尾补一个 \\0，所以 str 实际有 2 个元素（C 和 \\0）。注意要用双引号（字符串），不能用单引号（单引号是字符，不能初始化数组）；char str[1]="C" 会因放不下 \\0 而出错。',
    syntax: {
      template: 'char str[] = "C";    // 正确：自动补 \\0，共 2 个元素\nchar str[] = \'C\';  // 错误：不能用单引号初始化数组\nchar str = "C";     // 错误：字符串不能赋给字符变量',
      points: [
        '用字符串常量初始化字符数组，自动补 \\0。',
        'char str[]="C" 等价于 char str[2]={"C","\\0"}。',
        '必须用双引号，不能用单引号初始化数组。',
        '长度要足够容纳所有字符 + 结束标志 \\0。',
      ],
    },
    example: {
      lines: [
        { code: 'char str[] = "C";', note: '字符串初始化，自动补 \\0' },
        { code: '// str[0]=\'C\', str[1]=\'\\0\'', note: '共 2 个元素' },
        { code: 'char str[1] = "C";', note: '错误：长度 1 放不下 \\0' },
      ],
    },
    compare: [
      { a: 'char str[]="C"', b: "char str[]='C'", aDesc: '双引号字符串，自动补 \\0，合法', bDesc: '单引号字符不能初始化数组，非法' },
    ],
    demo: {
      kind: 'steps',
      title: 'char str[]="C" 的存储',
      initialVars: [{ name: 'str', value: '? ?' }],
      steps: [
        { code: 'char str[]="C";', vars: [{ name: 'str[0]', value: 'C', highlight: true }], note: '第一个元素是 C' },
        { code: '自动补 \\0', vars: [{ name: 'str[1]', value: '\\0', highlight: true }], note: '末尾自动加结束标志' },
      ],
    },
    exam: {
      type: '选择题',
      note: '样卷选择第 10 题正是「能形成字符串 "C" 的写法」。',
      stem: '下列能形成字符串 "C" 的写法是（ ）。',
      answer: 'char str[] = "C";',
    },
    quiz: [
      { id: 'q1', type: 'choice', stem: '能形成字符串 "C" 的是（ ）。', options: ['char str[1]="C";', "char str[]='C';", 'char str[]="C";', 'char str="C";'], answer: 'C', explanation: '字符串常量初始化数组，自动补 \\0。', misconception: 'A 长度不够放 \\0，B 单引号不能初始化数组，D 把字符串赋给字符变量。' },
      { id: 'q2', type: 'fill', stem: 'char str[]="C"; 数组 str 共有____个元素。', answer: '2', explanation: 'C 和 \\0 共 2 个。' },
      { id: 'q3', type: 'judge', stem: "char str[]='C'; 能正确初始化字符数组。", answer: '×', explanation: '单引号是字符常量，不能初始化数组。' },
    ],
    variant: { id: 'v1', type: 'fill', stem: 'char s[]="AB"; 数组 s 共有____个元素。', answer: '3', explanation: 'A、B、\\0 共 3 个。' },
  },

  {
    kpId: 'k6-14',
    plain: '字符数组的输入输出有两种方式：逐个字符用 %c，整串用 %s。用 %s 输出时，遇到第一个 \\0 就停止，所以 \\0 及其后内容不会输出；用 %s 输入（scanf）时，遇到空格或换行就结束，所以 "How are you" 只会读入 "How"。',
    syntax: {
      template: '// 逐个字符\nfor (i=0; c[i]!=\'\\0\'; i++) printf("%c", c[i]);\n// 整串输出\nprintf("%s", c);     // c 是数组名，不能写成 &c\n// 整串输入\nscanf("%s", c);      // 遇空格结束',
      points: [
        '两种方式：%c 逐个、%s 整串。',
        '%s 输出遇到第一个 \\0 就停止。',
        '%s 输出用数组名，不能加 &。',
        'scanf("%s",c) 遇空格/换行结束输入。',
      ],
    },
    example: {
      lines: [
        { code: 'char c[13];', note: '定义字符数组' },
        { code: 'scanf("%s", c);', note: '输入 "How are you"' },
        { code: '// 实际只读入 "How"', note: '遇到空格就停止' },
        { code: 'printf("%s", c);', note: '输出 How' },
      ],
    },
    compare: [
      { a: '%c 逐个字符', b: '%s 整串', aDesc: '逐字符处理，灵活但麻烦', bDesc: '一次处理整串，遇空格/\\0 有特殊规则' },
    ],
    demo: {
      kind: 'steps',
      title: 'scanf %s 遇空格结束',
      initialVars: [{ name: '输入', value: 'How are you' }],
      steps: [
        { code: 'scanf("%s", c);', vars: [{ name: '读入', value: 'How', highlight: true }], note: '读到空格就停止，只存 How' },
        { code: 'printf("%s", c) 输出 How', vars: [{ name: '输出', value: 'How' }], note: '后面的 are you 未读入' },
      ],
    },
    exam: {
      type: '选择题 / 阅读程序',
      note: 'printf("%s",c) 用数组名、scanf 遇空格结束是高频陷阱。',
      stem: 'char c[6]; scanf("%s", c); 输入 abcdef 合法吗？',
      answer: '不合法（c 只能存 5 字符 + \\0，abcdef 溢出）',
    },
    quiz: [
      { id: 'q1', type: 'choice', stem: '输出字符串应使用格式符（ ）。', options: ['%c', '%s', '%d', '%f'], answer: 'B', explanation: '%s 输出字符串。' },
      { id: 'q2', type: 'judge', stem: 'printf("%s", c) 中 c 应写成 &c。', answer: '×', explanation: '数组名已表示首地址，不能加 &。' },
      { id: 'q3', type: 'fill', stem: 'scanf("%s", c); 输入 "How are you"，c 实际存的是____。', answer: 'How', explanation: '遇空格结束。' },
    ],
    variant: { id: 'v1', type: 'fill', stem: 'char c[6]; scanf("%s", c); 最多能安全输入____个字符（不含 \\0）。', answer: '5', explanation: 'c[6] 要留 1 位放 \\0。' },
  },

  {
    kpId: 'k6-15',
    plain: 'gets 和 puts 是两个专门处理字符串的输入输出函数：gets 从终端读入一整行字符串（可包含空格，直到回车），puts 把一个字符串输出并自动换行。用它们时要 #include <string.h>（字符串函数）或 <stdio.h>。',
    syntax: {
      template: 'gets(字符数组);     // 输入一行字符串到字符数组\nputs(字符数组);     // 输出字符串并换行',
      points: [
        'gets：读入一整行字符串（可含空格），直到回车。',
        'puts：输出字符串，输出后自动换行。',
        'gets 能读入含空格的串，这是它比 scanf("%s") 强的地方。',
        '使用字符串函数需 #include <string.h>。',
      ],
    },
    example: {
      lines: [
        { code: 'char str[20];', note: '定义字符数组' },
        { code: 'gets(str);', note: '读入一行，可含空格' },
        { code: 'puts(str);', note: '输出该字符串并换行' },
      ],
    },
    compare: [
      { a: 'gets', b: 'scanf("%s")', aDesc: '读入一整行，可含空格', bDesc: '遇到空格就停止' },
    ],
    demo: {
      kind: 'steps',
      title: 'gets 与 scanf 的区别',
      initialVars: [{ name: '输入', value: 'How are you' }],
      steps: [
        { code: 'gets(str) → 读入整行', vars: [{ name: 'str', value: 'How are you' }], note: 'gets 读入含空格的整行' },
        { code: 'scanf("%s") → 只读到空格', vars: [{ name: 'str', value: 'How' }], note: 'scanf 遇空格停止' },
      ],
    },
    exam: {
      type: '选择题',
      note: 'gets 可读含空格的串，是字符串函数基础考点。',
      stem: '要从键盘读入含空格的整行字符串，应使用（ ）。',
      answer: 'gets',
    },
    quiz: [
      { id: 'q1', type: 'choice', stem: '能读入含空格字符串的函数是（ ）。', options: ['scanf("%s")', 'gets', 'getchar', 'putchar'], answer: 'B', explanation: 'gets 读入整行，可含空格。' },
      { id: 'q2', type: 'judge', stem: 'puts 输出字符串后会自动换行。', answer: '√', explanation: 'puts 输出后自动换行。' },
      { id: 'q3', type: 'fill', stem: '使用字符串处理函数需在程序开头 #include ____。', answer: 'string.h', explanation: '字符串函数在 string.h 中声明。' },
    ],
    variant: { id: 'v1', type: 'fill', stem: '输出字符串到终端并换行的函数是____。', answer: 'puts', explanation: 'puts 输出并换行。' },
  },

  {
    kpId: 'k6-16',
    plain: 'strcat 用来把两个字符串「连接」起来：把字符串 2 接到字符串 1 的末尾，结果保存在字符串 1（字符数组 1）里。使用时要求字符数组 1 有足够大的空间容纳连接后的结果，否则会越界。',
    syntax: {
      template: 'strcat(字符数组1, 字符数组2);\n// 例：char s1[30]="People"; char s2[]="China";\nstrcat(s1, s2);   // s1 变成 "PeopleChina"',
      points: [
        'strcat 把字符串 2 接到字符串 1 后面。',
        '结果保存在字符数组 1 中。',
        '字符数组 1 必须足够大，能容纳连接后的字符串。',
        '需 #include <string.h>。',
      ],
    },
    example: {
      lines: [
        { code: 'char str1[30] = "People";', note: '数组 1 要够大（30）' },
        { code: 'char str2[] = "China";', note: '数组 2' },
        { code: 'strcat(str1, str2);', note: '把 China 接到 People 后' },
        { code: 'printf("%s", str1);', note: '输出 PeopleChina' },
      ],
    },
    compare: [
      { a: 'strcat 连接', b: 'strcpy 复制', aDesc: '把串2接到串1末尾，串1原有内容保留', bDesc: '把串2覆盖到串1，串1原内容被替换' },
    ],
    demo: {
      kind: 'steps',
      title: 'strcat 连接过程',
      initialVars: [{ name: 'str1', value: 'People' }, { name: 'str2', value: 'China' }],
      steps: [
        { code: 'strcat(str1, str2)', vars: [{ name: 'str1', value: 'People' }, { name: 'str2', value: 'China' }], note: '准备连接' },
        { code: '把 str2 接到 str1 末尾', vars: [{ name: 'str1', value: 'PeopleChina', highlight: true }], note: 'str1 变为 PeopleChina' },
      ],
    },
    exam: {
      type: '选择题',
      note: '样卷选择第 11 题正是「连接两个字符串用 strcat」。',
      stem: '要把两个字符串 s1、s2 连接起来并存放在 s1 中，应使用（ ）。',
      answer: 'strcat(s1, s2)',
    },
    quiz: [
      { id: 'q1', type: 'choice', stem: '连接两个字符串的函数是（ ）。', options: ['strcpy', 'strcat', 'strcmp', 'strlen'], answer: 'B', explanation: 'strcat 连接字符串。' },
      { id: 'q2', type: 'fill', stem: 'strcat(s1,s2) 的结果保存在____中。', answer: 's1', explanation: '结果保存在字符数组 1。' },
      { id: 'q3', type: 'judge', stem: 'strcat 要求字符数组 1 足够大。', answer: '√', explanation: '要容纳连接后的全部字符。' },
    ],
    variant: { id: 'v1', type: 'fill', stem: 'char a[20]="AB"; char b[]="CD"; strcat(a,b); 后 a 的值是____。', answer: 'ABCD', explanation: 'CD 接到 AB 后。' },
  },

  {
    kpId: 'k6-17',
    plain: 'strcpy 用来把字符串 2 完整「复制」到字符数组 1 中（覆盖原有内容，包括结束标志 \\0）。注意：不能用 str1="China" 或 str1=str2 给字符数组整体赋值，必须用 strcpy。字符数组 1 要足够大。',
    syntax: {
      template: 'strcpy(字符数组1, 字符串2);\nchar str1[10]; char str2[]="China";\nstrcpy(str1, str2);   // str1 变成 "China"',
      points: [
        'strcpy 把字符串 2 复制到字符数组 1。',
        '字符数组 1 必须足够大。',
        'str1="China" 和 str1=str2 都是错误的整体赋值。',
        '复制时连同 \\0 一起复制。',
      ],
    },
    example: {
      lines: [
        { code: 'char str1[10];', note: '目标数组' },
        { code: 'char str2[] = "China";', note: '源字符串' },
        { code: 'strcpy(str1, str2);', note: '复制 China 到 str1' },
        { code: '// str1 = "China";  错误！', note: '不能整体赋值' },
      ],
    },
    compare: [
      { a: 'strcpy 复制', b: 'strcat 连接', aDesc: '覆盖目标内容，串1原内容丢失', bDesc: '在串1末尾追加，原内容保留' },
    ],
    demo: {
      kind: 'steps',
      title: 'strcpy 复制过程',
      initialVars: [{ name: 'str1', value: '（空）' }, { name: 'str2', value: 'China' }],
      steps: [
        { code: 'strcpy(str1, str2)', vars: [{ name: 'str1', value: 'China', highlight: true }], note: 'str1 被覆盖为 China' },
      ],
    },
    exam: {
      type: '选择题 / 判断题',
      note: '「不能整体赋值，必须用 strcpy」是高频陷阱。',
      stem: '判断：char str1[10], str2[]="China"; str1 = str2; 能实现字符串复制。',
      answer: '×（应使用 strcpy(str1, str2)）',
    },
    quiz: [
      { id: 'q1', type: 'choice', stem: '复制字符串应使用（ ）。', options: ['strcpy', 'strcat', 'strcmp', 'strlen'], answer: 'A', explanation: 'strcpy 复制字符串。' },
      { id: 'q2', type: 'judge', stem: 'char str1[10]; str1 = "China"; 是正确的赋值。', answer: '×', explanation: '字符数组不能整体赋值。', misconception: '字符数组整体赋值必须用 strcpy。' },
      { id: 'q3', type: 'fill', stem: '把 str2 复制到 str1 应写 strcpy(____, str2)。', answer: 'str1', explanation: '目标是字符数组 1。' },
    ],
    variant: { id: 'v1', type: 'fill', stem: 'char a[10]; char b[]="XY"; strcpy(a,b); 后 a 的值是____。', answer: 'XY', explanation: '复制 XY 到 a。' },
  },

  {
    kpId: 'k6-18',
    plain: 'strcmp 用来「比较」两个字符串的大小：从左到右逐个字符比较，直到出现不同字符或遇到 \\0。全相同返回 0；串1 大于串2 返回正整数；串1 小于串2 返回负整数。注意不能用 if(str1>str2) 比较字符串，必须用 strcmp。',
    syntax: {
      template: 'strcmp(字符串1, 字符串2);\n// 返回值：0=相等，正=串1>串2，负=串1<串2\nif (strcmp(str1, str2) > 0)   // 正确\nif (str1 > str2)              // 错误',
      points: [
        'strcmp 比较两个字符串，返回 0/正/负。',
        '比较规则：自左至右逐字符比较。',
        '全部相同返回 0。',
        'if(str1>str2) 是错误的，必须用 strcmp。',
      ],
    },
    example: {
      lines: [
        { code: 'char s1[] = "China", s2[] = "Korea";', note: '两个字符串' },
        { code: 'if (strcmp(s1, s2) < 0)', note: '比较：China < Korea' },
        { code: '    printf("s1 小于 s2");', note: '按字典序 China 更小' },
        { code: '// "A"<"B", "a">"A", "computer">"compare"', note: '比较规则示例' },
      ],
    },
    compare: [
      { a: 'strcmp 比较字符串', b: '== 比较字符串', aDesc: '正确：strcmp(str1,str2)==0', bDesc: '错误：str1==str2 比较的是地址' },
    ],
    demo: {
      kind: 'steps',
      title: 'strcmp 逐字符比较',
      initialVars: [{ name: 's1', value: 'China' }, { name: 's2', value: 'Korea' }],
      steps: [
        { code: '比较 C 和 K', vars: [{ name: 'C<K', value: '是' }], note: '第一个字符 C < K' },
        { code: '返回负整数', vars: [{ name: 'strcmp', value: '负数' }], note: 'China < Korea' },
      ],
    },
    exam: {
      type: '选择题',
      note: 'strcmp 返回值与「不能用 > 比较字符串」是高频考点。',
      stem: '比较两个字符串是否相等，应使用（ ）。',
      answer: 'strcmp(s1, s2) == 0',
    },
    quiz: [
      { id: 'q1', type: 'choice', stem: 'strcmp(s1,s2) 返回 0 表示（ ）。', options: ['s1>s2', 's1<s2', '两串相等', '无法比较'], answer: 'C', explanation: '返回 0 表示相等。' },
      { id: 'q2', type: 'judge', stem: 'if(str1 > str2) 能正确比较两个字符串。', answer: '×', explanation: '字符串比较必须用 strcmp。', misconception: 'str1>str2 比较的是地址，不是内容。' },
      { id: 'q3', type: 'fill', stem: '"A" 和 "B" 比较，"A"____"B"（填 < 或 >）。', answer: '<', explanation: 'A 的 ASCII 小于 B。' },
    ],
    variant: { id: 'v1', type: 'fill', stem: '"a" 和 "A" 比较，"a"____"A"（填 < 或 >）。', answer: '>', explanation: '小写 a 的 ASCII(97) 大于大写 A(65)。' },
  },

  {
    kpId: 'k6-19',
    plain: 'strlen 用来「测量」字符串的实际长度（有效字符个数），返回的长度不含结束标志 \\0。比如 "China" 的长度是 5。它关心的是有效长度，而不是字符数组的容量。',
    syntax: {
      template: 'strlen(字符数组);\nchar str[10] = "China";\nprintf("%d", strlen(str));   // 输出 5',
      points: [
        'strlen 测字符串实际长度。',
        '返回的长度不含 \\0。',
        '也可以直接测字符串常量：strlen("China")。',
        '与字符数组容量（长度）是不同的概念。',
      ],
    },
    example: {
      lines: [
        { code: 'char str[10] = "China";', note: '数组容量 10' },
        { code: 'printf("%d", strlen(str));', note: '输出 5（有效长度）' },
        { code: 'strlen("China");', note: '也可直接测常量' },
      ],
    },
    compare: [
      { a: 'strlen（有效长度）', b: '数组容量（长度）', aDesc: '实际字符个数，不计 \\0', bDesc: '定义时分配的存储空间大小' },
    ],
    demo: {
      kind: 'steps',
      title: 'strlen 不计 \\0',
      initialVars: [{ name: 'str', value: 'China' }],
      steps: [
        { code: 'char str[10]="China"', vars: [{ name: '有效字符', value: '5' }], note: 'C h i n a 共 5 个' },
        { code: 'strlen(str) = 5', vars: [{ name: 'strlen', value: '5' }], note: '\\0 不计入' },
      ],
    },
    exam: {
      type: '阅读程序写结果',
      note: '样卷阅读第 3 题正是 strlen("program")=7。',
      stem: 'char str[]="program"; strlen(str) 的值是（ ）。',
      answer: '7',
    },
    quiz: [
      { id: 'q1', type: 'fill', stem: 'strlen("China") 的值是____。', answer: '5', explanation: '5 个有效字符。' },
      { id: 'q2', type: 'judge', stem: 'strlen 返回的长度包含 \\0。', answer: '×', explanation: 'strlen 不计 \\0。' },
      { id: 'q3', type: 'fill', stem: 'char s[20]="Hi"; strlen(s) 的值是____。', answer: '2', explanation: 'H、i 共 2 个字符。' },
    ],
    variant: { id: 'v1', type: 'fill', stem: 'strlen("program") 的值是____。', answer: '7', explanation: 'program 是 7 个字符。' },
  },

  {
    kpId: 'k6-20',
    plain: '二维数组可以看作一种「特殊的一维数组」：int a[3][4] 可以看成由 3 个一维数组（a[0]、a[1]、a[2]）组成，每个 a[i] 又是含 4 个元素的一维数组。因此 char str[3][20] 中，str[0]、str[1]、str[2] 可以各自当作一个字符串整体输入输出。',
    syntax: {
      template: 'char str[3][20];\nscanf("%s", str[0]);    // 合法：str[0] 是一维字符数组\nprintf("%s\\n", str[0]);  // 合法',
      points: [
        '二维数组可看作「由一维数组组成的一维数组」。',
        'a[0]、a[1]、a[2] 各自是一个一维数组。',
        'char str[3][20] 中 str[0] 可整体作字符串输入输出。',
        '比较 str[0] 和 str[1] 是合法的。',
      ],
    },
    example: {
      lines: [
        { code: 'char str[3][20];', note: '3 个字符串，各最多 19 字符' },
        { code: 'scanf("%s", str[0]);', note: '读入第 1 个字符串' },
        { code: 'printf("%s", str[1]);', note: '输出第 2 个字符串' },
      ],
    },
    compare: [
      { a: 'char str[3][20]', b: 'char *name[3]', aDesc: '二维字符数组，每行定长', bDesc: '指针数组，每串长度可变更省内存' },
    ],
    demo: {
      kind: 'steps',
      title: '二维字符数组看作多个字符串',
      initialVars: [{ name: 'str', value: '3 行字符串' }],
      steps: [
        { code: 'str[0] 存 "China"', vars: [{ name: 'str[0]', value: 'China' }], note: '第 0 行一个字符串' },
        { code: 'str[1] 存 "Japan"', vars: [{ name: 'str[1]', value: 'Japan' }], note: '第 1 行一个字符串' },
        { code: 'str[2] 存 "India"', vars: [{ name: 'str[2]', value: 'India' }], note: '第 2 行一个字符串' },
      ],
    },
    exam: {
      type: '选择题',
      note: '二维字符数组处理多个字符串是提高部分，理解型考点。',
      stem: 'char str[3][20]; 中，str[0] 表示（ ）。',
      answer: '第 0 行，可当作一个字符串整体处理',
    },
    quiz: [
      { id: 'q1', type: 'judge', stem: 'char str[3][20]; 中 str[0] 可整体用 %s 输入输出。', answer: '√', explanation: 'str[0] 是一维字符数组。' },
      { id: 'q2', type: 'choice', stem: 'char str[3][20] 可存放（ ）个字符串。', options: ['3', '20', '60', '不确定'], answer: 'A', explanation: '3 行，每行一个字符串。' },
      { id: 'q3', type: 'fill', stem: 'char str[3][20] 每行最多存____个有效字符。', answer: '19', explanation: '20 减 1 个 \\0。' },
    ],
    variant: { id: 'v1', type: 'fill', stem: 'char a[2][10] 可存放____个字符串。', answer: '2', explanation: '2 行。' },
  },

  {
    kpId: 'k6-21',
    plain: '除了常用的字符串函数，还有几个补充函数：strncpy 只复制前 n 个字符；strlwr 把字符串中的大写字母转成小写；strupr 把小写字母转成大写。这些属于提高部分，理解用法即可。',
    syntax: {
      template: 'strncpy(字符数组1, 字符串2, n);   // 复制前 n 个字符\nstrlwr(字符串);                      // 大写转小写\nstrupr(字符串);                      // 小写转大写',
      points: [
        'strncpy：复制字符串 2 的前 n 个字符到数组 1。',
        'strlwr：大写字母转小写。',
        'strupr：小写字母转大写。',
        '均需 #include <string.h>。',
      ],
    },
    example: {
      lines: [
        { code: 'char str1[10]; char str2[] = "China";', note: '定义' },
        { code: 'strncpy(str1, str2, 2);', note: '复制前 2 个字符 Ch' },
        { code: 'strlwr(str2);', note: 'China 转小写不变' },
        { code: 'strupr(str2);', note: '转大写 CHINA' },
      ],
    },
    compare: [
      { a: 'strncpy（前 n 个）', b: 'strcpy（全部）', aDesc: '只复制前 n 个字符', bDesc: '复制整个字符串' },
    ],
    demo: {
      kind: 'steps',
      title: 'strncpy 复制前 n 个',
      initialVars: [{ name: 'str2', value: 'China' }, { name: 'str1', value: '空' }],
      steps: [
        { code: 'strncpy(str1, str2, 2)', vars: [{ name: 'str1', value: 'Ch', highlight: true }], note: '只复制前 2 个字符 Ch' },
      ],
    },
    exam: {
      type: '选择题',
      note: 'strncpy/strlwr/strupr 为提高部分，识记型考点。',
      stem: '将字符串中小写字母换成大写字母的函数是（ ）。',
      answer: 'strupr',
    },
    quiz: [
      { id: 'q1', type: 'choice', stem: '把大写字母转小写的函数是（ ）。', options: ['strlwr', 'strupr', 'strcpy', 'strcat'], answer: 'A', explanation: 'strlwr 转小写。' },
      { id: 'q2', type: 'choice', stem: '把大写转小写用 strlwr，那小写转大写用（ ）。', options: ['strupr', 'strlwr', 'strcmp', 'strlen'], answer: 'A', explanation: 'strupr 转大写。' },
      { id: 'q3', type: 'fill', stem: 'strncpy(str1, str2, 3) 复制 str2 的前____个字符。', answer: '3', explanation: 'n=3。' },
    ],
    variant: { id: 'v1', type: 'fill', stem: 'strncpy(a, "Hello", 2) 复制到 a 的是____。', answer: 'He', explanation: '前 2 个字符。' },
  },
]
