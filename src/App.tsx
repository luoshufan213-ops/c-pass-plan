import { BrowserRouter } from 'react-router-dom'
import { ThemeProvider } from './app/theme/ThemeProvider'
import { AppRoutes } from './app/router/routes'

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </ThemeProvider>
  )
}
