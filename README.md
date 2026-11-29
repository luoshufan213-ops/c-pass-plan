# C语言通关计划

北京林业大学《单片机高级语言基础》期末复习网页。目标：看懂知识点 → 脱离教材独立做题、读代码、发现错误 → 通过主动回忆与间隔复习牢固掌握。

## 功能总览（8 大模块）

| 模块 | 说明 |
|---|---|
| 学习首页 | 摸底测试、个性化复习计划（3/7/14/自定义天）、8 项数据看板、成就与连续学习天数 |
| 章节学习 | 第 2~10 章共 173 个知识点，每个含 7 部分，掌握度由答题表现决定 |
| 代码实验室 | 4 区布局 + 单步执行，38 个可视化演示覆盖第 2~10 章；任意 C 代码经 TCC 真实编译运行 |
| 专项训练 | 五题型各自独立交互，按章节/知识点/难度/题型筛选，练习与考试双模式 |
| 易错知识点 | 24 组对比记忆卡片 + 翻转记忆卡片（主动回忆 + 间隔复习） |
| 智能错题本 | 错题记录、间隔复习（1/3/7/14 天 + 考前冲刺）、变式训练、掌握度（0-100）、自适应推荐 |
| 模拟考试 | 严格复现样卷结构（55 题 100 分），原卷/全真/薄弱/冲刺 4 种模式 |
| 学习报告 | 章节掌握度、题型正确率、薄弱知识点、复习建议 |

## 技术栈

- React 18 + TypeScript + Vite 5 + Tailwind CSS 3 + React Router 6
- 数据持久化：LocalStorage（无登录无后端）
- 任意代码执行：本地 TCC 编译器（server/index.mjs，端口 8787）
- 判分引擎：纯前端（选择/判断/改错逐处/补全逐空/阅读宽松匹配）

## 运行

```bash
# 1. 安装依赖
pnpm install

# 2. 启动前端开发服务器（默认 http://localhost:5173）
pnpm dev

# 3.（可选）启动 TCC 编译后端——代码实验室「任意代码」、专项训练「试运行」、易错点「运行实验」依赖它
node server/index.mjs        # 监听 http://localhost:8787

# 生产构建（输出 dist/）
pnpm build
```

> 若本机未把 node/pnpm 加入系统 PATH，需用绝对路径调用。示例（DSH 运行时）：
> ```powershell
> & "C:\\Users\\Lyaphne\\.dsh\\dsh-runtimes\\dsh-primary-runtime\\dependencies\\node\\bin\\node.exe" "node_modules/vite/bin/vite.js" build
> ```
> pnpm 11 若提示忽略 esbuild 构建脚本，属安全策略，不影响运行（esbuild 二进制由平台可选依赖提供）。

## 题库结构与更新方法

- 样卷原题：src/data/questions.ts，55 题（选择 20 / 判断 20 / 改错 5 / 补全 5 / 阅读 5），勿删除。
- 扩展题库：src/data/bank/，共 602 题（选择 182 / 判断 180 / 改错 80 / 补全 80 / 阅读 80）。
- 新增题目：在对应 chN.ts 中添加 Question 对象（字段见 src/domain/question.ts），代码题先经 TCC 验证：node scripts/verify-codes.mjs scripts/xxx.json
- 新增易错点：在 src/data/pitfalls/partN.ts 中添加 PitfallPair。
- 新增可视化演示：在 src/data/codelab/chN.ts 或 extra.ts 中添加 CodeLabDemo。
- 组卷验证：node scripts/gen-exams.mjs 校验 10 套全真模拟卷。

## 学习记录备份方式

所有数据存于浏览器 LocalStorage，键名前缀 c-plan。在浏览器控制台执行：

```js
// 导出备份
const keys = Object.keys(localStorage).filter(k => k.startsWith("c-plan"));
const backup = {}; keys.forEach(k => backup[k] = localStorage.getItem(k));
console.log(JSON.stringify(backup));

// 恢复备份（粘贴备份 JSON 后执行）
Object.entries(backup).forEach(([k, v]) => localStorage.setItem(k, v));
```

主要键：c-plan.learning.v1（学习记录）、c-plan.mistakes.v1（错题）、c-plan.mastery.v1（掌握度）、c-plan.examHistory.v1（考试记录）、c-plan.plan.v1（复习计划）、c-plan.placement.v1（摸底结果）、c-plan.gamification.v1（成就）、c-plan.settings.v1（考试日期）。

## 判分与掌握度说明

- 掌握度为 0~100 的学习辅助指标，综合首次独立正确、最近正确率、不同变式正确率、是否用提示、间隔复习完成情况；仅供学习参考，非真实考试成绩预测。
- 仅阅读讲解或背出原题答案不计高掌握度；需多变式 + 间隔复习才标记已掌握。
- 改错题按每处错误 2 分、补全题按每空 2 分独立判分；等价代码答案支持人工自评。
## 公网部署（Vercel）

1. 将项目推送到 GitHub/GitLab 仓库，在 Vercel 导入该仓库（框架自动识别 Vite，vercel.json 已配置 buildCommand 与 outputDirectory）。
2. 部署后绝大多数功能开箱即用：学习、题库、判分、错题、变式、模拟考试、掌握度、成就等均为纯前端，数据存浏览器 LocalStorage，无需后端。
3. 仅「真实 C 编译执行」类功能（代码实验室「任意代码」、改错题「试运行验证」、易错点「运行实验」）依赖 C 编译后端：
   - 默认走同源 /api/run（api/run.mjs，已内置 Vercel Serverless Function）。
   - 该函数需要运行环境存在 C 编译器：推荐把静态 Linux 版 tcc 放入 api/tcc（并 chmod +x）；否则依次尝试系统 tcc / cc / gcc / clang；也可用环境变量 C_COMPILER 指定编译器路径。
   - 后端不可用时，前端会如实提示「无法连接编译后端」，绝不伪造运行结果。
4. 预设的 38 个可视化演示使用状态机在前端运行，不依赖后端，公网下正常可用。

### 环境变量

| 变量 | 说明 | 默认值 |
|---|---|---|
| VITE_C_BACKEND_URL | C 编译后端地址 | /api/run（同源） |
| C_COMPILER | 后端使用的 C 编译器路径 | 自动探测 tcc/cc/gcc/clang |

### 安全说明

- 前端代码不含任何 API Key、Token、密码（已核查）。
- C 编译后端对执行施加超时（默认 3s、上限 10s）、输出上限（64KB）与临时目录隔离，仅本地编译运行，不提供网络与文件系统访问。