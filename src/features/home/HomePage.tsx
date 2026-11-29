import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { store } from '../../lib/store'
import { buildHomeReport } from '../../lib/report'
import { computeAchievements, recordDailyActivity } from '../../lib/gamification'
import { generatePlan } from '../../lib/plan'
import type { DailyTask } from '../../domain/plan'
import { PageHeader } from '../../components/PageHeader'
import { ProgressBar } from '../../components/ProgressBar'
import { Badge } from '../../components/Badge'
import { PlacementTest } from './PlacementTest'

const TASK_KIND_LABEL: Record<DailyTask['kind'], string> = { new: '新知识', recall: '主动回忆', experiment: '代码实验', practice: '专项刷题', mistake: '错题复习' }

export function HomePage() {
  const [version, setVersion] = useState(0)
  const [showPlacement, setShowPlacement] = useState(false)
  const refresh = () => setVersion((v) => v + 1)

  useEffect(() => { recordDailyActivity() }, [])

  const placement = useMemo(() => store.getPlacement(), [version])
  const report = useMemo(() => buildHomeReport(), [version])
  const achievements = useMemo(() => computeAchievements(), [version])
  const gamification = useMemo(() => store.getGamification(), [version])

  const plan = useMemo(() => store.getPlan(), [version])

  const skipPlacement = () => {
    store.savePlacement({ completedAt: Date.now(), totalScore: 0, maxScore: 0, chapterScores: [], typeScores: [], skipped: true })
    refresh()
  }

  const startPlan = (days: number) => {
    const p = generatePlan(days)
    store.savePlan(p)
    refresh()
  }

  const todayTasks = report.todayTasks.length > 0 ? report.todayTasks : (plan ? plan.dailyTasks[0] : [])

  return (
    <div>
      <PageHeader title="学习首页" description="根据你的实际水平引导复习 · 全部数据来自真实作答记录" />

      {/* 摸底测试入口 */}
      {!placement && !showPlacement && (
        <div className="mb-5 rounded-xl border border-primary-300 bg-primary-50 p-5 dark:border-primary-500/40 dark:bg-primary-500/10">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="font-semibold text-slate-800 dark:text-slate-100">欢迎！先来一场基础摸底测试</div>
              <div className="mt-0.5 text-sm text-slate-500">覆盖第 2~10 章与五种题型，约 15 题，用于制定个性化复习计划。</div>
            </div>
            <div className="flex gap-2">
              <button type="button" onClick={() => setShowPlacement(true)} className="rounded-lg bg-primary-600 px-5 py-2 text-sm font-medium text-white hover:bg-primary-700">开始摸底</button>
              <button type="button" onClick={skipPlacement} className="rounded-lg border border-slate-300 px-4 py-2 text-sm text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300">跳过</button>
            </div>
          </div>
        </div>
      )}
      {showPlacement && <div className="mb-5"><PlacementTest onDone={() => { setShowPlacement(false); refresh() }} /></div>}

      {/* 顶部指标 */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard label="距离考试" value={report.daysLeft !== null ? report.daysLeft + ' 天' : '未设置'} hint={report.daysLeft !== null ? '已开启冲刺模式' : '在错题本设置考试日期'} />
        <StatCard label="知识点学习进度" value={report.learnedKps + ' / ' + report.totalKps} hint={'已掌握 ' + report.masteredKps + ' 个'} />
        <StatCard label="待复习错题" value={String(report.dueMistakes)} hint={<Link to="/mistakes" className="text-primary-600 hover:underline">进入错题本 →</Link>} />
        <StatCard label="连续学习" value={gamification.streakDays + ' 天'} hint={gamification.streakDays > 0 ? '继续保持！' : '今天开始学习'} />
      </div>

      {!report.hasAnyData && (
        <div className="mt-5 rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center dark:border-slate-700 dark:bg-slate-900">
          <div className="text-3xl">📊</div>
          <p className="mt-2 text-sm font-medium text-slate-700 dark:text-slate-200">还没有学习记录</p>
          <p className="mt-1 text-sm text-slate-400">完成摸底测试或开始答题后，这里会展示真实的进度、正确率与薄弱知识点。</p>
        </div>
      )}

      <div className="mt-5 grid gap-4 lg:grid-cols-2">
        {/* 章节掌握度 */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-slate-700 dark:text-slate-200">各章节掌握度</h2>
            <Link to="/report" className="text-xs text-primary-600 hover:underline">完整报告 →</Link>
          </div>
          <div className="mt-3 space-y-2.5">
            {report.chapterMastery.map((c) => (
              <div key={c.chapterId}>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-600 dark:text-slate-300">第 {c.chapterId} 章 · {c.title}</span>
                  <span className="text-xs text-slate-400">{c.learned > 0 ? c.score + '%' : '未开始'}</span>
                </div>
                <ProgressBar value={c.score} className="mt-1" tone={c.score >= 70 ? 'emerald' : c.score >= 40 ? 'amber' : 'indigo'} />
              </div>
            ))}
          </div>
        </div>

        {/* 题型正确率 */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <h2 className="text-sm font-semibold text-slate-700 dark:text-slate-200">五种题型正确率</h2>
          <div className="mt-3 space-y-2.5">
            {report.typeAccuracy.map((t) => (
              <div key={t.type}>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-600 dark:text-slate-300">{t.label}</span>
                  <span className="text-xs text-slate-400">{t.attempts === 0 ? '未练习' : t.rate + '%（' + t.attempts + ' 次）'}</span>
                </div>
                <ProgressBar value={t.rate >= 0 ? t.rate : 0} className="mt-1" tone={t.rate >= 70 ? 'emerald' : t.rate >= 40 ? 'amber' : 'indigo'} />
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-5 grid gap-4 lg:grid-cols-2">
        {/* 薄弱知识点 */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <h2 className="text-sm font-semibold text-slate-700 dark:text-slate-200">当前薄弱知识点</h2>
          {report.weakKps.length === 0 ? (
            <p className="mt-3 text-sm text-slate-400">{report.hasAnyData ? '暂无薄弱点，保持得很好 🎉' : '完成答题后自动识别薄弱点。'}</p>
          ) : (
            <ul className="mt-3 space-y-2">
              {report.weakKps.slice(0, 6).map((w) => (
                <li key={w.kpId}>
                  <Link to={'/chapters/' + w.chapterId + '?kp=' + w.kpId} className="flex items-center gap-2 text-sm hover:underline">
                    <Badge tone="rose">第{w.chapterId}章</Badge>
                    <span className="text-slate-700 dark:text-slate-200">{w.title}</span>
                    {w.score > 0 && <span className="text-xs text-slate-400">掌握度 {w.score}</span>}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* 待复习错题 */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-slate-700 dark:text-slate-200">待复习错题</h2>
            <Link to="/mistakes" className="text-xs text-primary-600 hover:underline">进入错题本 →</Link>
          </div>
          <div className="mt-3 text-sm text-slate-600 dark:text-slate-300">
            {report.dueMistakes > 0 ? (
              <>有 <span className="font-semibold text-rose-600">{report.dueMistakes}</span> 道错题到期待复习，进入错题本按间隔复习与变式训练巩固。</>
            ) : (
              <span className="text-slate-400">暂无到期错题。</span>
            )}
          </div>
        </div>
      </div>

      {/* 复习计划 */}
      <div className="mt-5 rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-sm font-semibold text-slate-700 dark:text-slate-200">个人复习计划</h2>
          <div className="flex flex-wrap gap-2">
            {[3, 7, 14].map((d) => (
              <button key={d} type="button" onClick={() => startPlan(d)}
                className={'rounded-lg border px-4 py-1.5 text-sm ' + (plan?.days === d ? 'border-primary-500 bg-primary-50 text-primary-700 dark:bg-primary-500/20' : 'border-slate-300 text-slate-600 dark:border-slate-600 dark:text-slate-300')}>
                {d} 天
              </button>
            ))}
            <button type="button" onClick={() => { const d = Number(window.prompt('自定义天数（1-60）：', '10') || 0); if (d > 0) startPlan(d) }}
              className="rounded-lg border border-slate-300 px-4 py-1.5 text-sm text-slate-600 dark:border-slate-600 dark:text-slate-300">自定义</button>
          </div>
        </div>
        {plan ? (
          <div className="mt-3">
            <div className="mb-2 text-xs text-slate-400">{plan.days} 天计划 · 每天含新知识/主动回忆/代码实验/专项刷题/错题复习。</div>
            <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-5">
              {todayTasks.map((t, i) => (
                <Link key={i} to={t.link} className="rounded-lg border border-slate-200 p-3 hover:border-primary-400 dark:border-slate-700 dark:hover:border-primary-500">
                  <div className="text-xs font-medium text-primary-600">{TASK_KIND_LABEL[t.kind]}</div>
                  <div className="mt-1 text-sm text-slate-700 dark:text-slate-200">{t.title}</div>
                  <div className="mt-0.5 text-xs text-slate-400">{t.description}</div>
                </Link>
              ))}
            </div>
          </div>
        ) : (
          <p className="mt-3 text-sm text-slate-400">选择天数生成计划，将根据摸底结果与薄弱点分配每日任务。</p>
        )}
      </div>

      {/* 成绩趋势 + 游戏化 */}
      <div className="mt-5 grid gap-4 lg:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <h2 className="text-sm font-semibold text-slate-700 dark:text-slate-200">历次模拟考试成绩</h2>
          {report.examTrend.length === 0 ? (
            <p className="mt-3 text-sm text-slate-400">完成模拟考试后，这里展示成绩变化趋势。</p>
          ) : (
            <div className="mt-3 space-y-2">
              {report.examTrend.map((t, i) => (
                <div key={i} className="flex items-center gap-3">
                  <span className="w-28 shrink-0 truncate text-xs text-slate-500">{t.title}</span>
                  <div className="h-4 flex-1 overflow-hidden rounded bg-slate-100 dark:bg-slate-800">
                    <div className="h-full rounded bg-primary-500" style={{ width: (t.score / 100) * 100 + '%' }} />
                  </div>
                  <span className="w-12 text-right text-xs font-medium text-slate-600 dark:text-slate-300">{t.score}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <h2 className="text-sm font-semibold text-slate-700 dark:text-slate-200">成就与挑战（以真正掌握为依据）</h2>
          <div className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-4">
            {achievements.map((a) => (
              <div key={a.id} className={'rounded-lg border p-2 text-center ' + (a.unlocked ? 'border-emerald-300 bg-emerald-50 dark:bg-emerald-500/10' : 'border-slate-200 opacity-50 dark:border-slate-700')}>
                <div className="text-xl">{a.unlocked ? a.icon : '🔒'}</div>
                <div className="mt-0.5 text-xs font-medium text-slate-700 dark:text-slate-200">{a.title}</div>
                <div className="text-[10px] text-slate-400">{a.desc}</div>
              </div>
            ))}
          </div>
          <p className="mt-2 text-[11px] text-slate-400">成就依据真实掌握度、连续学习天数、错题变式正确率解锁，与刷题数量、浏览时长无关。</p>
        </div>
      </div>
    </div>
  )
}

function StatCard({ label, value, hint }: { label: string; value: string; hint: React.ReactNode }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
      <div className="text-xs text-slate-500 dark:text-slate-400">{label}</div>
      <div className="mt-1 text-2xl font-bold text-slate-800 dark:text-slate-100">{value}</div>
      <div className="mt-0.5 text-[11px] text-slate-400">{hint}</div>
    </div>
  )
}
