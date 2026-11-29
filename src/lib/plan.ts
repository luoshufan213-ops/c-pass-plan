import type { StudyPlan, DailyTask } from '../domain/plan'
import { store } from './store'
import { buildHomeReport } from './report'

// 生成复习计划：按天数把薄弱知识点、错题、实验、刷题、回忆分配到每天
export function generatePlan(days: number): StudyPlan {
  const report = buildHomeReport()
  const examDate = store.getSettings().examDate ?? Date.now() + days * 86400000
  const weakKps = report.weakKps
  const dueMistakes = store.getMistakes().filter((m) => !m.mastered)
  const dailyTasks: DailyTask[][] = []

  for (let d = 0; d < days; d++) {
    const tasks: DailyTask[] = []
    const kp = weakKps[d % Math.max(1, weakKps.length)]
    const mistake = dueMistakes[d % Math.max(1, dueMistakes.length)]
    tasks.push({ kind: 'new', title: kp ? '学习新知识：' + kp.title : '学习下一章重点知识', description: '进入章节学习，完成讲解与即时检测', link: kp ? '/chapters/' + kp.chapterId + '?kp=' + kp.kpId : '/chapters', kpIds: kp ? [kp.kpId] : [], done: false })
    tasks.push({ kind: 'recall', title: '旧知识主动回忆', description: '翻转记忆卡片，先回忆再翻面', link: '/pitfalls', kpIds: [], done: false })
    tasks.push({ kind: 'experiment', title: '代码交互实验', description: '在代码实验室动手运行演示', link: '/code-lab', kpIds: kp ? [kp.kpId] : [], done: false })
    tasks.push({ kind: 'practice', title: '专项刷题', description: '按题型练习，答错自动收录', link: '/practice', kpIds: kp ? [kp.kpId] : [], done: false })
    tasks.push({ kind: 'mistake', title: mistake ? '错题复习：' + mistake.stem.slice(0, 20) : '错题复习', description: '复习到期错题与变式', link: '/mistakes', kpIds: mistake ? mistake.knowledgePointIds : [], done: false })
    dailyTasks.push(tasks)
  }
  return { days, createdAt: Date.now(), examDate, dailyTasks }
}
