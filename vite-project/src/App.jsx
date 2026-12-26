
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Sidebar from './components/Sidebar'
import Dashboard from './pages/Dashboard'
import URLAnalyzer from './pages/URLAnalyzer'
import MessageAnalyzer from './pages/MessageAnalyzer'
import History from './pages/History'

import './App.css'

function App() {
  return ( //Sidebar is decalred outside Route tag this keeps it alive when swicthing between routes
    <BrowserRouter>
      <div className="app">
        <Sidebar /> 

        <main className="main-content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/url-analyzer" element={<URLAnalyzer />} />
            <Route path="/message-analyzer" element={<MessageAnalyzer />} />
            <Route path="/history" element={<History />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  )
}

export default App
