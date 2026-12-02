import type { LearningContent } from '../../domain/learning'

// 第5章 循环结构程序设计 · 知识点学习内容（k5-09 ~ k5-16）
export const ch5b: LearningContent[] = [
  {
    kpId: 'k5-09',
    plain: 'continue 和 break 都写在循环里，但作用完全不同：break 是「彻底退出」整个循环，continue 只是「跳过当前这一轮」剩余部分、继续下一轮。判断方法是问自己：执行之后还进不进行下一次循环？还进行就是 continue，不再进行就是 break。',
    syntax: {
      template: 'for (i = 1; i <= 5; i++) {\n    if (i == 3) continue;  // 只跳过 i=3 这一轮\n    if (i == 5) break;     // i=5 时彻底退出\n    printf("%d ", i);\n}',
      points: [
        'continue：结束本次循环，接着判断是否进行下一次。',
        'break：结束整个循环，不再判断条件。',
        'continue 用于循环；break 用于循环和 switch。',
        'continue 只影响本轮，break 影响整个循环。',
      ],
    },
    example: {
      lines: [
        { code: 'for (i = 1; i <= 5; i++)', note: '循环 5 次' },
        { code: '{', note: '循环体' },
        { code: '    if (i == 3) continue;', note: 'i=3 时跳过 printf' },
        { code: '    if (i == 5) break;', note: 'i=5 时直接退出循环' },
        { code: '    printf("%d ", i);', note: '输出 i' },
        { code: '}', note: '最终输出 1 2 4' },
      ],
    },
    compare: [
      { a: 'continue', b: 'break', aDesc: '结束本次循环，进入下一轮判断', bDesc: '结束整个循环，跳出循环结构' },
    ],
    demo: {
      kind: 'steps',
      title: 'continue 与 break 的对比',
      initialVars: [{ name: 'i', value: '1' }],
      steps: [
        { code: 'i=3：continue → 跳过输出', vars: [{ name: 'i', value: '3', highlight: true }], note: 'continue 只跳过本轮，循环继续' },
        { code: 'i=4：正常输出 4', vars: [{ name: 'i', value: '4' }], note: 'continue 之后循环照常进行' },
        { code: 'i=5：break → 退出循环', vars: [{ name: 'i', value: '5', highlight: true }], note: 'break 后 i=6 不再执行' },
        { code: '最终输出：1 2 4', vars: [{ name: 'i', value: '5' }], note: '3 被 continue 跳过，5 及以后被 break 截断' },
      ],
    },
    exam: {
      type: '判断题',
      note: 'continue 与 break 的区别是判断/选择题的高频考点。',
      stem: '判断：continue 可以用在 switch 中代替 break 终止分支。',
      answer: '×（continue 用于循环，不能替代 switch 中的 break）',
    },
    quiz: [
      { id: 'q1', type: 'choice', stem: '执行 continue 后，循环会（ ）。', options: ['彻底结束', '继续下一次循环判断', '回到循环第一行重新开始', '程序终止'], answer: 'B', explanation: 'continue 结束本次循环，进行下一次判断。' },
      { id: 'q2', type: 'judge', stem: 'break 和 continue 都能用在 switch 语句中。', answer: '×', explanation: 'break 可用于 switch，continue 只能用于循环。', misconception: 'continue 只能用于循环，不能用于 switch。' },
      { id: 'q3', type: 'fill', stem: 'for(i=1;i<=5;i++){ if(i==2) continue; if(i==4) break; printf("%d",i); } 输出____。', answer: '13', explanation: 'i=2 被 continue 跳过，i=4 时 break 退出，输出 1 3。' },
    ],
    variant: { id: 'v1', type: 'fill', stem: 'for(i=1;i<=6;i++){ if(i%2==0) continue; printf("%d",i); } 输出____。', answer: '135', explanation: '偶数被 continue 跳过，输出 1 3 5。' },
  },

  {
    kpId: 'k5-10',
    plain: '三种循环（while、do-while、for）在一般情况下可以互相代替：同一件事用哪种写都能实现。区别在于使用习惯：for 适合「次数已知」的循环，while 适合「只给结束条件」的循环，do-while 适合「至少执行一次」的循环。',
    syntax: {
      template: '// 三种写法都求 1~100 的和\n// for\nfor(i=1;i<=100;i++) sum+=i;\n// while\ni=1; while(i<=100){ sum+=i; i++; }\n// do-while\ni=1; do { sum+=i; i++; } while(i<=100);',
      points: [
        '一般情况下三种循环可以互相代替。',
        'for：循环次数已确定时最方便。',
        'while：循环次数不确定、只给结束条件时常用。',
        'do-while：至少要执行一次时使用。',
      ],
    },
    example: {
      lines: [
        { code: '// 方式一：for', note: '次数已知，用 for 最简洁' },
        { code: 'for(i=1;i<=100;i++) sum+=i;', note: '一行写完' },
        { code: '// 方式二：while', note: '初始化在 while 之前' },
        { code: 'i=1; while(i<=100){ sum+=i; i++; }', note: '初始化/条件/调整分离' },
        { code: '// 方式三：do-while', note: '先执行一次再判断' },
        { code: 'i=1; do{ sum+=i; i++; }while(i<=100);', note: '结果都是 5050' },
      ],
    },
    compare: [
      { a: 'for', b: 'while / do-while', aDesc: '初始化+条件+调整集中，适合已知次数', bDesc: '三者分离，适合未知次数或至少一次' },
    ],
    demo: {
      kind: 'steps',
      title: '三种循环结果一致',
      initialVars: [{ name: 'sum', value: '0' }, { name: 'i', value: '?' }],
      steps: [
        { code: 'for 累加', vars: [{ name: 'i', value: '101' }, { name: 'sum', value: '5050' }], note: 'for 结果 5050' },
        { code: 'while 累加', vars: [{ name: 'i', value: '101' }, { name: 'sum', value: '5050' }], note: 'while 结果 5050' },
        { code: 'do-while 累加', vars: [{ name: 'i', value: '101' }, { name: 'sum', value: '5050' }], note: 'do-while 结果 5050' },
      ],
    },
    exam: {
      type: '选择题',
      note: '常考三种循环的选择依据，以及「for 完全可以代替 while」。',
      stem: '下列关于三种循环的说法正确的是（ ）。',
      answer: '一般情况下三种循环可以互相代替',
    },
    quiz: [
      { id: 'q1', type: 'judge', stem: '一般情况下，for、while、do-while 三种循环可以互相代替。', answer: '√', explanation: '三种循环功能等价，可互换。' },
      { id: 'q2', type: 'choice', stem: '循环次数已经确定时，最方便的是（ ）。', options: ['for', 'while', 'do-while', 'goto'], answer: 'A', explanation: 'for 把三要素集中，适合已知次数。' },
      { id: 'q3', type: 'choice', stem: '循环次数不确定、只给出结束条件时，常用（ ）。', options: ['for', 'while', 'switch', 'if'], answer: 'B', explanation: 'while 适合只给结束条件的情况。' },
    ],
    variant: { id: 'v1', type: 'judge', stem: '循环次数已知时只能用 for，不能用 while。', answer: '×', explanation: '三种循环可互换，for 只是更简洁。' },
  },

  {
    kpId: 'k5-11',
    plain: '累加和累乘是循环最常见的两个应用，也是最容易出错的：累加器初值必须是 0，累乘器初值必须是 1（因为 0 乘任何数都是 0）。同时循环边界要小心——i<n 会漏掉 n，i<=n 才包含 n，差一个循环次数。',
    syntax: {
      template: '// 累加 1~n\nint sum = 0;               // 初值 0\nfor (i = 1; i <= n; i++) sum += i;\n\n// 累乘 n!\nint f = 1;                 // 初值 1\nfor (i = 1; i <= n; i++) f *= i;',
      points: [
        '累加器初值为 0，累乘器初值为 1。',
        '循环边界：i<n 不含 n，i<=n 才包含 n。',
        '累乘若初值为 0，结果永远是 0。',
        '注意循环是否应包含末项（如阶乘必须乘到 n）。',
      ],
    },
    example: {
      lines: [
        { code: 'int n = 5, i; long f = 1;', note: '累乘器 f 初值必须是 1' },
        { code: 'for (i = 1; i <= n; i++)', note: 'i<=n 才包含因子 n' },
        { code: '    f = f * i;', note: '依次乘 1,2,3,4,5' },
        { code: 'printf("%ld\\n", f);', note: '输出 120（5!）' },
      ],
    },
    compare: [
      { a: '累加器 sum=0', b: '累乘器 f=1', aDesc: '加 0 不影响结果', bDesc: '乘 1 不影响结果（乘 0 会清空）' },
      { a: 'i < n', b: 'i <= n', aDesc: '不含末项 n，少一次', bDesc: '包含末项 n' },
    ],
    demo: {
      kind: 'slider',
      title: '拖动 n 观察 1~n 的累加',
      varLabel: 'n',
      min: 1,
      max: 6,
      points: [
        { n: 1, result: 'sum = 1', note: '累加 1' },
        { n: 2, result: 'sum = 3', note: '1+2' },
        { n: 3, result: 'sum = 6', note: '1+2+3' },
        { n: 4, result: 'sum = 10', note: '1+2+3+4' },
        { n: 5, result: 'sum = 15', note: '1+2+3+4+5' },
        { n: 6, result: 'sum = 21', note: '1+2+3+4+5+6' },
      ],
    },
    exam: {
      type: '程序改错题',
      note: '样卷改错第 2 题正是「n! 初值 f=0 错、循环 i<n 漏乘 n」，是高频改错点。',
      stem: '改错：求 n!，错误处为 long f=0; 和 for(i=1;i<n;i++)。',
      answer: '改为 long f=1; 和 for(i=1;i<=n;i++)',
    },
    quiz: [
      { id: 'q1', type: 'choice', stem: '累乘器（求 n!）的初值应为（ ）。', options: ['0', '1', 'n', '任意值'], answer: 'B', explanation: '累乘初值为 1，乘 0 会得 0。', misconception: '累加初值 0，累乘初值 1。' },
      { id: 'q2', type: 'fill', stem: '求 1~n 之和，循环条件应写 i____n（填 < 或 <=）。', answer: '<=', explanation: '要包含末项 n，用 <=。' },
      { id: 'q3', type: 'judge', stem: '求 n! 时循环 for(i=1;i<n;i++) 会漏乘 n。', answer: '√', explanation: 'i<n 不含 n，结果少乘一个 n。' },
    ],
    variant: { id: 'v1', type: 'fill', stem: '求 1×2×...×5，累乘器初值应为____。', answer: '1', explanation: '累乘初值 1。' },
  },

  {
    kpId: 'k5-12',
    plain: '斐波那契数列是经典的递推问题：第 1、2 项都是 1，从第 3 项起每一项等于前两项之和（1,1,2,3,5,8,…）。实现时用两个变量 f1、f2 保存相邻两项，每轮让 f1 和 f2 都向后「递推」一位：f1=f1+f2; f2=f2+f1。',
    syntax: {
      template: 'long f1 = 1, f2 = 1;\nfor (i = 1; i <= 20; i++) {\n    printf("%ld %ld ", f1, f2);\n    f1 = f1 + f2;   // 推出新的 f1\n    f2 = f2 + f1;   // 推出新的 f2\n}',
      points: [
        '第 1、2 项均为 1，从第 3 项起 = 前两项之和。',
        'f1=f1+f2 后，f1 已是新的前两项之和。',
        'f2=f2+f1 用的是「已更新后的 f1」，从而正确递推。',
        '注意顺序：先更新 f1，再更新 f2。',
      ],
    },
    example: {
      lines: [
        { code: 'long f1 = 1, f2 = 1; int i;', note: '前两项都是 1' },
        { code: 'for (i = 1; i <= 10; i++)', note: '每轮输出两项' },
        { code: '{', note: '循环体' },
        { code: '    printf("%ld %ld ", f1, f2);', note: '输出当前两项' },
        { code: '    f1 = f1 + f2;', note: '新的 f1 = 前两项之和' },
        { code: '    f2 = f2 + f1;', note: '新的 f2 = 原 f2 + 新 f1' },
      ],
    },
    compare: [
      { a: '递推（循环）', b: '递归（函数）', aDesc: '用循环从已知项依次推出后面项', bDesc: '用函数调用自身，从目标倒推' },
    ],
    demo: {
      kind: 'steps',
      title: '斐波那契递推',
      initialVars: [{ name: 'f1', value: '1' }, { name: 'f2', value: '1' }],
      steps: [
        { code: '输出 1 1', vars: [{ name: 'f1', value: '1' }, { name: 'f2', value: '1' }], note: '第 1、2 项' },
        { code: 'f1 = f1 + f2', vars: [{ name: 'f1', value: '2', highlight: true }, { name: 'f2', value: '1' }], note: 'f1 变 2' },
        { code: 'f2 = f2 + f1', vars: [{ name: 'f1', value: '2' }, { name: 'f2', value: '3', highlight: true }], note: 'f2 变 3' },
        { code: '输出 2 3', vars: [{ name: 'f1', value: '2' }, { name: 'f2', value: '3' }], note: '第 3、4 项' },
      ],
    },
    exam: {
      type: '补全程序题',
      note: '样卷补全第 1 题就是输出 Fibonacci 前 10 项，考「前两项之和 + 后移」。',
      stem: '补全：int a=0,b=1,t; 循环内 t=【1】; a=b; 【2】; 输出 a。',
      answer: '【1】a+b 【2】b=t',
    },
    quiz: [
      { id: 'q1', type: 'fill', stem: '斐波那契数列的前两项分别是____和____。', answer: '1|1', explanation: '前两项都是 1。' },
      { id: 'q2', type: 'fill', stem: '斐波那契数列第 5 项是____。', answer: '5', explanation: '1,1,2,3,5。' },
      { id: 'q3', type: 'choice', stem: '递推实现斐波那契时，每轮的更新顺序是（ ）。', options: ['先 f1=f1+f2 再 f2=f2+f1', '先 f2=f2+f1 再 f1=f1+f2', '两者无顺序要求', '同时更新'], answer: 'A', explanation: '先更新 f1，再基于新 f1 更新 f2。' },
    ],
    variant: { id: 'v1', type: 'fill', stem: '斐波那契数列 1,1,2,3,5 的下一项是____。', answer: '8', explanation: '5+3=8。' },
  },

  {
    kpId: 'k5-13',
    plain: '素数（质数）是除了 1 和它本身外，不能被任何整数整除的数。判断 m 是否素数，只需用 2 到 √m 之间的数去试除：只要有一个能整除，就不是素数。用 sqrt(m) 可以减少试除次数，再用 break 一旦找到约数就提前退出。',
    syntax: {
      template: '#include <math.h>\nk = (int)sqrt(m);\nfor (i = 2; i <= k; i++)\n    if (m % i == 0) break;\nif (i > k) 是素数;\nelse 不是素数;',
      points: [
        '素数：除 1 和自身外，不能被任何整数整除。',
        '只需试除 2 到 √m（k=(int)sqrt(m)）。',
        'm%i==0 表示 i 能整除 m，说明不是素数。',
        '循环结束后：i>k 说明没找到约数，是素数。',
      ],
    },
    example: {
      lines: [
        { code: 'int m, i, k;', note: '定义变量' },
        { code: 'scanf("%d", &m);', note: '输入待判断的数' },
        { code: 'k = (int)sqrt(m);', note: '试除上限为 √m' },
        { code: 'for (i = 2; i <= k; i++)', note: '从 2 试除到 √m' },
        { code: '    if (m % i == 0) break;', note: '能被整除就不是素数，提前退出' },
        { code: 'if (i > k) 输出素数;', note: 'i>k 说明全程没被整除' },
      ],
    },
    compare: [
      { a: '素数（质数）', b: '合数', aDesc: '只有 1 和自身两个约数', bDesc: '除 1 和自身外还有其他约数' },
    ],
    demo: {
      kind: 'slider',
      title: '拖动 m 判断是否素数',
      varLabel: 'm',
      min: 2,
      max: 12,
      points: [
        { n: 2, result: '2 是素数', note: '只有约数 1 和 2' },
        { n: 3, result: '3 是素数', note: '只有约数 1 和 3' },
        { n: 4, result: '4 不是素数', note: '2 能整除 4' },
        { n: 5, result: '5 是素数', note: '只有约数 1 和 5' },
        { n: 6, result: '6 不是素数', note: '2、3 都能整除 6' },
        { n: 7, result: '7 是素数', note: '只有约数 1 和 7' },
        { n: 8, result: '8 不是素数', note: '2 能整除 8' },
        { n: 9, result: '9 不是素数', note: '3 能整除 9' },
        { n: 10, result: '10 不是素数', note: '2、5 能整除 10' },
        { n: 11, result: '11 是素数', note: '只有约数 1 和 11' },
        { n: 12, result: '12 不是素数', note: '2、3 能整除 12' },
      ],
    },
    exam: {
      type: '阅读程序写结果 / 补全程序',
      note: '素数判断综合了 sqrt、% 求余、break 和「i>k」的判断技巧，是经典综合题。',
      stem: '判断 17 是否为素数，程序输出是什么？',
      answer: '17 是素数',
    },
    quiz: [
      { id: 'q1', type: 'fill', stem: '素数是指除 1 和____之外，不能被任何整数整除的数。', answer: '它本身', accepts: ['自身', '本身', '它自身', '自己', '该数本身'], explanation: '素数只有两个约数：1 和自身。' },
      { id: 'q2', type: 'choice', stem: '判断 m 是否素数，试除范围可优化为（ ）。', options: ['2 到 m-1', '2 到 √m', '1 到 m', '2 到 m/2'], answer: 'B', explanation: '只需试除到 √m，k=(int)sqrt(m)。' },
      { id: 'q3', type: 'fill', stem: 'for(i=2;i<=k;i++) if(m%i==0) break; 循环后若 i>k，说明 m____（是/不是）素数。', answer: '是', explanation: 'i>k 说明没找到约数，是素数。' },
    ],
    variant: { id: 'v1', type: 'fill', stem: '判断 9 是否素数：k=3，试除 2、3，i=2 时 9%2!=0，i=3 时 9%3==0 执行 break，循环后 i=3，i>k 吗？____（是/否），所以 9____素数。', answer: '否|不是', accepts: ['不是|不是', '否|非素数', '不是|非素数'], explanation: 'i=3 不大于 k=3，说明 3 能整除 9，不是素数。' },
  },

  {
    kpId: 'k5-14',
    plain: '「译密码」是一个用字符运算实现的加密例子：把字母按规律平移（比如加 4），让 A→E、B→F……非字母字符保持不变。核心是字符与整数的通用性——字母的 ASCII 码加 4 就得到后第 4 个字母，超出 Z/z 时要回绕（减 26）。',
    syntax: {
      template: 'while ((c = getchar()) != \'\\n\') {\n    if ((c>=\'a\'&&c<=\'z\') || (c>=\'A\'&&c<=\'Z\')) {\n        c = c + 4;              // 后移 4 位\n        if (c > \'Z\' && c <= \'Z\'+4 || c > \'z\')\n            c = c - 26;         // 超界回绕\n    }\n    printf("%c", c);\n}',
      points: [
        '字母的 ASCII 码加 4 得到后第 4 个字母。',
        '用 c>=\'a\'&&c<=\'z\' 判断是否小写字母。',
        '超过 Z/z 的字母要减 26 回绕（W→A 等）。',
        '非字母字符保持不变。',
      ],
    },
    example: {
      lines: [
        { code: 'char c;', note: '字符变量' },
        { code: "while ((c = getchar()) != '\\n')", note: '读字符直到回车' },
        { code: '    if (c 是字母)', note: '只处理字母' },
        { code: '        c = c + 4;', note: '字母后移 4 位' },
        { code: '        if (超过 Z/z) c = c - 26;', note: 'W~Z 加 4 超界，回绕' },
        { code: '    printf("%c", c);', note: '输出密码字符' },
      ],
    },
    compare: [
      { a: '字符 +4', b: '字符回绕 -26', aDesc: '字母后移 4 位（A→E）', bDesc: 'W~Z 加 4 超出范围，减 26 回到开头' },
    ],
    demo: {
      kind: 'slider',
      title: '拖动查看字母加 4 的密码',
      varLabel: '字母',
      min: 0,
      max: 5,
      points: [
        { n: 0, result: 'A → E', note: 'A 加 4 得 E' },
        { n: 1, result: 'B → F', note: 'B 加 4 得 F' },
        { n: 2, result: 'C → G', note: 'C 加 4 得 G' },
        { n: 3, result: 'W → A', note: 'W 加 4 超界，减 26 回绕为 A' },
        { n: 4, result: 'X → B', note: 'X 加 4 回绕为 B' },
        { n: 5, result: 'Z → D', note: 'Z 加 4 回绕为 D' },
      ],
    },
    exam: {
      type: '阅读程序写结果',
      note: '字符运算 + 循环 + 条件综合，考对 ASCII 与回绕的理解。',
      stem: "输入 China! 输出密码为？",
      answer: 'Glmre!（字母加 4，非字母不变）',
    },
    quiz: [
      { id: 'q1', type: 'fill', stem: "'A' 的 ASCII 加 4 得到字母____。", answer: 'E', explanation: 'A→E。' },
      { id: 'q2', type: 'choice', stem: '字母 W 加 4 后超界，应如何处理？', options: ['保持不变', '减 26 回绕', '加 26', '输出空格'], answer: 'B', explanation: 'W 加 4 超 Z，减 26 得 A。' },
      { id: 'q3', type: 'judge', stem: '译密码时，非字母字符（如 !）也应加 4。', answer: '×', explanation: '非字母字符保持原状不变。' },
    ],
    variant: { id: 'v1', type: 'fill', stem: "字符 'a' 加 4 得到____。", answer: 'e', explanation: 'a→e。' },
  },

  {
    kpId: 'k5-15',
    plain: 'while 和 do-while 在「第一次条件为真」时结果相同；但若第一次条件就为假，两者结果不同——while 一次都不执行，do-while 会先执行一次。这是它们最本质的差别，也是判断题常考的「陷阱」。',
    syntax: {
      template: '// while：先判断\nwhile (i <= 10) { s = s + i; i++; }\n// do-while：先执行\ndo { s = s + i; i++; } while (i <= 10);',
      points: [
        '第一次条件为真时，while 与 do-while 结果相同。',
        '第一次条件为假时，while 执行 0 次，do-while 执行 1 次。',
        '例：输入 11 时，while 得 s=0，do-while 得 s=11。',
        '选择时想清楚「是否至少执行一次」。',
      ],
    },
    example: {
      lines: [
        { code: 'scanf("%d", &i);', note: '输入 i=11' },
        { code: 'while (i <= 10) { s+=i; i++; }', note: '11<=10 为假，一次都不执行' },
        { code: 'printf("s=%d", s);', note: '输出 s=0' },
        { code: 'do { s+=i; i++; } while (i <= 10);', note: '先执行一次 s=11，再判断' },
        { code: 'printf("s=%d", s);', note: '输出 s=11' },
      ],
    },
    compare: [
      { a: 'while（输入 11）', b: 'do-while（输入 11）', aDesc: '先判断为假，执行 0 次，s=0', bDesc: '先执行 1 次，s=11' },
    ],
    demo: {
      kind: 'steps',
      title: '输入 11 时两者的差异',
      initialVars: [{ name: 'i', value: '11' }, { name: 's', value: '0' }],
      steps: [
        { code: 'while: 先判断 11<=10 为假', vars: [{ name: 'i', value: '11' }, { name: 's', value: '0' }], note: 'while 一次都不执行，s=0' },
        { code: 'do-while: 先执行 s=s+i', vars: [{ name: 'i', value: '12' }, { name: 's', value: '11', highlight: true }], note: 'do-while 先执行一次，s=11' },
        { code: 'do-while: 再判断 12<=10 为假，退出', vars: [{ name: 'i', value: '12' }, { name: 's', value: '11' }], note: '结果 s=11，与 while 不同' },
      ],
    },
    exam: {
      type: '选择题',
      note: 'while 与 do-while 在「首次条件为假」时的差异是经典考点。',
      stem: '关于 while 和 do-while，下列叙述正确的是（ ）。',
      answer: 'while 先判断条件，do-while 先执行循环体',
    },
    quiz: [
      { id: 'q1', type: 'judge', stem: '第一次条件为真时，while 和 do-while 结果相同。', answer: '√', explanation: '首次条件为真时两者行为一致。' },
      { id: 'q2', type: 'fill', stem: 'int i=11; while(i<=10){...} 的循环体执行____次。', answer: '0', explanation: '首次判断为假，执行 0 次。' },
      { id: 'q3', type: 'fill', stem: 'int i=11; do{...}while(i<=10); 的循环体执行____次。', answer: '1', explanation: 'do-while 先执行一次。' },
    ],
    variant: { id: 'v1', type: 'fill', stem: 'int i=20; do{ i++; }while(i<10); 结束后 i=____。', answer: '21', explanation: '先执行一次 i=21，再判断 21<10 为假退出。' },
  },

  {
    kpId: 'k5-16',
    plain: 'for 语句非常灵活：三个表达式都可以省略，甚至可以用逗号表达式、任意表达式。比如省略表达式 1 就把初始化放到 for 之前，省略表达式 2 就不写条件（用 break 退出），表达式 3 可以是逗号表达式一次做多件事。',
    syntax: {
      template: '// 省略表达式1\nfor ( ; i <= 10; i++) {...}\n// 省略表达式2（用 break 退出）\nfor (i = 0; ; i++) { if (i > 10) break; ... }\n// 表达式3 用逗号表达式\nfor (i = 0, j = 10; i < j; i++, j--) {...}',
      points: [
        '表达式1 可省略：初始化放到 for 之前。',
        '表达式2 可省略：不判断，需用 break 退出，否则死循环。',
        '表达式3 可省略：调整放到循环体内。',
        '三个表达式都可用逗号表达式完成多个操作。',
      ],
    },
    example: {
      lines: [
        { code: 'int i = 0;', note: '初始化放到 for 之前' },
        { code: 'for ( ; i < 5; i++)', note: '省略表达式1' },
        { code: '    printf("%d ", i);', note: '输出 i' },
        { code: 'int a, b;', note: '逗号表达式演示' },
        { code: 'for (a = 0, b = 5; a < b; a++, b--)', note: '表达式1、3 都是逗号表达式' },
      ],
    },
    compare: [
      { a: '标准 for', b: '省略表达式的 for', aDesc: '三部分齐全，最易读', bDesc: '更灵活，但可读性下降' },
    ],
    demo: {
      kind: 'steps',
      title: '逗号表达式控制两个变量',
      initialVars: [{ name: 'a', value: '0' }, { name: 'b', value: '5' }],
      steps: [
        { code: 'a=0,b=5 初始化', vars: [{ name: 'a', value: '0' }, { name: 'b', value: '5' }], note: '表达式1 逗号表达式' },
        { code: '循环体执行一次', vars: [{ name: 'a', value: '0' }, { name: 'b', value: '5' }], note: '判断 a<b 为真' },
        { code: 'a++, b--', vars: [{ name: 'a', value: '1', highlight: true }, { name: 'b', value: '4', highlight: true }], note: '表达式3 同时调整两个变量' },
        { code: 'a>=b 时退出', vars: [{ name: 'a', value: '3' }, { name: 'b', value: '2' }], note: 'a=3,b=2 时 a<b 为假' },
      ],
    },
    exam: {
      type: '选择题',
      note: 'for 省略表达式、逗号表达式属于「提高部分」，理解型考点。',
      stem: 'for( ; i<10; i++) 中省略的是（ ）。',
      answer: '表达式1（初始化）',
    },
    quiz: [
      { id: 'q1', type: 'choice', stem: 'for( ; i<=10; i++) 省略了（ ）。', options: ['表达式1', '表达式2', '表达式3', '什么都没省'], answer: 'A', explanation: '缺的是表达式1（初始化）。' },
      { id: 'q2', type: 'judge', stem: 'for 的表达式2 省略后，循环会一直执行，需用 break 退出。', answer: '√', explanation: '无条件判断则需 break 退出，否则死循环。' },
      { id: 'q3', type: 'choice', stem: 'for(i=0,j=10;i<j;i++,j--) 中 i++,j-- 属于（ ）。', options: ['逗号表达式', '逻辑表达式', '关系表达式', '赋值表达式'], answer: 'A', explanation: '表达式3 用逗号连接两个操作。' },
    ],
    variant: { id: 'v1', type: 'fill', stem: 'for(i=0; ; i++){ if(i==3) break; } 结束后 i=____。', answer: '3', explanation: '省略表达式2，靠 break 退出，i 到 3 时退出。' },
  },
]
