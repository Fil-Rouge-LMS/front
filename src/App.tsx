import { BrowserRouter, Navigate, Route, Routes } from 'react-router'
import { ProtectedRoute } from './components/auth/ProtectedRoute'
import { Toast_Provider } from './components/Toast_Provider'
import { SessionProvider } from './contexts/SessionProvider'
import { AdminLoginPage } from './pages/auth/AdminLoginPage'
import { DashboardPage } from './pages/DashboardPage'
import { HealthPage } from './pages/HealthPage'
import { RegisterPage } from './pages/auth/RegisterPage'
import { StudentLoginPage } from './pages/auth/StudentLoginPage'
import { TeacherLoginPage } from './pages/auth/TeacherLoginPage'
import { WelcomePage } from './pages/auth/WelcomePage'

function App() {
  return (
    <BrowserRouter>
      <Toast_Provider>
        <SessionProvider>
          <Routes>
            <Route path="/" element={<WelcomePage />} />
            <Route path="/connexion" element={<StudentLoginPage />} />
            <Route path="/inscription" element={<RegisterPage />} />
            <Route path="/formateurs" element={<TeacherLoginPage />} />
            <Route path="/admin" element={<AdminLoginPage />} />
            <Route path="/sante" element={<HealthPage />} />
            <Route element={<ProtectedRoute />}>
              <Route path="/tableau-de-bord" element={<DashboardPage />} />
            </Route>
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </SessionProvider>
      </Toast_Provider>
    </BrowserRouter>
  )
}

export default App