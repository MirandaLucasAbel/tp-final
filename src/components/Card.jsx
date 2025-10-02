import React from 'react'
// src/components/Card.jsx
export default function Card({ title, description, image, children }) {
  return (
    <div className="card">
      {image && <img src={image} alt={title} />}
      <div className="card-content">
        <h3>{title}</h3>
        {description && <p>{description}</p>}
        {children}
      </div>
    </div>
  )
}
