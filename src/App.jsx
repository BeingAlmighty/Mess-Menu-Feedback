import { useState } from 'react'
import DarkModeToggle from './Components/DarkModeToggle'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './Home'
import { AuroraHero } from './LandingPage'
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<AuroraHero />} ></Route>
        <Route path='/form' element={<Home />} ></Route>
      </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
