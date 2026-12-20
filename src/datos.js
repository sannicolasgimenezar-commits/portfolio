// Todo el contenido del sitio vive acá. Los destacados van en "proyectos" y el resto en "catalogo".
export const perfil = {
  nombre: 'Santiago Giménez',
  rol: 'Desarrollador web Full Stack en formación continua, desde Mendoza.',
  resumen:
    'Estudio Ingeniería Informática en la Universidad de Mendoza y desarrollo landing pages, interfaces responsive y proyectos propios con frontend y backend.',
  email: 'sannicolasgimenezar@gmail.com',
  github: 'https://github.com/sannicolasgimenezar-commits',
  linkedin: 'https://www.linkedin.com/in/santiagonicolasgimenez/',
}

export const proyectos = [
  {
    nombre: 'Sobremesa',
    descripcion:
      'Demo de gestión para cafés y bares: salón, comandas, cocina, caja con arqueo, stock por receta y modo sin Internet simulado. Datos ficticios.',
    tecnologias: ['React', 'TypeScript', 'Vite', 'Vitest'],
    sitio: 'https://sannicolasgimenezar-commits.github.io/sobremesa/',
    codigo: 'https://github.com/sannicolasgimenezar-commits/sobremesa',
  },
  {
    nombre: 'Hijuela Siete',
    descripcion:
      'Sitio de práctica para una bodega ficticia en tres idiomas: vinos, menú animado con el scroll, reservas con validación y pruebas.',
    tecnologias: ['React', 'Vite', 'CSS', 'Vitest'],
    sitio: 'https://sannicolasgimenezar-commits.github.io/hijuela-siete/',
    codigo: 'https://github.com/sannicolasgimenezar-commits/hijuela-siete',
  },
  {
    nombre: 'Inventario',
    descripcion:
      'Aplicación full stack: API en Django e interfaz en React. El stock se calcula desde el historial de movimientos y nunca queda negativo.',
    tecnologias: ['Django', 'React', 'SQL', 'Playwright'],
    codigo: 'https://github.com/sannicolasgimenezar-commits/django-sql/tree/main/inventario',
  },
  {
    nombre: 'Libro mayor',
    descripcion:
      'API de contabilidad por partida doble: importes en centavos, claves de idempotencia, asientos inmutables y bloqueo ordenado de filas. PostgreSQL lo refuerza con triggers.',
    tecnologias: ['Django', 'PostgreSQL', 'SQL', 'pytest'],
    codigo: 'https://github.com/sannicolasgimenezar-commits/libro-mayor',
  },
  {
    nombre: 'Taller de CV',
    descripcion:
      'Editor de currículum con vista previa A4 en vivo, tres plantillas, revisión para sistemas ATS, español e inglés, autoguardado y exportación a PDF.',
    tecnologias: ['React', 'Vite', 'Vitest', 'Playwright'],
    sitio: 'https://sannicolasgimenezar-commits.github.io/taller-de-cv/',
    codigo: 'https://github.com/sannicolasgimenezar-commits/taller-de-cv',
  },
  {
    nombre: 'Rumbo',
    descripcion:
      'Seguimiento de envíos full stack: API en Django con máquina de estados y código con dígito verificador, página pública con actualización en vivo y panel de operadores.',
    tecnologias: ['Django', 'React', 'PostgreSQL', 'Playwright'],
    codigo: 'https://github.com/sannicolasgimenezar-commits/rastreo-envios',
  },
  {
    nombre: 'Laboratorio SQL',
    descripcion:
      'Diez consultas analíticas en PostgreSQL (ventanas, cohortes, CTE recursivas, Pareto), cada una verificada contra un cálculo independiente en Python.',
    tecnologias: ['PostgreSQL', 'SQL', 'Python', 'pytest'],
    codigo: 'https://github.com/sannicolasgimenezar-commits/laboratorio-sql',
  },
]

