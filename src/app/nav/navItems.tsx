import type { ReactNode } from 'react'

export interface NavItem {
  id: string
  label: string
  description: string
  path: string
  icon: ReactNode
}

function Icon({ children }: { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5 shrink-0"
      aria-hidden="true"
    >
      {children}
    </svg>
  )
}

export const navItems: NavItem[] = [
  {
    id: 'home',
    label: '学习首页',
    description: '复习进度、今日任务、薄弱点',
    path: '/',
    icon: (
      <Icon>
        <path d="M3 10.5 12 3l9 7.5" />
        <path d="M5 9.5V21h14V9.5" />
      </Icon>
    ),
  },
  {
    id: 'chapters',
    label: '章节学习',
    description: '第2-10章交互式课程',
    path: '/chapters',
    icon: (
      <Icon>
        <path d="M12 6.5C10.5 5 8 4.6 5 4.6v13c3 0 5.5.4 7 1.9 1.5-1.5 4-1.9 7-1.9v-13c-3 0-5.5.4-7 1.9Z" />
        <path d="M12 6.5v13" />
      </Icon>
    ),
  },
  {
    id: 'code-lab',
    label: '代码实验室',
    description: '可视化代码执行过程',
    path: '/code-lab',
    icon: (
      <Icon>
        <path d="m8 9-4 3 4 3" />
        <path d="m16 9 4 3-4 3" />
        <path d="M13 6 11 18" />
      </Icon>
    ),
  },
  {
    id: 'practice',
    label: '专项训练',
    description: '五大题型分类练习',
    path: '/practice',
    icon: (
      <Icon>
        <path d="m14.5 4.5 5 5L8 21H3v-5L14.5 4.5Z" />
        <path d="m13 6 5 5" />
      </Icon>
    ),
  },
  {
    id: 'pitfalls',
    label: '易错知识点',
    description: '集中训练易混语法概念',
    path: '/pitfalls',
    icon: (
      <Icon>
        <path d="M10.3 3.7 2 18a1 1 0 0 0 .9 1.5h18.2a1 1 0 0 0 .9-1.5L13.7 3.7a1 1 0 0 0-1.7 0Z" />
        <path d="M12 9v4" />
        <path d="M12 17h.01" />
      </Icon>
    ),
  },
  {
    id: 'mistakes',
    label: '智能错题本',
    description: '记录错题、安排复习',
    path: '/mistakes',
    icon: (
      <Icon>
        <path d="M8 3h9a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z" />
        <path d="M5 3v18" />
      </Icon>
    ),
  },
  {
    id: 'exam',
    label: '模拟考试',
    description: '按真实结构组卷',
    path: '/exam',
    icon: (
      <Icon>
        <circle cx="12" cy="13" r="8" />
        <path d="M12 9v4l2.5 2.5" />
        <path d="M9 2h6" />
      </Icon>
    ),
  },
  {
    id: 'report',
    label: '学习报告',
    description: '掌握度与复习建议',
    path: '/report',
    icon: (
      <Icon>
        <path d="M3 21h18" />
        <path d="M6 21V10" />
        <path d="M12 21V4" />
        <path d="M18 21v-7" />
      </Icon>
    ),
  },
]
