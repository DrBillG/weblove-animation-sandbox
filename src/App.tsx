import { Route, Routes } from 'react-router-dom'
import { SiteHeader } from './components/SiteHeader'
import { HomePage } from './pages/HomePage'
import { LevelPage } from './pages/LevelPage'
import './App.css'

function App() {
  return (
    <div className="app-shell">
      <SiteHeader />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/:slug" element={<LevelPage />} />
      </Routes>
    </div>
  )
}

export default App