// Los proyectos más chicos, agrupados por repositorio.
export const catalogo = [
  {
    nombre: 'JavaScript sin framework',
    codigo: 'https://github.com/sannicolasgimenezar-commits/javascript-web',
    proyectos: [
      { nombre: 'Cumbre Baja', descripcion: 'Landing de trekking con perfil de altura y cotizador.', codigo: 'https://github.com/sannicolasgimenezar-commits/javascript-web/tree/main/01-landing-trekking', sitio: 'https://sannicolasgimenezar-commits.github.io/javascript-web/01-landing-trekking/' },
      { nombre: 'Control de gastos', descripcion: 'Gastos por categoría, con importación y exportación CSV.', codigo: 'https://github.com/sannicolasgimenezar-commits/javascript-web/tree/main/02-control-de-gastos', sitio: 'https://sannicolasgimenezar-commits.github.io/javascript-web/02-control-de-gastos/' },
      { nombre: 'Tablero Kanban', descripcion: 'Arrastrar o usar el teclado, con deshacer y rehacer.', codigo: 'https://github.com/sannicolasgimenezar-commits/javascript-web/tree/main/03-tablero-kanban', sitio: 'https://sannicolasgimenezar-commits.github.io/javascript-web/03-tablero-kanban/' },
      { nombre: 'Memoria cuyana', descripcion: 'Juego de memoria con reparto reproducible.', codigo: 'https://github.com/sannicolasgimenezar-commits/javascript-web/tree/main/04-juego-de-memoria', sitio: 'https://sannicolasgimenezar-commits.github.io/javascript-web/04-juego-de-memoria/' },
      { nombre: 'Conversor CSV y JSON', descripcion: 'Detecta el separador y explica los errores.', codigo: 'https://github.com/sannicolasgimenezar-commits/javascript-web/tree/main/05-conversor-de-datos', sitio: 'https://sannicolasgimenezar-commits.github.io/javascript-web/05-conversor-de-datos/' },
    ],
  },
  {
    nombre: 'Aplicaciones en React',
    codigo: 'https://github.com/sannicolasgimenezar-commits/react-apps',
    proyectos: [
      { nombre: 'Turnos de barbería', descripcion: 'Horarios libres sin superposiciones.', codigo: 'https://github.com/sannicolasgimenezar-commits/react-apps/tree/main/06-reserva-de-turnos', sitio: 'https://sannicolasgimenezar-commits.github.io/react-apps/06-reserva-de-turnos/' },
      { nombre: 'Tienda regional', descripcion: 'Filtros compartibles y carrito con control de stock.', codigo: 'https://github.com/sannicolasgimenezar-commits/react-apps/tree/main/07-tienda-online', sitio: 'https://sannicolasgimenezar-commits.github.io/react-apps/07-tienda-online/' },
      { nombre: 'Un día más', descripcion: 'Hábitos con rachas y calendario.', codigo: 'https://github.com/sannicolasgimenezar-commits/react-apps/tree/main/08-habitos', sitio: 'https://sannicolasgimenezar-commits.github.io/react-apps/08-habitos/' },
      { nombre: 'Editor Markdown', descripcion: 'Analizador propio, protegido contra inyección de código.', codigo: 'https://github.com/sannicolasgimenezar-commits/react-apps/tree/main/09-editor-markdown', sitio: 'https://sannicolasgimenezar-commits.github.io/react-apps/09-editor-markdown/' },
      { nombre: 'Panel de ventas', descripcion: 'Comparación entre períodos con gráficos SVG.', codigo: 'https://github.com/sannicolasgimenezar-commits/react-apps/tree/main/10-panel-de-ventas', sitio: 'https://sannicolasgimenezar-commits.github.io/react-apps/10-panel-de-ventas/' },
      { nombre: 'Repaso', descripcion: 'Tarjetas de estudio con repetición espaciada.', codigo: 'https://github.com/sannicolasgimenezar-commits/react-apps/tree/main/11-tarjetas-de-estudio', sitio: 'https://sannicolasgimenezar-commits.github.io/react-apps/11-tarjetas-de-estudio/' },
      { nombre: 'Independencia financiera', descripcion: 'Simulación Monte Carlo reproducible con gráfico de escenarios.', codigo: 'https://github.com/sannicolasgimenezar-commits/react-apps/tree/main/12-independencia-financiera', sitio: 'https://sannicolasgimenezar-commits.github.io/react-apps/12-independencia-financiera/' },
      { nombre: 'Marcadores', descripcion: 'Importa el archivo de Chrome o Firefox con un analizador propio.', codigo: 'https://github.com/sannicolasgimenezar-commits/react-apps/tree/main/13-marcadores', sitio: 'https://sannicolasgimenezar-commits.github.io/react-apps/13-marcadores/' },
    ],
  },
  {
    nombre: 'Herramientas en Python',
    codigo: 'https://github.com/sannicolasgimenezar-commits/python-herramientas',
    proyectos: [
      { nombre: 'Organizador de archivos', descripcion: 'Ordena carpetas, simula antes y permite deshacer.', codigo: 'https://github.com/sannicolasgimenezar-commits/python-herramientas/tree/main/organizador' },
      { nombre: 'Analizador de registros', descripcion: 'Resume accesos de Apache y Nginx.', codigo: 'https://github.com/sannicolasgimenezar-commits/python-herramientas/tree/main/analizador_logs' },
      { nombre: 'Conciliador bancario', descripcion: 'Cruza extracto y libros con importes exactos.', codigo: 'https://github.com/sannicolasgimenezar-commits/python-herramientas/tree/main/conciliador' },
      { nombre: 'Cuentas claras', descripcion: 'Reparte gastos y dice quién le paga a quién.', codigo: 'https://github.com/sannicolasgimenezar-commits/python-herramientas/tree/main/cuentas_claras' },
      { nombre: 'Generador de blogs', descripcion: 'Convierte archivos de texto en páginas HTML.', codigo: 'https://github.com/sannicolasgimenezar-commits/python-herramientas/tree/main/sitio_estatico' },
      { nombre: 'Registro de horas', descripcion: 'Reportes en SQL con consultas recursivas y reglas en la base.', codigo: 'https://github.com/sannicolasgimenezar-commits/python-herramientas/tree/main/registro_horas' },
    ],
  },
  {
    nombre: 'Django y SQL',
    codigo: 'https://github.com/sannicolasgimenezar-commits/django-sql',
    proyectos: [
      { nombre: 'Biblioteca', descripcion: 'API de préstamos con reglas garantizadas en la base.', codigo: 'https://github.com/sannicolasgimenezar-commits/django-sql/tree/main/biblioteca' },
      { nombre: 'Inscripciones', descripcion: 'Cupos y lista de espera probados bajo concurrencia.', codigo: 'https://github.com/sannicolasgimenezar-commits/django-sql/tree/main/inscripciones' },
      { nombre: 'Inventario', descripcion: 'Django y React, con historial de movimientos.', codigo: 'https://github.com/sannicolasgimenezar-commits/django-sql/tree/main/inventario' },
      { nombre: 'Acortador de enlaces', descripcion: 'Estadísticas diarias sin guardar datos de visitantes.', codigo: 'https://github.com/sannicolasgimenezar-commits/django-sql/tree/main/enlaces' },
      { nombre: 'Consultas SQL', descripcion: 'CTE, funciones de ventana y análisis de cohortes.', codigo: 'https://github.com/sannicolasgimenezar-commits/django-sql/tree/main/consultas_sql' },
      { nombre: 'Monitor de disponibilidad', descripcion: 'Página de estado con defensa contra SSRF.', codigo: 'https://github.com/sannicolasgimenezar-commits/django-sql/tree/main/monitoreo' },
      { nombre: 'API estilo Conduit', descripcion: 'Cuentas, artículos y feed con JWT hecho a mano.', codigo: 'https://github.com/sannicolasgimenezar-commits/django-sql/tree/main/conduit' },
    ],
  },
]

export const habilidades = [
  { area: 'Frontend', lista: ['HTML5', 'CSS3', 'JavaScript', 'React.js', 'Diseño responsive'] },
  { area: 'Backend', lista: ['Python', 'Django', 'Integración con el frontend'] },
  { area: 'Bases de datos', lista: ['SQL', 'Bases de datos relacionales'] },
  { area: 'Idiomas', lista: ['Español nativo', 'Inglés intermedio'] },
]

export const trayectoria = [
  {
    periodo: 'Diciembre 2023 – hoy',
    titulo: 'Desarrollador web independiente',
    detalle: 'Landing pages, interfaces con React y proyectos propios con Django y SQL.',
  },
  { periodo: 'En curso', titulo: 'Ingeniería Informática', detalle: 'Universidad de Mendoza.' },
]
