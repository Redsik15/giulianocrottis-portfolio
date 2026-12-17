// Todo el contenido de la página está acá: para cambiar un texto, un enlace o
// agregar un proyecto no hace falta tocar los componentes.

const base = import.meta.env.BASE_URL
const img = (name) => `${base}sigeru/${name}`

export const perfil = {
  nombre: 'Giuliano Crotti',
  logo: 'Giuliano.dev',
  email: 'giulicrotti15@gmail.com',
  telefono: '092 219 373',
  github: 'https://github.com/Redsik15',
  // PENDIENTE: poner la URL real de LinkedIn. Mientras esté vacío, el enlace no se muestra.
  linkedin: '',
  subtitulo:
    'Estudiante de Desarrollo de Software con formación en sistemas y redes. Buscando mi primera oportunidad laboral para aplicar mis conocimientos en Java, SQL y Linux.',
  // Palabras que se van escribiendo solas en el título
  roles: ['Java', 'SQL', 'Linux', 'redes', 'Bash'],
}

export const nav = [
  { id: 'about', label: 'Acerca de' },
  { id: 'projects', label: 'Proyectos' },
  { id: 'skills', label: 'Habilidades' },
  { id: 'contact', label: 'Contacto' },
]

export const sobreMi = {
  texto: [
    'Soy un estudiante proactivo y motivado de la Escuela Superior de Informática (UTU). Mi formación me ha proporcionado una base sólida en programación, sistemas operativos y diseño de redes.',
    'Busco activamente mi primera oportunidad laboral para aplicar y desarrollar mis conocimientos técnicos en ',
    ' y arquitectura de sistemas. Ofrezco gran adaptabilidad, capacidad de trabajo en equipo y un fuerte deseo de contribuir al crecimiento de una organización.',
  ],
  negrita: 'Java, SQL, Linux',
  destacados: [
    { titulo: 'Formación', texto: 'Escuela Superior de Informática (ESI) - UTU' },
    { titulo: 'Proyecto de grado', texto: 'SiGeRU, con el equipo BCC Code Corp (2026)' },
    { titulo: 'Busco', texto: 'Mi primer trabajo en desarrollo o sistemas' },
  ],
}

export const categoriasProyecto = ['Todos', 'Desarrollo web', 'Redes y Linux']

export const sigeru = {
  meta: 'Proyecto de Pasaje de Grado 2026 · ESI - UTU · Equipo BCC Code Corp',
  titulo: 'SiGeRU: Sistema de Gestión de Residuos Urbanos',
  descripcion:
    'Plataforma web para gestionar la recolección de residuos: los vecinos reportan contenedores desbordados o rotos desde un mapa, el administrador asigna cuadrillas y camiones, y cada perfil sigue el estado de las incidencias. La desarrollé en equipo con Francisco Barreto y Mateo Cortizo.',
  tecnologias: ['HTML5, CSS y JavaScript', 'PHP 8 (API REST, MVC)', 'MySQL 8', 'Linux y Docker', 'Git y GitHub Actions'],
  video: `${base}sigeru/sigeru-demo-720p.mp4`,
  portada: img('sigeru-portada.jpg'),
  capturas: [
    { src: img('sigeru-reporte-mapa.jpg'), titulo: 'Reporte desde el mapa', alt: 'Vecino eligiendo un contenedor en el mapa para reportar una incidencia' },
    { src: img('sigeru-vecino-panel.jpg'), titulo: 'Panel del vecino', alt: 'Panel del vecino con sus incidencias y noticias ambientales' },
    { src: img('sigeru-admin-panel.jpg'), titulo: 'Panel de administración', alt: 'Panel del administrador con indicadores y contenedores más desbordados' },
    { src: img('sigeru-gestion-incidencias.jpg'), titulo: 'Asignación de cuadrillas', alt: 'Tabla de gestión de incidencias con asignación de cuadrillas' },
  ],
  enlace: { url: 'https://github.com/BCC-Code-Corp', texto: 'Ver el equipo en GitHub' },
}

export const proyectos = [
  {
    titulo: 'Configuración de Redes / Linux',
    categoria: 'Redes y Linux',
    descripcion:
      'Implementación práctica de conceptos de red, incluyendo diseño, cableado estructurado y configuración básica en entornos Linux. Demuestra mi capacidad para trabajar con sistemas operativos robustos.',
    etiquetas: ['Redes', 'Linux', 'Cableado estructurado'],
    // PENDIENTE: no hay enlace todavía; cuando exista, agregar enlace: { url, texto }
  },
  {
    titulo: 'Portafolio de Desarrollo',
    categoria: 'Desarrollo web',
    descripcion:
      'Este portafolio es el resultado de mi proceso de aprendizaje y se mantiene activo como mi presentación profesional. Ahora está hecho con React. Puedes ver más de mi trabajo en mi perfil de GitHub personal.',
    etiquetas: ['React', 'CSS', 'Diseño responsive'],
    enlace: { url: 'https://github.com/Redsik15', texto: 'Ver perfil' },
  },
]

export const habilidades = [
  { nombre: 'Java', grupo: 'Programación' },
  { nombre: 'HTML5 & CSS3', grupo: 'Programación' },
  { nombre: 'SQL / MER', grupo: 'Programación' },
  { nombre: 'JavaScript', grupo: 'Programación' },
  { nombre: 'PHP 8', grupo: 'Programación' },
  { nombre: 'MySQL 8', grupo: 'Programación' },
  { nombre: 'Linux (Intermedio)', grupo: 'Sistemas y redes' },
  { nombre: 'BASH Scripts', grupo: 'Sistemas y redes' },
  { nombre: 'Diseño de Redes', grupo: 'Sistemas y redes' },
  { nombre: 'Docker', grupo: 'Sistemas y redes' },
  { nombre: 'Git', grupo: 'Sistemas y redes' },
  { nombre: 'Trabajo en Equipo', grupo: 'Personales' },
  { nombre: 'Adaptabilidad', grupo: 'Personales' },
  { nombre: 'Inglés (Intermedio)', grupo: 'Personales' },
]
