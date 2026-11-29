import type { Question } from '../../domain/question'

// 专项训练数据增强：为特定题目补充逐选项分析 / 反例 / 执行轨迹 / 测试样例
export type Enrichment = Partial<Pick<Question, 'optionAnalysis' | 'counterexample' | 'traceSteps' | 'testCases'>>

export const enrichments: Record<string, Enrichment> = {
  // ---------- 选择题逐选项分析 ----------
  'b2-019': {
    optionAnalysis: [
      '正确。a++ 是后缀自增：表达式先取原值 3，随后 a 才变为 4。',
      '错误：4 是 a 自增之后的值，不是表达式 a++ 的值。这里混淆了「表达式的值」与「变量最终值」。',
      '错误：2 是把自增误当成了自减。',
      '错误：a++ 的值是确定的 3，并非不确定。',
    ],
  },
  'b2-021': {
    optionAnalysis: [
      '正确。两个整数相除结果为整数，舍去小数部分，5/2=2。',
      '错误：2.5 是数学上的精确商，但 C 中整数/整数结果为整数，小数被舍去。',
      '错误：3 是四舍五入的结果，C 不做四舍五入而是直接截断。',
      '错误：2.0 仍是浮点形式，整数相除的表达式值是 int 型 2。',
    ],
  },
  'b3-013': {
    optionAnalysis: [
      '错误：%f 用于 float，double 在 scanf 中必须用 %lf。',
      '正确。scanf 读入 double 变量用 %lf（注意与 printf 的 %f 区分）。',
      '错误：%d 用于整数，不能读入 double。',
      '错误：%c 用于字符，不能读入 double。',
    ],
  },
  'b5-002': {
    optionAnalysis: [
      '正确。while 先判断后执行，条件一开始为假则循环体一次都不执行。',
      '错误：先执行后判断是 do-while 的特点，不是 while。',
      '错误：while 可能一次都不执行，不是至少执行一次。',
      '错误：循环次数由条件决定，不是只能执行一次。',
    ],
  },
  'b8-004': {
    optionAnalysis: [
      '错误：&x 是 x 的地址，不是 x 的值。',
      '错误：p 是地址（指向 x），其值不等于 x 的值。',
      '错误：&p 是指针变量 p 自身的地址。',
      '正确。p 指向 x，*p 解引用即 x 的值。',
    ],
  },

  // ---------- 判断题反例 ----------
  'b2-037': {
    counterexample: '(int)3.9 = 3（截断而非四舍五入）；(int)-3.9 = -3（向 0 截断，不是 -4）。',
  },
  'b3-033': {
    counterexample: 'double x; 若写 scanf("%f", &x)，读入的值会出错；正确写法是 scanf("%lf", &x)。',
  },
  'b4-026': {
    counterexample: 'x=15 时，1<15<10 会先算 1<15 得 1，再算 1<10 得 1（恒真），误判 15 在区间内。',
  },
  'b5-022': {
    counterexample: 'int i=11; while(i<=10){...} 条件一开始为假，循环体执行 0 次。',
  },
  'b6-037': {
    counterexample: 'char s[10]; s="abc"; 编译报错；须用 strcpy(s,"abc") 或 char *p="abc"。',
  },

  // ---------- 阅读题执行轨迹 ----------
  'br-001': {
    traceSteps: [
      { line: 1, vars: { a: '5' }, note: '定义 a 并初始化为 5' },
      { line: 2, vars: { a: '6' }, note: 'a++ 使 a 自增为 6' },
      { line: 3, vars: { a: '6' }, note: 'printf 输出 a', output: '6' },
    ],
  },
  'br-002': {
    traceSteps: [
      { line: 1, vars: { a: '7', b: '2' }, note: 'a=7, b=2' },
      { line: 2, vars: {}, note: '整数除法 7/2 = 3', output: '3' },
    ],
  },
  'br-013': {
    traceSteps: [
      { line: 1, vars: { i: '1', s: '0' }, note: 'i=1, s=0' },
      { line: 2, vars: { i: '1→5', s: '0→10' }, note: '循环累加 1+2+3+4=10' },
      { line: 3, vars: { s: '10' }, note: '输出 s', output: '10' },
    ],
  },
  'br-017': {
    traceSteps: [
      { line: 1, vars: { a: '[1,2,3,4]', s: '0' }, note: '数组 a 与累加器 s' },
      { line: 2, vars: { s: '0→10' }, note: '累加 a[0]+a[1]+a[2]+a[3]=10' },
      { line: 3, vars: { s: '10' }, note: '输出 s', output: '10' },
    ],
  },
  'br-025': {
    traceSteps: [
      { line: 1, vars: { x: '8', p: '&x' }, note: 'x=8, p 指向 x' },
      { line: 2, vars: { '*p': '8' }, note: '*p 解引用得到 8', output: '8' },
    ],
  },

  // ---------- 改错题测试样例（改正后程序的输入与期望输出） ----------
  'bc-001': { testCases: [{ stdin: '', expected: 'r=2.500000' }] },
  'bc-004': { testCases: [{ stdin: '', expected: '15' }] },
  'bc-009': { testCases: [{ stdin: '', expected: '15' }] },
  'bc-017': { testCases: [{ stdin: '', expected: '8 3' }] },
  'bc-022': { testCases: [{ stdin: '', expected: '25' }] },
}
