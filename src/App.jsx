import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { useState, useEffect } from 'react'
import useStore from './store/appStore'
import Sidebar from './components/Layout/Sidebar'
import Topbar from './components/Layout/Topbar'
import AuthPage from './pages/AuthPage'
import Dashboard from './pages/Dashboard'
import GoalsPage from './pages/GoalsPage'
import SchedulePage from './pages/SchedulePage'
import CalendarPage from './pages/CalendarPage'
import TasksPage from './pages/TasksPage'
import ProgressPage from './pages/ProgressPage'
import PomodoroPage from './pages/PomodoroPage'
import HistoryPage from './pages/HistoryPage'
import SettingsPage from './pages/SettingsPage'
import ProfilePage from './pages/ProfilePage'
import SubjectsPage from './pages/SubjectsPage'
import WeeklyReviewPage from './pages/WeeklyReviewPage'

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return localStorage.getItem('prep-ai-auth') === 'true'
  })
  
  const { user, setTheme, setUser } = useStore()
  const [isSidebarOpen, setIsSidebarOpen] = useState(true)

  const handleLogin = (userData) => {
    setIsAuthenticated(true)
    localStorage.setItem('prep-ai-auth', 'true')
    if (userData) {
      setUser(userData)
    }
  }

  const handleLogout = () => {
    setIsAuthenticated(false)
    localStorage.removeItem('prep-ai-auth')
    localStorage.removeItem('prep-ai-user')
  }

  // Initialize theme
  useEffect(() => {
    const theme = user.theme || 'light'
    document.documentElement.setAttribute('data-theme', theme)
    document.body.classList.toggle('dark', theme === 'dark')
  }, [user.theme])

  if (!isAuthenticated) {
    return <AuthPage onLogin={handleLogin} />
  }

  return (
    <Router>
      <div className="flex h-screen bg-light overflow-hidden">
        {/* Sidebar */}
        <Sidebar 
          isOpen={isSidebarOpen}
          onClose={() => setIsSidebarOpen(false)}
        />

        {/* Main Content */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Top Bar */}
          <Topbar 
            onMenuClick={() => setIsSidebarOpen(!isSidebarOpen)}
            onLogout={handleLogout}
          />

          {/* Page Content */}
          <main className="flex-1 overflow-y-auto bg-light">
            <div className="max-w-7xl mx-auto p-6">
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/goals" element={<GoalsPage />} />
                <Route path="/schedule" element={<SchedulePage />} />
                <Route path="/calendar" element={<CalendarPage />} />
                <Route path="/tasks" element={<TasksPage />} />
                <Route path="/progress" element={<ProgressPage />} />
                <Route path="/pomodoro" element={<PomodoroPage />} />
                <Route path="/history" element={<HistoryPage />} />
                <Route path="/settings" element={<SettingsPage />} />
                <Route path="/profile" element={<ProfilePage />} />
                <Route path="/subjects" element={<SubjectsPage />} />
                <Route path="/weekly-review" element={<WeeklyReviewPage />} />
              </Routes>
            </div>
          </main>
        </div>
      </div>
    </Router>
  )
}
