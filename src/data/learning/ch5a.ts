import type { LearningContent } from '../../domain/learning'

// 第5章 循环结构程序设计 · 知识点学习内容（k5-01 ~ k5-08）
export const ch5a: LearningContent[] = [
  {
    kpId: 'k5-01',
    plain: '循环结构又叫「重复结构」，用来把同一段代码反复执行很多次。要想构成一个有效的循环，必须同时具备两样东西：一是循环体（到底要重复做什么），二是循环结束条件（做到什么时候停下来）。如果循环体里没有让循环趋于结束的语句，或者结束条件永远为真，程序就会一直转下去，形成「死循环」。',
    syntax: {
      template: '初始化;\nwhile (循环条件) {\n    循环体;              // 要重复执行的操作\n    使循环趋于结束的语句;  // 比如 i++\n}',
      points: [
        '循环体：需要重复执行的那部分操作。',
        '循环结束条件：决定循环何时停止的表达式（值为 0 时退出）。',
        '循环体内通常必须包含使循环趋于结束的语句，否则可能陷入死循环。',
        '循环结构是三种基本结构（顺序、选择、循环）之一，是复杂程序的基本构造单元。',
      ],
    },
    example: {
      lines: [
        { code: 'int i = 1, sum = 0;', note: 'i 是循环变量，sum 是累加器，先初始化' },
        { code: 'while (i <= 100)', note: '循环条件：i 不超过 100 就继续' },
        { code: '{', note: '循环体开始' },
        { code: '    sum = sum + i;', note: '循环体：把 i 累加到 sum' },
        { code: '    i++;', note: '使循环趋于结束：i 每次加 1' },
        { code: '}', note: '循环体结束，回到条件判断' },
      ],
    },
    compare: [
      { a: '顺序结构', b: '循环结构', aDesc: '各语句只按顺序执行一次', bDesc: '循环体在一定条件下反复执行多次' },
    ],
    demo: {
      kind: 'steps',
      title: '观察循环变量与累加值的变化',
      initialVars: [{ name: 'i', value: '1' }, { name: 'sum', value: '0' }],
      steps: [
        { code: 'sum = sum + i;', vars: [{ name: 'i', value: '1' }, { name: 'sum', value: '1', highlight: true }], note: '第 1 次：sum=0+1=1' },
        { code: 'i++;', vars: [{ name: 'i', value: '2', highlight: true }, { name: 'sum', value: '1' }], note: 'i 变为 2' },
        { code: 'sum = sum + i;', vars: [{ name: 'i', value: '2' }, { name: 'sum', value: '3', highlight: true }], note: '第 2 次：sum=1+2=3' },
        { code: '... 循环直到 i>100', vars: [{ name: 'i', value: '101' }, { name: 'sum', value: '5050' }], note: '最终 sum=5050，i=101 时条件不成立退出' },
      ],
    },
    exam: {
      type: '判断题',
      note: '循环结构是结构化程序设计的三种基本结构之一，常考「循环体 + 结束条件」这两个构成要素，以及死循环产生的原因。',
      stem: '判断：只要循环体执行正确，即使没有循环结束条件，程序也能正常结束。（ ）',
      answer: '×（没有结束条件会形成死循环）',
    },
    quiz: [
      { id: 'q1', type: 'judge', stem: '循环结构是结构化程序设计的三种基本结构之一。', answer: '√', explanation: '顺序、选择、循环是三种基本结构。', misconception: '三种基本结构是：顺序、选择、循环，缺一不可。' },
      { id: 'q2', type: 'choice', stem: '构成有效循环需要哪两个要素？', options: ['循环体和循环结束条件', '函数和变量', '数组和指针', '输入和输出'], answer: 'A', explanation: '循环体 + 循环结束条件。', misconception: '循环的本质是「重复执行 + 何时停止」，缺一不可。' },
      { id: 'q3', type: 'judge', stem: '如果循环体内没有使循环趋于结束的语句，就可能形成死循环。', answer: '√', explanation: '循环变量不变化，结束条件永远满足，循环无法退出。' },
    ],
    variant: { id: 'v1', type: 'fill', stem: '补全：要反复执行的操作称为____，决定循环何时停止的表达式称为____。', answer: '循环体|循环结束条件', accepts: ['循环体|结束条件', '循环体|终止条件', '循环体|循环终止条件', '循环体|循环停止条件'], explanation: '循环体 = 重复的操作；循环结束条件 = 停止的判定。' },
  },

  {
    kpId: 'k5-02',
    plain: 'while 是最基本的循环语句，特点是「先判断条件，再执行循环体」。如果一开始条件就不满足（为 0），循环体一次都不会执行。所以 while 循环的循环次数最少可以是 0 次。',
    syntax: {
      template: 'while (表达式) {\n    循环体;\n}',
      points: [
        '一般形式：while (表达式) 语句。',
        '先判断表达式，为真（非 0）才执行循环体，执行完再回头判断。',
        '若第一次判断就为假，循环体一次也不执行。',
        '循环体通常用花括号括起来，是多条语句时尤其不能省略。',
      ],
    },
    example: {
      lines: [
        { code: 'int i = 1, sum = 0;', note: '循环变量与累加器初始化' },
        { code: 'while (i <= 100)', note: '先判断：i<=100 吗？' },
        { code: '{', note: '复合语句作循环体' },
        { code: '    sum = sum + i;', note: '累加当前 i' },
        { code: '    i++;', note: 'i 自增，使循环趋于结束' },
        { code: '}', note: '回到 while 重新判断' },
        { code: 'printf("%d\\n", sum);', note: '输出 5050' },
      ],
    },
    compare: [
      { a: 'while', b: 'do-while', aDesc: '先判断后执行，可能一次都不执行', bDesc: '先执行后判断，至少执行一次' },
    ],
    demo: {
      kind: 'steps',
      title: 'while 先判断后执行',
      initialVars: [{ name: 'i', value: '5' }, { name: 'sum', value: '0' }],
      steps: [
        { code: '判断 i<=3 ? （5<=3 为假）', vars: [{ name: 'i', value: '5' }, { name: 'sum', value: '0' }], note: '条件一开始就为假，循环体一次也不执行' },
        { code: '结束循环', vars: [{ name: 'i', value: '5' }, { name: 'sum', value: '0' }], note: 'sum 仍为 0，证明 while 可能执行 0 次' },
      ],
    },
    exam: {
      type: '选择题',
      note: '常考 while「先判断后执行」的特点，以及循环变量初始化必须在 while 之前完成。',
      stem: '若有 int i = 5; while (i < 5) { i++; } 执行后 i 的值是（ ）。',
      answer: '5（条件一开始就为假，循环体未执行）',
    },
    quiz: [
      { id: 'q1', type: 'judge', stem: 'while 循环是先判断条件再执行循环体。', answer: '√', explanation: 'while 先判断，后执行。' },
      { id: 'q2', type: 'choice', stem: '若 while 条件一开始就为假，循环体执行的次数是（ ）。', options: ['1 次', '0 次', '无数次', '不确定'], answer: 'B', explanation: '先判断后执行，条件为假则一次也不执行。', misconception: 'while 与 do-while 不同，while 可能执行 0 次。' },
      { id: 'q3', type: 'fill', stem: 'while 循环变量初始化的操作应放在 while 语句之____（前/后）。', answer: '前', explanation: '循环变量要先初始化，再进入 while 判断。' },
    ],
    variant: { id: 'v1', type: 'fill', stem: 'int i=0; while(i<3) i++; 循环结束后 i 的值是____。', answer: '3', explanation: 'i 从 0 加到 3 时 3<3 为假退出。' },
  },

  {
    kpId: 'k5-03',
    plain: 'do-while 循环与 while 相反：它「先无条件执行一次循环体，再判断条件」。所以无论条件一开始是真还是假，循环体都至少执行一次。注意 do-while 的 while 后面要写分号。',
    syntax: {
      template: 'do {\n    循环体;\n} while (表达式);',
      points: [
        '特点：先无条件执行循环体，再判断循环条件。',
        '至少执行一次循环体。',
        'while (表达式) 后面必须加分号；。',
        '适合「至少要执行一次」的场景，如先输入再判断。',
      ],
    },
    example: {
      lines: [
        { code: 'int i = 1, sum = 0;', note: '初始化' },
        { code: 'do {', note: '直接进入循环体' },
        { code: '    sum = sum + i;', note: '先累加' },
        { code: '    i++;', note: 'i 自增' },
        { code: '} while (i <= 100);', note: '执行完再判断，末尾有分号' },
        { code: 'printf("%d\\n", sum);', note: '输出 5050' },
      ],
    },
    compare: [
      { a: 'do-while', b: 'while', aDesc: '先执行循环体，再判断条件', bDesc: '先判断条件，再执行循环体' },
    ],
    demo: {
      kind: 'steps',
      title: 'do-while 至少执行一次',
      initialVars: [{ name: 'i', value: '5' }, { name: 'sum', value: '0' }],
      steps: [
        { code: 'sum = sum + i; i++;', vars: [{ name: 'i', value: '6' }, { name: 'sum', value: '5', highlight: true }], note: '先无条件执行一次：sum=0+5=5' },
        { code: '判断 i<=3 ? （6<=3 为假）', vars: [{ name: 'i', value: '6' }, { name: 'sum', value: '5' }], note: '执行完才判断，条件为假，退出' },
        { code: '结束循环', vars: [{ name: 'i', value: '6' }, { name: 'sum', value: '5' }], note: '即使条件一开始为假，也执行了 1 次' },
      ],
    },
    exam: {
      type: '阅读程序写结果',
      note: 'do-while 至少执行一次是高频考点，阅读题常让你算累加结果。',
      stem: 'int i=1,s=0; do { s+=i; i++; } while(i<=4); 求 s。',
      answer: '10（累加 1+2+3+4）',
    },
    quiz: [
      { id: 'q1', type: 'judge', stem: 'do-while 循环至少执行一次循环体。', answer: '√', explanation: 'do-while 先执行后判断。' },
      { id: 'q2', type: 'judge', stem: 'do-while 的 while 后面不需要分号。', answer: '×', explanation: 'do-while 末尾的 while(表达式) 后面必须加分号。', misconception: 'do-while 末尾 while(...) 后要写分号；while 循环本身则不加。' },
      { id: 'q3', type: 'fill', stem: 'int i=10; do { i++; } while(i<5); 结束后 i=____。', answer: '11', explanation: '先执行一次 i 变 11，再判断 11<5 为假退出。' },
    ],
    variant: { id: 'v1', type: 'fill', stem: 'int i=0; do { i++; } while(i<0); 结束后 i=____。', answer: '1', explanation: '先执行一次 i=1，再判断 1<0 为假。' },
  },

  {
    kpId: 'k5-04',
    plain: 'for 是最常用的循环，把「初始化、条件判断、循环调整」三件事写在一行里，结构清晰。执行顺序是：先执行表达式 1（初始化，只执行一次）→ 判断表达式 2（条件）→ 执行循环体 → 执行表达式 3（调整）→ 再回到表达式 2 判断，如此反复。',
    syntax: {
      template: 'for (表达式1; 表达式2; 表达式3) {\n    循环体;\n}',
      points: [
        '表达式1：设置初始条件，只执行一次。',
        '表达式2：循环条件，每次执行循环体前先判断。',
        '表达式3：循环调整，在执行完循环体后才执行。',
        '执行顺序：1 → 2 → 循环体 → 3 → 2 → 循环体 → 3 → …',
      ],
    },
    example: {
      lines: [
        { code: 'int sum = 0, i;', note: '定义累加器与循环变量' },
        { code: 'for (i = 1; i <= 100; i++)', note: '初始化 i=1；条件 i<=100；调整 i++' },
        { code: '{', note: '循环体开始' },
        { code: '    sum = sum + i;', note: '累加' },
        { code: '}', note: '循环体结束，执行 i++，再判断' },
        { code: 'printf("%d\\n", sum);', note: '输出 5050' },
      ],
    },
    compare: [
      { a: 'for 三处合一', b: 'while 三处分散', aDesc: '初始化/条件/调整集中在圆括号里', bDesc: '初始化在语句前，调整在循环体内' },
    ],
    demo: {
      kind: 'steps',
      title: 'for 的执行顺序',
      initialVars: [{ name: 'i', value: '?' }, { name: 'sum', value: '0' }],
      steps: [
        { code: '表达式1：i = 1（只执行一次）', vars: [{ name: 'i', value: '1', highlight: true }, { name: 'sum', value: '0' }], note: '初始化' },
        { code: '表达式2：判断 i<=100', vars: [{ name: 'i', value: '1' }, { name: 'sum', value: '0' }], note: '为真，进入循环体' },
        { code: '循环体：sum = sum + i', vars: [{ name: 'i', value: '1' }, { name: 'sum', value: '1', highlight: true }], note: '执行循环体' },
        { code: '表达式3：i++', vars: [{ name: 'i', value: '2', highlight: true }, { name: 'sum', value: '1' }], note: '循环体执行完后才调整' },
      ],
    },
    exam: {
      type: '选择题',
      note: '常考 for 三个表达式的执行顺序，以及执行后循环变量的最终值。',
      stem: 'for(i=1;i<=10;i++) if(i==5) break; 执行后 i 的值是（ ）。',
      answer: '5（i 到 5 时 break 立即退出）',
    },
    quiz: [
      { id: 'q1', type: 'choice', stem: 'for 语句中，只执行一次的表达式是（ ）。', options: ['表达式1', '表达式2', '表达式3', '循环体'], answer: 'A', explanation: '表达式1 是初始化，只执行一次。' },
      { id: 'q2', type: 'judge', stem: 'for 循环中，表达式3 在执行完循环体后才执行。', answer: '√', explanation: '循环体执行完，再执行表达式3 调整。' },
      { id: 'q3', type: 'fill', stem: 'for(i=0; i<3; i++) 的循环体共执行____次。', answer: '3', explanation: 'i=0,1,2 各执行一次，共 3 次。' },
    ],
    variant: { id: 'v1', type: 'fill', stem: 'for(i=1; i<=3; i++) 的循环体共执行____次。', answer: '3', explanation: 'i=1,2,3 共 3 次。' },
  },

  {
    kpId: 'k5-05',
    plain: 'for 和 while 在功能上可以完全互相转换。for 的三个表达式分别对应 while 的「初始化、条件、调整」三部分，只是位置不同。凡是用 while 能写的循环，都能改写成等价的 for 循环，反之亦然。',
    syntax: {
      template: '// for 形式\nfor (i=1; i<=100; i++) sum = sum + i;\n\n// 等价的 while 形式\ni = 1;\nwhile (i <= 100) {\n    sum = sum + i;\n    i++;\n}',
      points: [
        'for(i=1;i<=100;i++) 等价于 i=1; while(i<=100){ 循环体; i++; }。',
        'for 更紧凑，适合循环次数已知的场景。',
        'while 更灵活，适合循环次数未知、只给结束条件的场景。',
        '两者可互换，不存在「只能用某一个」的情况。',
      ],
    },
    example: {
      lines: [
        { code: 'for (i = 1; i <= 100; i++)', note: 'for 把初始化、条件、调整写在一起' },
        { code: '    sum = sum + i;', note: '循环体' },
        { code: 'i = 1;', note: '等价的 while：先初始化' },
        { code: 'while (i <= 100) {', note: '再判断条件' },
        { code: '    sum = sum + i; i++;', note: '循环体 + 调整' },
        { code: '}', note: '两段代码结果完全相同' },
      ],
    },
    compare: [
      { a: 'for 循环', b: 'while 循环', aDesc: '初始化/条件/调整集中，适合已知次数', bDesc: '三部分分散，适合未知次数' },
    ],
    demo: {
      kind: 'steps',
      title: '观察 for 与 while 等价',
      initialVars: [{ name: 'i', value: '1' }, { name: 'sum', value: '0' }],
      steps: [
        { code: 'for: 判断 i<=3', vars: [{ name: 'i', value: '1' }, { name: 'sum', value: '0' }], note: 'for 与 while 的判断时机完全一致' },
        { code: '循环体: sum=sum+i; i++', vars: [{ name: 'i', value: '2' }, { name: 'sum', value: '1', highlight: true }], note: '执行循环体并调整' },
        { code: '重复判断与累加', vars: [{ name: 'i', value: '4' }, { name: 'sum', value: '6' }], note: 'i=4 时退出，sum=1+2+3=6' },
      ],
    },
    exam: {
      type: '选择题',
      note: '常考 for 与 while 的等价改写，属于基础但高频。',
      stem: 'for(i=0;i<10;i++) 与下列哪段等价？',
      answer: 'i=0; while(i<10){ ... i++; }',
    },
    quiz: [
      { id: 'q1', type: 'judge', stem: 'for 循环完全可以改写为等价的 while 循环。', answer: '√', explanation: 'for 的表达式1/2/3 分别对应 while 的初始化/条件/调整。' },
      { id: 'q2', type: 'choice', stem: 'for(i=0;i<5;i++) 等价的 while 中，循环变量初始化应写在（ ）。', options: ['while 之前', 'while 循环体内', 'while 条件里', '不需要初始化'], answer: 'A', explanation: 'while 的初始化要在 while 语句之前完成。' },
      { id: 'q3', type: 'fill', stem: 'for(i=2;i<6;i++) 等价于 i=2; while(i____6){...i++;}', answer: '<', explanation: 'for 条件 i<6 保持不变。' },
    ],
    variant: { id: 'v1', type: 'fill', stem: 'for(i=1;i<=4;i++) 等价于 i=1; while(i____4){...i++;}', answer: '<=', explanation: 'for 条件 i<=4 保持不变。' },
  },

  {
    kpId: 'k5-06',
    plain: '循环嵌套就是「循环里面再套循环」。外层循环每执行一次，内层循环都要从头到尾完整执行一遍。三种循环（while、do-while、for）可以任意互相嵌套。常用于处理二维问题，比如打印矩阵、九九乘法表。',
    syntax: {
      template: 'for (i = 1; i <= 9; i++) {        // 外层：控制行\n    for (j = 1; j <= 9; j++) {    // 内层：控制列\n        printf("%d*%d=%d ", i, j, i*j);\n    }\n    printf("\\n");\n}',
      points: [
        '一个循环体内包含另一个完整循环，就是嵌套。',
        '外层每执行一次，内层按自己的条件完整执行一遍。',
        '三种循环可互相嵌套。',
        '总循环次数 = 外层次数 × 内层次数。',
      ],
    },
    example: {
      lines: [
        { code: 'for (i = 1; i <= 3; i++)', note: '外层循环，控制行，共 3 行' },
        { code: '{', note: '外层循环体开始' },
        { code: '    for (j = 1; j <= 2; j++)', note: '内层循环，每行执行 2 次' },
        { code: '        printf("%d,%d ", i, j);', note: '输出行列组合' },
        { code: '    printf("\\n");', note: '每行结束换行' },
        { code: '}', note: '总执行 3×2=6 次输出' },
      ],
    },
    compare: [
      { a: '外层循环', b: '内层循环', aDesc: '控制「轮次」，每轮走一遍内层', bDesc: '每轮内从头到尾完整执行一遍' },
    ],
    demo: {
      kind: 'steps',
      title: '嵌套循环的执行顺序',
      initialVars: [{ name: 'i', value: '1' }, { name: 'j', value: '?' }],
      steps: [
        { code: 'i=1：进入外层第 1 轮', vars: [{ name: 'i', value: '1', highlight: true }, { name: 'j', value: '?' }], note: '外层 i=1' },
        { code: '内层 j=1,2 完整执行', vars: [{ name: 'i', value: '1' }, { name: 'j', value: '2', highlight: true }], note: '内层从 j=1 到 j=2 执行两遍' },
        { code: 'i=2：进入外层第 2 轮', vars: [{ name: 'i', value: '2', highlight: true }, { name: 'j', value: '?' }], note: '内层又从头执行一遍' },
        { code: '输出：1,1 1,2 2,1 2,2 ...', vars: [{ name: 'i', value: '3' }, { name: 'j', value: '2' }], note: '共 3×2=6 次输出' },
      ],
    },
    exam: {
      type: '判断题',
      note: '常考「内层执行完才进入外层下一轮」这一执行顺序。',
      stem: '判断：嵌套循环中，内层循环执行完毕后才进入外层循环的下一轮。',
      answer: '√',
    },
    quiz: [
      { id: 'q1', type: 'judge', stem: '嵌套循环中，外层每执行一次，内层都要完整执行一遍。', answer: '√', explanation: '外层控制轮次，内层每轮完整执行。' },
      { id: 'q2', type: 'fill', stem: '外层 3 次、内层 4 次的嵌套循环，循环体共执行____次。', answer: '12', explanation: '3×4=12。' },
      { id: 'q3', type: 'choice', stem: '下列哪种组合可以构成循环嵌套？', options: ['for 里套 for', 'for 里套 while', 'while 里套 do-while', '以上都可以'], answer: 'D', explanation: '三种循环可以任意互相嵌套。' },
    ],
    variant: { id: 'v1', type: 'fill', stem: '外层 2 次、内层 3 次的嵌套循环，内层循环体共执行____次。', answer: '6', explanation: '2×3=6。' },
  },

  {
    kpId: 'k5-07',
    plain: 'break 用来「提前退出」循环：一旦执行到 break，整个循环立即结束，程序跳到循环后面的语句继续执行。break 只能用在循环语句和 switch 语句里，不能单独使用。它常配合某个条件，让循环在满足条件时提前终止。',
    syntax: {
      template: 'for (i = 0; i < 10; i++) {\n    if (某个条件)\n        break;   // 立即退出整个循环\n}',
      points: [
        'break 的作用：立即结束整个循环，不再判断条件。',
        '只能用于循环语句和 switch 语句中，不能单独使用。',
        '执行 break 后，循环变量的值停在退出时的值。',
        '常用于「在循环中找到目标就停止」的场景。',
      ],
    },
    example: {
      lines: [
        { code: 'for (i = 1; i <= 10; i++)', note: '本来要循环 10 次' },
        { code: '{', note: '循环体开始' },
        { code: '    if (i == 5) break;', note: '当 i 等于 5 时，提前退出' },
        { code: '    printf("%d ", i);', note: '输出 i' },
        { code: '}', note: 'i 到 5 时 break，循环结束' },
        { code: '// 执行后 i 的值为 5', note: 'break 退出时 i 保持 5' },
      ],
    },
    compare: [
      { a: 'break', b: 'continue', aDesc: '结束整个循环，跳出循环', bDesc: '只结束本次循环，继续下一次' },
    ],
    demo: {
      kind: 'steps',
      title: 'break 立即退出循环',
      initialVars: [{ name: 'i', value: '1' }],
      steps: [
        { code: 'i=1：不是 5，输出 1', vars: [{ name: 'i', value: '1' }], note: '正常执行' },
        { code: 'i=4：不是 5，输出 4', vars: [{ name: 'i', value: '4' }], note: '继续循环' },
        { code: 'i=5：满足条件，执行 break', vars: [{ name: 'i', value: '5', highlight: true }], note: '立即退出整个循环' },
        { code: '循环结束，i 保持 5', vars: [{ name: 'i', value: '5' }], note: '后续 i=6..10 不再执行' },
      ],
    },
    exam: {
      type: '选择题',
      note: '常考 break 退出后循环变量的值，是选择题高频考点。',
      stem: 'for(i=1;i<=10;i++) if(i==5) break; 执行后 i 的值是（ ）。',
      answer: '5',
    },
    quiz: [
      { id: 'q1', type: 'judge', stem: 'break 可以用于循环语句和 switch 语句中。', answer: '√', explanation: 'break 只能用于循环和 switch。' },
      { id: 'q2', type: 'choice', stem: '执行 break 后，程序的流程是（ ）。', options: ['结束整个循环', '结束本次循环继续下一次', '什么都不发生', '程序报错'], answer: 'A', explanation: 'break 结束整个循环。', misconception: 'break 结束整个循环；continue 才结束本次循环。' },
      { id: 'q3', type: 'fill', stem: 'for(i=0;i<10;i++){ if(i==3) break; } 结束后 i=____。', answer: '3', explanation: 'i 到 3 时 break，保持 3。' },
    ],
    variant: { id: 'v1', type: 'fill', stem: 'for(i=0;i<10;i++){ if(i==7) break; } 结束后 i=____。', answer: '7', explanation: 'i 到 7 时 break，保持 7。' },
  },

  {
    kpId: 'k5-08',
    plain: 'continue 用来「提前结束本次循环」：一旦执行到 continue，就跳过循环体中它后面还没执行的语句，直接进入下一次循环的条件判断。它与 break 不同——break 是彻底退出循环，continue 只是跳过这一轮剩下的部分。',
    syntax: {
      template: 'for (i = 1; i <= 10; i++) {\n    if (某个条件)\n        continue;   // 跳过本次剩余语句\n    // 后面的语句被执行前会先判断\n}',
      points: [
        'continue 的作用：结束本次循环，跳过循环体剩余语句。',
        '然后进行下一次是否执行循环的判断。',
        'continue 不终止整个循环，只影响当前这一轮。',
        '常用于「跳过某些不需要处理的数据」。',
      ],
    },
    example: {
      lines: [
        { code: 'for (i = 1; i <= 5; i++)', note: '循环 5 次' },
        { code: '{', note: '循环体开始' },
        { code: '    if (i == 3) continue;', note: 'i 为 3 时跳过下面语句' },
        { code: '    printf("%d ", i);', note: '输出非 3 的数' },
        { code: '}', note: '结果输出 1 2 4 5（少了 3）' },
      ],
    },
    compare: [
      { a: 'continue', b: 'break', aDesc: '跳过本轮剩余语句，继续下一轮', bDesc: '直接结束整个循环' },
    ],
    demo: {
      kind: 'steps',
      title: 'continue 跳过本次循环',
      initialVars: [{ name: 'i', value: '1' }],
      steps: [
        { code: 'i=1：不是 3，输出 1', vars: [{ name: 'i', value: '1' }], note: '正常执行' },
        { code: 'i=3：满足条件，continue', vars: [{ name: 'i', value: '3', highlight: true }], note: '跳过 printf，不输出 3' },
        { code: 'i=4：不是 3，输出 4', vars: [{ name: 'i', value: '4' }], note: '继续下一轮' },
        { code: '输出：1 2 4 5', vars: [{ name: 'i', value: '6' }], note: '3 被跳过' },
      ],
    },
    exam: {
      type: '判断题',
      note: 'continue 与 break 的区别是判断题高频考点。',
      stem: '判断：continue 可以结束整个循环，和 break 作用相同。',
      answer: '×（continue 只结束本次循环）',
    },
    quiz: [
      { id: 'q1', type: 'judge', stem: 'continue 的作用是结束本次循环，跳过剩余语句。', answer: '√', explanation: 'continue 结束本次循环，继续下一轮。' },
      { id: 'q2', type: 'choice', stem: 'continue 执行后，程序会（ ）。', options: ['退出循环', '跳过本轮剩余语句进入下一轮判断', '回到循环第一行', '程序结束'], answer: 'B', explanation: 'continue 跳到下一次循环判断。' },
      { id: 'q3', type: 'fill', stem: 'for(i=0;i<5;i++){ if(i==2) continue; printf("%d",i); } 输出____。', answer: '0134', explanation: 'i=2 被跳过，输出 0 1 3 4。' },
    ],
    variant: { id: 'v1', type: 'fill', stem: 'for(i=1;i<=4;i++){ if(i==2) continue; printf("%d",i); } 输出____。', answer: '134', explanation: 'i=2 被跳过，输出 1 3 4。' },
  },
]
