import type { LearningContent } from '../../domain/learning'

// 第9章 使用结构体类型处理组合数据 · 学习内容（k9-01 ~ k9-07）
export const ch9a: LearningContent[] = [
  {
    kpId: 'k9-01',
    plain: '结构体是用户自己建立的「组合型」数据类型，把不同类型的数据（如学号、姓名、成绩）组合成一个整体。声明结构体类型用 struct 关键字：struct 结构体名 { 成员表列 };。声明后它只是一个「类型」，还不占内存，需要用这个类型去定义变量才分配空间。',
    syntax: {
      template: 'struct student {\n    int num;\n    char name[20];\n    float score;\n};',
      points: [
        '结构体把不同类型的数据组合成一个整体。',
        '声明形式：struct 结构体名 { 成员表列 };。',
        '成员：类型名 成员名;。',
        '只声明类型不分配空间，定义变量才分配。',
      ],
    },
    example: {
      lines: [
        { code: 'struct student', note: '声明结构体类型 student' },
        { code: '{', note: '成员表列开始' },
        { code: '    int num;', note: '学号成员' },
        { code: '    char name[20];', note: '姓名成员' },
        { code: '    float score;', note: '成绩成员' },
      ],
    },
    compare: [
      { a: '结构体类型', b: '普通类型(int)', aDesc: '用户自定义的组合类型，不分配空间', bDesc: '系统定义，定义变量即分配空间' },
    ],
    demo: {
      kind: 'steps',
      title: '结构体类型声明',
      initialVars: [{ name: 'struct student', value: '类型' }],
      steps: [
        { code: '声明 struct student { ... }', vars: [{ name: 'student', value: '类型(无空间)' }], note: '只声明类型' },
        { code: '定义变量后', vars: [{ name: '变量', value: '分配空间' }], note: '定义才分配' },
      ],
    },
    exam: {
      type: '选择题',
      note: '结构体类型声明是结构体的基础。',
      stem: '声明结构体类型使用关键字（ ）。',
      answer: 'struct',
    },
    quiz: [
      { id: 'q1', type: 'fill', stem: '声明结构体类型使用关键字____。', answer: 'struct', explanation: 'struct 声明结构体。' },
      { id: 'q2', type: 'judge', stem: '声明结构体类型后就会分配内存空间。', answer: '×', explanation: '只声明类型不分配，定义变量才分配。', misconception: '类型是抽象的，不占内存。' },
      { id: 'q3', type: 'fill', stem: '结构体把____类型的数据组合成一个整体。', answer: '不同', explanation: '组合不同类型数据。' },
    ],
    variant: { id: 'v1', type: 'fill', stem: '结构体成员的形式是：类型名 ____名;', answer: '成员', explanation: '类型名 成员名;。' },
  },

  {
    kpId: 'k9-02',
    plain: '定义结构体变量有三种方式：① 先声明结构体类型，再用该类型定义变量（struct student student1;）；② 在声明类型的同时定义变量；③ 不指定类型名直接定义变量（无名结构体）。最常用的是方式一。',
    syntax: {
      template: '// 方式一：先声明再定义\nstruct student { ... };\nstruct student student1;\n// 方式二：声明同时定义\nstruct student { ... } student1, student2;\n// 方式三：无名结构体\nstruct { ... } a;',
      points: [
        '方式一：先声明类型，再 struct student s1;。',
        '方式二：声明类型的同时定义变量。',
        '方式三：不指定类型名直接定义。',
        '结构体类型名是 struct 结构体名。',
      ],
    },
    example: {
      lines: [
        { code: 'struct student student1, student2;', note: '方式一：用类型定义两个变量' },
        { code: '// struct student 是类型名', note: '类型名含 struct 关键字' },
      ],
    },
    compare: [
      { a: '先声明再定义', b: '声明同时定义', aDesc: '类型可复用，定义多个变量', bDesc: '紧凑，但类型不能复用' },
    ],
    demo: {
      kind: 'steps',
      title: '三种定义方式',
      initialVars: [{ name: '方式', value: '1' }],
      steps: [
        { code: '方式一：struct student s1;', vars: [{ name: '方式', value: '1' }], note: '先声明后定义' },
        { code: '方式二：声明同时定义', vars: [{ name: '方式', value: '2' }], note: '声明+定义' },
        { code: '方式三：无名结构体', vars: [{ name: '方式', value: '3' }], note: '不指定类型名' },
      ],
    },
    exam: {
      type: '选择题',
      note: '定义结构体变量的方式为基础考点。',
      stem: 'struct student student1; 中，struct student 是（ ）。',
      answer: '结构体类型名',
    },
    quiz: [
      { id: 'q1', type: 'choice', stem: 'struct student student1; 中 struct student 是（ ）。', options: ['变量名', '类型名', '成员名', '关键字'], answer: 'B', explanation: 'struct student 是类型名。' },
      { id: 'q2', type: 'judge', stem: '可以在声明结构体类型的同时定义变量。', answer: '√', explanation: '方式二。' },
      { id: 'q3', type: 'judge', stem: '结构体类型不分配空间，只对变量分配空间。', answer: '√', explanation: '类型抽象，变量具体。' },
    ],
    variant: { id: 'v1', type: 'judge', stem: '无名结构体可以在声明时不指定类型名。', answer: '√', explanation: '方式三无名结构体。' },
  },

  {
    kpId: 'k9-03',
    plain: '结构体变量的成员用「.」运算符访问，如 student1.num 表示 student1 的学号成员。成员可以单独使用，其地位相当于普通变量，可以赋值、运算、自增。也可以给结构体变量整体赋值（student2 = student1），或访问嵌套成员（student1.birthday.month）。',
    syntax: {
      template: 'student1.num = 10101;      // 访问成员\nstudent2 = student1;        // 整体赋值\nstudent1.birthday.month;    // 嵌套成员',
      points: [
        '成员用 . 访问：student1.num。',
        '成员地位相当于普通变量，可赋值运算。',
        '可整体赋值 student2 = student1。',
        '嵌套成员逐级 . 访问。',
      ],
    },
    example: {
      lines: [
        { code: 'student1.num = 10101;', note: '给成员赋值' },
        { code: 'sum = student1.num + student2.num;', note: '成员参与运算' },
        { code: 'student1.num++;', note: '成员自增' },
        { code: 'student2 = student1;', note: '整体赋值' },
      ],
    },
    compare: [
      { a: '成员 . 访问', b: '指针 -> 访问', aDesc: '变量.成员，如 stu.num', bDesc: '指针->成员，如 p->num（见后）' },
    ],
    demo: {
      kind: 'steps',
      title: '成员访问',
      initialVars: [{ name: 'student1.num', value: '?' }],
      steps: [
        { code: 'student1.num = 10101', vars: [{ name: 'student1.num', value: '10101' }], note: '赋值成员' },
        { code: 'student2 = student1', vars: [{ name: 'student2', value: '同 student1' }], note: '整体赋值' },
      ],
    },
    exam: {
      type: '选择题',
      note: '成员用 . 访问是结构体的基础。',
      stem: '访问结构体变量 s 的成员 num 应写（ ）。',
      answer: 's.num',
    },
    quiz: [
      { id: 'q1', type: 'fill', stem: '访问结构体变量 s 的成员 num 应写____。', answer: 's.num', explanation: '用 . 访问。' },
      { id: 'q2', type: 'judge', stem: '结构体变量可以整体赋值。', answer: '√', explanation: 'student2 = student1 合法。' },
      { id: 'q3', type: 'fill', stem: '嵌套成员 birthday 的 month 访问应写 student1.birthday.____。', answer: 'month', explanation: '逐级 . 访问。' },
    ],
    variant: { id: 'v1', type: 'judge', stem: '成员可以单独使用，地位相当于普通变量。', answer: '√', explanation: '成员可赋值运算。' },
  },

  {
    kpId: 'k9-04',
    plain: '结构体数组是「元素都是结构体」的数组，用于保存多个同类型的结构体对象，比如 3 个候选人的姓名和得票数。定义方式与普通数组类似：struct person leader[3];。每个元素用 leader[i].成员 访问。',
    syntax: {
      template: 'struct person {\n    char name[20];\n    int count;\n} leader[3];\n// 访问 leader[i].name, leader[i].count',
      points: [
        '结构体数组：元素都是同类型结构体。',
        '定义：struct 结构体名 数组名[长度];。',
        '访问元素成员：leader[i].name。',
        '可初始化：= {"Li",0,...}。',
      ],
    },
    example: {
      lines: [
        { code: 'struct person { char name[20]; int count; };', note: '结构体类型' },
        { code: 'struct person leader[3];', note: '结构体数组' },
        { code: 'leader[0].count++;', note: '给第 0 个元素成员自增' },
      ],
    },
    compare: [
      { a: '普通数组 int a[3]', b: '结构体数组 leader[3]', aDesc: '元素是整数', bDesc: '元素是结构体' },
    ],
    demo: {
      kind: 'steps',
      title: '结构体数组',
      initialVars: [{ name: 'leader[0]', value: '{Li,0}' }],
      steps: [
        { code: 'leader[0].name = "Li"', vars: [{ name: 'leader[0]', value: '{Li,0}' }], note: '第 0 个元素' },
        { code: 'leader[0].count++', vars: [{ name: 'count', value: '1' }], note: '成员自增' },
      ],
    },
    exam: {
      type: '判断题',
      note: '样卷判断第 18 题：结构体数组元素同类型。',
      stem: '判断：结构体数组的每个元素都是同类型的结构体变量。',
      answer: '√',
    },
    quiz: [
      { id: 'q1', type: 'judge', stem: '结构体数组的每个元素都是同类型的结构体变量。', answer: '√', explanation: '结构体数组元素同类型。' },
      { id: 'q2', type: 'choice', stem: 'struct person leader[3]; 中 leader 是（ ）。', options: ['结构体数组', '结构体变量', '指针', '成员'], answer: 'A', explanation: 'leader 是结构体数组。' },
      { id: 'q3', type: 'fill', stem: '访问 leader 数组第 1 个元素的 count 成员应写 leader[____].count。', answer: '0', explanation: '下标从 0 开始。' },
    ],
    variant: { id: 'v1', type: 'judge', stem: 'struct person leader[3]; 定义了 3 个结构体变量。', answer: '√', explanation: '3 个元素。' },
  },

  {
    kpId: 'k9-05',
    plain: '结构体数组可以按某个成员排序，比如按成绩高低排列学生。方法与普通数组排序相同（如选择法），只是比较的是「成员」而不是元素本身，交换时用结构体变量整体交换（temp 也是结构体变量）。',
    syntax: {
      template: 'for (i=0; i<n-1; i++) {\n    k = i;\n    for (j=i+1; j<n; j++)\n        if (stu[j].score > stu[k].score) k = j;\n    temp = stu[k]; stu[k] = stu[i]; stu[i] = temp;\n}',
      points: [
        '按成员排序：比较 stu[j].score 与 stu[k].score。',
        '用选择法/起泡法均可。',
        '交换时整体交换结构体变量。',
        'temp 也是结构体变量。',
      ],
    },
    example: {
      lines: [
        { code: 'struct student stu[N], temp;', note: '结构体数组 + 临时变量' },
        { code: 'if (stu[j].score > stu[k].score) k = j;', note: '按成绩成员比较' },
        { code: 'temp = stu[k]; stu[k] = stu[i]; stu[i] = temp;', note: '整体交换' },
      ],
    },
    compare: [
      { a: '普通数组排序', b: '结构体数组排序', aDesc: '比较元素 a[i]、a[k]', bDesc: '比较成员 stu[i].score' },
    ],
    demo: {
      kind: 'steps',
      title: '按成绩排序',
      initialVars: [{ name: 'stu[0].score', value: '78' }, { name: 'stu[1].score', value: '98' }],
      steps: [
        { code: '比较 score', vars: [{ name: '98>78', value: '真' }], note: '找更高分' },
        { code: '整体交换结构体', vars: [{ name: 'stu[0]', value: '{98}' }], note: '交换整个元素' },
      ],
    },
    exam: {
      type: '补全程序 / 阅读程序',
      note: '结构体数组按成员排序综合了排序算法与成员访问。',
      stem: '按成绩降序排序结构体数组，比较的是（ ）。',
      answer: 'stu[j].score 与 stu[k].score',
    },
    quiz: [
      { id: 'q1', type: 'fill', stem: '按成绩排序结构体数组，比较的是 stu[j].____。', answer: 'score', explanation: '比较成绩成员。' },
      { id: 'q2', type: 'judge', stem: '结构体数组排序时交换的是成员，不是整个元素。', answer: '×', explanation: '可以整体交换结构体变量。' },
      { id: 'q3', type: 'fill', stem: '整体交换时，临时变量 temp 应是____（结构体/普通）变量。', answer: '结构体', explanation: 'temp 也是结构体变量。' },
    ],
    variant: { id: 'v1', type: 'judge', stem: '结构体数组可以用选择法按成员排序。', answer: '√', explanation: '选择法通用。' },
  },

  {
    kpId: 'k9-06',
    plain: '结构体指针指向结构体变量或数组元素，基类型要与结构体类型一致。通过结构体指针访问成员用「->」运算符：p->num 等价于 (*p).num，也等价于变量名访问 stu.num。这是结构体指针的核心。',
    syntax: {
      template: 'struct student stu, *p = &stu;\np->num;      // 等价 (*p).num，也等价 stu.num',
      points: [
        '结构体指针基类型须与结构体类型一致。',
        'p->成员 等价 (*p).成员。',
        'p->num 也等价 stu.num（p 指向 stu）。',
        '-> 是结构体指针访问成员的运算符。',
      ],
    },
    example: {
      lines: [
        { code: 'struct student stu, *p = &stu;', note: 'p 指向 stu' },
        { code: 'p->num = 10101;', note: '等价 stu.num = 10101' },
        { code: 'printf("%d", p->num);', note: '输出学号' },
      ],
    },
    compare: [
      { a: '变量 . 访问 stu.num', b: '指针 -> 访问 p->num', aDesc: '结构体变量用 .', bDesc: '结构体指针用 ->' },
    ],
    demo: {
      kind: 'steps',
      title: '结构体指针 -> 访问',
      initialVars: [{ name: 'p', value: '&stu' }],
      steps: [
        { code: 'p = &stu', vars: [{ name: 'p', value: '&stu' }], note: 'p 指向 stu' },
        { code: 'p->num 即 stu.num', vars: [{ name: 'p->num', value: '10101' }], note: '-> 访问成员' },
      ],
    },
    exam: {
      type: '选择题',
      note: '样卷选择第 17 题：结构体指针用 ->。',
      stem: '关于结构体指针，正确的是（ ）。',
      answer: '可用 -> 运算符引用其所指结构体的成员',
    },
    quiz: [
      { id: 'q1', type: 'choice', stem: '结构体指针 p 访问成员 num 应写（ ）。', options: ['p.num', 'p->num', '*p.num', 'p:num'], answer: 'B', explanation: '指针用 ->。', misconception: '指针用 ->，变量用 .。' },
      { id: 'q2', type: 'judge', stem: 'p->num 等价于 (*p).num。', answer: '√', explanation: '-> 与 (*p). 等价。' },
      { id: 'q3', type: 'judge', stem: '结构体指针的基类型必须与结构体类型相同。', answer: '√', explanation: '基类型须一致。' },
    ],
    variant: { id: 'v1', type: 'fill', stem: 'p 指向 stu 时，p->score 等价于 stu.____。', answer: 'score', explanation: 'p->score 即 stu.score。' },
  },

  {
    kpId: 'k9-07',
    plain: '访问结构体成员有 3 种等价形式（当 p 指向变量 stu 时）：① stu.成员名；② (*p).成员名；③ p->成员名。三者表达同一个成员。核心是 . 用于变量、-> 用于指针。',
    syntax: {
      template: 'stu.num       // 变量 . 成员\n(*p).num      // 先解引用再 .\np->num        // 指针 -> 成员（最常用）',
      points: [
        '三种形式等价：stu.num、(*p).num、p->num。',
        '. 用于结构体变量。',
        '-> 用于结构体指针。',
        '(*p).num 与 p->num 等价。',
      ],
    },
    example: {
      lines: [
        { code: 'stu.num = 10101;', note: '变量 . 访问' },
        { code: '(*p).num = 10101;', note: '解引用后 . 访问' },
        { code: 'p->num = 10101;', note: '指针 -> 访问，三者等价' },
      ],
    },
    compare: [
      { a: 'stu.num', b: '(*p).num / p->num', aDesc: '变量直接 . 访问', bDesc: '指针解引用后访问，两种等价' },
    ],
    demo: {
      kind: 'steps',
      title: '三种等价形式',
      initialVars: [{ name: 'p', value: '&stu' }],
      steps: [
        { code: 'stu.num', vars: [{ name: '值', value: '10101' }], note: '变量 . ' },
        { code: '(*p).num', vars: [{ name: '值', value: '10101' }], note: '解引用 . ' },
        { code: 'p->num', vars: [{ name: '值', value: '10101' }], note: '-> 访问' },
      ],
    },
    exam: {
      type: '选择题',
      note: '三种等价形式是结构体指针的核心。',
      stem: '下列与 stu.num 等价的是（ ）。',
      answer: '(*p).num 和 p->num（p 指向 stu）',
    },
    quiz: [
      { id: 'q1', type: 'choice', stem: 'p 指向 stu 时，与 stu.num 等价的是（ ）。', options: ['p->num', 'p.num', '&p->num', 'p*num'], answer: 'A', explanation: 'p->num 等价 stu.num。' },
      { id: 'q2', type: 'judge', stem: '(*p).num 与 p->num 等价。', answer: '√', explanation: '两种指针访问等价。' },
      { id: 'q3', type: 'fill', stem: '. 用于结构体____，-> 用于结构体指针。', answer: '变量', explanation: '. 用于变量。' },
    ],
    variant: { id: 'v1', type: 'fill', stem: 'p->num 等价于 (*p).____。', answer: 'num', explanation: '解引用后访问 num。' },
  },
]
