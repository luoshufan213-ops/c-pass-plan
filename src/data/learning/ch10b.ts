import type { LearningContent } from '../../domain/learning'

// 第10章 利用文件保存数据 · 学习内容（k10-09 ~ k10-15）
export const ch10b: LearningContent[] = [
  {
    kpId: 'k10-09',
    plain: '文件的格式化读写用 fprintf 和 fscanf，它们与 printf、scanf 类似，只是多一个「文件指针」参数，读写目标是指定文件而不是屏幕/键盘。fprintf(fp,"%d",x) 把 x 按整数格式写入文件；fscanf(fp,"%d",&x) 从文件读取。',
    syntax: {
      template: 'fprintf(fp, 格式字符串, 输出列表);\nfscanf(fp, 格式字符串, 输入列表);\n// 例：fprintf(fp, "%d", x);',
      points: [
        'fprintf 与 printf 类似，输出目标是文件。',
        'fscanf 与 scanf 类似，输入源是文件。',
        '多一个文件指针参数。',
        '格式化读写文件数据。',
      ],
    },
    example: {
      lines: [
        { code: 'fprintf(fp, "%d", x);', note: '把 x 写入文件' },
        { code: 'fscanf(fp, "%d", &x);', note: '从文件读取 x' },
      ],
    },
    compare: [
      { a: 'fprintf 写文件', b: 'fscanf 读文件', aDesc: '格式化输出到文件', bDesc: '格式化从文件读入' },
    ],
    demo: {
      kind: 'steps',
      title: '格式化读写',
      initialVars: [{ name: 'x', value: '5' }],
      steps: [
        { code: 'fprintf(fp,"%d",x)', vars: [{ name: '文件', value: '5' }], note: '写入 5' },
        { code: 'fscanf(fp,"%d",&x)', vars: [{ name: 'x', value: '5' }], note: '读回 5' },
      ],
    },
    exam: {
      type: '选择题',
      note: '样卷选择第 19 题：fprintf 的作用。',
      stem: '函数 fprintf(fp, "%d", x) 的作用是（ ）。',
      answer: '将 x 按整数格式写入 fp 所指文件',
    },
    quiz: [
      { id: 'q1', type: 'choice', stem: 'fprintf(fp,"%d",x) 的作用是（ ）。', options: ['键盘输入', '从文件读取', '写入文件', '关闭文件'], answer: 'C', explanation: '格式化写入文件。', misconception: 'fprintf 写文件，fscanf 读文件。' },
      { id: 'q2', type: 'fill', stem: '从文件格式化读取用____函数。', answer: 'fscanf', explanation: 'fscanf 读文件。' },
      { id: 'q3', type: 'judge', stem: 'fprintf 与 printf 类似，只是输出目标是文件。', answer: '√', explanation: 'fprintf 写文件。' },
    ],
    variant: { id: 'v1', type: 'fill', stem: 'fscanf(fp,"%d",&x) 中，x 前需要加____。', answer: '&', explanation: 'fscanf 也要地址。' },
  },

  {
    kpId: 'k10-10',
    plain: '用二进制方式读写文件用 fread 和 fwrite：fread(buffer,size,count,fp) 从文件读入 count 个大小为 size 字节的数据块到 buffer；fwrite 反之。它们按数据块整体传送，常用于读写结构体数组等二进制数据。',
    syntax: {
      template: 'fread(buffer, size, count, fp);\nfwrite(buffer, size, count, fp);\n// 例：fwrite(&stud[i], sizeof(struct student_type), 1, fp);',
      points: [
        'fread/fwrite 二进制读写。',
        'buffer 是地址，size 每块字节数，count 块数。',
        '按数据块整体传送。',
        '常用于结构体数组的二进制存取。',
      ],
    },
    example: {
      lines: [
        { code: 'fwrite(&stud[i], sizeof(struct student_type), 1, fp);', note: '写一个结构体' },
        { code: 'fread(&stud[i], sizeof(struct student_type), 1, fp);', note: '读一个结构体' },
      ],
    },
    compare: [
      { a: 'fread 读二进制', b: 'fwrite 写二进制', aDesc: '从文件读数据块', bDesc: '写数据块到文件' },
    ],
    demo: {
      kind: 'steps',
      title: '二进制读写',
      initialVars: [{ name: 'stud[0]', value: '数据' }],
      steps: [
        { code: 'fwrite 写 stud[0]', vars: [{ name: '文件', value: '二进制' }], note: '写入' },
        { code: 'fread 读回 stud[0]', vars: [{ name: 'stud[0]', value: '数据' }], note: '读回' },
      ],
    },
    exam: {
      type: '选择题',
      note: 'fread/fwrite 是二进制读写的基础。',
      stem: 'fwrite(buffer, size, count, fp) 中 size 表示（ ）。',
      answer: '每个数据块的字节数',
    },
    quiz: [
      { id: 'q1', type: 'choice', stem: '二进制写数据块用（ ）。', options: ['fwrite', 'fread', 'fprintf', 'fscanf'], answer: 'A', explanation: 'fwrite 二进制写。' },
      { id: 'q2', type: 'fill', stem: 'fwrite 的第二个参数 size 表示每个数据块的____数。', answer: '字节', explanation: 'size 字节数。' },
      { id: 'q3', type: 'judge', stem: 'fread/fwrite 常用于读写结构体数组。', answer: '√', explanation: '按块传送结构体。' },
    ],
    variant: { id: 'v1', type: 'fill', stem: 'sizeof(struct student_type) 得到的是结构体的____大小。', answer: '字节', explanation: '结构体字节数。' },
  },

  {
    kpId: 'k10-11',
    plain: 'fscanf 的返回值很关键：它成功读取一项数据时返回「成功读取的数据项个数」，读到文件尾返回 EOF。所以 while(fscanf(fp,"%d",&x)==1) 表示「成功读到一个整数就继续循环」，这是读文件求和的经典写法。',
    syntax: {
      template: 'while (fscanf(fp, "%d", &x) == 1) {\n    sum += x;\n    n++;\n}',
      points: [
        'fscanf 成功读一项返回 1（数据项个数）。',
        '读到文件尾返回 EOF。',
        'while(fscanf(...)==1) 判断读取成功。',
        '用于读取文件中的多个数据。',
      ],
    },
    example: {
      lines: [
        { code: 'while (fscanf(fp, "%d", &x) == 1)', note: '成功读到一个整数' },
        { code: '{', note: '循环体' },
        { code: '    sum += x; n++;', note: '累加计数' },
        { code: '}', note: '读到文件尾结束' },
      ],
    },
    compare: [
      { a: 'fscanf 返回 1', b: 'fscanf 返回 EOF', aDesc: '成功读到一项', bDesc: '读到文件尾' },
    ],
    demo: {
      kind: 'steps',
      title: 'fscanf 返回值',
      initialVars: [{ name: '读取', value: '成功' }],
      steps: [
        { code: 'fscanf 读到整数 → 返回 1', vars: [{ name: '返回', value: '1' }], note: '继续循环' },
        { code: '读到文件尾 → 返回 EOF', vars: [{ name: '返回', value: 'EOF' }], note: '退出循环' },
      ],
    },
    exam: {
      type: '补全程序题',
      note: '样卷补全第 5 题正是 fscanf 返回 1。',
      stem: '补全：while (fscanf(fp,"%d",&x) 【1】)',
      answer: '== 1',
    },
    quiz: [
      { id: 'q1', type: 'fill', stem: 'fscanf 成功读取一个整数时返回____。', answer: '1', explanation: '返回数据项个数 1。' },
      { id: 'q2', type: 'judge', stem: 'fscanf 读到文件尾返回 1。', answer: '×', explanation: '文件尾返回 EOF。' },
      { id: 'q3', type: 'fill', stem: 'while(fscanf(fp,"%d",&x)==1) 中，==1 表示成功读到____个整数。', answer: '1', explanation: '读到一个整数。' },
    ],
    variant: { id: 'v1', type: 'fill', stem: 'fscanf 读到文件尾返回的常量是____。', answer: 'EOF', explanation: '文件尾返回 EOF。' },
  },

  {
    kpId: 'k10-12',
    plain: '随机读写需要移动「文件位置指针」。三个函数：rewind(fp) 让位置指针回到文件头；fseek(fp,位移量,起始点) 把指针移到指定位置（起始点 0=文件头、1=当前位置、2=文件尾）；ftell(fp) 返回当前位置。',
    syntax: {
      template: 'rewind(fp);              // 回到文件头\nfseek(fp, 100L, 0);       // 从文件头后移 100 字节\nftell(fp);                 // 返回当前位置',
      points: [
        'rewind：位置指针回文件头。',
        'fseek：移动到指定位置。',
        'fseek 起始点 0/1/2 = 头/当前位置/尾。',
        'ftell：返回当前位置。',
      ],
    },
    example: {
      lines: [
        { code: 'rewind(fp);', note: '读完一遍后回到文件头' },
        { code: 'fseek(fp, i*sizeof(struct st), 0);', note: '定位到第 i 个结构体' },
      ],
    },
    compare: [
      { a: 'rewind 回文件头', b: 'fseek 任意定位', aDesc: '只能回开头', bDesc: '可移到任意位置' },
    ],
    demo: {
      kind: 'steps',
      title: '文件定位',
      initialVars: [{ name: '位置', value: '文件头' }],
      steps: [
        { code: 'rewind(fp)', vars: [{ name: '位置', value: '文件头' }], note: '回到开头' },
        { code: 'fseek(fp, 100L, 0)', vars: [{ name: '位置', value: '偏移 100' }], note: '移动' },
        { code: 'ftell(fp) 得位置', vars: [{ name: '位置', value: '100' }], note: '当前位置' },
      ],
    },
    exam: {
      type: '选择题',
      note: '文件定位为提高部分，理解即可。',
      stem: '使文件位置指针回到文件头的函数是（ ）。',
      answer: 'rewind',
    },
    quiz: [
      { id: 'q1', type: 'choice', stem: '使文件位置指针回文件头用（ ）。', options: ['rewind', 'fseek', 'ftell', 'fclose'], answer: 'A', explanation: 'rewind 回文件头。' },
      { id: 'q2', type: 'fill', stem: 'fseek 的起始点 0、1、2 分别表示文件头、____、文件尾。', answer: '当前位置', explanation: '1 当前位置。' },
      { id: 'q3', type: 'fill', stem: '返回文件位置指针当前位置的函数是____。', answer: 'ftell', explanation: 'ftell 返回当前位置。' },
    ],
    variant: { id: 'v1', type: 'fill', stem: 'fseek(fp, 100L, 0) 表示从文件头后移____字节。', answer: '100', explanation: '位移量 100L。' },
  },

  {
    kpId: 'k10-13',
    plain: '标准输入输出库预定义了三个 FILE 型指针：stdin（标准输入，对应键盘）、stdout（标准输出，对应显示器）、stderr（标准错误输出）。用它们进行输入输出，就分别蕴含从键盘输入、向屏幕输出、输出错误信息。',
    syntax: {
      template: 'stdin   标准输入（键盘）\nstdout  标准输出（屏幕）\nstderr  标准错误输出',
      points: [
        'stdin：标准输入文件指针（键盘）。',
        'stdout：标准输出文件指针（屏幕）。',
        'stderr：标准错误文件指针。',
        '三者是系统预定义的 FILE 指针。',
      ],
    },
    example: {
      lines: [
        { code: 'fprintf(stdout, "hello");', note: '输出到屏幕' },
        { code: 'fscanf(stdin, "%d", &x);', note: '从键盘输入' },
      ],
    },
    compare: [
      { a: 'stdout 标准输出', b: 'stderr 标准错误', aDesc: '正常输出到屏幕', bDesc: '输出错误信息到屏幕' },
    ],
    demo: {
      kind: 'steps',
      title: '系统文件指针',
      initialVars: [{ name: 'stdin', value: '键盘' }],
      steps: [
        { code: 'stdin 对应键盘', vars: [{ name: 'stdin', value: '键盘' }], note: '输入' },
        { code: 'stdout 对应屏幕', vars: [{ name: 'stdout', value: '屏幕' }], note: '输出' },
        { code: 'stderr 错误输出', vars: [{ name: 'stderr', value: '屏幕' }], note: '错误' },
      ],
    },
    exam: {
      type: '选择题',
      note: '系统文件指针为提高部分，识记即可。',
      stem: '标准输入文件指针是（ ）。',
      answer: 'stdin',
    },
    quiz: [
      { id: 'q1', type: 'choice', stem: '标准输入文件指针是（ ）。', options: ['stdin', 'stdout', 'stderr', 'stdlog'], answer: 'A', explanation: 'stdin 标准输入。' },
      { id: 'q2', type: 'choice', stem: '标准输出文件指针是（ ）。', options: ['stdin', 'stdout', 'stderr', 'stdlog'], answer: 'B', explanation: 'stdout 标准输出。' },
      { id: 'q3', type: 'fill', stem: '标准错误输出文件指针是____。', answer: 'stderr', explanation: 'stderr 标准错误。' },
    ],
    variant: { id: 'v1', type: 'fill', stem: 'stdout 对应的是____设备。', answer: '屏幕', explanation: '标准输出到屏幕。' },
  },

  {
    kpId: 'k10-14',
    plain: '文本文件在读写时会发生「回车换行符转换」：向文件输入时把回车换行（\\r\\n）转换为换行（\\n），输出时把换行转换为回车换行两个字符。而二进制文件不做这种转换，内存中的数据形式与外部文件完全一致。',
    syntax: {
      template: '文本文件：输入时 \\r\\n → \\n，输出时 \\n → \\r\\n\n二进制文件：不做转换，一一对应',
      points: [
        '文本文件输入时回车换行转换行。',
        '输出时换行转回车换行。',
        '二进制文件不转换。',
        '这是文本与二进制的区别之一。',
      ],
    },
    example: {
      lines: [
        { code: '// 文本文件写入 \\n', note: '输出时转为 \\r\\n' },
        { code: '// 二进制文件写入 \\n', note: '不转换，原样存储' },
      ],
    },
    compare: [
      { a: '文本文件', b: '二进制文件', aDesc: '回车换行符转换', bDesc: '不转换，一一对应' },
    ],
    demo: {
      kind: 'steps',
      title: '回车换行符转换',
      initialVars: [{ name: '\\n', value: '换行' }],
      steps: [
        { code: '文本文件输出 \\n', vars: [{ name: '文件', value: '\\r\\n' }], note: '转换为回车换行' },
        { code: '二进制输出 \\n', vars: [{ name: '文件', value: '\\n' }], note: '不转换' },
      ],
    },
    exam: {
      type: '选择题',
      note: '回车换行符转换为提高部分。',
      stem: '发生回车换行符转换的文件是（ ）。',
      answer: '文本文件',
    },
    quiz: [
      { id: 'q1', type: 'judge', stem: '文本文件读写时会发生回车换行符转换。', answer: '√', explanation: '文本文件转换。' },
      { id: 'q2', type: 'judge', stem: '二进制文件读写时也发生回车换行符转换。', answer: '×', explanation: '二进制不转换。' },
      { id: 'q3', type: 'fill', stem: '文本文件输入时把回车换行转换为____。', answer: '换行', explanation: '\\r\\n → \\n。' },
    ],
    variant: { id: 'v1', type: 'fill', stem: '二进制文件在内存中的数据与外部文件____（一致/不一致）。', answer: '一致', explanation: '一一对应。' },
  },

  {
    kpId: 'k10-15',
    plain: '文件读写的出错检测用 ferror 和 clearerr：ferror(fp) 返回 0 表示未出错，非 0 表示出错；clearerr(fp) 把文件的错误标志和结束标志清 0。每次调用输入输出函数都会产生新的 ferror 值，出错后应立即检查。',
    syntax: {
      template: 'if (ferror(fp)) { ... }   // 检测错误\nclearerr(fp);               // 清除错误标志',
      points: [
        'ferror(fp)：返回 0 未出错，非 0 出错。',
        'clearerr(fp)：清除错误和结束标志。',
        '每次输入输出调用产生新 ferror 值。',
        '出错后立即检查。',
      ],
    },
    example: {
      lines: [
        { code: 'fread(...);', note: '读文件' },
        { code: 'if (ferror(fp))', note: '检测是否出错' },
        { code: '    printf("read error");', note: '出错提示' },
        { code: 'clearerr(fp);', note: '清除标志' },
      ],
    },
    compare: [
      { a: 'ferror 检测错误', b: 'clearerr 清除标志', aDesc: '返回是否出错', bDesc: '清除错误/结束标志' },
    ],
    demo: {
      kind: 'steps',
      title: '出错检测',
      initialVars: [{ name: 'ferror', value: '0' }],
      steps: [
        { code: '读写后 ferror 返回 0', vars: [{ name: 'ferror', value: '0(正常)' }], note: '未出错' },
        { code: '出错时返回非 0', vars: [{ name: 'ferror', value: '非0(出错)' }], note: '出错' },
        { code: 'clearerr 清标志', vars: [{ name: 'ferror', value: '0' }], note: '清除' },
      ],
    },
    exam: {
      type: '选择题',
      note: 'ferror/clearerr 为提高部分。',
      stem: '检测文件读写错误的函数是（ ）。',
      answer: 'ferror',
    },
    quiz: [
      { id: 'q1', type: 'choice', stem: '检测文件读写错误的函数是（ ）。', options: ['ferror', 'clearerr', 'fopen', 'ftell'], answer: 'A', explanation: 'ferror 检测错误。' },
      { id: 'q2', type: 'fill', stem: 'ferror(fp) 返回____表示未出错。', answer: '0', explanation: '0 未出错。' },
      { id: 'q3', type: 'fill', stem: '清除文件错误标志用____函数。', answer: 'clearerr', explanation: 'clearerr 清除。' },
    ],
    variant: { id: 'v1', type: 'judge', stem: 'clearerr 可以把错误标志清 0。', answer: '√', explanation: 'clearerr 清标志。' },
  },
]
