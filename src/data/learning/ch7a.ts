import type { LearningContent } from '../../domain/learning'

// 第7章 用函数实现模块化程序设计 · 学习内容（k7-01 ~ k7-12）
export const ch7a: LearningContent[] = [
  {
    kpId: 'k7-01',
    plain: '函数就是「功能」（Function）：每一个函数用来实现一个特定的功能，函数名应反映它的功能。把一个大程序拆成若干模块、每个模块用一个或多个函数实现，就叫「模块化程序设计」。这样代码更清晰、易维护，也便于复用。',
    syntax: {
      template: '类型名 函数名(参数) {\n    函数体;\n}',
      points: [
        '函数 = 功能，函数名应见名知意。',
        '模块化：把大程序分成若干模块，每个模块含一个或多个函数。',
        '函数可被其他函数调用，也可被调用任意多次。',
        '善于利用函数可减少重复编写代码。',
      ],
    },
    example: {
      lines: [
        { code: 'void print_star() {', note: '定义一个输出星号的函数' },
        { code: '    printf("******************\\n");', note: '实现输出星号的功能' },
        { code: '}', note: '函数结束' },
        { code: 'print_star();', note: '在主函数中调用它' },
      ],
    },
    compare: [
      { a: '函数', b: '功能(Function)', aDesc: 'C 中的函数对应一个功能模块', bDesc: '函数名反映功能，如 max、print_star' },
    ],
    demo: {
      kind: 'steps',
      title: '函数调用流程',
      initialVars: [{ name: 'main', value: '运行中' }],
      steps: [
        { code: 'main 调用 print_star()', vars: [{ name: '执行', value: 'print_star' }], note: '流程跳到函数' },
        { code: 'print_star 输出星号', vars: [{ name: '执行', value: 'print_star' }], note: '执行函数体' },
        { code: '返回 main', vars: [{ name: '执行', value: 'main' }], note: '调用结束返回主函数' },
      ],
    },
    exam: {
      type: '判断题',
      note: '「一个程序由 main 和若干函数构成」是基础考点。',
      stem: '判断：一个 C 程序可以包含多个自定义函数。',
      answer: '√',
    },
    quiz: [
      { id: 'q1', type: 'fill', stem: '函数就是____（Function），每个函数实现一个特定功能。', answer: '功能', explanation: '函数名反映功能。' },
      { id: 'q2', type: 'judge', stem: '把大程序分成若干模块、每个模块用函数实现，称为模块化程序设计。', answer: '√', explanation: '模块化是函数的核心理念。' },
      { id: 'q3', type: 'judge', stem: '一个函数只能被调用一次。', answer: '×', explanation: '函数可被调用任意多次。' },
    ],
    variant: { id: 'v1', type: 'judge', stem: '函数名应尽量反映它所实现的功能。', answer: '√', explanation: '见名知意是好习惯。' },
  },

  {
    kpId: 'k7-02',
    plain: '一个 C 程序由「一个主函数 main」和「若干个其他函数」构成。main 是程序的入口，由它去调用其他函数，其他函数之间也可以互相调用。所以一个程序可以有多个自定义函数，但 main 只能有一个。',
    syntax: {
      template: '#include <stdio.h>\nvoid f1() { ... }\nint f2() { ... }\nint main() {\n    f1(); f2();   // main 调用其他函数\n    return 0;\n}',
      points: [
        '一个程序由 main 和若干其他函数构成。',
        'main 调用其他函数，其他函数也可互相调用。',
        'main 只能有一个。',
        '函数间地位平行，不能嵌套定义。',
      ],
    },
    example: {
      lines: [
        { code: 'void f1() { printf("f1\\n"); }', note: '函数 1' },
        { code: 'void f2() { printf("f2\\n"); }', note: '函数 2' },
        { code: 'int main() {', note: '主函数' },
        { code: '    f1(); f2();', note: 'main 调用两个函数' },
        { code: '    return 0;', note: '程序结束' },
      ],
    },
    compare: [
      { a: 'main 函数', b: '自定义函数', aDesc: '程序入口，只能有一个，由系统调用', bDesc: '可有多个，由 main 或其他函数调用' },
    ],
    demo: {
      kind: 'steps',
      title: '多函数的程序结构',
      initialVars: [{ name: '程序', value: 'main + f1 + f2' }],
      steps: [
        { code: '从 main 开始执行', vars: [{ name: '执行', value: 'main' }], note: '总是从 main 开始' },
        { code: 'main 调用 f1', vars: [{ name: '执行', value: 'f1' }], note: '进入 f1' },
        { code: 'f1 返回，main 调用 f2', vars: [{ name: '执行', value: 'f2' }], note: '再进入 f2' },
        { code: 'f2 返回，main 结束', vars: [{ name: '执行', value: 'main(结束)' }], note: '整个程序结束' },
      ],
    },
    exam: {
      type: '判断题',
      note: '样卷判断第 2 题：一个程序可包含多个自定义函数。',
      stem: '判断：一个 C 程序可以包含多个自定义函数。',
      answer: '√',
    },
    quiz: [
      { id: 'q1', type: 'judge', stem: '一个 C 程序可以包含多个自定义函数。', answer: '√', explanation: 'main + 若干其他函数。' },
      { id: 'q2', type: 'fill', stem: '一个 C 程序中 main 函数有____个。', answer: '1', explanation: 'main 只能有一个。' },
      { id: 'q3', type: 'judge', stem: '函数之间可以互相调用，但不能调用 main 函数。', answer: '√', explanation: 'main 由系统调用。' },
    ],
    variant: { id: 'v1', type: 'judge', stem: '一个程序里 main 函数可以出现多次。', answer: '×', explanation: 'main 只能有一个。' },
  },

  {
    kpId: 'k7-03',
    plain: '有三条重要规则：① 不论 main 写在程序哪个位置，程序总是从 main 开始执行；② main 函数由系统调用，其他函数不能调用它；③ 所有函数地位平行，不能在一个函数内部「嵌套定义」另一个函数（但可以嵌套调用）。',
    syntax: {
      template: 'int main() { ... }   // 程序总是从这里开始\nvoid f() { ... }    // 不能写在别的函数内部',
      points: [
        '程序总是从 main 函数开始执行，不管它写在哪里。',
        'main 由系统调用，不能被其他函数调用。',
        '函数不能嵌套定义（一个函数内不能再定义函数）。',
        '函数间可互相调用（嵌套调用）。',
      ],
    },
    example: {
      lines: [
        { code: 'void f() {', note: '函数 f' },
        { code: '    // void g() { ... }  ❌ 不能嵌套定义', note: '函数内不能再定义函数' },
        { code: '}', note: 'f 结束' },
        { code: 'int main() { f(); return 0; }', note: 'main 放在后面，仍从它开始执行' },
      ],
    },
    compare: [
      { a: '嵌套调用', b: '嵌套定义', aDesc: '函数 A 里调用函数 B（允许）', bDesc: '函数 A 里再定义函数 B（不允许）' },
    ],
    demo: {
      kind: 'steps',
      title: 'main 的位置不影响入口',
      initialVars: [{ name: '入口', value: 'main' }],
      steps: [
        { code: '程序扫描所有函数', vars: [{ name: '入口', value: 'main' }], note: '不管 main 在哪' },
        { code: '从 main 开始执行', vars: [{ name: '执行', value: 'main' }], note: '总是 main 先运行' },
      ],
    },
    exam: {
      type: '选择题',
      note: '样卷选择第 1 题：程序从 main 开始执行。',
      stem: '下列关于 C 语言程序的叙述，正确的是（ ）。',
      answer: '程序从 main 函数开始执行',
    },
    quiz: [
      { id: 'q1', type: 'choice', stem: 'C 程序从（ ）开始执行。', options: ['第一条语句', 'main 函数', '最后一个函数', '第一个函数'], answer: 'B', explanation: '程序总是从 main 开始。', misconception: '不是从第一条语句或第一个函数，而是从 main。' },
      { id: 'q2', type: 'judge', stem: '函数可以嵌套定义。', answer: '×', explanation: '函数不能嵌套定义，只能嵌套调用。' },
      { id: 'q3', type: 'judge', stem: '其他函数可以调用 main 函数。', answer: '×', explanation: 'main 由系统调用。' },
    ],
    variant: { id: 'v1', type: 'judge', stem: '函数之间可以互相调用（嵌套调用）。', answer: '√', explanation: '嵌套调用是允许的。' },
  },

  {
    kpId: 'k7-04',
    plain: '定义函数分两种：无参函数（圆括号里没有参数，一般执行固定操作）和有参函数（圆括号里写形式参数，调用时传入实际参数）。函数定义要指定：函数名、返回类型、参数名与类型、函数体（功能）。',
    syntax: {
      template: '// 无参函数\n类型名 函数名() { 函数体 }\n// 有参函数\n类型标识符 函数名(形式参数表列) { 函数体 }',
      points: [
        '无参函数：括号为空，一般执行固定操作。',
        '有参函数：括号里写形参，调用时传实参。',
        'void 表示函数无返回值。',
        '函数体包含声明部分和语句部分。',
      ],
    },
    example: {
      lines: [
        { code: 'void print_star()', note: '无参函数，返回 void' },
        { code: '{ printf("***\\n"); }', note: '函数体' },
        { code: 'int max(int x, int y)', note: '有参函数，返回 int' },
        { code: '{ return x > y ? x : y; }', note: '返回较大者' },
      ],
    },
    compare: [
      { a: '无参函数 f()', b: '有参函数 max(x,y)', aDesc: '括号为空，执行固定操作', bDesc: '括号写形参，接收调用传值' },
    ],
    demo: {
      kind: 'steps',
      title: '有参函数的形参',
      initialVars: [{ name: 'x', value: '?' }, { name: 'y', value: '?' }],
      steps: [
        { code: 'int max(int x, int y)', vars: [{ name: 'x', value: '形参' }, { name: 'y', value: '形参' }], note: 'x、y 是形式参数' },
        { code: 'max(a, b) 调用', vars: [{ name: 'x', value: 'a的值' }, { name: 'y', value: 'b的值' }], note: '实参 a、b 传给形参 x、y' },
      ],
    },
    exam: {
      type: '选择题',
      note: '函数定义（有参/无参）是函数的基础。',
      stem: 'int max(int a, int b) 是（ ）。',
      answer: '有参函数，返回 int 型',
    },
    quiz: [
      { id: 'q1', type: 'choice', stem: 'void print_star() 中的 void 表示（ ）。', options: ['无返回值', '无参数', '返回空指针', '函数错误'], answer: 'A', explanation: 'void 表示无返回值。' },
      { id: 'q2', type: 'fill', stem: 'int max(int x,int y) 中，x、y 称为____参数。', answer: '形式', explanation: 'x、y 是形参。' },
      { id: 'q3', type: 'judge', stem: '无参函数的圆括号里没有参数。', answer: '√', explanation: '无参函数括号为空。' },
    ],
    variant: { id: 'v1', type: 'judge', stem: 'int f(void) 是有参函数。', answer: '×', explanation: 'void 表示无参数，是无参函数。' },
  },

  {
    kpId: 'k7-05',
    plain: '函数的「返回类型」由函数名前面的类型标识符指定，例如 int max(...) 返回 int 型。函数可以返回 int、float、char 等，用 void 表示不返回任何值。调用后得到的函数值就是 return 语句带回的值。',
    syntax: {
      template: 'int max(int a, int b) {   // 返回 int\n    return a > b ? a : b;\n}\nvoid f() {                  // 无返回值\n    printf("...");\n}',
      points: [
        '返回类型 = 函数名前的类型标识符。',
        'int max 返回 int；void 表示无返回值。',
        'return 语句带回函数值。',
        '返回类型应与 return 的值类型一致。',
      ],
    },
    example: {
      lines: [
        { code: 'int max(int a, int b)', note: 'int 指定返回类型为 int' },
        { code: '{', note: '函数体' },
        { code: '    return a > b ? a : b;', note: 'return 带回较大者（int）' },
        { code: '}', note: '调用 max(2,5) 得到 5' },
      ],
    },
    compare: [
      { a: 'int 返回值', b: 'void 无返回值', aDesc: '函数名前的 int，返回整型值', bDesc: '函数名前的 void，不返回任何值' },
    ],
    demo: {
      kind: 'steps',
      title: '函数的返回值',
      initialVars: [{ name: '返回值', value: '?' }],
      steps: [
        { code: '调用 max(4, 9)', vars: [{ name: '返回值', value: '?' }], note: '进入函数' },
        { code: 'return 9', vars: [{ name: '返回值', value: '9', highlight: true }], note: '返回较大者 9' },
      ],
    },
    exam: {
      type: '选择题',
      note: '样卷选择第 12 题：int max 的返回值类型是 int。',
      stem: '若函数定义为 int max(int a, int b)，则其返回值的类型是（ ）。',
      answer: 'int',
    },
    quiz: [
      { id: 'q1', type: 'choice', stem: 'int max(int a,int b) 的返回值类型是（ ）。', options: ['void', 'int', 'float', 'double'], answer: 'B', explanation: '函数名前的 int 指定返回类型。' },
      { id: 'q2', type: 'judge', stem: 'void 表示函数有返回值。', answer: '×', explanation: 'void 表示无返回值。' },
      { id: 'q3', type: 'fill', stem: 'float f() 的返回值类型是____。', answer: 'float', explanation: '函数名前是 float。' },
    ],
    variant: { id: 'v1', type: 'fill', stem: 'double g() 的返回值类型是____。', answer: 'double', explanation: '函数名前是 double。' },
  },

  {
    kpId: 'k7-06',
    plain: '调用函数有三种方式：① 函数语句——把函数调用单独作为一条语句（无返回值函数常用）；② 函数表达式——函数出现在表达式中，利用它的返回值；③ 函数参数——把函数调用作为另一个函数的实参。',
    syntax: {
      template: 'print_star();           // 1. 函数语句\nc = max(a, b);          // 2. 函数表达式\nprintf("%d", max(a,b)); // 3. 函数参数',
      points: [
        '函数语句：单独一条语句，用于无返回值函数。',
        '函数表达式：函数出现在表达式中，如 c=max(a,b)。',
        '函数参数：函数调用作为实参，如 printf("%d",max(a,b))。',
        '按函数在程序中的位置区分。',
      ],
    },
    example: {
      lines: [
        { code: 'print_star();', note: '函数语句：单独调用' },
        { code: 'c = max(a, b);', note: '函数表达式：返回值赋给 c' },
        { code: 'printf("%d", max(a, b));', note: '函数参数：作 printf 的实参' },
      ],
    },
    compare: [
      { a: '函数语句', b: '函数表达式', aDesc: '单独成句，通常无返回值', bDesc: '在表达式中用其返回值' },
    ],
    demo: {
      kind: 'steps',
      title: '三种调用方式',
      initialVars: [{ name: '结果', value: '?' }],
      steps: [
        { code: 'print_star();', vars: [{ name: '结果', value: '输出星号' }], note: '函数语句' },
        { code: 'c = max(2,5);', vars: [{ name: 'c', value: '5' }], note: '函数表达式，c=5' },
        { code: 'printf("%d", max(1,9));', vars: [{ name: '输出', value: '9' }], note: '函数参数' },
      ],
    },
    exam: {
      type: '选择题',
      note: '三种调用方式的理解是基础考点。',
      stem: 'c = max(a, b); 属于哪种函数调用方式？',
      answer: '函数表达式',
    },
    quiz: [
      { id: 'q1', type: 'choice', stem: 'printf("%d", max(a,b)); 属于（ ）。', options: ['函数语句', '函数表达式', '函数参数', '都不是'], answer: 'C', explanation: 'max(a,b) 作 printf 的实参。' },
      { id: 'q2', type: 'choice', stem: 'print_star(); 单独成句，属于（ ）。', options: ['函数语句', '函数表达式', '函数参数', '复合语句'], answer: 'A', explanation: '单独一条语句。' },
      { id: 'q3', type: 'fill', stem: 'c = max(a,b); 中函数调用出现在____里。', answer: '表达式', explanation: '函数表达式。' },
    ],
    variant: { id: 'v1', type: 'judge', stem: '函数调用可以作为另一个函数的实参。', answer: '√', explanation: '函数参数方式。' },
  },

  {
    kpId: 'k7-07',
    plain: '函数调用时，实参的值传给形参，这叫「值传递」：形参在调用时才临时分配内存，调用结束后释放；形参的值在函数里怎么变，都不会影响主调函数的实参。因为实参和形参是各自独立的存储单元。',
    syntax: {
      template: 'int max(int x, int y) { ... }\n// 调用 max(a, b)：把 a 的值复制给 x，b 的值复制给 y\n// 函数内 x、y 改变，不影响 a、b',
      points: [
        '值传递：实参的值复制给形参。',
        '形参调用时才分配内存，调用结束释放。',
        '形参改变不影响实参。',
        '实参与形参数量、类型要匹配。',
      ],
    },
    example: {
      lines: [
        { code: 'int a = 2, b = 3;', note: '实参 a、b' },
        { code: 'max(a, b);', note: '调用，把 2、3 传给形参' },
        { code: 'int max(int x, int y)', note: '形参 x=2, y=3' },
        { code: 'x = 100;', note: '函数内改形参' },
        { code: '// a 仍是 2，不受影响', note: '值传递，实参不变' },
      ],
    },
    compare: [
      { a: '值传递（实参→形参）', b: '地址传递（传指针）', aDesc: '复制值，函数内改形参不影响实参', bDesc: '传地址，函数内可改实参指向的变量' },
    ],
    demo: {
      kind: 'steps',
      title: '值传递不改变实参',
      initialVars: [{ name: 'a(实参)', value: '2' }, { name: 'x(形参)', value: '?' }],
      steps: [
        { code: 'max(a,b) 调用：x=a=2', vars: [{ name: 'a', value: '2' }, { name: 'x', value: '2' }], note: '实参值复制给形参' },
        { code: 'x = 100', vars: [{ name: 'a', value: '2' }, { name: 'x', value: '100', highlight: true }], note: '形参变 100' },
        { code: '函数结束，形参释放', vars: [{ name: 'a', value: '2' }], note: 'a 仍是 2，未受影响' },
      ],
    },
    exam: {
      type: '判断题',
      note: '样卷判断第 13 题：实参形参数量类型匹配。',
      stem: '判断：函数调用时，实参和形参应在数量和类型上匹配。',
      answer: '√',
    },
    quiz: [
      { id: 'q1', type: 'judge', stem: '函数内修改形参的值，会同时改变实参。', answer: '×', explanation: '值传递，形参变实参不变。', misconception: '普通参数是值传递；只有传指针才能改实参指向的变量。' },
      { id: 'q2', type: 'judge', stem: '形参在函数调用结束后被释放。', answer: '√', explanation: '形参临时分配，调用结束释放。' },
      { id: 'q3', type: 'judge', stem: '实参与形参的数量和类型应匹配。', answer: '√', explanation: '参数匹配保证值传递正确。' },
    ],
    variant: { id: 'v1', type: 'fill', stem: '函数调用时，实参的值____（复制/移动）给形参。', answer: '复制', explanation: '值传递是复制。' },
  },

  {
    kpId: 'k7-08',
    plain: 'return 语句用来结束函数的执行，并把一个值带回给调用者。return 可以用在任何函数里（不只在 main），只要函数需要返回值。一个函数可以有多条 return 语句（如 if/else 各返回一个）。',
    syntax: {
      template: '类型名 函数名(参数) {\n    ...\n    return 表达式;   // 带回函数值并结束\n}',
      points: [
        'return 可用于任何函数，不只在 main。',
        'return 结束函数执行并带回值。',
        '一个函数可有多个 return 语句。',
        'void 函数可用 return;（不带值）提前结束。',
      ],
    },
    example: {
      lines: [
        { code: 'int max(int x, int y)', note: '函数' },
        { code: '{', note: '函数体' },
        { code: '    if (x > y) return x;', note: 'x 大就返回 x' },
        { code: '    else return y;', note: '否则返回 y' },
      ],
    },
    compare: [
      { a: 'return 表达式', b: 'return;（无值）', aDesc: '返回一个值（有返回类型函数）', bDesc: '仅结束（void 函数）' },
    ],
    demo: {
      kind: 'steps',
      title: 'return 带回值',
      initialVars: [{ name: '调用', value: 'max(5,3)' }],
      steps: [
        { code: '判断 x>y（5>3）为真', vars: [{ name: '条件', value: '真' }], note: '进入 if 分支' },
        { code: 'return x（返回 5）', vars: [{ name: '返回', value: '5', highlight: true }], note: '函数结束，返回 5' },
      ],
    },
    exam: {
      type: '判断题',
      note: '样卷判断第 14 题：return 只能出现在 main 中。',
      stem: '判断：return 语句只能出现在 main 函数中。',
      answer: '×（任何函数都可用 return）',
    },
    quiz: [
      { id: 'q1', type: 'judge', stem: 'return 语句只能出现在 main 函数中。', answer: '×', explanation: '任何函数都可用 return。', misconception: 'return 用于任何函数。' },
      { id: 'q2', type: 'judge', stem: '一个函数可以有多条 return 语句。', answer: '√', explanation: '如 if/else 各返回一个。' },
      { id: 'q3', type: 'fill', stem: 'return 的作用是____函数执行并带回值。', answer: '结束', explanation: 'return 结束函数。' },
    ],
    variant: { id: 'v1', type: 'judge', stem: 'void 函数中不能出现 return 语句。', answer: '×', explanation: 'void 函数可用 return;（不带值）提前结束。' },
  },

  {
    kpId: 'k7-09',
    plain: '如果自定义函数写在调用它的函数「后面」，就必须在使用前「声明」这个函数（函数原型）。函数原型告诉编译器函数的名字、返回类型和参数类型。有两种写法：int max(int x,int y); 或 int max(int,int);。',
    syntax: {
      template: 'int max(int x, int y);   // 函数声明（原型）\nint max(int, int);       // 也可省略形参名',
      points: [
        '函数定义在调用之后，需先声明。',
        '函数原型两种：int max(int x,int y) 或 int max(int,int)。',
        '原型可放在文件开头，本文件所有函数可用。',
        '使用库函数需 #include 对应头文件。',
      ],
    },
    example: {
      lines: [
        { code: 'int main() {', note: '主函数' },
        { code: '    int max(int x, int y);', note: '在 main 内声明 max' },
        { code: '    c = max(a, b);', note: '声明后即可调用' },
        { code: '    return 0; }', note: 'main 结束' },
        { code: 'int max(int x, int y) { ... }', note: 'max 定义在 main 后面' },
      ],
    },
    compare: [
      { a: '函数定义', b: '函数声明(原型)', aDesc: '写出函数体，实现功能', bDesc: '只写首部 + 分号，告诉编译器签名' },
    ],
    demo: {
      kind: 'steps',
      title: '声明后调用',
      initialVars: [{ name: '顺序', value: '先声明' }],
      steps: [
        { code: 'int max(int,int); 声明', vars: [{ name: '编译器', value: '已知 max 签名' }], note: '声明通知编译器' },
        { code: 'c = max(a,b); 调用', vars: [{ name: '编译器', value: '通过' }], note: '可正常调用' },
        { code: '后面定义 max 函数体', vars: [{ name: '编译器', value: '链接成功' }], note: '定义在调用之后' },
      ],
    },
    exam: {
      type: '选择题',
      note: '函数声明/原型是模块化编程的基础。',
      stem: 'int max(int x,int y); 是（ ）。',
      answer: '函数声明（函数原型）',
    },
    quiz: [
      { id: 'q1', type: 'judge', stem: '函数定义在调用之后时，需要先声明函数。', answer: '√', explanation: '声明后才能调用。' },
      { id: 'q2', type: 'choice', stem: '函数原型 int max(int,int) 中省略的是（ ）。', options: ['返回类型', '形参名', '函数名', '参数类型'], answer: 'B', explanation: '可省略形参名，保留类型。' },
      { id: 'q3', type: 'fill', stem: '使用库函数需 #include 对应的____文件。', answer: '头', explanation: '库函数声明在头文件中。' },
    ],
    variant: { id: 'v1', type: 'judge', stem: '函数原型可以放在文件开头，供本文件所有函数使用。', answer: '√', explanation: '原型放开头全文件可用。' },
  },

  {
    kpId: 'k7-10',
    plain: '嵌套调用就是「在一个函数里调用另一个函数」。比如 max_4 求 4 个数的最大值，可以在 max_4 内部多次调用求两个数最大值的 max 函数。函数不能嵌套定义，但完全可以嵌套调用。',
    syntax: {
      template: 'int max_4(int a,int b,int c,int d) {\n    int m;\n    m = max(a, b);     // 调 max\n    m = max(m, c);     // 再调 max\n    m = max(m, d);     // 再调 max\n    return m;\n}',
      points: [
        '嵌套调用：函数内调用另一个函数。',
        '函数不能嵌套定义，但可嵌套调用。',
        '通过逐次调用，把复杂问题拆小。',
        '被调函数也可再调用别的函数。',
      ],
    },
    example: {
      lines: [
        { code: 'int max_4(int a,int b,int c,int d)', note: '求 4 数最大' },
        { code: '{ int max(int a,int b); int m;', note: '声明并定义变量' },
        { code: '    m = max(a, b);', note: '先求 a、b 较大者' },
        { code: '    m = max(m, c);', note: '再与 c 比较' },
        { code: '    m = max(m, d);', note: '最后与 d 比较，得最大' },
      ],
    },
    compare: [
      { a: '嵌套调用', b: '嵌套定义', aDesc: '函数 A 调用函数 B（合法）', bDesc: '函数 A 内定义函数 B（非法）' },
    ],
    demo: {
      kind: 'steps',
      title: 'max_4 嵌套调用 max',
      initialVars: [{ name: 'm', value: '?' }],
      steps: [
        { code: 'm = max(a,b)', vars: [{ name: 'm', value: 'a,b较大' }], note: '第一次调 max' },
        { code: 'm = max(m,c)', vars: [{ name: 'm', value: '前三较大' }], note: '第二次调 max' },
        { code: 'm = max(m,d)', vars: [{ name: 'm', value: '四数最大' }], note: '第三次调 max' },
      ],
    },
    exam: {
      type: '选择题',
      note: '嵌套调用是函数复用思想的体现。',
      stem: '在一个函数内调用另一个函数，称为（ ）。',
      answer: '嵌套调用',
    },
    quiz: [
      { id: 'q1', type: 'choice', stem: '在一个函数内调用另一个函数，称为（ ）。', options: ['嵌套调用', '嵌套定义', '递归调用', '函数原型'], answer: 'A', explanation: '嵌套调用。' },
      { id: 'q2', type: 'judge', stem: '函数可以嵌套调用。', answer: '√', explanation: '嵌套调用合法。' },
      { id: 'q3', type: 'judge', stem: '函数可以嵌套定义。', answer: '×', explanation: '嵌套定义非法。' },
    ],
    variant: { id: 'v1', type: 'judge', stem: '被调用函数内部可以再调用其他函数。', answer: '√', explanation: '嵌套调用可多层。' },
  },

  {
    kpId: 'k7-11',
    plain: '递归就是「函数直接或间接地调用自己」。递归必须有一个「结束条件」（边界），否则会无限调用下去、形成无穷递归。递归的思路是：把大问题转化为规模更小的同类子问题，直到边界条件已知，再逐层返回。',
    syntax: {
      template: 'int f(int n) {\n    if (n == 1) return 1;      // 结束条件\n    else return f(n-1) + 1;   // 递归调用\n}',
      points: [
        '递归：函数直接或间接调用自身。',
        '必须有递归结束条件，否则无穷递归。',
        '用 if 语句控制递归何时停止。',
        '问题须能转化为规模更小的同类子问题。',
      ],
    },
    example: {
      lines: [
        { code: 'int age(int n)', note: '求第 n 个学生年龄' },
        { code: '{', note: '函数体' },
        { code: '    if (n == 1) return 10;', note: '边界：第 1 个 10 岁' },
        { code: '    else return age(n-1) + 2;', note: '递归：比前一个大 2 岁' },
        { code: '}', note: 'age(5)=18' },
      ],
    },
    compare: [
      { a: '递归', b: '递推(循环)', aDesc: '函数调用自身，从目标倒推', bDesc: '循环从已知项依次推出' },
    ],
    demo: {
      kind: 'steps',
      title: '递归 age(5)',
      initialVars: [{ name: '调用', value: 'age(5)' }],
      steps: [
        { code: 'age(5) = age(4)+2', vars: [{ name: '调用', value: 'age(4)' }], note: '往下递推' },
        { code: 'age(4)=age(3)+2 ... age(1)=10', vars: [{ name: '边界', value: 'age(1)=10' }], note: '到边界停止' },
        { code: '逐层返回：age(5)=18', vars: [{ name: '结果', value: '18' }], note: '回溯求和' },
      ],
    },
    exam: {
      type: '选择题',
      note: '递归必须有结束条件，是理解型考点。',
      stem: '递归调用必须满足的条件是（ ）。',
      answer: '必须有递归结束条件',
    },
    quiz: [
      { id: 'q1', type: 'judge', stem: '递归是函数直接或间接调用自身。', answer: '√', explanation: '递归定义。' },
      { id: 'q2', type: 'choice', stem: '递归若没有结束条件，会导致（ ）。', options: ['程序正常结束', '无穷递归', '编译错误', '返回 0'], answer: 'B', explanation: '无穷递归无法结束。' },
      { id: 'q3', type: 'judge', stem: '递归应使用 if 语句控制结束。', answer: '√', explanation: '用 if 控制递归边界。' },
    ],
    variant: { id: 'v1', type: 'fill', stem: '递归解题的三个条件之一是：必须有递归____条件。', answer: '结束', explanation: '结束条件停止递归。' },
  },

  {
    kpId: 'k7-12',
    plain: '阶乘 n! 既可以用递推（循环累乘）实现，也可以用递归实现：n! = n × (n-1)!，且 0! 和 1! 都等于 1（这是递归边界）。递归求阶乘：fac(n) = n==0||n==1 ? 1 : fac(n-1)*n。',
    syntax: {
      template: 'long fac(int n) {\n    if (n == 0 || n == 1) return 1;   // 边界\n    else return fac(n-1) * n;        // 递归\n}',
      points: [
        '递推：for 循环从 1 乘到 n。',
        '递归：n! = n×(n-1)!，0! 和 1! = 1。',
        '递归边界：n==0 或 n==1 时返回 1。',
        '递归式：fac(n-1)*n。',
      ],
    },
    example: {
      lines: [
        { code: 'long fac(int n)', note: '递归求 n!' },
        { code: '{', note: '函数体' },
        { code: '    if (n == 0 || n == 1) return 1;', note: '边界 0!=1, 1!=1' },
        { code: '    else return fac(n-1) * n;', note: 'n! = (n-1)! × n' },
        { code: '}', note: 'fac(5)=120' },
      ],
    },
    compare: [
      { a: '递归 n!', b: '递推 n!', aDesc: 'fac(n-1)*n，从目标倒推', bDesc: 'for 循环累乘，从 1 依次乘' },
    ],
    demo: {
      kind: 'steps',
      title: '递归求 5!',
      initialVars: [{ name: '调用', value: 'fac(5)' }],
      steps: [
        { code: 'fac(5) = fac(4)×5', vars: [{ name: '调用', value: 'fac(4)' }], note: '递推' },
        { code: 'fac(4)=fac(3)×4 ... fac(1)=1', vars: [{ name: '边界', value: 'fac(1)=1' }], note: '到边界' },
        { code: '回溯：fac(5)=120', vars: [{ name: '结果', value: '120' }], note: '逐层相乘' },
      ],
    },
    exam: {
      type: '补全程序题 / 程序改错',
      note: 'n! 的递推(累乘)是改错第 2 题；递归是提高考点。',
      stem: '求 5! 的结果是（ ）。',
      answer: '120',
    },
    quiz: [
      { id: 'q1', type: 'fill', stem: '0! 和 1! 的值都是____。', answer: '1', explanation: '0!=1, 1!=1。' },
      { id: 'q2', type: 'fill', stem: '递归求 n! 的递归式是 fac(n-1) × ____。', answer: 'n', explanation: 'n! = (n-1)!×n。' },
      { id: 'q3', type: 'fill', stem: '递归求 n! 的边界条件是 n==0 或 n==____。', answer: '1', explanation: '0 或 1 返回 1。' },
    ],
    variant: { id: 'v1', type: 'fill', stem: '4! 的值是____。', answer: '24', explanation: '4×3×2×1=24。' },
  },
]
