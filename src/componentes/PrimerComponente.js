import React, {useState} from 'react'

export const PrimerComponente = () => {
    
    let hobbies = ["Correr", "Leer", "Programar"]

    let [nombre, setNombre] = useState("Helton")

    let cambiarNombre = () => {
        setNombre("Juan")
    }

    let cambiarInput = (e) => {
        setNombre(e.target.value)
    }

    let claseNombre = "corto";
    if (nombre.length > 5) {
        claseNombre = "largo";
    } else {
        claseNombre = "corto";
    }

  return (
    <div>
        <h1>Hola soy el primer componente</h1>
        <p>Hola soy un párrafo</p>
        <p>Mi nombre es <strong className={nombre.length > 5 ? "largo" : "corto"}>{nombre}</strong></p>

        <p>Mi nombre es <strong className={claseNombre}>{nombre}</strong></p>

        <input type="text" onChange={e=>cambiarInput(e)} />

        <button onClick={e=>cambiarNombre()}>Saludar</button>

        <ul>
            {
                hobbies.map((hobby, index) => {
                    return (<li key={index}>
                        {hobby}
                        </li>);
                })
            }
        </ul>
    </div>
  )
}
