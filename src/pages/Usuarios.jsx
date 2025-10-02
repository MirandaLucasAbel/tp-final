import React from 'react'
// src/pages/Usuarios.jsx
import { useEffect, useState } from 'react'
import { getUsuarios } from '../services/api'
import Card from '../components/Card'

export default function Usuarios() {
  const [usuarios, setUsuarios] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [visibleId, setVisibleId] = useState(null)

  useEffect(() => {
    setLoading(true)
    getUsuarios()
      .then(setUsuarios)
      .catch(setError)
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <p>Cargando usuarios...</p>
  if (error) return <p>Error al cargar usuarios</p>

  return (
    <div>
      <h1>Usuarios</h1>
      {usuarios.map(u => (
        <Card 
          key={u.id} 
          title={u.name}
          description={`Email: ${u.email} | Tel: ${u.phone}`}
          image="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
        >
          <button onClick={() => setVisibleId(visibleId === u.id ? null : u.id)}>
            {visibleId === u.id ? 'Ocultar detalles' : 'Mostrar detalles'}
          </button>
          {visibleId === u.id && (
            <div style={{ marginTop: 8 }}>
              <p><strong>Dirección:</strong> {u.address.street}, {u.address.city}</p>
              <p><strong>Empresa:</strong> {u.company.name}</p>
            </div>
          )}
        </Card>
      ))}
    </div>
  )
}
