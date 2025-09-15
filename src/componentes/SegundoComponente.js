import React from 'react'
import { PrimerComponente } from './PrimerComponente'

export const SegundoComponente = () => {
  return (
    <div>
        <h1>Hola soy el segundo componente</h1>
        <p>Hola soy un párrafo</p>
        <PrimerComponente />
    </div>
  )
}
