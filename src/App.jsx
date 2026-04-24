import { useState } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { ModeProvider } from './context/ModeContext'
import Layout from './components/layout/Layout'
import Onboarding from './pages/Onboarding'
import Dashboard from './pages/Dashboard'
import Research from './pages/Research'
import CompanyProfile from './pages/CompanyProfile'
import News from './pages/News'
import Learn from './pages/Learn'
import Game from './pages/Game'
import Portfolio from './pages/Portfolio'
import Leaderboard from './pages/Leaderboard'
import Welcome from './pages/Welcome'

function AppRoutes() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/research" element={<Research />} />
        <Route path="/research/:symbol" element={<CompanyProfile />} />
        <Route path="/news" element={<News />} />
        <Route path="/learn" element={<Learn />} />
        <Route path="/game" element={<Game />} />
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="/leaderboard" element={<Leaderboard />} />
        <Route path="/welcome" element={<Welcome />} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Layout>
  )
}

export default function App() {
  const [onboarded, setOnboarded] = useState(
    () => localStorage.getItem('stocksense_onboarded') === 'true'
  )

  return (
    <ModeProvider>
      {onboarded ? (
        <BrowserRouter>
          <AppRoutes />
        </BrowserRouter>
      ) : (
        <Onboarding onComplete={() => setOnboarded(true)} />
      )}
    </ModeProvider>
  )
}
