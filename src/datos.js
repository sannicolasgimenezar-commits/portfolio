// Todo el contenido del sitio vive acá. Para sumar un proyecto, agregá un objeto a "proyectos".
export const perfil = {
  nombre: 'Santiago Giménez',
  rol: 'Desarrollador web Full Stack en formación continua, desde Mendoza.',
  resumen:
    'Estudio Ingeniería Informática en la Universidad de Mendoza y desarrollo landing pages, interfaces responsive y proyectos propios con frontend y backend.',
  email: 'sannicolasgimenezar@gmail.com',
  github: 'https://github.com/sannicolasgimenezar-commits',
  linkedin: 'https://www.linkedin.com/in/santiago-gim%C3%A9nez-70a15a2ab/',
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
    nombre: 'Este portfolio',
    descripcion: 'Sitio responsive de una sola página, con el contenido separado de los componentes.',
    tecnologias: ['React', 'Vite', 'CSS'],
    codigo: 'https://github.com/sannicolasgimenezar-commits/portfolio',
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
