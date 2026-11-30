import { useState } from 'react'
import { perfil } from './datos.js'

// Sin servidor: el formulario abre el programa de correo del visitante con el mensaje armado.
export default function Contacto() {
  const [datos, setDatos] = useState({ nombre: '', mensaje: '' })
  const cambiar = (e) => setDatos({ ...datos, [e.target.name]: e.target.value })

  const enviar = (e) => {
    e.preventDefault()
    const asunto = encodeURIComponent(`Contacto de ${datos.nombre}`)
    const cuerpo = encodeURIComponent(datos.mensaje)
    window.location.href = `mailto:${perfil.email}?subject=${asunto}&body=${cuerpo}`
  }

  return (
    <form onSubmit={enviar}>
      <label htmlFor="nombre">Tu nombre</label>
      <input id="nombre" name="nombre" required value={datos.nombre} onChange={cambiar} />
      <label htmlFor="mensaje">Mensaje</label>
      <textarea id="mensaje" name="mensaje" rows="5" required value={datos.mensaje} onChange={cambiar} />
      <button className="boton" type="submit">Abrir en mi correo</button>
      <p className="ayuda">También podés escribir a <a href={`mailto:${perfil.email}`}>{perfil.email}</a>.</p>
    </form>
  )
}
