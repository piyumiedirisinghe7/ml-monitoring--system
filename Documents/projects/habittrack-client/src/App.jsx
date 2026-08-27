import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import { HabitsProvider } from './context/HabitsContext'
import HomePage from './pages/HomePage'
import StatsPage from './pages/StatsPage'

function App() {
  return (
    <HabitsProvider>
      <BrowserRouter>
        <nav>
          <Link to="/">Home</Link> | <Link to="/stats">Stats</Link>
        </nav>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/stats" element={<StatsPage />} />
        </Routes>
      </BrowserRouter>
    </HabitsProvider>
  )
}

export default App