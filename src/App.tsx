import { HealthPage } from './pages/HealthPage'
import { Toast_Provider } from './components/Toast_Provider'

function App() {
  return (
    <Toast_Provider>
      <HealthPage />
    </Toast_Provider>
  )
}

export default App
