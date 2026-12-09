import { Route, Routes } from 'react-router-dom'
import { SiteHeader } from './components/SiteHeader'
import { BridgePage } from './pages/BridgePage'
import { HomePage } from './pages/HomePage'
import { LevelPage } from './pages/LevelPage'
import { PipelinePage } from './pages/PipelinePage'
import { RestraintPage } from './pages/RestraintPage'
import { ShipPage } from './pages/ShipPage'
import './App.css'

function App() {
  return (
    <div className="app-shell" id="top">
      <SiteHeader />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/bridge" element={<BridgePage />} />
        <Route path="/ship" element={<ShipPage />} />
        <Route path="/pipeline" element={<PipelinePage />} />
        <Route path="/restraint" element={<RestraintPage />} />
        <Route path="/:slug" element={<LevelPage />} />
      </Routes>
    </div>
  )
}

export default App
