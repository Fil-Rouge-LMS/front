import { BrowserRouter, Navigate, Route, Routes } from 'react-router'
import { ProtectedRoute } from './components/auth/ProtectedRoute'
import { Toast_Provider } from './components/Toast_Provider'
import { SessionProvider } from './contexts/SessionProvider'
import { Learner_Layout } from './layouts/Learner_Layout'
import { AdminLoginPage } from './pages/auth/AdminLoginPage'
import { HealthPage } from './pages/HealthPage'
import { RegisterPage } from './pages/auth/RegisterPage'
import { StudentLoginPage } from './pages/auth/StudentLoginPage'
import { TeacherLoginPage } from './pages/auth/TeacherLoginPage'
import { WelcomePage } from './pages/auth/WelcomePage'
import { CatalogPage } from './pages/learner/CatalogPage'
import { DashboardPage } from './pages/learner/DashboardPage'
import { HistoryPage } from './pages/learner/HistoryPage'
import { MyCoursesPage } from './pages/learner/MyCoursesPage'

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
            {/* Signed-in pages: without a session, ProtectedRoute sends to the login page */}
            <Route element={<ProtectedRoute />}>
              {/* Learner space: navbar + the active page */}
              <Route element={<Learner_Layout />}>
                <Route path="/tableau-de-bord" element={<DashboardPage />} />
                <Route path="/catalogue" element={<CatalogPage />} />
                <Route path="/mes-cours" element={<MyCoursesPage />} />
                <Route path="/historique" element={<HistoryPage />} />
              </Route>
            </Route>
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </SessionProvider>
      </Toast_Provider>
    </BrowserRouter>
  )
}

export default App
