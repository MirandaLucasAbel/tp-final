import React from 'react'
// src/pages/Productos.jsx
import { useEffect, useState } from 'react'
import { getProductos } from '../services/api'
import Card from '../components/Card'

export default function Productos() {
  const [productos, setProductos] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [visibleId, setVisibleId] = useState(null)

  useEffect(() => {
    setLoading(true)
    getProductos()
      .then(setProductos)
      .catch(setError)
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <p>Cargando productos...</p>
  if (error) return <p>Error al cargar productos</p>

  return (
    <div>
      <h1>Productos</h1>
      {productos.map(p => (
        <Card 
          key={p.id} 
          title={p.title}
          description={`Precio: $${p.price}`}
          image={p.image}
        >
          <button onClick={() => setVisibleId(visibleId === p.id ? null : p.id)}>
            {visibleId === p.id ? 'Ocultar detalle' : 'Mostrar detalle'}
          </button>
          {visibleId === p.id && (
            <div style={{ marginTop: 8 }}>
              <p>{p.description}</p>
            </div>
          )}
        </Card>
      ))}
    </div>
  )
}
