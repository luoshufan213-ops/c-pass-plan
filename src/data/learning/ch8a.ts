import type { LearningContent } from '../../domain/learning'

// 第8章 善于使用指针 · 学习内容（k8-01 ~ k8-11）
export const ch8a: LearningContent[] = [
  {
    kpId: 'k8-01',
    plain: '内存中每个字节都有一个编号，这就是「地址」。因为通过地址能找到变量所在的内存单元，所以地址被形象地称为「指针」。变量的地址叫该变量的指针；专门用来存放地址（指针）的变量叫「指针变量」。指针是地址，指针变量是存放地址的变量，两者不同。',
    syntax: {
      template: 'int a = 3;\nint *p = &a;   // p 是指针变量，存放 a 的地址\n// a 的地址 = a 的指针；p = 指针变量',
      points: [
        '地址 = 内存单元的编号。',
        '变量的地址称为该变量的「指针」。',
        '存放地址的变量称为「指针变量」。',
        '指针是地址，指针变量是存放地址的变量。',
      ],
    },
    example: {
      lines: [
        { code: 'int a = 3;', note: '定义变量 a，值为 3' },
        { code: 'int *p = &a;', note: 'p 是指针变量，存 a 的地址' },
        { code: '// p 的值是 a 的地址（指针）', note: '通过 p 能找到 a' },
      ],
    },
    compare: [
      { a: '指针（地址）', b: '指针变量', aDesc: '内存单元的编号，如 2000', bDesc: '存放地址的变量，如 p' },
    ],
    demo: {
      kind: 'steps',
      title: '指针与指针变量',
      initialVars: [{ name: 'a', value: '3' }, { name: 'p', value: '?' }],
      steps: [
        { code: 'int a = 3;', vars: [{ name: 'a', value: '3' }], note: 'a 在地址 2000' },
        { code: 'p = &a;', vars: [{ name: 'p', value: '2000(地址)', highlight: true }], note: 'p 存 a 的地址 2000' },
        { code: '通过 p 找到 a', vars: [{ name: '*p', value: '3' }], note: '间接访问 a' },
      ],
    },
    exam: {
      type: '选择题',
      note: '「指针是地址、指针变量是存放地址的变量」是基础概念考点。',
      stem: '关于指针与指针变量，下列说法正确的是（ ）。',
      answer: '指针是地址，指针变量是存放地址的变量',
    },
    quiz: [
      { id: 'q1', type: 'choice', stem: '变量的地址称为该变量的（ ）。', options: ['指针', '指针变量', '值', '类型'], answer: 'A', explanation: '变量地址 = 该变量的指针。' },
      { id: 'q2', type: 'judge', stem: '指针和指针变量是同一个概念。', answer: '×', explanation: '指针是地址，指针变量是存放地址的变量。', misconception: '指针是地址，指针变量是装地址的变量。' },
      { id: 'q3', type: 'fill', stem: '专门用来存放地址的变量称为____变量。', answer: '指针', explanation: '指针变量存放地址。' },
    ],
    variant: { id: 'v1', type: 'judge', stem: '可以说「变量 a 的指针是 2000」，不能说「a 的指针变量是 2000」。', answer: '√', explanation: '指针是地址值，指针变量是变量。' },
  },

  {
    kpId: 'k8-02',
    plain: '定义指针变量的一般形式是「类型 *指针变量名;」，比如 int *p;。这里的 int 叫「基类型」，它指定了这个指针能指向哪种类型的变量。int *p 只能指向整型变量，不能指向浮点型变量。定义时也可以同时初始化，如 int *p=&a;。',
    syntax: {
      template: '类型 *指针变量名;\nint *p;            // p 可指向 int 变量\nfloat *q;         // q 可指向 float 变量\nint *p = &a;      // 定义并初始化',
      points: [
        '一般形式：类型 *指针变量名;。',
        '类型是「基类型」，限定指针可指向的变量类型。',
        'int *p 只能指向 int 变量。',
        '可定义时初始化：int *p = &a;。',
      ],
    },
    example: {
      lines: [
        { code: 'int *p1, *p2;', note: '定义两个指向 int 的指针' },
        { code: 'float *p3;', note: '指向 float 的指针' },
        { code: 'int a, b;', note: '普通变量' },
        { code: 'p1 = &a;', note: 'p1 指向 a' },
        { code: '// p3 = &a; 错误！类型不符', note: 'p3 基类型是 float，不能指向 int' },
      ],
    },
    compare: [
      { a: 'int *p', b: 'float *q', aDesc: '只能指向 int 型变量', bDesc: '只能指向 float 型变量' },
    ],
    demo: {
      kind: 'steps',
      title: '基类型限定指向',
      initialVars: [{ name: 'p(基类型 int)', value: '未指向' }],
      steps: [
        { code: 'int *p; 定义', vars: [{ name: 'p', value: '未指向' }], note: '基类型 int' },
        { code: 'p = &a;（a 是 int）', vars: [{ name: 'p', value: '指向 a' }], note: '合法' },
        { code: 'p = &f;（f 是 float）', vars: [{ name: 'p', value: '错误' }], note: '类型不符' },
      ],
    },
    exam: {
      type: '选择题',
      note: '基类型限定了指针能指向的变量类型。',
      stem: 'int *p 中，int 表示（ ）。',
      answer: '基类型，指定 p 只能指向 int 变量',
    },
    quiz: [
      { id: 'q1', type: 'choice', stem: 'int *p 中的 int 称为（ ）。', options: ['基类型', '返回值', '数组长度', '函数名'], answer: 'A', explanation: 'int 是基类型。' },
      { id: 'q2', type: 'judge', stem: 'int *p 可以指向 float 型变量。', answer: '×', explanation: '基类型不符，int 指针不能指向 float。' },
      { id: 'q3', type: 'fill', stem: '定义指向 char 的指针变量 p 应写____。', answer: 'char *p', accepts: ['char*p', 'char* p', 'char * p'], explanation: 'char 是基类型。' },
    ],
    variant: { id: 'v1', type: 'fill', stem: '定义指向 double 的指针变量 d 应写____。', answer: 'double *d', accepts: ['double*d', 'double* d', 'double * d'], explanation: 'double 是基类型。' },
  },

  {
    kpId: 'k8-03',
    plain: '与指针相关的两个重要运算符：&（取地址）得到变量的地址，*（间接访问/解引用）得到指针所指变量的值。如果 p 指向变量 a，那么 *p 就代表 a。k=*p 相当于把 a 的值赋给 k；*p=1 相当于把 1 赋给 a。',
    syntax: {
      template: '&a   // 取地址运算符：a 的地址\n*p   // 指针运算符：p 所指变量的值',
      points: [
        '& 是取地址运算符，&a 是 a 的地址。',
        '* 是间接访问（指针）运算符。',
        'p 指向 a 时，*p 就代表 a。',
        'k=*p 读 a 的值，*p=1 写 a 的值。',
      ],
    },
    example: {
      lines: [
        { code: 'int a = 5, *p;', note: '定义' },
        { code: 'p = &a;', note: '& 取 a 的地址给 p' },
        { code: 'k = *p;', note: '*p 即 a，k=5' },
        { code: '*p = 10;', note: '等价 a=10' },
      ],
    },
    compare: [
      { a: '& 取地址', b: '* 解引用', aDesc: '&a 得到 a 的地址', bDesc: '*p 得到 p 所指变量的值' },
    ],
    demo: {
      kind: 'steps',
      title: '& 与 * 的对应',
      initialVars: [{ name: 'a', value: '5' }, { name: 'p', value: '?' }],
      steps: [
        { code: 'p = &a;', vars: [{ name: 'p', value: '&a' }], note: '& 取地址' },
        { code: '*p 即 a', vars: [{ name: '*p', value: '5' }], note: '* 解引用' },
        { code: '*p = 10;', vars: [{ name: 'a', value: '10', highlight: true }], note: '改 *p 即改 a' },
      ],
    },
    exam: {
      type: '选择题',
      note: '& 与 * 是指针运算的核心。',
      stem: '若 p 指向 a，则 *p 代表（ ）。',
      answer: '变量 a',
    },
    quiz: [
      { id: 'q1', type: 'choice', stem: '取地址运算符是（ ）。', options: ['&', '*', '%', '#'], answer: 'A', explanation: '& 取地址。' },
      { id: 'q2', type: 'choice', stem: '间接访问运算符是（ ）。', options: ['&', '*', '%', '->'], answer: 'B', explanation: '* 是解引用运算符。' },
      { id: 'q3', type: 'fill', stem: 'p 指向 a 时，*p 就代表变量____。', answer: 'a', explanation: '*p 等价 a。' },
    ],
    variant: { id: 'v1', type: 'fill', stem: 'p 指向 x 时，把 100 赋给 x 可写____=100。', answer: '*p', explanation: '*p 等价 x。' },
  },

  {
    kpId: 'k8-04',
    plain: '若 int x=8, *p=&x;，那么 *p 与 x 完全等价——它们代表同一个变量。所以 *p 的值就是 x 的值，给 *p 赋值就是给 x 赋值。选择题常把 *p、p、&x、&p 混在一起考，要分清：*p 是值，p 是地址，&x 是地址，&p 是指针自己的地址。',
    syntax: {
      template: 'int x = 8, *p = &x;\n*p;   // 等价 x（值 8）\np;    // x 的地址\n&x;   // x 的地址（与 p 相同）\n&p;   // 指针变量 p 自己的地址',
      points: [
        '*p 与所指变量 x 等价。',
        '*p 是值，p 是地址。',
        'p 与 &x 都是 x 的地址。',
        '&p 是指针变量自己的地址。',
      ],
    },
    example: {
      lines: [
        { code: 'int x = 8, *p = &x;', note: 'p 指向 x' },
        { code: 'printf("%d", *p);', note: '输出 8（*p 即 x）' },
        { code: '*p = 20;', note: '等价 x = 20' },
      ],
    },
    compare: [
      { a: '*p（值）', b: 'p（地址）', aDesc: 'p 所指变量的值，等价 x', bDesc: 'x 的地址' },
      { a: '&x（地址）', b: '&p（指针的地址）', aDesc: 'x 的地址，与 p 相同', bDesc: '指针变量 p 自身的地址' },
    ],
    demo: {
      kind: 'steps',
      title: '*p 与 x 等价',
      initialVars: [{ name: 'x', value: '8' }, { name: 'p', value: '&x' }],
      steps: [
        { code: '读 *p', vars: [{ name: '*p', value: '8' }], note: '*p 即 x，值为 8' },
        { code: '*p = 20', vars: [{ name: 'x', value: '20', highlight: true }], note: 'x 同步变 20' },
      ],
    },
    exam: {
      type: '选择题',
      note: '样卷选择第 14 题：与 x 等价的是 *p。',
      stem: '若有 int x=8, *p=&x;，下列与 x 等价的是（ ）。',
      answer: '*p',
    },
    quiz: [
      { id: 'q1', type: 'choice', stem: 'int x=8,*p=&x; 与 x 等价的是（ ）。', options: ['&p', '&x', 'p', '*p'], answer: 'D', explanation: '*p 等价 x。', misconception: '&x 和 p 是地址，*p 才是值。' },
      { id: 'q2', type: 'judge', stem: 'p 与 &x 的值相同。', answer: '√', explanation: 'p 存 x 的地址，&x 也是 x 的地址。' },
      { id: 'q3', type: 'fill', stem: '*p 是值，p 是____。', answer: '地址', explanation: 'p 存地址。' },
    ],
    variant: { id: 'v1', type: 'judge', stem: '&p 表示 x 的地址。', answer: '×', explanation: '&p 是指针变量 p 自己的地址。' },
  },

  {
    kpId: 'k8-05',
    plain: '指针可以作函数参数，实现「通过函数改变实参的值」。方法是：把变量的地址（用指针变量）传给形参指针，函数内通过 *p 修改所指变量的值，这样修改会作用到主调函数的原变量。swap 交换两个数就是典型例子。',
    syntax: {
      template: 'void swap(int *p1, int *p2) {\n    int temp;\n    temp = *p1; *p1 = *p2; *p2 = temp;\n}\n// 调用：swap(&a, &b);  或  swap(p1, p2);',
      points: [
        '指针作形参，可修改实参所指变量的值。',
        'swap 通过 *p1、*p2 交换两个变量的值。',
        '调用时传地址：swap(&a, &b)。',
        '用 temp 暂存，完成交换。',
      ],
    },
    example: {
      lines: [
        { code: 'void swap(int *p1, int *p2)', note: '指针形参' },
        { code: '{', note: '函数体' },
        { code: '    int temp;', note: '临时变量' },
        { code: '    temp = *p1;', note: '暂存 *p1' },
        { code: '    *p1 = *p2; *p2 = temp;', note: '交换所指的两个值' },
      ],
    },
    compare: [
      { a: '传地址 swap(&a,&b)', b: '传值 swap(a,b)', aDesc: '能真正交换 a、b 的值', bDesc: '只交换形参，a、b 不变（错误）' },
    ],
    demo: {
      kind: 'steps',
      title: 'swap 交换两个数',
      initialVars: [{ name: 'a', value: '5' }, { name: 'b', value: '9' }],
      steps: [
        { code: 'temp = *p1 (=5)', vars: [{ name: 'temp', value: '5' }], note: '暂存 5' },
        { code: '*p1 = *p2 (=9)', vars: [{ name: 'a', value: '9', highlight: true }], note: 'a 变 9' },
        { code: '*p2 = temp (=5)', vars: [{ name: 'b', value: '5', highlight: true }], note: 'b 变 5，交换完成' },
      ],
    },
    exam: {
      type: '选择题 / 程序改错',
      note: 'swap 用指针传参是改错/补全的常客。',
      stem: '交换两个变量的值，函数形参应为（ ）。',
      answer: '指针（int *p1, int *p2）',
    },
    quiz: [
      { id: 'q1', type: 'judge', stem: 'swap(int x,int y) 传值能真正交换实参 a、b。', answer: '×', explanation: '传值只交换形参，不能交换实参。', misconception: '要交换实参必须传地址（指针）。' },
      { id: 'q2', type: 'fill', stem: 'swap 函数中交换的是____（*p1/ p1）的值。', answer: '*p1', explanation: '交换所指变量的值 *p1。' },
      { id: 'q3', type: 'judge', stem: '通过指针形参可以修改实参所指变量的值。', answer: '√', explanation: '指针传地址可改实参。' },
    ],
    variant: { id: 'v1', type: 'fill', stem: 'swap 交换中，temp = *p1; 的作用是____。', answer: '暂存', explanation: 'temp 暂存防止丢失。' },
  },

  {
    kpId: 'k8-06',
    plain: '指针变量如果不经过初始化就解引用（*p），指向的是不确定的地址，会产生「未定义行为」，可能导致程序崩溃。所以指针在使用前必须先让它指向一个有效的变量或内存。这也解释了为什么 swap 里 int *temp; *temp=*p1; 是错的（temp 无确定指向）。',
    syntax: {
      template: 'int *p;     // 未初始化\n*p = 5;      // 错误：p 指向不确定，未定义行为\nint a; int *p = &a; *p = 5;  // 正确',
      points: [
        '未初始化指针指向不确定地址。',
        '解引用未初始化指针产生未定义行为。',
        '使用前先让指针指向有效变量。',
        'int *temp; *temp=*p1; 是错的（无确定指向）。',
      ],
    },
    example: {
      lines: [
        { code: 'int *p;', note: 'p 未初始化，指向不确定' },
        { code: '*p = 5;', note: '错误！写向不确定地址' },
        { code: 'int a; p = &a; *p = 5;', note: '正确：先指向 a 再解引用' },
      ],
    },
    compare: [
      { a: '已初始化指针', b: '未初始化指针', aDesc: '指向确定变量，可安全解引用', bDesc: '指向不确定，解引用未定义行为' },
    ],
    demo: {
      kind: 'steps',
      title: '未初始化指针的危险',
      initialVars: [{ name: 'p', value: '?' }],
      steps: [
        { code: 'int *p;', vars: [{ name: 'p', value: '不确定地址' }], note: '未初始化' },
        { code: '*p = 5;', vars: [{ name: 'p', value: '写向不确定地址' }], note: '未定义行为，可能崩溃' },
      ],
    },
    exam: {
      type: '判断题',
      note: '样卷判断第 17 题：指针不初始化就解引用。',
      stem: '判断：指针变量可以不经过初始化就任意解引用，不会影响程序。',
      answer: '×（未定义行为）',
    },
    quiz: [
      { id: 'q1', type: 'judge', stem: '指针变量可以不初始化就任意解引用。', answer: '×', explanation: '未定义行为。' },
      { id: 'q2', type: 'choice', stem: '未初始化指针解引用的结果是（ ）。', options: ['正常', '未定义行为', '返回 0', '编译错误'], answer: 'B', explanation: '未定义行为。' },
      { id: 'q3', type: 'judge', stem: 'int *temp; *temp = *p1; 是正确的写法。', answer: '×', explanation: 'temp 无确定指向，解引用错误。' },
    ],
    variant: { id: 'v1', type: 'judge', stem: '使用指针前应先让它指向一个有效变量。', answer: '√', explanation: '先初始化再解引用。' },
  },

  {
    kpId: 'k8-07',
    plain: '数组名代表数组「首元素的地址」。所以 p=&a[0] 等价于 p=a，也等价于 int *p=a;（定义时）。注意：数组名 a 不代表整个数组，只代表首元素地址，不能对数组名做 a++ 之类的操作。',
    syntax: {
      template: 'int a[10];\nint *p;\np = &a[0];   // 指向首元素\np = a;        // 等价写法\na;            // 数组名 = 首元素地址',
      points: [
        '数组名代表首元素的地址。',
        'p=&a[0] 等价 p=a。',
        '数组名不代表整个数组，只代表首元素地址。',
        '数组名是地址常量，不能 a++。',
      ],
    },
    example: {
      lines: [
        { code: 'int a[10] = {1,3,5,7};', note: '数组' },
        { code: 'int *p;', note: '指针变量' },
        { code: 'p = a;', note: 'p 指向 a[0]，等价 p=&a[0]' },
        { code: 'printf("%d", *p);', note: '输出 1（a[0]）' },
      ],
    },
    compare: [
      { a: '数组名 a', b: '指针变量 p', aDesc: '首元素地址常量，不能 a++', bDesc: '可改变指向的变量，可 p++' },
    ],
    demo: {
      kind: 'steps',
      title: '数组名是首元素地址',
      initialVars: [{ name: 'a', value: '首元素地址' }, { name: 'p', value: '?' }],
      steps: [
        { code: 'p = a;', vars: [{ name: 'p', value: '&a[0]', highlight: true }], note: 'p 指向首元素' },
        { code: '*p 即 a[0]', vars: [{ name: '*p', value: 'a[0]' }], note: '解引用得首元素' },
      ],
    },
    exam: {
      type: '选择题',
      note: '数组名=首元素地址是数组指针的基础。',
      stem: 'int a[10], *p; 使 p 指向 a[0] 的等价写法是（ ）。',
      answer: 'p = a;',
    },
    quiz: [
      { id: 'q1', type: 'judge', stem: 'p = a; 与 p = &a[0]; 等价。', answer: '√', explanation: '数组名即首元素地址。' },
      { id: 'q2', type: 'choice', stem: '数组名 a 代表（ ）。', options: ['整个数组', '首元素地址', '数组长度', '最后一个元素'], answer: 'B', explanation: '数组名是首元素地址。' },
      { id: 'q3', type: 'judge', stem: '可以对数组名 a 执行 a++。', answer: '×', explanation: '数组名是地址常量，不能自增。' },
    ],
    variant: { id: 'v1', type: 'judge', stem: 'int *p = a; 是合法写法。', answer: '√', explanation: '等价 int *p = &a[0]。' },
  },

  {
    kpId: 'k8-08',
    plain: '引用数组元素有两种方法：下标法 a[i] 和指针法 *(a+i) 或 *(p+i)（其中 p=a）。*(a+i) 表示「先算地址 a+i，再取该地址的值」，等价于 a[i]。两种写法功能相同，指针法更接近底层。',
    syntax: {
      template: 'a[i]      // 下标法\n*(a+i)    // 指针法（数组名算地址）\n*(p+i)    // 指针法（指针变量，p=a）',
      points: [
        '下标法：a[i]。',
        '指针法：*(a+i) 或 *(p+i)。',
        '*(a+i) 等价 a[i]。',
        'a+i 是 a[i] 的地址。',
      ],
    },
    example: {
      lines: [
        { code: 'int a[5] = {1,2,3,4,5}, *p = a;', note: '数组与指针' },
        { code: 'a[2];', note: '下标法，值 3' },
        { code: '*(a+2);', note: '指针法，等价 a[2]，值 3' },
        { code: '*(p+2);', note: '指针法，等价 a[2]，值 3' },
      ],
    },
    compare: [
      { a: '下标法 a[i]', b: '指针法 *(a+i)', aDesc: '直观易读', bDesc: '更接近地址运算，效率略高' },
    ],
    demo: {
      kind: 'steps',
      title: '两种引用方法',
      initialVars: [{ name: 'a[2]', value: '3' }],
      steps: [
        { code: 'a[2] 直接取', vars: [{ name: '值', value: '3' }], note: '下标法' },
        { code: '*(a+2)：地址 a+2 再取值', vars: [{ name: '值', value: '3' }], note: '指针法' },
      ],
    },
    exam: {
      type: '选择题',
      note: '两种引用方法等价是基础考点。',
      stem: '*(a+i) 等价于（ ）。',
      answer: 'a[i]',
    },
    quiz: [
      { id: 'q1', type: 'choice', stem: '*(a+i) 等价于（ ）。', options: ['a[i]', 'a[i+1]', '&a[i]', 'a'], answer: 'A', explanation: '*(a+i) 即 a[i]。' },
      { id: 'q2', type: 'fill', stem: 'a+i 是元素 a[____] 的地址。', answer: 'i', explanation: 'a+i 指向 a[i]。' },
      { id: 'q3', type: 'judge', stem: '下标法和指针法引用数组元素功能相同。', answer: '√', explanation: '两者等价。' },
    ],
    variant: { id: 'v1', type: 'fill', stem: '*(p+3)（p=a）等价于 a[____]。', answer: '3', explanation: 'p+3 即 &a[3]。' },
  },

  {
    kpId: 'k8-09',
    plain: '指针可以做加减运算，但结果与基类型有关：如果 p 指向数组某元素，则 p+1 指向下一个元素（不是地址加 1，而是加一个元素所占的字节数）；p-1 指向上一个元素。两个指向同一数组的指针可以相减，得到元素个数之差；但不能相加。',
    syntax: {
      template: 'float a[10], *p = a;\np;    // a[0] 地址 2000\np+1;  // 2004（float 占 4 字节）',
      points: [
        'p+1 指向同一数组的下一个元素。',
        'p+1 实际地址偏移 = 一个元素大小。',
        '同数组指针可相减（元素个数差），不能相加。',
        'p-1 指向上一个元素。',
      ],
    },
    example: {
      lines: [
        { code: 'float a[10], *p = a;', note: 'float 每个占 4 字节' },
        { code: '// 假设 a[0] 地址 2000', note: '首元素地址' },
        { code: 'p + 1;', note: '地址 2004（加 4 字节）' },
        { code: 'p + 2;', note: '地址 2008' },
      ],
    },
    compare: [
      { a: 'p+1', b: 'p1+p2', aDesc: '指向下一个元素（合法）', bDesc: '指针相加无意义（非法）' },
    ],
    demo: {
      kind: 'steps',
      title: '指针运算按类型偏移',
      initialVars: [{ name: 'p', value: '2000(float)' }],
      steps: [
        { code: 'p 指向 a[0]（2000）', vars: [{ name: 'p', value: '2000' }], note: 'float 占 4 字节' },
        { code: 'p+1 指向 a[1]（2004）', vars: [{ name: 'p+1', value: '2004', highlight: true }], note: '加一个元素大小' },
      ],
    },
    exam: {
      type: '判断题',
      note: '样卷判断第 16 题：p++ 指向下一个 int。',
      stem: '判断：对指向 int 的指针 p 执行 p++，表示指向下一个 int。',
      answer: '√',
    },
    quiz: [
      { id: 'q1', type: 'judge', stem: '对 int 指针 p 执行 p++，p 指向下一个 int。', answer: '√', explanation: '按基类型大小偏移。' },
      { id: 'q2', type: 'judge', stem: 'p+1 就是地址加 1 个字节。', answer: '×', explanation: '是加一个元素大小，不是 1 字节。' },
      { id: 'q3', type: 'choice', stem: '两个指针可以进行的运算是（ ）。', options: ['相加', '相减', '相乘', '取模'], answer: 'B', explanation: '同数组指针可相减，不能相加。' },
    ],
    variant: { id: 'v1', type: 'fill', stem: 'char 指针 p 执行 p+1，地址加____个字节。', answer: '1', explanation: 'char 占 1 字节。' },
  },

  {
    kpId: 'k8-10',
    plain: '如果两个指针 p1、p2 指向同一数组，那么 p1-p2 得到的是它们之间相差的「元素个数」（不是字节数）。例如 int a[5], *p=&a[2]; 则 p-a 的值是 2（相差 2 个元素）。这是选择题的高频考点。',
    syntax: {
      template: 'int a[5], *p = &a[2];\np - a;   // = 2（&a[2] 与 a 相差 2 个元素）',
      points: [
        '同数组指针相减 = 元素个数之差。',
        'p - a 是下标之差，不是字节差。',
        '&a[2] - a = 2。',
        '只有指向同一数组才能相减。',
      ],
    },
    example: {
      lines: [
        { code: 'int a[5], *p = &a[2];', note: 'p 指向 a[2]' },
        { code: 'p - a;', note: '&a[2] 与 a 相差 2 个元素' },
        { code: '// 结果 2，不是字节数', note: '下标之差' },
      ],
    },
    compare: [
      { a: 'p - a（元素个数）', b: '地址数值差', aDesc: '相差的元素个数，如 2', bDesc: '字节差，如 8（int 占 4）' },
    ],
    demo: {
      kind: 'steps',
      title: 'p - a 是下标之差',
      initialVars: [{ name: 'p', value: '&a[2]' }, { name: 'a', value: '&a[0]' }],
      steps: [
        { code: 'p - a', vars: [{ name: '结果', value: '2' }], note: '相差 2 个元素' },
        { code: '即下标 2 - 0 = 2', vars: [{ name: '结果', value: '2' }], note: '元素个数差' },
      ],
    },
    exam: {
      type: '选择题',
      note: '样卷选择第 15 题：p-a 的值是 2。',
      stem: '若有 int a[5], *p=&a[2];，则 p-a 的值是（ ）。',
      answer: '2',
    },
    quiz: [
      { id: 'q1', type: 'choice', stem: 'int a[5],*p=&a[2]; 则 p-a 的值是（ ）。', options: ['0', '2', '1', '5'], answer: 'B', explanation: '下标之差 2。' },
      { id: 'q2', type: 'judge', stem: '指针相减的结果是字节数。', answer: '×', explanation: '是元素个数，不是字节数。', misconception: 'p-a 是元素个数之差。' },
      { id: 'q3', type: 'fill', stem: 'int a[6], *p=&a[3]; 则 p-a=____。', answer: '3', explanation: '&a[3] 与 a 相差 3。' },
    ],
    variant: { id: 'v1', type: 'fill', stem: 'int a[4], *p=&a[1]; 则 p-a=____。', answer: '1', explanation: '&a[1] 与 a 相差 1。' },
  },

  {
    kpId: 'k8-11',
    plain: '访问字符串有两种方法：① 用字符数组存放，用数组名和下标访问；② 用字符指针指向字符串常量，如 char *p="ABCD";。字符指针里存的是字符串第一个字符的地址，不是整个字符串。',
    syntax: {
      template: 'char *string = "I love China!";   // 字符指针指向字符串\nprintf("%s", string);              // 输出字符串',
      points: [
        '方法一：字符数组 + 下标访问。',
        '方法二：字符指针指向字符串。',
        '字符指针存的是首字符地址。',
        '可定义时初始化：char *string="...";。',
      ],
    },
    example: {
      lines: [
        { code: 'char *string = "I love China!";', note: '指向字符串首字符' },
        { code: 'printf("%s", string);', note: '从首字符开始输出' },
      ],
    },
    compare: [
      { a: '字符数组 char s[]', b: '字符指针 char *p', aDesc: '存字符序列，可修改元素', bDesc: '存首地址，指向字符串' },
    ],
    demo: {
      kind: 'steps',
      title: '字符指针指向字符串',
      initialVars: [{ name: 'p', value: '?' }],
      steps: [
        { code: 'char *p = "ABCD";', vars: [{ name: 'p', value: '&A' }], note: 'p 指向第一个字符 A' },
        { code: 'printf("%s", p)', vars: [{ name: '输出', value: 'ABCD' }], note: '从 A 开始输出' },
      ],
    },
    exam: {
      type: '选择题',
      note: '字符指针指向字符串是字符串处理的基础。',
      stem: 'char *p = "ABCD"; 中 p 存的是（ ）。',
      answer: '字符串首字符 A 的地址',
    },
    quiz: [
      { id: 'q1', type: 'choice', stem: 'char *p="ABCD"; 中 p 存的是（ ）。', options: ['整个字符串', '首字符 A 的地址', 'A 的值', '字符串长度'], answer: 'B', explanation: '指针存首地址。' },
      { id: 'q2', type: 'judge', stem: '字符指针中存放的是整个字符串。', answer: '×', explanation: '存放的是首字符地址。' },
      { id: 'q3', type: 'fill', stem: 'char *p="Hi"; p 指向字符____。', answer: 'H', explanation: '指向首字符 H。' },
    ],
    variant: { id: 'v1', type: 'judge', stem: 'printf("%s", p) 可以输出字符指针 p 指向的字符串。', answer: '√', explanation: '%s 从首地址开始输出。' },
  },
]
