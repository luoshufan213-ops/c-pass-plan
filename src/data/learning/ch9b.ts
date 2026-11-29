import type { LearningContent } from '../../domain/learning'

// 第9章 使用结构体类型处理组合数据 · 学习内容（k9-08 ~ k9-13）
export const ch9b: LearningContent[] = [
  {
    kpId: 'k9-08',
    plain: '把结构体数据传给函数有 3 种方式：① 用结构体成员作参数（值传递）；② 用结构体变量作实参（整体复制，开销大，改变形参不影响实参）；③ 用指向结构体的指针作实参（传地址，效率高）。常用的是方式一和方式三。',
    syntax: {
      template: '// ① 成员作参数\nf(stu.num);\n// ② 结构体变量作实参\nprint(stu);\n// ③ 结构体指针作实参\ninput(&stu);',
      points: [
        '成员作参数：值传递。',
        '结构体变量作实参：整体复制，开销大。',
        '结构体指针作实参：传地址，效率高。',
        '改变形参（结构体变量）不影响实参。',
      ],
    },
    example: {
      lines: [
        { code: 'f(stu.num);', note: '成员作参数，值传递' },
        { code: 'print(stu);', note: '结构体变量作实参' },
        { code: 'input(&stu);', note: '结构体指针作实参，传地址' },
      ],
    },
    compare: [
      { a: '结构体变量作实参', b: '结构体指针作实参', aDesc: '整体复制，开销大，改形参不影响实参', bDesc: '传地址，效率高' },
    ],
    demo: {
      kind: 'steps',
      title: '三种传参方式',
      initialVars: [{ name: '方式', value: '?' }],
      steps: [
        { code: 'f(stu.num) 传成员', vars: [{ name: '方式', value: '值传递' }], note: '①' },
        { code: 'print(stu) 传变量', vars: [{ name: '方式', value: '整体复制' }], note: '②' },
        { code: 'input(&stu) 传指针', vars: [{ name: '方式', value: '传地址' }], note: '③' },
      ],
    },
    exam: {
      type: '选择题',
      note: '结构体作参数 3 种方式是理解型考点。',
      stem: '用指向结构体的指针作实参，传递的是（ ）。',
      answer: '结构体变量的地址',
    },
    quiz: [
      { id: 'q1', type: 'choice', stem: '结构体变量作实参时，传递的是（ ）。', options: ['地址', '整个结构体的副本', '成员地址', '无'], answer: 'B', explanation: '整体复制。' },
      { id: 'q2', type: 'judge', stem: '用结构体成员作参数属于值传递。', answer: '√', explanation: '成员作参数值传递。' },
      { id: 'q3', type: 'fill', stem: '用指向结构体的____作实参，传地址效率高。', answer: '指针', explanation: '结构体指针作实参。' },
    ],
    variant: { id: 'v1', type: 'judge', stem: '结构体变量作实参时，函数内改形参会影响实参。', answer: '×', explanation: '值传递，改形参不影响实参。' },
  },

  {
    kpId: 'k9-09',
    plain: '链表是一种常见的数据结构，动态地进行存储分配，结点之间通过指针相连。每个结点包含两部分：数据（如学号、成绩）和指针域（指向下一个结点的指针）。链表必须利用指针变量才能实现，结点地址可以不连续。',
    syntax: {
      template: 'struct student {\n    int num;\n    float score;\n    struct student *next;   // 指向下一个结点\n};',
      points: [
        '链表：动态存储分配的结构。',
        '结点含数据 + 指针域（next）。',
        '必须用指针实现。',
        '各结点地址可以不连续，靠指针相连。',
      ],
    },
    example: {
      lines: [
        { code: 'struct student', note: '结构体类型' },
        { code: '{ int num; float score;', note: '数据域' },
        { code: '  struct student *next; };', note: '指针域，指向下一结点' },
      ],
    },
    compare: [
      { a: '数组', b: '链表', aDesc: '连续存储，长度固定', bDesc: '动态分配，指针相连，长度可变' },
    ],
    demo: {
      kind: 'steps',
      title: '链表结点结构',
      initialVars: [{ name: '结点', value: '数据+指针' }],
      steps: [
        { code: '结点 a：num+score+next', vars: [{ name: 'a.next', value: '指向 b' }], note: '数据 + 指针域' },
        { code: 'next 指向下一结点', vars: [{ name: 'b.next', value: '指向 c' }], note: '指针相连' },
      ],
    },
    exam: {
      type: '选择题',
      note: '链表概念为理解型考点。',
      stem: '链表结点包含的两部分是（ ）。',
      answer: '数据和指针域',
    },
    quiz: [
      { id: 'q1', type: 'choice', stem: '链表结点包含（ ）。', options: ['数据和指针域', '只有数据', '只有指针', '数据和数组'], answer: 'A', explanation: '数据 + 指针域。' },
      { id: 'q2', type: 'judge', stem: '链表必须利用指针变量才能实现。', answer: '√', explanation: '链表靠指针相连。' },
      { id: 'q3', type: 'fill', stem: '链表中指向下一结点的成员名常叫____。', answer: 'next', explanation: 'next 指针域。' },
    ],
    variant: { id: 'v1', type: 'judge', stem: '链表的各结点地址可以是不连续的。', answer: '√', explanation: '动态分配，地址可不连续。' },
  },

  {
    kpId: 'k9-10',
    plain: '静态链表在程序编译时就固定了结点，不需要动态分配。做法：定义几个结构体变量（a、b、c），用 head 指向第一个结点，a.next=&b、b.next=&c、c.next=NULL，然后用指针 p 从头到尾遍历输出。',
    syntax: {
      template: 'head = &a;\na.next = &b; b.next = &c; c.next = NULL;\np = head;\ndo { 输出 p->num; p = p->next; } while (p != NULL);',
      points: [
        '静态链表：结点是已定义的结构体变量。',
        'head 指向第一个结点。',
        'a.next=&b、c.next=NULL 建立连接。',
        '遍历：p=head; p=p->next 直到 NULL。',
      ],
    },
    example: {
      lines: [
        { code: 'head = &a;', note: '头指针指向 a' },
        { code: 'a.next = &b; b.next = &c;', note: '结点相连' },
        { code: 'c.next = NULL;', note: '尾结点指针为空' },
        { code: 'do { printf(...); p = p->next; } while (p != NULL);', note: '遍历输出' },
      ],
    },
    compare: [
      { a: '静态链表', b: '动态链表', aDesc: '结点预先定义，地址固定', bDesc: '用 malloc 运行时动态开辟' },
    ],
    demo: {
      kind: 'steps',
      title: '静态链表遍历',
      initialVars: [{ name: 'p', value: '&a' }],
      steps: [
        { code: 'p = head（指向 a）', vars: [{ name: 'p', value: '&a' }], note: '从头开始' },
        { code: '输出 a，p = p->next', vars: [{ name: 'p', value: '&b' }], note: '移到 b' },
        { code: 'p = NULL 时停止', vars: [{ name: 'p', value: 'NULL' }], note: '到尾结点' },
      ],
    },
    exam: {
      type: '选择题',
      note: '静态链表遍历是理解型考点。',
      stem: '静态链表的尾结点指针域应为（ ）。',
      answer: 'NULL',
    },
    quiz: [
      { id: 'q1', type: 'fill', stem: '静态链表的尾结点 next 应设为____。', answer: 'NULL', explanation: '尾结点指针为空。' },
      { id: 'q2', type: 'judge', stem: '静态链表不需要动态分配内存。', answer: '√', explanation: '结点预先定义。' },
      { id: 'q3', type: 'fill', stem: '遍历链表时，p = p->____ 移到下一结点。', answer: 'next', explanation: 'p=p->next。' },
    ],
    variant: { id: 'v1', type: 'fill', stem: 'head 指向链表的____结点。', answer: '第一个', explanation: '头指针。' },
  },

  {
    kpId: 'k9-11',
    plain: '动态链表在程序运行时用 malloc 函数逐个开辟结点，建立起前后相连的关系。用 #include <malloc.h>，用 #define LEN sizeof(struct student) 得到结点大小，再用 (struct student*) malloc(LEN) 开辟一个结点。',
    syntax: {
      template: '#include <malloc.h>\n#define LEN sizeof(struct student)\nhead = p = (struct student*) malloc(LEN);\nhead->next = p; p->next = NULL;',
      points: [
        '动态链表：运行时 malloc 开辟结点。',
        '需 #include <malloc.h>。',
        'LEN = sizeof(struct student) 得结点大小。',
        'malloc 返回指针，需强制转换类型。',
      ],
    },
    example: {
      lines: [
        { code: '#include <malloc.h>', note: '动态分配头文件' },
        { code: '#define LEN sizeof(struct student)', note: '结点大小' },
        { code: 'head = p = (struct student*) malloc(LEN);', note: '开辟第一个结点' },
        { code: 'head->next = p; p->next = NULL;', note: '连接结点' },
      ],
    },
    compare: [
      { a: 'malloc 动态开辟', b: '静态定义结点', aDesc: '运行时按需分配', bDesc: '编译时固定' },
    ],
    demo: {
      kind: 'steps',
      title: '动态链表建立',
      initialVars: [{ name: 'head', value: '?' }],
      steps: [
        { code: 'malloc(LEN) 开辟结点', vars: [{ name: 'p', value: '新结点' }], note: '动态分配' },
        { code: 'head = p 指向它', vars: [{ name: 'head', value: '结点' }], note: '头指针' },
        { code: '再 malloc 下一结点', vars: [{ name: 'p', value: '新结点2' }], note: '逐个开辟' },
      ],
    },
    exam: {
      type: '选择题',
      note: '动态链表为提高部分，理解 malloc。',
      stem: '动态开辟内存的函数是（ ）。',
      answer: 'malloc',
    },
    quiz: [
      { id: 'q1', type: 'choice', stem: '动态开辟结点的函数是（ ）。', options: ['malloc', 'free', 'sizeof', 'new'], answer: 'A', explanation: 'malloc 开辟内存。' },
      { id: 'q2', type: 'fill', stem: '使用 malloc 需 #include ____。', answer: 'malloc.h', explanation: '动态分配头文件。' },
      { id: 'q3', type: 'fill', stem: 'sizeof(struct student) 得到的是____。', answer: '结点大小', explanation: '结构体占的字节数。' },
    ],
    variant: { id: 'v1', type: 'fill', stem: 'malloc(LEN) 返回____（值/指针）。', answer: '指针', explanation: '返回分配空间的指针。' },
  },

  {
    kpId: 'k9-12',
    plain: '共用体（union）让几个不同类型的变量「共享同一段内存」。定义形式与结构体相似，但含义不同：结构体占内存是各成员之和，共用体占内存是「最长成员的长度」。只能引用成员（如 a.i、a.ch），不能引用整个共用体变量。',
    syntax: {
      template: 'union data {\n    int i;\n    char ch;\n    float f;\n} a, b, c;',
      points: [
        '共用体：几个变量共享同一段内存。',
        'union 定义，成员共享存储。',
        '占内存 = 最长成员的长度。',
        '只能引用成员 a.i、a.ch，不能引用整体。',
      ],
    },
    example: {
      lines: [
        { code: 'union data { int i; char ch; float f; };', note: '共用体类型' },
        { code: 'union data a;', note: '定义共用体变量' },
        { code: 'a.i = 10;', note: '引用成员' },
        { code: 'a.ch = \'A\';', note: '引用另一成员（共享存储）' },
      ],
    },
    compare: [
      { a: '结构体 struct', b: '共用体 union', aDesc: '内存=各成员之和，各占各的', bDesc: '内存=最长成员，成员共享' },
    ],
    demo: {
      kind: 'steps',
      title: '共用体共享内存',
      initialVars: [{ name: 'a', value: 'i/ch/f 共享' }],
      steps: [
        { code: 'a.i = 10', vars: [{ name: 'a.i', value: '10' }], note: '写入 i' },
        { code: 'a.ch = A 覆盖', vars: [{ name: 'a.ch', value: 'A' }], note: '共享，覆盖同一段' },
      ],
    },
    exam: {
      type: '选择题',
      note: '共用体为提高部分，区分结构体。',
      stem: '共用体变量所占内存等于（ ）。',
      answer: '最长成员的长度',
    },
    quiz: [
      { id: 'q1', type: 'choice', stem: '共用体所占内存等于（ ）。', options: ['各成员之和', '最长成员长度', '最短成员长度', '固定大小'], answer: 'B', explanation: '共用体=最长成员。' },
      { id: 'q2', type: 'judge', stem: '共用体的成员共享同一段内存。', answer: '√', explanation: '共用体共享存储。' },
      { id: 'q3', type: 'judge', stem: '可以引用整个共用体变量。', answer: '×', explanation: '只能引用成员。' },
    ],
    variant: { id: 'v1', type: 'fill', stem: '结构体占内存是各成员长度之____（和/最大）。', answer: '和', explanation: '结构体各成员之和。' },
  },

  {
    kpId: 'k9-13',
    plain: '枚举类型（enum）用于变量只有几种可能取值的情况。声明用 enum 开头，把可能的值一一列出，这些值称为「枚举元素」或「枚举常量」。枚举常量本质上是整型常量，默认从 0 开始依次递增，也可以显式指定值。',
    syntax: {
      template: 'enum Weekday { sun, mon, tue, wed, thu, fri, sat };\n// sun=0, mon=1, ... 默认从 0 递增',
      points: [
        'enum 声明枚举类型，把可能值一一列出。',
        '枚举元素（枚举常量）是用户定义的标识符。',
        '枚举常量本质是整型常量。',
        '默认从 0 开始依次递增，可显式指定。',
      ],
    },
    example: {
      lines: [
        { code: 'enum Weekday { sun, mon, tue, wed, thu, fri, sat };', note: '声明枚举类型' },
        { code: 'enum Weekday workday;', note: '定义枚举变量' },
        { code: 'workday = mon;', note: '赋枚举常量（值 1）' },
      ],
    },
    compare: [
      { a: '枚举常量', b: '普通整型常量', aDesc: '有含义的名字，本质是整型', bDesc: '直接用数字' },
    ],
    demo: {
      kind: 'steps',
      title: '枚举常量从 0 递增',
      initialVars: [{ name: 'sun', value: '0' }],
      steps: [
        { code: 'sun = 0', vars: [{ name: 'sun', value: '0' }], note: '第一个默认 0' },
        { code: 'mon = 1', vars: [{ name: 'mon', value: '1' }], note: '依次递增' },
        { code: 'tue = 2 ...', vars: [{ name: 'tue', value: '2' }], note: '继续递增' },
      ],
    },
    exam: {
      type: '选择题 / 判断题',
      note: '样卷选择第 18 题、判断第 19 题正是枚举。',
      stem: '枚举类型中的枚举常量本质上属于（ ）。',
      answer: '整型常量（默认从 0 递增）',
    },
    quiz: [
      { id: 'q1', type: 'choice', stem: '枚举常量本质上是（ ）。', options: ['整型常量', '字符常量', '浮点常量', '字符串'], answer: 'A', explanation: '枚举常量是整型。' },
      { id: 'q2', type: 'judge', stem: '枚举常量的值只能从 100 开始。', answer: '×', explanation: '默认从 0 开始，可显式指定。', misconception: '未指定时从 0 开始，不是只能从 100。' },
      { id: 'q3', type: 'fill', stem: '枚举常量默认从____开始依次递增。', answer: '0', explanation: '默认从 0。' },
    ],
    variant: { id: 'v1', type: 'fill', stem: 'enum Color { red, green, blue }; 中 blue 的值是____。', answer: '2', explanation: 'red=0, green=1, blue=2。' },
  },
]
