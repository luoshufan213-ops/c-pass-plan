import type { LearningContent } from '../../domain/learning'

// 第6章 利用数组处理批量数据 · 学习内容（k6-01 ~ k6-11）
export const ch6a: LearningContent[] = [
  {
    kpId: 'k6-01',
    plain: '数组是一组「有序」数据的集合，用一个数组名加下标就能唯一确定其中某个元素。下标从 0 开始，所以 int a[10] 定义的是 a[0] 到 a[9] 这 10 个元素，没有 a[10]。数组适合存放成批的同类数据，比如 100 个学生的成绩。',
    syntax: {
      template: '类型符 数组名[常量表达式];\n// 例：\nint a[10];   // a[0] ~ a[9]，共 10 个元素',
      points: [
        '数组是一组有序数据的集合，下标代表数据在数组中的序号。',
        '用「数组名 + 下标」唯一确定一个元素。',
        '下标从 0 开始：int a[10] 的元素是 a[0]~a[9]。',
        '数组中每个元素都属于同一个数据类型。',
      ],
    },
    example: {
      lines: [
        { code: 'int a[10];', note: '定义含 10 个 int 的数组' },
        { code: 'for (i = 0; i <= 9; i++)', note: '下标从 0 到 9' },
        { code: '    a[i] = i;', note: '给 a[0]~a[9] 依次赋值 0~9' },
        { code: 'printf("%d", a[1]);', note: 'a[1] 是第 2 个元素，值为 1' },
      ],
    },
    compare: [
      { a: '数组 a[10]', b: '10 个独立变量', aDesc: '一个名字 + 下标访问成批数据', bDesc: '需要 s1,s2,...s10 十个变量名' },
    ],
    demo: {
      kind: 'steps',
      title: '下标从 0 开始',
      initialVars: [{ name: 'a[0]', value: '2' }, { name: 'a[1]', value: '4' }, { name: 'a[2]', value: '6' }],
      steps: [
        { code: '访问 a[0]', vars: [{ name: 'a[0]', value: '2', highlight: true }, { name: 'a[1]', value: '4' }, { name: 'a[2]', value: '6' }], note: 'a[0] 是第 1 个元素，值为 2' },
        { code: '访问 a[1]', vars: [{ name: 'a[0]', value: '2' }, { name: 'a[1]', value: '4', highlight: true }, { name: 'a[2]', value: '6' }], note: 'a[1] 是第 2 个元素，值为 4' },
        { code: '访问 a[2]', vars: [{ name: 'a[0]', value: '2' }, { name: 'a[1]', value: '4' }, { name: 'a[2]', value: '6', highlight: true }], note: 'a[2] 是第 3 个元素，值为 6' },
      ],
    },
    exam: {
      type: '选择题',
      note: '「下标从 0 开始」是选择题与阅读题的高频考点。',
      stem: '若有 int a[] = {2, 4, 6};，则 a[1] 的值是（ ）。',
      answer: '4',
    },
    quiz: [
      { id: 'q1', type: 'choice', stem: 'int a[10] 中合法的元素是（ ）。', options: ['a[10]', 'a[0]', 'a[-1]', 'a[100]'], answer: 'B', explanation: '下标范围 0~9，a[0] 合法。', misconception: '下标从 0 到 9，共 10 个，a[10] 越界。' },
      { id: 'q2', type: 'fill', stem: 'int a[5] 的下标范围是 0 到____。', answer: '4', explanation: '5 个元素，下标 0~4。' },
      { id: 'q3', type: 'choice', stem: 'int a[]={10,20,30}; 则 a[2] 的值是（ ）。', options: ['10', '20', '30', '越界'], answer: 'C', explanation: 'a[0]=10, a[1]=20, a[2]=30。' },
    ],
    variant: { id: 'v1', type: 'fill', stem: 'int a[]={5,8,2}; 则 a[0] 的值是____。', answer: '5', explanation: 'a[0] 是第一个元素，值为 5。' },
  },

  {
    kpId: 'k6-02',
    plain: '定义数组时，方括号里写的是数组长度（元素个数），它必须是「常量表达式」，因为编译时要据此分配固定大小的内存。像 int a[n] 这样用变量当长度，在 C99 标准之前是不支持的（部分新编译器才允许「变长数组」）。',
    syntax: {
      template: '类型符 数组名[常量表达式];\nint a[10];        // 正确：10 是常量\nint a[n];        // C99 前不支持：n 是变量',
      points: [
        '数组长度必须是常量表达式，编译时确定。',
        'int n; scanf("%d",&n); int a[n]; 在 C99 前不支持。',
        '数组名的命名规则与变量名相同。',
        '下标从 0 开始。',
      ],
    },
    example: {
      lines: [
        { code: 'int a[10];', note: '长度 10 是常量，正确' },
        { code: 'int n;', note: 'n 是变量' },
        { code: 'scanf("%d", &n);', note: '运行时才输入 n' },
        { code: '// int a[n];', note: 'C99 前不支持变长数组，会报错' },
      ],
    },
    compare: [
      { a: '常量表达式长度 int a[10]', b: '变量长度 int a[n]', aDesc: '编译时确定大小，标准支持', bDesc: 'C99 前不支持（变长数组）' },
    ],
    demo: {
      kind: 'steps',
      title: '数组长度为何要常量',
      initialVars: [{ name: '数组长度', value: '10（常量）' }],
      steps: [
        { code: 'int a[10]; 编译通过', vars: [{ name: '数组长度', value: '10' }], note: '编译时就能确定分配多大内存' },
        { code: 'int a[n]; 编译报错', vars: [{ name: '数组长度', value: 'n（未知）' }], note: 'n 是运行时才有的值，C99 前无法确定' },
      ],
    },
    exam: {
      type: '选择题 / 判断题',
      note: '常考「数组长度必须是常量表达式」。',
      stem: '判断：int n=5; int a[n]; 是合法的数组定义。',
      answer: '×（C99 前数组长度须为常量表达式）',
    },
    quiz: [
      { id: 'q1', type: 'judge', stem: '定义数组时，长度必须是常量表达式。', answer: '√', explanation: '编译时需确定数组大小。' },
      { id: 'q2', type: 'choice', stem: '下列哪个是合法的数组定义？', options: ['int n=5; int a[n];', 'int a[10];', 'int a[];', 'int a[3.5];'], answer: 'B', explanation: 'a[10] 用常量 10，合法。', misconception: '长度须为整型常量，a[] 未指定长度且无初值也非法。' },
      { id: 'q3', type: 'judge', stem: '数组名的命名规则与变量名相同。', answer: '√', explanation: '数组名遵循标识符规则。' },
    ],
    variant: { id: 'v1', type: 'fill', stem: '定义数组 int a[____]; 表示 20 个元素（填长度）。', answer: '20', explanation: '长度 20。' },
  },

  {
    kpId: 'k6-03',
    plain: '数组可以在定义时直接赋初值，这叫「初始化」。可以给全部元素赋初值，也可以只给一部分（没给初值的元素自动补 0）；甚至可以不写长度，让编译器按初值个数自动确定长度。',
    syntax: {
      template: 'int a[10] = {0,1,2,3,4,5,6,7,8,9};  // 全部赋初值\nint a[10] = {0,1,2,3,4};              // 部分赋初值，其余补 0\nint a[] = {1,2,3,4,5};                  // 省略长度，自动定为 5',
      points: [
        '全部赋初值：{} 内列出所有元素。',
        '部分赋初值：未列出的元素自动初始化为 0。',
        '省略长度：int a[]={...} 按初值个数定长度。',
        '例：int a[5]={1,2}; 则 a[2]=a[3]=a[4]=0。',
      ],
    },
    example: {
      lines: [
        { code: 'int a[5] = {1, 2};', note: '只给了前两个元素初值' },
        { code: '// a[0]=1, a[1]=2', note: '前两个为 1 和 2' },
        { code: '// a[2]=a[3]=a[4]=0', note: '未列出的自动补 0' },
      ],
    },
    compare: [
      { a: '部分初始化 {1,2}', b: '全部初始化 {1,2,3,4,5}', aDesc: '未列出元素自动补 0', bDesc: '每个元素都显式指定' },
    ],
    demo: {
      kind: 'steps',
      title: '部分初始化自动补 0',
      initialVars: [{ name: 'a[0]', value: '?' }, { name: 'a[1]', value: '?' }, { name: 'a[4]', value: '?' }],
      steps: [
        { code: 'int a[5] = {1, 2};', vars: [{ name: 'a[0]', value: '1', highlight: true }, { name: 'a[1]', value: '2', highlight: true }], note: '前两个元素为 1、2' },
        { code: '其余元素自动补 0', vars: [{ name: 'a[2]', value: '0', highlight: true }, { name: 'a[3]', value: '0', highlight: true }, { name: 'a[4]', value: '0', highlight: true }], note: 'a[2]~a[4] 都为 0' },
      ],
    },
    exam: {
      type: '判断题',
      note: '「未列出元素自动补 0」是判断题原题。',
      stem: '判断：定义 int a[5] = {1, 2}; 后，a[4] 的值为 0。',
      answer: '√',
    },
    quiz: [
      { id: 'q1', type: 'judge', stem: '定义 int a[5]={1,2}; 后 a[4] 的值为 0。', answer: '√', explanation: '未列出元素自动补 0。' },
      { id: 'q2', type: 'choice', stem: 'int a[]={1,2,3}; 数组 a 的长度是（ ）。', options: ['2', '3', '不确定', '编译错误'], answer: 'B', explanation: '省略长度时按初值个数定为 3。' },
      { id: 'q3', type: 'fill', stem: 'int a[4]={5}; 则 a[3] 的值是____。', answer: '0', explanation: '只给了 a[0]=5，其余补 0。' },
    ],
    variant: { id: 'v1', type: 'fill', stem: 'int a[3]={7}; 则 a[1] 的值是____。', answer: '0', explanation: '未列出元素补 0。' },
  },

  {
    kpId: 'k6-04',
    plain: '起泡排序（冒泡排序）是一种简单的升序排序：相邻两两比较，如果前面的比后面的大就交换，每一轮把当前最大的数「沉」到末尾（大数沉淀，小数起泡）。共进行 n-1 轮，每轮比较的次数逐轮递减。',
    syntax: {
      template: 'for (j = 0; j < n-1; j++)            // 外层：n-1 轮\n    for (i = 0; i < n-1-j; i++)    // 内层：每轮比较 n-1-j 次\n        if (a[i] > a[i+1]) {       // 相邻比较\n            t = a[i]; a[i] = a[i+1]; a[i+1] = t;\n        }',
      points: [
        '相邻元素两两比较，前大后小则交换。',
        '每轮把最大元素「沉淀」到末尾。',
        '共 n-1 轮，第 j 轮比较 n-1-j 次。',
        '升序用 a[i]>a[i+1] 交换；降序改为 a[i]<a[i+1]。',
      ],
    },
    example: {
      lines: [
        { code: 'for (j = 0; j < 9; j++)', note: '10 个数共排 9 轮' },
        { code: '    for (i = 0; i < 9-j; i++)', note: '第 j 轮比较 9-j 次' },
        { code: '        if (a[i] > a[i+1])', note: '前大后小就交换' },
        { code: '        { t=a[i]; a[i]=a[i+1]; a[i+1]=t; }', note: '借助 t 交换相邻元素' },
      ],
    },
    compare: [
      { a: '起泡排序', b: '选择排序', aDesc: '相邻比较交换，每轮沉最大', bDesc: '每轮找最小下标，与 a[i] 交换' },
    ],
    demo: {
      kind: 'steps',
      title: '起泡排序第一轮（9 8 5）',
      initialVars: [{ name: 'a[0]', value: '9' }, { name: 'a[1]', value: '8' }, { name: 'a[2]', value: '5' }],
      steps: [
        { code: '比较 a[0],a[1]：9>8 交换', vars: [{ name: 'a[0]', value: '8', highlight: true }, { name: 'a[1]', value: '9', highlight: true }, { name: 'a[2]', value: '5' }], note: '9 与 8 交换' },
        { code: '比较 a[1],a[2]：9>5 交换', vars: [{ name: 'a[0]', value: '8' }, { name: 'a[1]', value: '5', highlight: true }, { name: 'a[2]', value: '9', highlight: true }], note: '9 沉到末尾' },
        { code: '第一轮结束，9 沉底', vars: [{ name: 'a[0]', value: '8' }, { name: 'a[1]', value: '5' }, { name: 'a[2]', value: '9' }], note: '最大的 9 已就位' },
      ],
    },
    exam: {
      type: '补全程序题 / 阅读程序',
      note: '排序是数组的经典算法，常考内层循环边界与交换三句。',
      stem: '用起泡法对 10 个数升序排序，内层 for 条件应为（ ）。',
      answer: 'i < 9-j（相邻比较 a[i] 与 a[i+1]）',
    },
    quiz: [
      { id: 'q1', type: 'fill', stem: '起泡排序每一轮把当前____（最大/最小）元素沉到末尾。', answer: '最大', explanation: '升序时大数沉淀。' },
      { id: 'q2', type: 'choice', stem: '起泡排序升序时，交换条件是（ ）。', options: ['a[i] > a[i+1]', 'a[i] < a[i+1]', 'a[i] == a[i+1]', 'a[i] != a[i+1]'], answer: 'A', explanation: '前大后小才交换，升序。' },
      { id: 'q3', type: 'fill', stem: '10 个元素起泡排序共需____轮。', answer: '9', explanation: 'n-1=9 轮。' },
    ],
    variant: { id: 'v1', type: 'fill', stem: '5 个元素起泡排序共需____轮。', answer: '4', explanation: 'n-1=4 轮。' },
  },

  {
    kpId: 'k6-05',
    plain: '选择排序每轮在未排序的部分里「找出最小元素的下标 k」，然后把 a[k] 与当前第一个位置 a[i] 交换。与起泡排序不同，它每轮只交换一次。理解的关键是：内层循环负责找最小下标，外层循环负责确定交换位置。',
    syntax: {
      template: 'for (i = 0; i < n-1; i++) {\n    k = i;                       // 先假设 a[i] 最小\n    for (j = i+1; j < n; j++)\n        if (a[j] < a[k]) k = j;  // 找更小的下标\n    t = a[i]; a[i] = a[k]; a[k] = t;  // 交换\n}',
      points: [
        '每轮在 a[i]~a[n-1] 中找最小元素的下标 k。',
        '判断条件 a[j] < a[k]：找到更小的就更新 k。',
        '找到后把 a[k] 与 a[i] 交换。',
        '共 n-1 轮；降序时把 < 改成 >。',
      ],
    },
    example: {
      lines: [
        { code: 'for (i = 0; i < 4; i++)', note: '5 个数排 4 轮' },
        { code: '    k = i;', note: '先假设当前位置最小' },
        { code: '    for (j = i+1; j < 5; j++)', note: '从 i+1 开始找' },
        { code: '        if (a[j] < a[k]) k = j;', note: '找到更小就记下它的下标' },
        { code: '    t=a[i]; a[i]=a[k]; a[k]=t;', note: '最小元素与 a[i] 交换' },
      ],
    },
    compare: [
      { a: '选择排序', b: '起泡排序', aDesc: '找最小下标，每轮交换一次', bDesc: '相邻比较，可能每轮交换多次' },
    ],
    demo: {
      kind: 'steps',
      title: '选择排序第一轮（9 3 7）',
      initialVars: [{ name: 'a[0]', value: '9' }, { name: 'a[1]', value: '3' }, { name: 'a[2]', value: '7' }, { name: 'k', value: '0' }],
      steps: [
        { code: 'k=0，假设 a[0]=9 最小', vars: [{ name: 'a[0]', value: '9' }, { name: 'a[1]', value: '3' }, { name: 'a[2]', value: '7' }, { name: 'k', value: '0' }], note: '初始假设' },
        { code: 'a[1]=3 < a[k]=9，k=1', vars: [{ name: 'a[0]', value: '9' }, { name: 'a[1]', value: '3', highlight: true }, { name: 'a[2]', value: '7' }, { name: 'k', value: '1', highlight: true }], note: '找到更小元素，更新 k' },
        { code: '交换 a[0] 与 a[k]', vars: [{ name: 'a[0]', value: '3', highlight: true }, { name: 'a[1]', value: '9', highlight: true }, { name: 'a[2]', value: '7' }, { name: 'k', value: '1' }], note: '最小元素 3 放到 a[0]' },
      ],
    },
    exam: {
      type: '补全程序题',
      note: '样卷补全第 2 题正是选择排序，考「找最小下标 + 交换」。',
      stem: '选择排序内层判断条件是 a[j] 【1】 a[k]，交换对象是 a[i] 与 a[【2】]。',
      answer: '【1】< 【2】k',
    },
    quiz: [
      { id: 'q1', type: 'choice', stem: '选择排序升序时，内层判断条件是（ ）。', options: ['a[j] < a[k]', 'a[j] > a[k]', 'a[j] == a[k]', 'a[i] > a[k]'], answer: 'A', explanation: '找到更小元素更新 k。', misconception: '升序找更小的：a[j]<a[k]；降序才用 >。' },
      { id: 'q2', type: 'fill', stem: '选择排序每轮在未排序部分找____（最大/最小）元素下标。', answer: '最小', explanation: '升序时找最小。' },
      { id: 'q3', type: 'fill', stem: '5 个元素选择排序共需____轮。', answer: '4', explanation: 'n-1=4 轮。' },
    ],
    variant: { id: 'v1', type: 'fill', stem: '选择排序降序时，内层判断条件应为 a[j] ____ a[k]。', answer: '>', explanation: '降序找更大的元素。' },
  },

  {
    kpId: 'k6-06',
    plain: '二维数组可以理解为「数组的数组」：float a[3][4] 表示 3 行 4 列，共 12 个元素。虽然看起来是二维的表格，但在内存中它其实是「按行连续存储」的——先存第 0 行的 4 个元素，再存第 1 行，以此类推。',
    syntax: {
      template: '类型符 数组名[常量表达式][常量表达式];\nfloat a[3][4];    // 3 行 4 列\nfloat b[5][10];   // 5 行 10 列',
      points: [
        '二维数组定义：数组名[行数][列数]。',
        'float a[3][4] 是 3×4，共 12 个元素。',
        '元素表示：a[i][j]，i 是行号，j 是列号。',
        '内存中按行存储（先存第 0 行，再第 1 行…）。',
      ],
    },
    example: {
      lines: [
        { code: 'float a[3][4];', note: '定义 3 行 4 列数组' },
        { code: 'a[0][0] a[0][1] a[0][2] a[0][3]', note: '第 0 行 4 个元素' },
        { code: 'a[1][0] a[1][1] a[1][2] a[1][3]', note: '第 1 行 4 个元素' },
        { code: 'a[2][0] a[2][1] a[2][2] a[2][3]', note: '第 2 行 4 个元素' },
      ],
    },
    compare: [
      { a: '一维数组 a[n]', b: '二维数组 a[m][n]', aDesc: '一行元素，一个下标', bDesc: 'm 行 n 列，两个下标' },
    ],
    demo: {
      kind: 'steps',
      title: '按行存储的顺序',
      initialVars: [{ name: 'a[0][0..3]', value: '第0行' }],
      steps: [
        { code: '先存 a[0][0]~a[0][3]', vars: [{ name: '当前行', value: '第0行' }], note: '第 0 行连续存放' },
        { code: '再存 a[1][0]~a[1][3]', vars: [{ name: '当前行', value: '第1行' }], note: '第 1 行接着存放' },
        { code: '最后存 a[2][0]~a[2][3]', vars: [{ name: '当前行', value: '第2行' }], note: '第 2 行最后存放' },
      ],
    },
    exam: {
      type: '判断题',
      note: '二维数组的定义与按行存储是基础概念考点。',
      stem: 'float a[3][4] 定义的是 3 行 4 列的数组。',
      answer: '√',
    },
    quiz: [
      { id: 'q1', type: 'fill', stem: 'float a[3][4] 中共有____个元素。', answer: '12', explanation: '3×4=12。' },
      { id: 'q2', type: 'choice', stem: 'a[i][j] 中 i 表示（ ）。', options: ['行号', '列号', '元素值', '数组名'], answer: 'A', explanation: 'i 是行号，j 是列号。' },
      { id: 'q3', type: 'judge', stem: '二维数组在内存中按列存储。', answer: '×', explanation: '二维数组按行存储。', misconception: '逻辑上是二维，内存中按行连续存放。' },
    ],
    variant: { id: 'v1', type: 'fill', stem: 'int a[2][3] 中共有____个元素。', answer: '6', explanation: '2×3=6。' },
  },

  {
    kpId: 'k6-07',
    plain: '二维数组初始化可以分行写（每行一对花括号），也可以整体顺序写；可以只给部分元素赋初值（其余补 0）；还可以省略第一维的长度（第二维不能省略）。注意：第一维能省，第二维不能省。',
    syntax: {
      template: 'int a[3][4] = {{1,2,3,4},{5,6,7,8},{9,10,11,12}};  // 分行\nint a[3][4] = {1,2,3,4,5,6,7,8,9,10,11,12};          // 整体\nint a[][4]  = {1,2,3,4,5,6,7,8};                     // 省略第一维',
      points: [
        '分行赋初值：每行一对 {}。',
        '整体赋初值：按行顺序依次赋值。',
        '部分赋初值：未列出的元素补 0。',
        '第一维可省略，第二维不能省略。',
      ],
    },
    example: {
      lines: [
        { code: 'int a[3][4] = {{1},{5},{9}};', note: '每行只给第一个元素' },
        { code: '// 等价于 {{1,0,0,0},{5,0,0,0},{9,0,0,0}}', note: '其余自动补 0' },
        { code: 'int a[][4] = {1,2,3,4,5,6,7,8};', note: '省略第一维，按每行 4 个自动分行' },
      ],
    },
    compare: [
      { a: '可省略：第一维', b: '不可省略：第二维', aDesc: 'int a[][4] 合法，编译器按第二维推算行数', bDesc: 'int a[3][] 非法，无法确定每行多少列' },
    ],
    demo: {
      kind: 'steps',
      title: '省略第一维的推算',
      initialVars: [{ name: '第二维', value: '4' }],
      steps: [
        { code: 'int a[][4] = {1,2,3,4,5,6,7,8};', vars: [{ name: '第二维', value: '4' }], note: '每行 4 个' },
        { code: '共 8 个数 → 8÷4 = 2 行', vars: [{ name: '行数', value: '2' }], note: '编译器自动推算为 2 行 4 列' },
      ],
    },
    exam: {
      type: '判断题',
      note: '「第一维可省、第二维不能省」是判断题原题。',
      stem: '判断：二维数组初始化时可以省略所有维的长度。',
      answer: '×（第二维不能省略）',
    },
    quiz: [
      { id: 'q1', type: 'judge', stem: '二维数组初始化时可以省略第一维的长度。', answer: '√', explanation: '第一维可由第二维和初值推算。' },
      { id: 'q2', type: 'judge', stem: '二维数组初始化时可以省略第二维的长度。', answer: '×', explanation: '第二维不能省略。' },
      { id: 'q3', type: 'fill', stem: 'int a[][3]={1,2,3,4,5,6}; 数组 a 是____行 3 列。', answer: '2', explanation: '6÷3=2 行。' },
    ],
    variant: { id: 'v1', type: 'fill', stem: 'int a[][2]={1,2,3,4}; 数组 a 是____行 2 列。', answer: '2', explanation: '4÷2=2 行。' },
  },

  {
    kpId: 'k6-08',
    plain: '矩阵转置就是把矩阵的行和列互换：第 i 行第 j 列的元素，变成第 j 行第 i 列。用代码实现就是 b[j][i] = a[i][j]——把 a 的行列下标交换后赋给 b。用双层循环，外层控制行，内层控制列。',
    syntax: {
      template: 'for (i = 0; i < 2; i++)          // 外层：行\n    for (j = 0; j < 3; j++)    // 内层：列\n        b[j][i] = a[i][j];     // 行列互换',
      points: [
        '转置：a 的第 i 行 j 列元素 → b 的第 j 行 i 列。',
        '核心语句 b[j][i] = a[i][j]。',
        '外层循环控制行，内层循环控制列。',
        '若 a 是 2×3，则转置后 b 是 3×2。',
      ],
    },
    example: {
      lines: [
        { code: 'int a[2][3] = {{1,2,3},{4,5,6}};', note: '2 行 3 列原矩阵' },
        { code: 'int b[3][2], i, j;', note: '转置后 3 行 2 列' },
        { code: 'for (i=0;i<2;i++)', note: '外层控制 a 的行' },
        { code: '    for (j=0;j<3;j++)', note: '内层控制 a 的列' },
        { code: '        b[j][i] = a[i][j];', note: '行列互换赋给 b' },
      ],
    },
    compare: [
      { a: '原矩阵 a[i][j]', b: '转置后 b[j][i]', aDesc: '第 i 行第 j 列', bDesc: '第 j 行第 i 列（行列互换）' },
    ],
    demo: {
      kind: 'steps',
      title: '矩阵转置演示',
      initialVars: [{ name: 'a', value: '1 2 3 / 4 5 6' }, { name: 'b', value: '空' }],
      steps: [
        { code: 'b[0][0] = a[0][0] = 1', vars: [{ name: 'b[0][0]', value: '1' }], note: '第 0 行第 0 列' },
        { code: 'b[1][0] = a[0][1] = 2', vars: [{ name: 'b[1][0]', value: '2' }], note: '行列互换' },
        { code: 'b[2][0] = a[0][2] = 3', vars: [{ name: 'b[2][0]', value: '3' }], note: 'a 的第 0 行变成 b 的第 0 列' },
        { code: 'b = 1 4 / 2 5 / 3 6', vars: [{ name: 'b', value: '1 4 / 2 5 / 3 6' }], note: '转置完成' },
      ],
    },
    exam: {
      type: '阅读程序写结果 / 补全程序',
      note: '矩阵转置是二维数组的经典应用，考行列互换。',
      stem: '转置的核心赋值语句是（ ）。',
      answer: 'b[j][i] = a[i][j]',
    },
    quiz: [
      { id: 'q1', type: 'fill', stem: '转置的核心语句是 b[____][____] = a[i][j]。', answer: 'j|i', explanation: '行列互换。' },
      { id: 'q2', type: 'choice', stem: '2×3 矩阵转置后是（ ）。', options: ['3×2', '2×3', '3×3', '2×2'], answer: 'A', explanation: '行变列、列变行，2×3 → 3×2。' },
      { id: 'q3', type: 'judge', stem: '转置时外层循环控制列、内层循环控制行。', answer: '×', explanation: '外层控制行、内层控制列。' },
    ],
    variant: { id: 'v1', type: 'fill', stem: '3×2 矩阵转置后是____×____。', answer: '2|3', explanation: '3 行 2 列转置为 2 行 3 列。' },
  },

  {
    kpId: 'k6-09',
    plain: '「打擂台」求最大值的思路：先让 max 等于第一个元素，然后逐个把其余元素与 max 比较，只要遇到更大的就取代 max。全部比完后，max 就是最大值。这是求最大/最小值的通用套路。',
    syntax: {
      template: 'max = a[0];              // 先假设第一个最大\nfor (i = 1; i < n; i++)\n    if (a[i] > max)      // 遇到更大的就取代\n        max = a[i];',
      points: [
        '打擂台：先设 max=a[0]，再逐个比较。',
        '若 a[i] > max，就把 max 更新为 a[i]。',
        '求最小值则用 a[i] < min。',
        '循环从 i=1 开始（第 0 个已假设）。',
      ],
    },
    example: {
      lines: [
        { code: 'int a[5] = {3, 9, 1, 7, 5};', note: '待找数组' },
        { code: 'int max = a[0];', note: '先假设 a[0]=3 最大' },
        { code: 'for (i = 1; i < 5; i++)', note: '从第 2 个开始比' },
        { code: '    if (a[i] > max) max = a[i];', note: '更大的就取代 max' },
        { code: 'printf("%d", max);', note: '输出最大值 9' },
      ],
    },
    compare: [
      { a: '打擂台求最大', b: '逐个 if 比较', aDesc: '用一个 max 变量滚动比较，代码简洁', bDesc: '条件写死，元素多时不可维护' },
    ],
    demo: {
      kind: 'steps',
      title: '打擂台求最大值',
      initialVars: [{ name: 'max', value: '3' }, { name: '当前', value: 'a[0]=3' }],
      steps: [
        { code: 'max = a[0] = 3', vars: [{ name: 'max', value: '3' }], note: '假设第一个最大' },
        { code: 'a[1]=9 > 3，max=9', vars: [{ name: 'max', value: '9', highlight: true }], note: '9 更大，取代 max' },
        { code: 'a[2]=1 < 9，不变', vars: [{ name: 'max', value: '9' }], note: '1 不更新' },
        { code: 'a[3]=7,a[4]=5 都不大于 9', vars: [{ name: 'max', value: '9' }], note: '最终 max=9' },
      ],
    },
    exam: {
      type: '补全程序题 / 阅读程序',
      note: '打擂台求最值是数组高频算法，常结合结构体、二维数组。',
      stem: '求数组最大值的核心判断是（ ）。',
      answer: 'if (a[i] > max) max = a[i];',
    },
    quiz: [
      { id: 'q1', type: 'fill', stem: '打擂台求最大值时，max 的初值应设为____。', answer: 'a[0]', accepts: ['第一个元素', '数组第一个元素', '第一个数组元素', '第一个数', '首元素'], explanation: '先假设第一个元素最大，即 max = a[0]。' },
      { id: 'q2', type: 'choice', stem: '求最小值时，判断条件应为（ ）。', options: ['a[i] < min', 'a[i] > min', 'a[i] == min', 'a[i] != min'], answer: 'A', explanation: '求最小用 <。' },
      { id: 'q3', type: 'fill', stem: '打擂台循环应从 i=____ 开始（0 或 1）。', answer: '1', explanation: 'a[0] 已假设，从 i=1 开始。' },
    ],
    variant: { id: 'v1', type: 'fill', stem: 'int a[]={2,8,4}; 打擂台求最大，最终 max=____。', answer: '8', explanation: '最大值是 8。' },
  },

  {
    kpId: 'k6-10',
    plain: '二维数组的主对角线就是「行号等于列号」的那些元素，即 a[0][0]、a[1][1]、a[2][2]……它们的共同特点是下标 i 和 j 相等。所以求主对角线和只需一个循环：sum += a[i][i]。',
    syntax: {
      template: 'int sum = 0;\nfor (i = 0; i < 3; i++)\n    sum += a[i][i];   // 主对角线元素',
      points: [
        '主对角线元素：行号 == 列号，即 a[i][i]。',
        '用单层循环即可遍历主对角线。',
        '副对角线元素是 a[i][n-1-i]。',
        '样卷求 1+5+9（3×3 主对角线）。',
      ],
    },
    example: {
      lines: [
        { code: 'int a[3][3] = {{1,2,3},{4,5,6},{7,8,9}};', note: '3×3 矩阵' },
        { code: 'int i, sum = 0;', note: '累加器' },
        { code: 'for (i = 0; i < 3; i++)', note: '单层循环' },
        { code: '    sum += a[i][i];', note: '累加主对角线 1+5+9' },
        { code: 'printf("%d\\n", sum);', note: '输出 15' },
      ],
    },
    compare: [
      { a: '主对角线 a[i][i]', b: '副对角线 a[i][n-1-i]', aDesc: '行号 = 列号', bDesc: '行号 + 列号 = n-1' },
    ],
    demo: {
      kind: 'steps',
      title: '主对角线元素',
      initialVars: [{ name: 'sum', value: '0' }],
      steps: [
        { code: 'sum += a[0][0] (1)', vars: [{ name: 'sum', value: '1', highlight: true }], note: '加 a[0][0]' },
        { code: 'sum += a[1][1] (5)', vars: [{ name: 'sum', value: '6', highlight: true }], note: '加 a[1][1]' },
        { code: 'sum += a[2][2] (9)', vars: [{ name: 'sum', value: '15', highlight: true }], note: '加 a[2][2]' },
      ],
    },
    exam: {
      type: '阅读程序写结果',
      note: '样卷阅读第 5 题正是求主对角线和。',
      stem: '3×3 矩阵 {{1,2,3},{4,5,6},{7,8,9}} 主对角线和为？',
      answer: '15（1+5+9）',
    },
    quiz: [
      { id: 'q1', type: 'fill', stem: '主对角线元素的下标特征是 a[i][____]。', answer: 'i', explanation: '行号=列号。' },
      { id: 'q2', type: 'choice', stem: '求主对角线和，累加的是（ ）。', options: ['a[i][i]', 'a[i][n-1-i]', 'a[0][i]', 'a[i][0]'], answer: 'A', explanation: '主对角线是 a[i][i]。' },
      { id: 'q3', type: 'fill', stem: '2×2 矩阵 {{1,2},{3,4}} 主对角线和是____。', answer: '5', explanation: 'a[0][0]+a[1][1]=1+4=5。' },
    ],
    variant: { id: 'v1', type: 'fill', stem: '副对角线元素是 a[i][____]。', answer: 'n-1-i', explanation: '副对角线行号+列号=n-1。' },
  },

  {
    kpId: 'k6-11',
    plain: '字符数组就是用来存放字符的数组，一个元素放一个字符。定义和初始化方法与数值数组类似：可以用字符列表逐个初始化，也可以像 char c[10] 这样先定义再逐个字符赋值，或在定义时用字符列表初始化。字符数组是后续处理字符串的基础。',
    syntax: {
      template: 'char c[10];                       // 定义字符数组\nc[0] = \'I\'; c[1] = \' \'; ...          // 逐个赋值\nchar c[10] = {\'c\',\' \',\'p\',\'r\',\'o\',\'g\',\'r\',\'a\',\'m\'};  // 初始化',
      points: [
        '字符数组用来存放字符数据，一个元素一个字符。',
        '定义方法与数值型数组类似。',
        '可逐个赋值，也可在定义时初始化。',
        '初始化的字符个数少于长度时，其余补 \\0。',
      ],
    },
    example: {
      lines: [
        { code: 'char c[10];', note: '定义能放 10 个字符的数组' },
        { code: "c[0]='I'; c[1]=' ';", note: '逐个字符赋值' },
        { code: "char c[10]={'c',' ','p','r','o','g','r','a','m'};", note: '初始化 9 个字符' },
        { code: '// c[9] 自动补 \\0', note: '未初始化的元素补 \\0' },
      ],
    },
    compare: [
      { a: '字符数组 char c[]', b: '数值数组 int a[]', aDesc: '每个元素是一个字符', bDesc: '每个元素是一个整数' },
    ],
    demo: {
      kind: 'steps',
      title: '字符数组的存储',
      initialVars: [{ name: 'c', value: '? ? ? ? ?' }],
      steps: [
        { code: "char c[5] = {'C','h','i','n','a'};", vars: [{ name: 'c[0]', value: 'C' }, { name: 'c[1]', value: 'h' }], note: '前两个字符' },
        { code: 'c[2]=i, c[3]=n, c[4]=a', vars: [{ name: 'c[2]', value: 'i' }, { name: 'c[3]', value: 'n' }, { name: 'c[4]', value: 'a' }], note: '后三个字符' },
      ],
    },
    exam: {
      type: '选择题',
      note: '字符数组初始化是字符串处理的基础，常考 char str[]="C" 之类写法。',
      stem: '下列哪个是合法的字符数组定义？',
      answer: 'char c[10];',
    },
    quiz: [
      { id: 'q1', type: 'choice', stem: '字符数组 char c[10] 中，一个元素存放（ ）。', options: ['一个字符', '一个字符串', '一个整数', '一个指针'], answer: 'A', explanation: '字符数组一元素一字符。' },
      { id: 'q2', type: 'fill', stem: "char c[3]={'A','B'}; 则 c[2] 的值是____。", answer: '\\0', explanation: '未初始化元素补 \\0。' },
      { id: 'q3', type: 'judge', stem: '字符数组的定义方法与数值型数组类似。', answer: '√', explanation: '都遵循 类型 数组名[长度] 的形式。' },
    ],
    variant: { id: 'v1', type: 'fill', stem: "char c[2]={'X'}; 则 c[1] 的值是____。", answer: '\\0', explanation: '未初始化补 \\0。' },
  },
]
