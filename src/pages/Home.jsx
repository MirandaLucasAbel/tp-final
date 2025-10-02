import React from 'react'
// src/pages/Home.jsx
import Card from '../components/Card'

export default function Home() {
  return (
    <div className="home-intro">
      <h1>Inicio</h1>
      <Card 
        title="Bienvenido a la Entrega Parcial 2" 
        description="Este proyecto demuestra rutas, consumo de APIs y manejo de estado local en React." 
        image="https://cdn-icons-png.flaticon.com/512/919/919851.png"
      >
        <p>Usa el menú de navegación superior para explorar:</p>
        <ul>
          <li><strong>Usuarios:</strong> Traídos desde JSONPlaceholder</li>
          <li><strong>Productos:</strong> Consumidos desde FakeStore API</li>
        </ul>
      </Card>

      <Card 
        title="Tecnologías utilizadas" 
        description="Este proyecto fue construido con las siguientes herramientas:"
        image="https://vitejs.dev/logo.svg"
      >
        <ul>
          <li>⚡ Vite + React</li>
          <li>🛠️ React Router DOM</li>
          <li>🌐 Axios</li>
          <li>🎨 CSS modular</li>
        </ul>
      </Card>
    </div>
  )
}
