import { Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home'
import Usuarios from './pages/Usuarios'
import Productos from './pages/Productos'
import Navbar from './components/Navbar'

export default function App() {
  return (
    <div>
      <Navbar />
      <main style={{ padding: 16 }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/usuarios" element={<Usuarios />} />
          <Route path="/productos" element={<Productos />} />
        </Routes>
      </main>
    </div>
  )
}
