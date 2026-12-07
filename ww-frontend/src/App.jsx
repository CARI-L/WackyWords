import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { useState } from 'react'
import Home from './components/Home'
import Make from './components/Make'
import './css/App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Router>  
          <header>
            <h1>Wacky Words</h1>
          </header>

          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/make" element={<Make />} />
          </Routes>
      </Router>

    </>
  )
}

export default App
