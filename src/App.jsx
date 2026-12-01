import { perfil, proyectos, catalogo, habilidades, trayectoria } from './datos.js'
import Contacto from './Contacto.jsx'

// Perfil de cordillera dibujado a mano para este sitio
function Cordillera() {
  return (
    <svg className="cordillera" viewBox="0 0 1200 220" preserveAspectRatio="none" aria-hidden="true">
      <path className="lejos" d="M0 160 L110 105 L190 138 L320 48 L410 112 L520 82 L640 140 L780 30 L880 108 L990 76 L1090 126 L1200 92 V220 H0Z" />
      <path className="cerca" d="M0 196 L140 150 L260 184 L400 128 L540 190 L690 142 L830 188 L970 138 L1100 180 L1200 156 V220 H0Z" />
    </svg>
  )
}

export default function App() {
  return (
    <>
      <header className="barra">
        <a className="marca" href="#inicio">Santiago Giménez</a>
        <nav aria-label="Secciones">
          <a href="#proyectos">Proyectos</a>
          <a href="#habilidades">Habilidades</a>
          <a href="#contacto">Contacto</a>
        </nav>
      </header>

      <main id="inicio">
        <section className="portada">
          <div className="ancho">
            <h1>Santiago<br />Giménez</h1>
            <p className="rol">{perfil.rol}</p>
            <p>{perfil.resumen}</p>
            <div className="acciones">
              <a className="boton" href="#contacto">Escribime</a>
              <a className="boton secundario" href={perfil.github}>Ver GitHub</a>
            </div>
          </div>
          <Cordillera />
        </section>

        <section id="proyectos" className="bloque oscuro">
          <div className="ancho">
            <h2>Proyectos destacados</h2>
            {proyectos.map((p) => (
              <article className="proyecto" key={p.nombre}>
                <h3>{p.nombre}</h3>
                <div>
                  <p>{p.descripcion}</p>
                  <ul className="etiquetas">
                    {p.tecnologias.map((t) => <li key={t}>{t}</li>)}
                  </ul>
                  <p className="enlaces">
                    {p.sitio && <a href={p.sitio}>Ver el sitio</a>}
                    <a href={p.codigo}>Ver el código</a>
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="bloque" aria-labelledby="titulo-catalogo">
          <div className="ancho">
            <h2 id="titulo-catalogo">Más proyectos</h2>
            {catalogo.map((grupo) => (
              <div className="grupo" key={grupo.nombre}>
                <h3><a href={grupo.codigo}>{grupo.nombre}</a></h3>
                <ul>
                  {grupo.proyectos.map((p) => (
                    <li key={p.nombre}>
                      <strong>{p.nombre}</strong>
                      <p>{p.descripcion}</p>
                      <p className="enlaces">
                        {p.sitio && <a href={p.sitio} aria-label={`Probar ${p.nombre}`}>Probar</a>}
                        <a href={p.codigo} aria-label={`Código de ${p.nombre}`}>Código</a>
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section id="habilidades" className="bloque">
          <div className="ancho">
            <h2>Habilidades</h2>
            <dl className="filas">
              {habilidades.map((h) => (
                <div key={h.area}>
                  <dt>{h.area}</dt>
                  <dd>{h.lista.join(', ')}</dd>
                </div>
              ))}
            </dl>
            <h2>Trayectoria</h2>
            <dl className="filas">
              {trayectoria.map((t) => (
                <div key={t.titulo}>
                  <dt>{t.periodo}</dt>
                  <dd><strong>{t.titulo}</strong><br />{t.detalle}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section id="contacto" className="bloque">
          <div className="ancho">
            <h2>Contacto</h2>
            <Contacto />
          </div>
        </section>
      </main>

      <footer className="ancho">
        <a href={perfil.linkedin}>LinkedIn</a>
        <a href={perfil.github}>GitHub</a>
        <a href={`${perfil.github}/portfolio`}>Código de este sitio</a>
      </footer>
    </>
  )
}
