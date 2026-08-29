// src/App.jsx
import { HashRouter, Routes, Route } from 'react-router-dom'
import Nav from './components/Nav'
import Home from './pages/Home'
import MissionDetail from './pages/MissionDetail'

export default function App() {
  return (
    <HashRouter>
      <Nav />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects/:id" element={<MissionDetail />} />
      </Routes>
    </HashRouter>
  )
}
