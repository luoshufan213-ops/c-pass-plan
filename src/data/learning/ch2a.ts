import type { LearningContent } from '../../domain/learning'

// 第2章 数据的存储与运算 · 学习内容（k2-01 ~ k2-15）
export const ch2a: LearningContent[] = [
  {
    kpId: 'k2-01',
    plain: '计算机内部所有信息都用二进制表示。因为计算机存储器由半导体集成电路构成，只有两种稳定状态（导通/截止，即电脉冲的有/无），正好用 1 和 0 表示。所以计算机天然适合二进制。',
    syntax: {
      template: '导通 → 1，截止 → 0\n10101010 表示 8 个元件的状态',
      points: [
        '计算机内部信息都用二进制表示。',
        '存储器有两种稳定状态：导通/截止。',
        '用 1 和 0 表示两种状态。',
        '这是二进制存储的原理。',
      ],
    },
    example: {
      lines: [
        { code: '// 十进制 10 → 二进制 1010', note: '转换示例' },
        { code: '// 8 个元件：10101010', note: '1/0 表示导通/截止' },
      ],
    },
    compare: [
      { a: '十进制（人习惯）', b: '二进制（机器存储）', aDesc: '0~9，人易读', bDesc: '0/1，硬件只有两态' },
    ],
    demo: {
      kind: 'steps',
      title: '二进制存储',
      initialVars: [{ name: '状态', value: '导通/截止' }],
      steps: [
        { code: '导通 → 1', vars: [{ name: '状态', value: '1' }], note: '导通' },
        { code: '截止 → 0', vars: [{ name: '状态', value: '0' }], note: '截止' },
      ],
    },
    exam: {
      type: '选择题',
      note: '二进制存储原理是基础概念。',
      stem: '计算机内部信息用（ ）表示。',
      answer: '二进制',
    },
    quiz: [
      { id: 'q1', type: 'fill', stem: '计算机内部信息都用____进制表示。', answer: '二', explanation: '二进制。' },
      { id: 'q2', type: 'judge', stem: '存储器有两种稳定状态，用 1 和 0 表示。', answer: '√', explanation: '导通=1，截止=0。' },
      { id: 'q3', type: 'fill', stem: '导通状态用____表示，截止用____表示。', answer: '1|0', explanation: '1/0。' },
    ],
    variant: { id: 'v1', type: 'fill', stem: '十进制 2 的二进制表示是____。', answer: '10', explanation: '2=10(二进制)。' },
  },

  {
    kpId: 'k2-02',
    plain: '位（bit，比特）是存储信息的最小单位，取值 1 或 0。字节（byte，拜特）由 8 个二进制位组成，是最常用的存储单位。操作系统把所有存储单元按字节编号，这个编号就是「地址」。',
    syntax: {
      template: '1 位(bit) = 一个二进制位（0/1）\n1 字节(byte) = 8 位\n地址 = 存储单元按字节的编号',
      points: [
        '位(bit)：存储信息最小单位。',
        '字节(byte)：8 个二进制位，最常用单位。',
        '地址：存储单元按字节的编号。',
        '通过地址找到存储单元。',
      ],
    },
    example: {
      lines: [
        { code: '// 1 字节 = 8 位', note: '如 10101010' },
        { code: '// 地址 2001、2002、...', note: '按字节编号' },
      ],
    },
    compare: [
      { a: '位 bit', b: '字节 byte', aDesc: '最小单位，一个 0/1', bDesc: '8 位一组，最常用' },
    ],
    demo: {
      kind: 'steps',
      title: '位与字节',
      initialVars: [{ name: '单位', value: '?' }],
      steps: [
        { code: '位 bit：0/1', vars: [{ name: '单位', value: '位' }], note: '最小单位' },
        { code: '字节 byte：8 位', vars: [{ name: '单位', value: '字节' }], note: '8 位' },
      ],
    },
    exam: {
      type: '选择题',
      note: '位/字节/地址是基础概念。',
      stem: '1 字节等于（ ）位。',
      answer: '8',
    },
    quiz: [
      { id: 'q1', type: 'fill', stem: '存储信息的最小单位是____。', answer: '位', explanation: 'bit 位。' },
      { id: 'q2', type: 'fill', stem: '1 字节 = ____位。', answer: '8', explanation: '8 位。' },
      { id: 'q3', type: 'judge', stem: '操作系统按字节对存储单元编号。', answer: '√', explanation: '地址按字节编号。' },
    ],
    variant: { id: 'v1', type: 'fill', stem: '字节又称____（音译）。', answer: '拜特', explanation: 'byte 音译拜特。' },
  },

  {
    kpId: 'k2-03',
    plain: '整数存储：十进制整数先转成二进制形式存放，如 10 存成 1010。正数直接存，负数按「补码」形式存放。实数则一律采用「指数形式」存储。这是数据在内存中的基本存储方式。',
    syntax: {
      template: '整数 10 → 二进制 1010（补零到字节）\n负数 → 按补码存放',
      points: [
        '整数先转二进制存放。',
        '如 10 二进制是 1010。',
        '负数按补码形式存放。',
        '正数补码就是其二进制形式。',
      ],
    },
    example: {
      lines: [
        { code: '// 整数 10 = 1010(二进制)', note: '转二进制' },
        { code: '// 一字节：00001010', note: '补零到 8 位' },
        { code: '// 负数按补码存放', note: '负数用补码' },
      ],
    },
    compare: [
      { a: '正数存储', b: '负数存储', aDesc: '补码 = 原码（二进制形式）', bDesc: '补码 = 反码 + 1' },
    ],
    demo: {
      kind: 'steps',
      title: '整数的存储',
      initialVars: [{ name: '10', value: '?' }],
      steps: [
        { code: '10 → 1010', vars: [{ name: '二进制', value: '1010' }], note: '转换' },
        { code: '一字节补零：00001010', vars: [{ name: '字节', value: '00001010' }], note: '补零' },
      ],
    },
    exam: {
      type: '选择题',
      note: '整数二进制存储与负数补码是基础。',
      stem: '整数 10 的二进制形式是（ ）。',
      answer: '1010',
    },
    quiz: [
      { id: 'q1', type: 'fill', stem: '整数 10 的二进制形式是____。', answer: '1010', explanation: '10=1010。' },
      { id: 'q2', type: 'judge', stem: '负数按补码形式存放。', answer: '√', explanation: '负数补码存放。' },
      { id: 'q3', type: 'judge', stem: '正数的补码就是它的二进制形式（原码）。', answer: '√', explanation: '正数补码=原码。' },
    ],
    variant: { id: 'v1', type: 'fill', stem: '整数 5 的二进制形式是____。', answer: '101', explanation: '5=101。' },
  },

  {
    kpId: 'k2-04',
    plain: '实数一律采用「指数形式」存储。比如 123.456 标准化为 0.123456×10³，存储时分成四部分：数符（正负）、数值部分、指数符号、指数。这样能用一个统一的格式表示各种大小的实数。',
    syntax: {
      template: '123.456 → 0.123456 × 10³\n存储：数符 | 数值部分 | 指数符号 | 指数',
      points: [
        '实数一律按指数形式存储。',
        '123.456 标准化为 0.123456×10³。',
        '存储四部分：数符、数值、指数符号、指数。',
        '统一格式表示各种大小的实数。',
      ],
    },
    example: {
      lines: [
        { code: '// 123.456', note: '原实数' },
        { code: '// 标准化：0.123456 × 10³', note: '指数形式' },
        { code: '// 存储：+ | .12345 | + | 3', note: '四部分' },
      ],
    },
    compare: [
      { a: '整数（二进制）', b: '实数（指数形式）', aDesc: '转二进制直接存', bDesc: '标准化为指数再存' },
    ],
    demo: {
      kind: 'steps',
      title: '实数的指数存储',
      initialVars: [{ name: '123.456', value: '?' }],
      steps: [
        { code: '标准化 0.123456×10³', vars: [{ name: '数值', value: '.123456' }], note: '数值部分' },
        { code: '指数部分 +3', vars: [{ name: '指数', value: '+3' }], note: '指数' },
      ],
    },
    exam: {
      type: '选择题',
      note: '实数指数存储是基础概念。',
      stem: '实数在计算机中按（ ）存储。',
      answer: '指数形式',
    },
    quiz: [
      { id: 'q1', type: 'fill', stem: '实数一律采用____形式存储。', answer: '指数', explanation: '指数形式。' },
      { id: 'q2', type: 'judge', stem: '123.456 标准化指数形式为 0.123456×10³。', answer: '√', explanation: '标准化形式。' },
      { id: 'q3', type: 'fill', stem: '实数指数存储包含数符、数值部分、指数符号和____。', answer: '指数', explanation: '四部分。' },
    ],
    variant: { id: 'v1', type: 'judge', stem: '整数和实数采用相同的存储方式。', answer: '×', explanation: '整数二进制，实数指数形式。' },
  },

  {
    kpId: 'k2-05',
    plain: '字符按 ASCII 代码存放。每个字符对应一个 ASCII 码（整数），如 A 的 ASCII 码是 65。存储时把这个整数转成二进制存放。所以字符本质上也是整数，这为「字符与整型通用」奠定了基础。',
    syntax: {
      template: 'A → ASCII 65 → 二进制 1000001\n字符按 ASCII 代码存放',
      points: [
        '字符按 ASCII 代码存放。',
        'A 的 ASCII 码是 65。',
        '存储时转成二进制。',
        '字符本质是整数。',
      ],
    },
    example: {
      lines: [
        { code: "// 'A' 的 ASCII 码 65", note: '对应整数' },
        { code: '// 65 二进制 1000001', note: '转二进制存储' },
      ],
    },
    compare: [
      { a: '字符 A', b: '整数 65', aDesc: 'ASCII 码 65', bDesc: '字符 A 的编码值' },
    ],
    demo: {
      kind: 'steps',
      title: '字符的 ASCII 存储',
      initialVars: [{ name: 'A', value: '?' }],
      steps: [
        { code: "'A' → ASCII 65", vars: [{ name: 'A', value: '65' }], note: '对应整数' },
        { code: '65 → 1000001', vars: [{ name: '二进制', value: '1000001' }], note: '转二进制' },
      ],
    },
    exam: {
      type: '选择题',
      note: '字符 ASCII 存储是基础。',
      stem: "字符 'A' 的 ASCII 码是（ ）。",
      answer: '65',
    },
    quiz: [
      { id: 'q1', type: 'fill', stem: "字符 'A' 的 ASCII 码是____。", answer: '65', explanation: 'A=65。' },
      { id: 'q2', type: 'judge', stem: '字符按 ASCII 代码存放。', answer: '√', explanation: 'ASCII 存放。' },
      { id: 'q3', type: 'fill', stem: '字符本质上是____（整数/浮点）。', answer: '整数', explanation: 'ASCII 是整数。' },
    ],
    variant: { id: 'v1', type: 'fill', stem: "字符 'a' 的 ASCII 码是____。", answer: '97', explanation: 'a=97。' },
  },

  {
    kpId: 'k2-06',
    plain: '常量是程序运行中值不能改变的量，变量是值可以改变的量。变量在程序中用一个名字（变量名）代表，对应一段存储单元；常量直接写数值。要注意区分「变量名」和「变量值」这两个概念。',
    syntax: {
      template: '常量：值不能改变\n变量：值可以改变\n如 h = 37; 中 h 是变量名，37 是常量',
      points: [
        '常量：运行中值不能改变。',
        '变量：运行中值可以改变。',
        '变量名代表存储单元。',
        '区分变量名与变量值。',
      ],
    },
    example: {
      lines: [
        { code: 'int h = 16;', note: 'h 是变量，16 是常量' },
        { code: 'h = 37;', note: 'h 的值可改变为 37' },
      ],
    },
    compare: [
      { a: '常量 16', b: '变量 h', aDesc: '值固定不变', bDesc: '值可变，对应存储单元' },
    ],
    demo: {
      kind: 'steps',
      title: '常量与变量',
      initialVars: [{ name: 'h', value: '16' }],
      steps: [
        { code: 'int h = 16;', vars: [{ name: 'h', value: '16' }], note: '变量 h 存 16' },
        { code: 'h = 37;', vars: [{ name: 'h', value: '37' }], note: '值改变为 37' },
      ],
    },
    exam: {
      type: '选择题',
      note: '常量与变量的区别是基础。',
      stem: '程序运行中值不能改变的量是（ ）。',
      answer: '常量',
    },
    quiz: [
      { id: 'q1', type: 'fill', stem: '运行中值不能改变的量是____，能改变的是____。', answer: '常量|变量', explanation: '常量/变量。' },
      { id: 'q2', type: 'judge', stem: 'int h=16 中，h 是变量名，16 是常量。', answer: '√', explanation: 'h 变量，16 常量。' },
      { id: 'q3', type: 'judge', stem: '变量名和变量值是同一回事。', answer: '×', explanation: '名是标识，值是内容。' },
    ],
    variant: { id: 'v1', type: 'fill', stem: 'h = 37; 中 37 是____。', answer: '常量', explanation: '37 是常量。' },
  },

  {
    kpId: 'k2-07',
    plain: '一个变量有三个相关概念：变量名（标识符，如 h）、变量地址（存储单元的编号，如 2000）、变量值（存放在单元里的数据，如 16）。它们三者不同：名字是代号，地址是位置，值是内容。',
    syntax: {
      template: '变量名 h → 地址 2000 → 值 16',
      points: [
        '变量名：标识符，代表变量。',
        '变量地址：存储单元编号。',
        '变量值：存放在单元里的数据。',
        '三者不同，要区分。',
      ],
    },
    example: {
      lines: [
        { code: 'int h = 16;', note: '定义变量 h' },
        { code: '// h（名）在地址 2000，值为 16', note: '三个概念' },
      ],
    },
    compare: [
      { a: '变量名', b: '变量值', aDesc: '标识符，如 h', bDesc: '单元里的数据，如 16' },
    ],
    demo: {
      kind: 'steps',
      title: '变量名/地址/值',
      initialVars: [{ name: 'h', value: '?' }],
      steps: [
        { code: '变量名 h', vars: [{ name: 'h', value: '标识' }], note: '名字' },
        { code: '地址 2000', vars: [{ name: '地址', value: '2000' }], note: '位置' },
        { code: '值 16', vars: [{ name: '值', value: '16' }], note: '内容' },
      ],
    },
    exam: {
      type: '选择题',
      note: '变量名/地址/值的区分是易混点。',
      stem: '变量地址是（ ）。',
      answer: '存储单元的编号',
    },
    quiz: [
      { id: 'q1', type: 'fill', stem: '变量的三个概念是变量名、变量____和变量值。', answer: '地址', explanation: '地址。' },
      { id: 'q2', type: 'choice', stem: '变量地址是（ ）。', options: ['存储单元编号', '变量名', '变量值', '类型'], answer: 'A', explanation: '地址是单元编号。' },
      { id: 'q3', type: 'judge', stem: '变量名就是变量的地址。', answer: '×', explanation: '名是标识，地址是位置。' },
    ],
    variant: { id: 'v1', type: 'judge', stem: '变量值是存放在存储单元里的数据。', answer: '√', explanation: '值是内容。' },
  },

  {
    kpId: 'k2-08',
    plain: '变量名的命名规则：第一个字符必须是字母或下划线，其后字符必须是字母、数字或下划线。C 语言区分大小写，所以 if 和 IF 是不同的。变量名不能是关键字，长度也不是无限的，应尽量「见名知意」。',
    syntax: {
      template: '首字符：字母或下划线\n其余字符：字母、数字或下划线\n如 sum、_total、Class、day 合法',
      points: [
        '首字符必须是字母或下划线。',
        '其余字符是字母、数字或下划线。',
        '区分大小写（if ≠ IF）。',
        '不能是关键字，见名知意。',
      ],
    },
    example: {
      lines: [
        { code: 'int sum, _total, Class;', note: '合法变量名' },
        { code: '// Zhang-sun、3D64 不合法', note: '连字符、数字开头非法' },
      ],
    },
    compare: [
      { a: '合法 sum/_total', b: '非法 3D64/Zhang-sun', aDesc: '字母/下划线开头', bDesc: '数字或连字符开头' },
    ],
    demo: {
      kind: 'steps',
      title: '变量命名规则',
      initialVars: [{ name: 'sum', value: '合法' }],
      steps: [
        { code: 'sum 合法', vars: [{ name: 'sum', value: '合法' }], note: '字母开头' },
        { code: '3D64 非法', vars: [{ name: '3D64', value: '非法' }], note: '数字开头' },
      ],
    },
    exam: {
      type: '判断题',
      note: '样卷判断第 1 题：大小写区分。',
      stem: '判断：关键字 if 可以写成 IF，二者含义相同。',
      answer: '×（区分大小写）',
    },
    quiz: [
      { id: 'q1', type: 'fill', stem: '变量名第一个字符必须是____或下划线。', answer: '字母', explanation: '字母或下划线。' },
      { id: 'q2', type: 'judge', stem: 'C 语言区分大小写，if 和 IF 不同。', answer: '√', explanation: '区分大小写。' },
      { id: 'q3', type: 'choice', stem: '下列合法变量名是（ ）。', options: ['3D64', 'Zhang-sun', '_total', '$123'], answer: 'C', explanation: '_total 下划线开头合法。' },
    ],
    variant: { id: 'v1', type: 'judge', stem: '变量名 Zhang-sun 是合法的。', answer: '×', explanation: '连字符非法。' },
  },

  {
    kpId: 'k2-09',
    plain: '变量必须「先定义，后使用」。定义变量时指定类型，编译系统据此为变量分配存储单元，并检查运算是否合法。凡未事先定义的，系统不认作变量名。这是 C 语言的重要规则。',
    syntax: {
      template: 'int h, f, x, y;   // 先定义\nh = 16;             // 再使用',
      points: [
        '变量必须先定义后使用。',
        '定义时指定类型，分配存储单元。',
        '编译时检查运算合法性。',
        '未定义的系统不认作变量。',
      ],
    },
    example: {
      lines: [
        { code: 'int h, f, x, y;', note: '先定义整型变量' },
        { code: 'h = 16; f = 40;', note: '再赋值使用' },
        { code: '// 未定义的变量会报错', note: '不能直接使用' },
      ],
    },
    compare: [
      { a: '先定义后使用', b: '不定义就使用', aDesc: '编译通过', bDesc: '编译报错（未定义）' },
    ],
    demo: {
      kind: 'steps',
      title: '先定义后使用',
      initialVars: [{ name: 'h', value: '?' }],
      steps: [
        { code: 'int h; 定义', vars: [{ name: 'h', value: '分配空间' }], note: '定义' },
        { code: 'h = 16; 使用', vars: [{ name: 'h', value: '16' }], note: '使用' },
      ],
    },
    exam: {
      type: '判断题',
      note: '样卷判断第 3 题：先定义后使用。',
      stem: '判断：变量必须先定义或声明，然后才能使用。',
      answer: '√',
    },
    quiz: [
      { id: 'q1', type: 'judge', stem: '变量必须先定义后使用。', answer: '√', explanation: '先定义后使用。' },
      { id: 'q2', type: 'fill', stem: '定义变量时指定____，编译系统据此分配存储单元。', answer: '类型', explanation: '指定类型。' },
      { id: 'q3', type: 'judge', stem: '未定义的变量系统也会认作变量名。', answer: '×', explanation: '未定义不认作变量。' },
    ],
    variant: { id: 'v1', type: 'fill', stem: '定义变量 int h; 时，编译系统为 h 分配____单元。', answer: '存储', explanation: '分配存储单元。' },
  },

  {
    kpId: 'k2-10',
    plain: '整型常量除了十进制，还可以用八进制和十六进制表示：以 0 开头的是八进制（如 0123），以 0x 开头的是十六进制（如 0x53）。注意区分它们与十进制的值：0123 不是 123，而是八进制的 123。',
    syntax: {
      template: '83    十进制\n0123  八进制（0 开头）\n0x53  十六进制（0x 开头）',
      points: [
        '十进制：如 123。',
        '八进制：0 开头，如 0123。',
        '十六进制：0x 开头，如 0x53。',
        '0123 ≠ 123（进制不同）。',
      ],
    },
    example: {
      lines: [
        { code: 'a = 83;', note: '十进制 83' },
        { code: 'a = 0123;', note: '八进制 123（=83 十进制）' },
        { code: 'a = 0x53;', note: '十六进制 53（=83 十进制）' },
      ],
    },
    compare: [
      { a: '八进制 0 开头', b: '十六进制 0x 开头', aDesc: '如 0123', bDesc: '如 0x53' },
    ],
    demo: {
      kind: 'steps',
      title: '整型常量三种进制',
      initialVars: [{ name: '83', value: '?' }],
      steps: [
        { code: '十进制 83', vars: [{ name: '83', value: '83' }], note: '十进制' },
        { code: '八进制 0123 = 83', vars: [{ name: '0123', value: '83' }], note: '0 开头' },
        { code: '十六进制 0x53 = 83', vars: [{ name: '0x53', value: '83' }], note: '0x 开头' },
      ],
    },
    exam: {
      type: '选择题',
      note: '整型常量三种进制是基础识记。',
      stem: '以 0 开头的整型常量是（ ）。',
      answer: '八进制',
    },
    quiz: [
      { id: 'q1', type: 'choice', stem: '以 0 开头的整型常量是（ ）。', options: ['八进制', '十六进制', '十进制', '二进制'], answer: 'A', explanation: '0 开头八进制。' },
      { id: 'q2', type: 'choice', stem: '以 0x 开头的整型常量是（ ）。', options: ['八进制', '十六进制', '十进制', '二进制'], answer: 'B', explanation: '0x 开头十六进制。' },
      { id: 'q3', type: 'fill', stem: '0123 是____进制数。', answer: '八', explanation: '0 开头八进制。' },
    ],
    variant: { id: 'v1', type: 'fill', stem: '0x53 是____进制数。', answer: '十六', explanation: '0x 开头十六进制。' },
  },

  {
    kpId: 'k2-11',
    plain: '实型常量（浮点数）有两种表示形式：十进制小数形式（如 0.123、123.23）和指数形式（如 123e3 或 123E3，表示 123×10³）。指数形式中 e/E 后面跟指数。',
    syntax: {
      template: '十进制小数：0.123、123.23、0.0\n指数形式：123e3 或 123E3',
      points: [
        '实型常量两种形式：小数、指数。',
        '小数形式：0.123、123.23。',
        '指数形式：123e3 = 123×10³。',
        'e 和 E 均可。',
      ],
    },
    example: {
      lines: [
        { code: '0.123;', note: '小数形式' },
        { code: '123e3;', note: '指数形式 = 123000' },
        { code: '123E3;', note: 'E 也可' },
      ],
    },
    compare: [
      { a: '小数形式 0.123', b: '指数形式 123e3', aDesc: '直接写小数点', bDesc: 'e 后跟指数' },
    ],
    demo: {
      kind: 'steps',
      title: '实型常量两种形式',
      initialVars: [{ name: '形式', value: '?' }],
      steps: [
        { code: '0.123 小数', vars: [{ name: '形式', value: '小数' }], note: '小数形式' },
        { code: '123e3 指数', vars: [{ name: '形式', value: '指数' }], note: '指数形式' },
      ],
    },
    exam: {
      type: '选择题',
      note: '实型常量两种形式是基础识记。',
      stem: '123e3 表示的实型常量形式是（ ）。',
      answer: '指数形式',
    },
    quiz: [
      { id: 'q1', type: 'fill', stem: '实型常量有小数形式和____形式两种。', answer: '指数', explanation: '指数形式。' },
      { id: 'q2', type: 'judge', stem: '123e3 等价于 123×10³。', answer: '√', explanation: 'e 后跟指数。' },
      { id: 'q3', type: 'judge', stem: '指数形式中 e 和 E 不能混用。', answer: '×', explanation: 'e/E 均可。' },
    ],
    variant: { id: 'v1', type: 'fill', stem: '123e3 的值是____。', answer: '123000', explanation: '123×10³。' },
  },

  {
    kpId: 'k2-12',
    plain: '实型变量分为三类：单精度（float）、双精度（double）、长双精度（long double）。它们的区别在于精度和占用空间不同：float 精度较低，double 精度较高。一般编程中常用 double 以获得更高精度。',
    syntax: {
      template: 'float：单精度\ndouble：双精度\nlong double：长双精度',
      points: [
        '实型变量三类：float、double、long double。',
        'float 单精度，double 双精度。',
        'double 精度更高。',
        'long double 长双精度。',
      ],
    },
    example: {
      lines: [
        { code: 'float a;', note: '单精度' },
        { code: 'double b;', note: '双精度（常用）' },
        { code: 'long double c;', note: '长双精度' },
      ],
    },
    compare: [
      { a: 'float', b: 'double', aDesc: '单精度，占用少', bDesc: '双精度，精度高' },
    ],
    demo: {
      kind: 'steps',
      title: '实型变量分类',
      initialVars: [{ name: '类型', value: '?' }],
      steps: [
        { code: 'float 单精度', vars: [{ name: '类型', value: 'float' }], note: '单精度' },
        { code: 'double 双精度', vars: [{ name: '类型', value: 'double' }], note: '双精度' },
      ],
    },
    exam: {
      type: '选择题',
      note: '实型变量分类是基础识记。',
      stem: '双精度实型变量的类型名是（ ）。',
      answer: 'double',
    },
    quiz: [
      { id: 'q1', type: 'fill', stem: '实型变量三类是 float、____和 long double。', answer: 'double', explanation: 'double。' },
      { id: 'q2', type: 'choice', stem: '单精度实型变量是（ ）。', options: ['float', 'double', 'long double', 'int'], answer: 'A', explanation: 'float 单精度。' },
      { id: 'q3', type: 'judge', stem: 'double 的精度高于 float。', answer: '√', explanation: 'double 精度更高。' },
    ],
    variant: { id: 'v1', type: 'fill', stem: '长双精度实型变量类型名是____。', answer: 'long double', accepts: ['longdouble'], explanation: 'long double。' },
  },

  {
    kpId: 'k2-13',
    plain: '实型变量由有限的存储单元组成，能提供的有效数字总是有限的，有效位以外的数字会被舍去，从而产生「舍入误差」。所以实数的存储和运算是有误差的，float 约 7 位有效位。',
    syntax: {
      template: 'float a;\na = 1234.1415926;   // 只能保留约 7 位有效位\n// 结果 a = 1234.141602（有误差）',
      points: [
        '实型有效数字有限。',
        '有效位以外数字被舍去。',
        '产生舍入误差。',
        'float 约 7 位有效位。',
      ],
    },
    example: {
      lines: [
        { code: 'float a;', note: '单精度' },
        { code: 'a = 1234.1415926;', note: '赋高精度值' },
        { code: '// 输出 1234.141602', note: '有效位外被舍去' },
      ],
    },
    compare: [
      { a: '精确值 1234.1415926', b: '存储值 1234.141602', aDesc: '理想值', bDesc: '舍入后的值（有误差）' },
    ],
    demo: {
      kind: 'steps',
      title: '舍入误差',
      initialVars: [{ name: 'a', value: '1234.1415926' }],
      steps: [
        { code: 'float 只能存 7 位有效位', vars: [{ name: 'a', value: '1234.1416' }], note: '截断' },
        { code: '其余位被舍去', vars: [{ name: '误差', value: '有' }], note: '产生误差' },
      ],
    },
    exam: {
      type: '选择题',
      note: '舍入误差是实型数据的易错点。',
      stem: 'float 型数据只能保证的有效数字位数约为（ ）。',
      answer: '7 位',
    },
    quiz: [
      { id: 'q1', type: 'judge', stem: '实型数据存在舍入误差。', answer: '√', explanation: '有效位有限。' },
      { id: 'q2', type: 'fill', stem: '实型有效位以外数字会被____。', answer: '舍去', explanation: '舍去。' },
      { id: 'q3', type: 'fill', stem: 'float 约保证____位有效数字。', answer: '7', explanation: '约 7 位。' },
    ],
    variant: { id: 'v1', type: 'judge', stem: '实数在计算机中存储和运算是绝对精确的。', answer: '×', explanation: '有舍入误差。' },
  },

  {
    kpId: 'k2-14',
    plain: '字符常量是用单撇号括起来的一个字符，如 \'A\'、\'a\'、\'5\'。英文字母、键盘上的字符都可以作字符常量。小写字母和大写字母是不同的字符常量。注意单撇号（字符）和双撇号（字符串）不同。',
    syntax: {
      template: '\'A\'、\'a\'、\'5\'   // 字符常量（单撇号）\n\'a\' 和 \'A\' 不同',
      points: [
        '字符常量用单撇号括起来。',
        '如 A、a、5 都可作字符常量。',
        '大小写字母是不同的字符常量。',
        '单撇号(字符) ≠ 双撇号(字符串)。',
      ],
    },
    example: {
      lines: [
        { code: "char c = 'A';", note: '字符常量 A' },
        { code: "char c = 'a';", note: '小写 a（不同）' },
      ],
    },
    compare: [
      { a: "'a' 字符常量", b: '"a" 字符串常量', aDesc: '单撇号，一个字符', bDesc: '双撇号，含 \\0' },
    ],
    demo: {
      kind: 'steps',
      title: '字符常量',
      initialVars: [{ name: 'c', value: '?' }],
      steps: [
        { code: "char c = 'A';", vars: [{ name: 'c', value: 'A' }], note: '字符 A' },
        { code: "'a' 与 'A' 不同", vars: [{ name: '大小写', value: '不同' }], note: '区分大小写' },
      ],
    },
    exam: {
      type: '选择题',
      note: '字符常量（单撇号）是基础。',
      stem: '字符常量用（ ）括起来。',
      answer: '单撇号',
    },
    quiz: [
      { id: 'q1', type: 'fill', stem: '字符常量用____撇号括起来。', answer: '单', explanation: '单撇号。' },
      { id: 'q2', type: 'judge', stem: "'a' 和 'A' 是相同的字符常量。", answer: '×', explanation: '大小写不同。' },
      { id: 'q3', type: 'choice', stem: "下列属于字符常量的是（ ）。", options: ["'A'", '"A"', 'A', '65'], answer: 'A', explanation: "单撇号 'A' 是字符常量。" },
    ],
    variant: { id: 'v1', type: 'fill', stem: "字符 '5' 是____常量（字符/整数）。", answer: '字符', explanation: '单撇号括起来是字符常量。' },
  },

  {
    kpId: 'k2-15',
    plain: '转义字符以反斜杠 \\ 开头，用来表示一些无法直接输入或有特殊含义的字符。常见的有：\\n 换行、\\t 跳到下一输出区、\\0 字符串结束标志、\\\\ 反斜杠、\\\' 单撇号、\\ddd 八进制字符、\\xhh 十六进制字符等。',
    syntax: {
      template: '\\n 换行   \\t 制表   \\0 结束标志\n\\\\ 反斜杠  \\\' 单撇号  \\ddd 八进制',
      points: [
        '转义字符以 \\ 开头。',
        '\\ 后只能有一个字符（或代表字符的进制数）。',
        '\\n 换行、\\t 制表、\\0 结束标志。',
        '\\\\、\\\' 表示反斜杠、单撇号本身。',
      ],
    },
    example: {
      lines: [
        { code: 'printf("a\\nb");', note: 'a 换行 b' },
        { code: 'printf("a\\tb");', note: 'a 制表 b' },
        { code: 'char c = \'\\\\\';', note: '反斜杠字符' },
      ],
    },
    compare: [
      { a: '\\n 换行', b: '\\t 制表', aDesc: '换到下一行', bDesc: '跳到下一个输出区' },
    ],
    demo: {
      kind: 'steps',
      title: '常见转义字符',
      initialVars: [{ name: '转义', value: '?' }],
      steps: [
        { code: '\\n 换行', vars: [{ name: '转义', value: '\\n' }], note: '换行' },
        { code: '\\0 结束标志', vars: [{ name: '转义', value: '\\0' }], note: '结束标志' },
      ],
    },
    exam: {
      type: '选择题',
      note: '转义字符是字符串处理的基础。',
      stem: '表示换行的转义字符是（ ）。',
      answer: '\\n',
    },
    quiz: [
      { id: 'q1', type: 'choice', stem: '表示换行的转义字符是（ ）。', options: ['\\n', '\\t', '\\0', '\\\\'], answer: 'A', explanation: '\\n 换行。' },
      { id: 'q2', type: 'fill', stem: '字符串结束标志的转义字符是____。', answer: '\\0', explanation: '\\0 结束标志。' },
      { id: 'q3', type: 'judge', stem: '转义字符以反斜杠 \\ 开头。', answer: '√', explanation: '\\ 开头。' },
    ],
    variant: { id: 'v1', type: 'fill', stem: '表示反斜杠字符本身的转义字符是____。', answer: '\\\\', explanation: '\\\\ 表示反斜杠。' },
  },
]
