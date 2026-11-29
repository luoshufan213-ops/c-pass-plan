import { Navigate, Route, Routes } from 'react-router-dom'
import { AppLayout } from '../layout/AppLayout'
import { HomePage } from '../../features/home/HomePage'
import { ChapterList } from '../../features/chapters/ChapterList'
import { ChapterLearn } from '../../features/chapters/ChapterLearn'
import { CodeLabPage } from '../../features/code-lab/CodeLabPage'
import { PracticePage } from '../../features/practice/PracticePage'
import { PitfallsPage } from '../../features/pitfalls/PitfallsPage'
import { MistakesPage } from '../../features/mistakes/MistakesPage'
import { ExamPage } from '../../features/exam/ExamPage'
import { ReportPage } from '../../features/report/ReportPage'

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<HomePage />} />
        <Route path="chapters" element={<ChapterList />} />
        <Route path="chapters/:chapterId" element={<ChapterLearn />} />
        <Route path="code-lab" element={<CodeLabPage />} />
        <Route path="practice" element={<PracticePage />} />
        <Route path="pitfalls" element={<PitfallsPage />} />
        <Route path="mistakes" element={<MistakesPage />} />
        <Route path="exam" element={<ExamPage />} />
        <Route path="report" element={<ReportPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}
