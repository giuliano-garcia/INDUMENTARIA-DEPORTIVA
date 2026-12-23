import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Navbar from './components/Navbar/Navbar'

import Home from './pages/home/home'
import Nosotros from './pages/nosotros/nosotros'

function App() {
  return (
    <BrowserRouter>

      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/nosotros" element={<Nosotros />} />

        <Route path="/login" element={<h1>Login</h1>} />
      </Routes>

    </BrowserRouter>
  )
}

export default App