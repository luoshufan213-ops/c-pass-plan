import type { LearningContent } from '../../domain/learning'

// 第10章 利用文件保存数据 · 学习内容（k10-01 ~ k10-08）
export const ch10a: LearningContent[] = [
  {
    kpId: 'k10-01',
    plain: '文件是存储在外部介质上数据的集合。程序设计里主要有两种文件：程序文件（.c、.obj、.exe）和数据文件（供程序读写的数据）。本章讨论的是数据文件。C 把文件看作一个字符（字节）序列，这种「流式文件」以字符为单位存取。',
    syntax: {
      template: '程序文件：.c / .obj / .exe\n数据文件：供程序读写的数据',
      points: [
        '文件 = 存储在外部介质上数据的集合。',
        '程序文件（.c/.obj/.exe）与数据文件。',
        '本章讨论数据文件。',
        '流式文件：以字符（字节）为单位存取。',
      ],
    },
    example: {
      lines: [
        { code: '// 程序文件 source.c', note: '源程序' },
        { code: '// 数据文件 data.dat', note: '供程序读写的数据' },
      ],
    },
    compare: [
      { a: '程序文件', b: '数据文件', aDesc: '内容是程序代码', bDesc: '内容是供程序读写的数据' },
    ],
    demo: {
      kind: 'steps',
      title: '文件的分类',
      initialVars: [{ name: '文件', value: '?' }],
      steps: [
        { code: '程序文件', vars: [{ name: '文件', value: '.c/.exe' }], note: '程序代码' },
        { code: '数据文件', vars: [{ name: '文件', value: '.dat' }], note: '数据' },
      ],
    },
    exam: {
      type: '选择题',
      note: '文件概念是文件章节的基础。',
      stem: '本章主要讨论的文件是（ ）。',
      answer: '数据文件',
    },
    quiz: [
      { id: 'q1', type: 'choice', stem: '本章主要讨论的文件是（ ）。', options: ['程序文件', '数据文件', '目标文件', '可执行文件'], answer: 'B', explanation: '数据文件。' },
      { id: 'q2', type: 'fill', stem: '文件是存储在外部介质上____的集合。', answer: '数据', explanation: '数据的集合。' },
      { id: 'q3', type: 'judge', stem: 'C 语言把文件看作一个字符（字节）序列。', answer: '√', explanation: '流式文件。' },
    ],
    variant: { id: 'v1', type: 'judge', stem: '.c 文件是数据文件。', answer: '×', explanation: '.c 是程序文件。' },
  },

  {
    kpId: 'k10-02',
    plain: '数据文件按组织形式分为 ASCII 文件（文本文件）和二进制文件。ASCII 文件每个字节存一个字符的 ASCII 码（存储前要转换）；二进制文件把内存中的数据不加转换地直接输出。ASCII 文件可读性好，二进制文件存储紧凑。',
    syntax: {
      template: 'ASCII 文件（文本文件）：每字节一个字符的 ASCII 码\n二进制文件：内存数据直接输出，不转换',
      points: [
        'ASCII 文件（文本文件）：每字节一个 ASCII 码。',
        '二进制文件：不加转换直接输出。',
        'ASCII 存储前需转换。',
        '二进制存储紧凑。',
      ],
    },
    example: {
      lines: [
        { code: '// 整数 10000', note: '待存数据' },
        { code: '// ASCII：5 个字节（字符 1 0 0 0 0）', note: '文本形式' },
        { code: '// 二进制：2/4 字节直接存', note: '二进制形式' },
      ],
    },
    compare: [
      { a: 'ASCII 文件', b: '二进制文件', aDesc: '每字节一个字符，可读性好', bDesc: '直接存储，紧凑省空间' },
    ],
    demo: {
      kind: 'steps',
      title: '两种文件的存储',
      initialVars: [{ name: '10000', value: '?' }],
      steps: [
        { code: 'ASCII 形式：5 个字节', vars: [{ name: '存储', value: '10000(字符)' }], note: '每字节一字符' },
        { code: '二进制形式：直接存', vars: [{ name: '存储', value: '二进制' }], note: '不转换' },
      ],
    },
    exam: {
      type: '选择题',
      note: 'ASCII 与二进制文件的区别是基础考点。',
      stem: '每字节存一个字符 ASCII 码的文件是（ ）。',
      answer: 'ASCII 文件（文本文件）',
    },
    quiz: [
      { id: 'q1', type: 'choice', stem: '每字节存一个字符 ASCII 码的是（ ）。', options: ['ASCII 文件', '二进制文件', '目标文件', '可执行文件'], answer: 'A', explanation: 'ASCII 文件。' },
      { id: 'q2', type: 'judge', stem: '二进制文件存储前需要转换。', answer: '×', explanation: '二进制不转换直接输出。' },
      { id: 'q3', type: 'fill', stem: 'ASCII 文件又称____文件。', answer: '文本', explanation: '文本文件。' },
    ],
    variant: { id: 'v1', type: 'judge', stem: '二进制文件存储比 ASCII 文件更紧凑。', answer: '√', explanation: '直接存，省空间。' },
  },

  {
    kpId: 'k10-03',
    plain: '缓冲文件系统中，关键概念是「文件类型指针」（文件指针）。每个被使用的文件在内存中有一个文件信息区，保存文件名、状态、当前位置等信息，这些信息存在系统声明的 FILE 结构体里。用 FILE *fp; 定义一个文件指针，通过它引用文件。',
    syntax: {
      template: 'FILE *fp;    // 文件指针\nfp = fopen("a1", "r");   // fp 指向文件',
      points: [
        '文件指针 FILE *fp 指向文件信息区。',
        'FILE 是系统声明的结构体类型。',
        '每个使用中的文件有一个文件信息区。',
        '通过文件指针引用文件。',
      ],
    },
    example: {
      lines: [
        { code: 'FILE *fp;', note: '定义文件指针' },
        { code: 'fp = fopen("a1", "r");', note: 'fp 指向打开的 a1 文件' },
      ],
    },
    compare: [
      { a: '普通指针 int *p', b: '文件指针 FILE *fp', aDesc: '指向变量/数组', bDesc: '指向文件信息区' },
    ],
    demo: {
      kind: 'steps',
      title: '文件指针',
      initialVars: [{ name: 'fp', value: '?' }],
      steps: [
        { code: 'FILE *fp;', vars: [{ name: 'fp', value: '未指向' }], note: '定义' },
        { code: 'fp = fopen(...)', vars: [{ name: 'fp', value: '文件信息区' }], note: '指向文件' },
      ],
    },
    exam: {
      type: '选择题',
      note: 'FILE 文件指针是文件操作的基础。',
      stem: '文件指针的类型是（ ）。',
      answer: 'FILE',
    },
    quiz: [
      { id: 'q1', type: 'fill', stem: '定义文件指针应写 FILE ____fp;', answer: '*', explanation: 'FILE *fp;。' },
      { id: 'q2', type: 'judge', stem: 'FILE 是系统声明的结构体类型。', answer: '√', explanation: 'FILE 结构体。' },
      { id: 'q3', type: 'fill', stem: '通过____指针引用文件。', answer: '文件', explanation: '文件指针。' },
    ],
    variant: { id: 'v1', type: 'fill', stem: 'FILE 结构体类型的声明包含在头文件____中。', answer: 'stdio.h', explanation: 'stdio.h 声明 FILE。' },
  },

  {
    kpId: 'k10-04',
    plain: '对文件读写前要「打开」文件，用 fopen 函数：fopen(文件名, 使用方式)。使用方式有 r（只读）、w（只写）、a（追加），加 b 表示二进制，加 + 表示可读写。fopen 返回指向文件的指针，失败返回 NULL。',
    syntax: {
      template: 'fp = fopen("a1", "r");   // 只读\nfp = fopen("a1", "w");   // 只写\nfp = fopen("a1", "a");   // 追加',
      points: [
        'fopen(文件名, 使用方式) 打开文件。',
        'r 只读、w 只写、a 追加。',
        '加 b 二进制，加 + 可读写。',
        '失败返回 NULL。',
      ],
    },
    example: {
      lines: [
        { code: 'FILE *fp;', note: '文件指针' },
        { code: 'fp = fopen("a1", "r");', note: '只读打开' },
        { code: 'if (fp == NULL) exit(0);', note: '失败处理' },
      ],
    },
    compare: [
      { a: 'r 只读', b: 'w 只写', aDesc: '文件须已存在', bDesc: '可新建文件' },
    ],
    demo: {
      kind: 'steps',
      title: 'fopen 打开方式',
      initialVars: [{ name: '方式', value: '?' }],
      steps: [
        { code: '"r" 只读打开', vars: [{ name: '方式', value: 'r' }], note: '需存在' },
        { code: '"w" 只写打开', vars: [{ name: '方式', value: 'w' }], note: '可新建' },
      ],
    },
    exam: {
      type: '选择题',
      note: 'fopen 打开方式是文件章节核心。',
      stem: 'fopen 函数的返回值是（ ）。',
      answer: '指向文件的指针',
    },
    quiz: [
      { id: 'q1', type: 'choice', stem: '打开文件用（ ）。', options: ['fopen', 'fclose', 'fread', 'fwrite'], answer: 'A', explanation: 'fopen 打开。' },
      { id: 'q2', type: 'fill', stem: 'fopen 打开失败返回____。', answer: 'NULL', explanation: '失败返回 NULL。' },
      { id: 'q3', type: 'fill', stem: '追加方式打开文件用字母____。', answer: 'a', explanation: 'a 追加。' },
    ],
    variant: { id: 'v1', type: 'fill', stem: '二进制只读方式应写____。', answer: 'rb', explanation: 'r + b。' },
  },

  {
    kpId: 'k10-05',
    plain: '文本文件的 "w"（只写）模式有两个特点：① 写入前会清空已有文件内容；② 若文件不存在，会建立新文件。这使它适合「新建/覆盖写入」的场景，与 "r"（只读，文件须存在）和 "a"（追加，不清空）不同。',
    syntax: {
      template: 'fp = fopen("file.txt", "w");\n// 清空已有内容；文件不存在则新建',
      points: [
        '"w" 只写打开文本文件。',
        '写入前清空已有内容。',
        '文件不存在时建立新文件。',
        '与 r（只读）、a（追加）区别。',
      ],
    },
    example: {
      lines: [
        { code: 'fp = fopen("file.txt", "w");', note: '只写打开' },
        { code: '// 已有内容被清空', note: '截断为空' },
        { code: '// 不存在则新建', note: '建立文件' },
      ],
    },
    compare: [
      { a: '"w" 只写', b: '"a" 追加', aDesc: '清空后写入', bDesc: '在末尾追加，不清空' },
    ],
    demo: {
      kind: 'steps',
      title: '"w" 模式特点',
      initialVars: [{ name: 'file.txt', value: '已有内容' }],
      steps: [
        { code: 'fopen("file.txt","w")', vars: [{ name: 'file.txt', value: '清空' }], note: '截断为空' },
        { code: '文件不存在时新建', vars: [{ name: 'file.txt', value: '新建' }], note: '建立' },
      ],
    },
    exam: {
      type: '选择题',
      note: '样卷选择第 20 题：w 模式特点。',
      stem: '文本文件打开模式 "w" 的主要特点是（ ）。',
      answer: '写入前清空已有内容；不存在时可建立',
    },
    quiz: [
      { id: 'q1', type: 'choice', stem: '"w" 模式的特点之一是（ ）。', options: ['写入前清空内容', '只能读取', '只在末尾追加', '不允许写入'], answer: 'A', explanation: 'w 清空后写。', misconception: 'w 清空 + 不存在则新建；a 才是追加。' },
      { id: 'q2', type: 'judge', stem: '"w" 模式下，文件不存在时会建立新文件。', answer: '√', explanation: 'w 不存在则建。' },
      { id: 'q3', type: 'fill', stem: '在文件末尾追加数据应使用模式____。', answer: 'a', explanation: 'a 追加。' },
    ],
    variant: { id: 'v1', type: 'judge', stem: '"r" 模式下，文件不存在时会自动建立。', answer: '×', explanation: 'r 只读，文件须存在。' },
  },

  {
    kpId: 'k10-06',
    plain: '文件使用结束后要「关闭」，用 fclose 函数：fclose(文件指针)。关闭文件会撤销文件信息区和缓冲区。如果不关闭文件，可能造成数据丢失或资源未释放。所以用完后一定要调用 fclose。',
    syntax: {
      template: 'fclose(fp);   // 关闭文件',
      points: [
        'fclose(文件指针) 关闭文件。',
        '撤销文件信息区和缓冲区。',
        '不关闭可能丢失数据。',
        '用完后必须关闭。',
      ],
    },
    example: {
      lines: [
        { code: 'fp = fopen("a1", "r");', note: '打开文件' },
        { code: '// ... 读写操作 ...', note: '使用文件' },
        { code: 'fclose(fp);', note: '关闭文件' },
      ],
    },
    compare: [
      { a: 'fclose 关闭', b: 'fopen 打开', aDesc: '撤销信息区与缓冲区', bDesc: '建立信息区与缓冲区' },
    ],
    demo: {
      kind: 'steps',
      title: '关闭文件',
      initialVars: [{ name: 'fp', value: '打开' }],
      steps: [
        { code: 'fclose(fp)', vars: [{ name: 'fp', value: '关闭' }], note: '撤销资源' },
      ],
    },
    exam: {
      type: '判断题',
      note: '样卷判断第 20 题：不关闭文件的影响。',
      stem: '判断：使用完文件后不关闭文件，在任何情况下都不会影响程序结果。',
      answer: '×（应调用 fclose）',
    },
    quiz: [
      { id: 'q1', type: 'fill', stem: '关闭文件用____函数。', answer: 'fclose', explanation: 'fclose 关闭。' },
      { id: 'q2', type: 'judge', stem: '使用完文件后应调用 fclose 关闭。', answer: '√', explanation: '应关闭文件。' },
      { id: 'q3', type: 'judge', stem: '不关闭文件可能导致数据丢失。', answer: '√', explanation: '缓冲数据可能未处理。' },
    ],
    variant: { id: 'v1', type: 'fill', stem: 'fclose(____) 关闭文件。', answer: 'fp', explanation: 'fclose(文件指针)。' },
  },

  {
    kpId: 'k10-07',
    plain: '向文件读写单个字符用 fgetc 和 fputc：fgetc(fp) 从文件读入一个字符，fputc(ch,fp) 把字符 ch 写到文件。fgetc 读到文件尾返回 EOF（-1），fputc 写成功返回该字符。常配合 while 循环逐个字符复制文件。',
    syntax: {
      template: 'ch = fgetc(fp);      // 读一个字符\nfputc(ch, fp);      // 写一个字符',
      points: [
        'fgetc(fp) 读一个字符，失败返回 EOF(-1)。',
        'fputc(ch,fp) 写一个字符。',
        '用于逐字符读写文件。',
        '常配合 while(!feof(fp)) 循环。',
      ],
    },
    example: {
      lines: [
        { code: 'while (!feof(in))', note: '未到文件尾' },
        { code: '{', note: '循环体' },
        { code: '    ch = fgetc(in);', note: '读入字符' },
        { code: '    fputc(ch, out);', note: '写出字符' },
        { code: '}', note: '实现文件复制' },
      ],
    },
    compare: [
      { a: 'fgetc 读字符', b: 'fputc 写字符', aDesc: '从文件读入', bDesc: '写到文件' },
    ],
    demo: {
      kind: 'steps',
      title: '逐字符复制文件',
      initialVars: [{ name: 'in', value: 'ABC' }],
      steps: [
        { code: 'ch = fgetc(in) 读 A', vars: [{ name: 'ch', value: 'A' }], note: '读入' },
        { code: 'fputc(ch, out) 写 A', vars: [{ name: 'out', value: 'A' }], note: '写出' },
        { code: '读到 EOF 停止', vars: [{ name: 'out', value: 'ABC' }], note: '复制完成' },
      ],
    },
    exam: {
      type: '选择题',
      note: 'fgetc/fputc 是字符读写的基础。',
      stem: '从文件读入一个字符用（ ）。',
      answer: 'fgetc',
    },
    quiz: [
      { id: 'q1', type: 'choice', stem: '从文件读一个字符用（ ）。', options: ['fgetc', 'fputc', 'fgets', 'fputs'], answer: 'A', explanation: 'fgetc 读字符。' },
      { id: 'q2', type: 'choice', stem: '写一个字符到文件用（ ）。', options: ['fgetc', 'fputc', 'fgets', 'fputs'], answer: 'B', explanation: 'fputc 写字符。' },
      { id: 'q3', type: 'fill', stem: 'fgetc 读到文件尾返回____。', answer: 'EOF', explanation: 'EOF(-1)。' },
    ],
    variant: { id: 'v1', type: 'fill', stem: 'fputc(ch, fp) 把字符 ch 写到文件指针____所指文件。', answer: 'fp', explanation: 'fp 所指文件。' },
  },

  {
    kpId: 'k10-08',
    plain: '向文件读写字符串用 fgets 和 fputs：fgets(str,n,fp) 从文件读入 n-1 个字符存到 str（遇到换行或 EOF 提前结束，换行也读入）；fputs(str,fp) 把字符串写到文件（末尾的 \\0 不输出）。',
    syntax: {
      template: 'fgets(str, n, fp);   // 读入 n-1 个字符到 str\nfputs(str, fp);       // 写字符串到文件',
      points: [
        'fgets(str,n,fp)：读入 n-1 个字符。',
        '遇换行或 EOF 提前结束，换行也读入。',
        'fputs(str,fp)：写字符串。',
        'fputs 不输出末尾 \\0。',
      ],
    },
    example: {
      lines: [
        { code: 'char str[80];', note: '字符数组' },
        { code: 'fgets(str, 80, fp);', note: '读入最多 79 字符' },
        { code: 'fputs(str, fp);', note: '写出字符串' },
      ],
    },
    compare: [
      { a: 'fgets 读字符串', b: 'fputs 写字符串', aDesc: '从文件读入', bDesc: '写到文件' },
    ],
    demo: {
      kind: 'steps',
      title: '字符串读写',
      initialVars: [{ name: 'fp', value: '文件' }],
      steps: [
        { code: 'fgets(str, 80, fp)', vars: [{ name: 'str', value: '读入串' }], note: '读入' },
        { code: 'fputs(str, fp)', vars: [{ name: 'fp', value: '写入串' }], note: '写出' },
      ],
    },
    exam: {
      type: '选择题',
      note: 'fgets/fputs 是字符串读写的基础。',
      stem: '从文件读入字符串用（ ）。',
      answer: 'fgets',
    },
    quiz: [
      { id: 'q1', type: 'choice', stem: '从文件读字符串用（ ）。', options: ['fgets', 'fputs', 'fgetc', 'fputc'], answer: 'A', explanation: 'fgets 读字符串。' },
      { id: 'q2', type: 'fill', stem: 'fgets(str, n, fp) 实际读入____个字符。', answer: 'n-1', explanation: '读 n-1 个字符。' },
      { id: 'q3', type: 'judge', stem: 'fputs 输出时会输出末尾的 \\0。', answer: '×', explanation: '\\0 不输出。' },
    ],
    variant: { id: 'v1', type: 'fill', stem: 'fputs(str, fp) 中 str 末尾的____不输出。', answer: '\\0', explanation: '结束标志不输出。' },
  },
]
