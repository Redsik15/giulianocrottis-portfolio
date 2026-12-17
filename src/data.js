// Todo el contenido de la página está acá, en español (es) y en inglés (en).
// Para cambiar un texto, un enlace o agregar un proyecto no hace falta tocar los componentes:
// cambialo en los dos idiomas.

const base = import.meta.env.BASE_URL
const sig = (name) => `${base}sigeru/${name}`
const pro = (name) => `${base}proyectos/${name}`

// Datos que no cambian con el idioma
export const perfil = {
  nombre: 'Giuliano Crotti',
  logo: 'Giuliano.dev',
  telefono: '092 219 373',
  github: 'https://github.com/Redsik15',
  // PENDIENTE: poner la URL real de LinkedIn. Mientras esté vacío, el enlace no se muestra.
  linkedin: '',
  roles: {
    es: ['Java', 'SQL', 'Linux', 'redes', 'Bash'],
    en: ['Java', 'SQL', 'Linux', 'networking', 'Bash'],
  },
  cv: {
    es: `${base}cv/CV-Giuliano-Crotti-ES.pdf`,
    en: `${base}cv/CV-Giuliano-Crotti-EN.pdf`,
  },
}

// Formulario de contacto (Web3Forms). Los mensajes llegan a tu email sin que
// la dirección aparezca en la página ni en el código.
// PENDIENTE: pegar acá la clave ("Access Key") que te manda web3forms.com.
// Mientras esté vacía, el botón Enviar abre el programa de correo del visitante.
export const contacto = {
  web3formsKey: '',
  // Solo se usa mientras no haya clave. Cuando pongas la clave, dejalo vacío.
  emailRespaldo: 'giulicrotti15@gmail.com',
}

// Imágenes de proyectos (alt y título en los dos idiomas)
const capturasSigeru = [
  { src: sig('sigeru-reporte-mapa.jpg'), titulo: { es: 'Reporte desde el mapa', en: 'Reporting from the map' }, alt: { es: 'Vecino eligiendo un contenedor en el mapa para reportar una incidencia', en: 'A resident picking a container on the map to report an issue' } },
  { src: sig('sigeru-vecino-panel.jpg'), titulo: { es: 'Panel del vecino', en: 'Resident dashboard' }, alt: { es: 'Panel del vecino con sus incidencias y noticias ambientales', en: 'Resident dashboard with their reports and environmental news' } },
  { src: sig('sigeru-admin-panel.jpg'), titulo: { es: 'Panel de administración', en: 'Admin dashboard' }, alt: { es: 'Panel del administrador con indicadores y contenedores más desbordados', en: 'Admin dashboard with KPIs and the most overflowing containers' } },
  { src: sig('sigeru-gestion-incidencias.jpg'), titulo: { es: 'Asignación de cuadrillas', en: 'Crew assignment' }, alt: { es: 'Tabla de gestión de incidencias con asignación de cuadrillas', en: 'Issue management table with crew assignment' } },
]

const capturasGuerra = [
  { src: pro('laguerra-logo.jpg'), titulo: { es: 'Logo del juego', en: 'Game logo' }, alt: { es: 'Logo de La Guerra: dos cartas y dos espadas cruzadas', en: 'La Guerra logo: two cards and two crossed swords' } },
  { src: pro('laguerra-cartas.jpg'), titulo: { es: 'Mazo español de 48 cartas', en: '48-card Spanish deck' }, alt: { es: 'Cartas del mazo español usadas en el juego', en: 'Spanish deck cards used in the game' } },
]

const capturasRopaLoop = [
  { src: pro('ropaloop-casos-uso.jpg'), titulo: { es: 'Diagrama de casos de uso', en: 'Use case diagram' }, alt: { es: 'Casos de uso de RopaLoop: registrarse, publicar y buscar prendas, match, chat e intercambio', en: 'RopaLoop use cases: sign up, post and search clothes, match, chat and swap' } },
  { src: pro('ropaloop-flujo.jpg'), titulo: { es: 'Diagrama de flujo', en: 'Flowchart' }, alt: { es: 'Flujo de RopaLoop desde el inicio de sesión hasta coordinar el intercambio', en: 'RopaLoop flow from login to arranging the swap' } },
]

const es = {
  htmlLang: 'es',
  titulo: 'Giuliano Crotti | Portfolio',
  descripcion: 'Portfolio de Giuliano Crotti, estudiante de Desarrollo de Software (ESI - UTU). Java, SQL y Linux.',
  nav: [
    { id: 'about', label: 'Acerca de' },
    { id: 'projects', label: 'Proyectos' },
    { id: 'skills', label: 'Habilidades' },
    { id: 'contact', label: 'Contacto' },
  ],
  ui: {
    temaClaro: 'Tema claro', temaOscuro: 'Tema oscuro',
    aClaro: 'Cambiar a tema claro', aOscuro: 'Cambiar a tema oscuro',
    abrirMenu: 'Abrir menú', cerrarMenu: 'Cerrar menú',
    cambiarIdioma: 'Ver en inglés', idiomaCorto: 'EN',
    volverArriba: 'Volver arriba',
    cerrar: 'Cerrar', anterior: 'Anterior', siguiente: 'Siguiente', ampliar: 'Ampliar',
    bajar: 'Bajar a Sobre mí',
  },
  hero: {
    hola: 'Hola, soy',
    trabajoCon: 'Trabajo con',
    subtitulo: 'Estudiante de Desarrollo de Software con formación en sistemas y redes. Buscando mi primera oportunidad laboral para aplicar mis conocimientos en Java, SQL y Linux.',
    verProyectos: 'Ver Proyectos',
    contactarme: 'Contactarme',
    descargarCv: 'Descargar CV',
    terminalAria: 'Terminal decorativa con datos de Giuliano',
    terminal: [
      { cmd: 'whoami', out: 'giuliano_crotti' },
      { cmd: 'cat estudios.txt', out: 'Desarrollo de Software · ESI - UTU' },
      { cmd: 'ls habilidades/', out: 'java/  sql/  linux/  redes/  bash/' },
      { cmd: 'echo $ESTADO', out: 'Disponible para mi primer trabajo ✔' },
    ],
  },
  sobreMi: {
    titulo: 'Sobre Mí',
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
  },
  proyectosUi: {
    titulo: 'Proyectos Destacados',
    filtroAria: 'Filtrar proyectos',
    destacado: 'Proyecto destacado',
    video: 'Video demo', capturas: 'Capturas', verSigeru: 'Ver SiGeRU',
    sinVideo: 'Tu navegador no puede reproducir el video.', descargarlo: 'Descargalo acá',
    miRol: 'Mi rol',
    verImagenes: (n) => `Ver ${n} imágenes`,
  },
  categorias: [
    { id: 'todos', label: 'Todos' },
    { id: 'web', label: 'Desarrollo web' },
    { id: 'java', label: 'Java' },
    { id: 'diseno', label: 'Análisis y diseño' },
    { id: 'redes', label: 'Redes y Linux' },
  ],
  sigeru: {
    meta: 'Proyecto de Pasaje de Grado 2026 · ESI - UTU · Equipo BCC Code Corp',
    titulo: 'SiGeRU: Sistema de Gestión de Residuos Urbanos',
    descripcion: 'Plataforma web para gestionar la recolección de residuos: los vecinos reportan contenedores desbordados o rotos desde un mapa, el administrador asigna cuadrillas y camiones, y cada perfil sigue el estado de las incidencias. La desarrollé en equipo con Francisco Barreto y Mateo Cortizo.',
    rolTitulo: 'Desarrollador Full Stack y Administrador de Sistemas e Infraestructura',
    rol: 'Hice las interfaces del frontend, configuré el servidor Rocky Linux (red, SSH y respaldos), el despliegue, las políticas de seguridad y redes, la integración continua con GitHub Actions y la documentación técnica. Como éramos tres, también colaboré en el resto del sistema. Trabajamos con Scrum en tres sprints, de marzo a noviembre de 2026.',
    tecnologias: ['HTML5, CSS y JavaScript', 'PHP 8 (API REST, MVC)', 'MySQL 8', 'Rocky Linux y Docker', 'Git y GitHub Actions'],
    enlaceTexto: 'Ver el equipo en GitHub',
  },
  proyectos: [
    {
      titulo: 'La Guerra: juego de cartas en Java',
      categoria: 'java',
      meta: '2025',
      descripcion: 'Aplicación de escritorio del clásico juego de cartas "La Guerra" con el mazo español. Tiene pantalla de bienvenida, inicio de sesión, partidas contra la PC con contador de rondas y "guerras", y guarda cada ingreso en una base de datos MariaDB.',
      etiquetas: ['Java', 'Swing', 'POO', 'JDBC', 'MariaDB'],
      imagenes: capturasGuerra,
    },
    {
      titulo: 'RopaLoop: app para intercambiar ropa',
      categoria: 'diseno',
      meta: 'Ingeniería de Software',
      descripcion: 'Idea y especificación de una app para publicar, vender o intercambiar ropa usada. Cuando a dos personas les gustan prendas del otro se genera un "match" y se habilita un chat para coordinar. Incluye requerimientos funcionales y no funcionales, diagrama de casos de uso y diagrama de flujo.',
      etiquetas: ['Requerimientos', 'Casos de uso', 'Diagramas de flujo', 'UML'],
      imagenes: capturasRopaLoop,
    },
    {
      titulo: 'Gestión de usuarios con PHP y Fetch',
      categoria: 'web',
      meta: 'Ejercicios de clase',
      descripcion: 'Serie de ejercicios web separados en modelo, controlador y vista: un listado de usuarios con búsqueda por email que el navegador pide con fetch y PHP responde en JSON, y una calculadora que envía los datos por POST.',
      etiquetas: ['PHP', 'JavaScript', 'Fetch API', 'JSON', 'MVC'],
    },
    {
      titulo: 'Configuración de Redes / Linux',
      categoria: 'redes',
      descripcion: 'Implementación práctica de conceptos de red, incluyendo diseño, cableado estructurado y configuración básica en entornos Linux. Demuestra mi capacidad para trabajar con sistemas operativos robustos.',
      etiquetas: ['Redes', 'Linux', 'Cableado estructurado'],
    },
    {
      titulo: 'Portafolio de Desarrollo',
      categoria: 'web',
      descripcion: 'Este portafolio es el resultado de mi proceso de aprendizaje y se mantiene activo como mi presentación profesional. Está hecho con React, en español e inglés. Puedes ver más de mi trabajo en mi perfil de GitHub personal.',
      etiquetas: ['React', 'CSS', 'Diseño responsive'],
      enlace: { url: 'https://github.com/Redsik15', texto: 'Ver perfil' },
    },
  ],
  habilidadesUi: { titulo: 'Habilidades Técnicas', filtroAria: 'Filtrar habilidades', todas: 'Todas' },
  habilidades: [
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
  ],
  contactoUi: {
    titulo: 'Ponte en Contacto',
    lead: 'Estoy abierto a oportunidades y colaboraciones. Escribime y te respondo a la brevedad.',
    nombre: 'Nombre', email: 'Tu email', mensaje: 'Mensaje',
    enviar: 'Enviar mensaje', enviando: 'Enviando…',
    ok: '¡Gracias! Tu mensaje llegó. Te respondo pronto.',
    error: 'No se pudo enviar. Probá de nuevo en un rato o llamame.',
    telefono: 'Teléfono', llamar: 'Llamar', cv: 'Currículum',
    asunto: (n) => `Nuevo mensaje desde el portfolio de ${n}`,
  },
  footer: 'Portfolio construido con React para mostrar mi trayectoria técnica.',
}

const en = {
  htmlLang: 'en',
  titulo: 'Giuliano Crotti | Portfolio',
  descripcion: 'Portfolio of Giuliano Crotti, Software Development student (ESI - UTU, Uruguay). Java, SQL and Linux.',
  nav: [
    { id: 'about', label: 'About' },
    { id: 'projects', label: 'Projects' },
    { id: 'skills', label: 'Skills' },
    { id: 'contact', label: 'Contact' },
  ],
  ui: {
    temaClaro: 'Light theme', temaOscuro: 'Dark theme',
    aClaro: 'Switch to light theme', aOscuro: 'Switch to dark theme',
    abrirMenu: 'Open menu', cerrarMenu: 'Close menu',
    cambiarIdioma: 'Ver en español', idiomaCorto: 'ES',
    volverArriba: 'Back to top',
    cerrar: 'Close', anterior: 'Previous', siguiente: 'Next', ampliar: 'Enlarge',
    bajar: 'Scroll to About',
  },
  hero: {
    hola: "Hi, I'm",
    trabajoCon: 'I work with',
    subtitulo: 'Software Development student with a background in systems and networking. Looking for my first job to put my Java, SQL and Linux skills to work.',
    verProyectos: 'See Projects',
    contactarme: 'Contact me',
    descargarCv: 'Download CV',
    terminalAria: 'Decorative terminal with facts about Giuliano',
    terminal: [
      { cmd: 'whoami', out: 'giuliano_crotti' },
      { cmd: 'cat studies.txt', out: 'Software Development · ESI - UTU' },
      { cmd: 'ls skills/', out: 'java/  sql/  linux/  networking/  bash/' },
      { cmd: 'echo $STATUS', out: 'Open to my first job ✔' },
    ],
  },
  sobreMi: {
    titulo: 'About Me',
    texto: [
      "I'm a proactive, motivated student at the Escuela Superior de Informática (UTU) in Montevideo, Uruguay. My studies gave me a solid foundation in programming, operating systems and network design.",
      "I'm actively looking for my first job, where I can apply and grow my skills in ",
      ' and systems architecture. I adapt quickly, work well in a team and really want to help an organization grow.',
    ],
    negrita: 'Java, SQL, Linux',
    destacados: [
      { titulo: 'Education', texto: 'Escuela Superior de Informática (ESI) - UTU' },
      { titulo: 'Capstone project', texto: 'SiGeRU, with the BCC Code Corp team (2026)' },
      { titulo: 'Looking for', texto: 'My first job in development or IT systems' },
    ],
  },
  proyectosUi: {
    titulo: 'Featured Projects',
    filtroAria: 'Filter projects',
    destacado: 'Featured project',
    video: 'Demo video', capturas: 'Screenshots', verSigeru: 'View SiGeRU',
    sinVideo: "Your browser can't play this video.", descargarlo: 'Download it here',
    miRol: 'My role',
    verImagenes: (n) => `View ${n} images`,
  },
  categorias: [
    { id: 'todos', label: 'All' },
    { id: 'web', label: 'Web development' },
    { id: 'java', label: 'Java' },
    { id: 'diseno', label: 'Analysis & design' },
    { id: 'redes', label: 'Networking & Linux' },
  ],
  sigeru: {
    meta: '2026 Capstone Project · ESI - UTU · BCC Code Corp team',
    titulo: 'SiGeRU: Urban Waste Management System',
    descripcion: 'A web platform to manage waste collection: residents report overflowing or broken containers from a map, the admin assigns crews and trucks, and every role can follow the status of each issue. I built it as a team with Francisco Barreto and Mateo Cortizo.',
    rolTitulo: 'Full Stack Developer and Systems & Infrastructure Administrator',
    rol: 'I built the frontend interfaces, set up the Rocky Linux server (networking, SSH and backups), the deployment, the security and network policies, continuous integration with GitHub Actions and the technical documentation. As a team of three, I also helped with the rest of the system. We worked in Scrum across three sprints, from March to November 2026.',
    tecnologias: ['HTML5, CSS & JavaScript', 'PHP 8 (REST API, MVC)', 'MySQL 8', 'Rocky Linux & Docker', 'Git & GitHub Actions'],
    enlaceTexto: 'See the team on GitHub',
  },
  proyectos: [
    {
      titulo: 'La Guerra: a Java card game',
      categoria: 'java',
      meta: '2025',
      descripcion: 'Desktop version of the classic card game "War" using the Spanish deck. It has a splash screen, a login, games against the computer with round and "war" counters, and it logs every sign-in to a MariaDB database.',
      etiquetas: ['Java', 'Swing', 'OOP', 'JDBC', 'MariaDB'],
      imagenes: capturasGuerra,
    },
    {
      titulo: 'RopaLoop: a clothes-swapping app',
      categoria: 'diseno',
      meta: 'Software Engineering',
      descripcion: 'Concept and specification of an app to post, sell or swap second-hand clothes. When two people like each other\'s items it creates a "match" and opens a chat to arrange the swap. Includes functional and non-functional requirements, a use case diagram and a flowchart.',
      etiquetas: ['Requirements', 'Use cases', 'Flowcharts', 'UML'],
      imagenes: capturasRopaLoop,
    },
    {
      titulo: 'User management with PHP and Fetch',
      categoria: 'web',
      meta: 'Class exercises',
      descripcion: 'A set of web exercises split into model, controller and view: a user list with email search that the browser requests with fetch and PHP answers in JSON, and a calculator that sends its data by POST.',
      etiquetas: ['PHP', 'JavaScript', 'Fetch API', 'JSON', 'MVC'],
    },
    {
      titulo: 'Networking / Linux Setup',
      categoria: 'redes',
      descripcion: 'Hands-on work with networking concepts, including design, structured cabling and basic configuration on Linux. It shows I can work with robust operating systems.',
      etiquetas: ['Networking', 'Linux', 'Structured cabling'],
    },
    {
      titulo: 'Development Portfolio',
      categoria: 'web',
      descripcion: 'This portfolio is the result of my learning process and stays live as my professional introduction. It is built with React, in Spanish and English. You can find more of my work on my GitHub profile.',
      etiquetas: ['React', 'CSS', 'Responsive design'],
      enlace: { url: 'https://github.com/Redsik15', texto: 'View profile' },
    },
  ],
  habilidadesUi: { titulo: 'Technical Skills', filtroAria: 'Filter skills', todas: 'All' },
  habilidades: [
    { nombre: 'Java', grupo: 'Programming' },
    { nombre: 'HTML5 & CSS3', grupo: 'Programming' },
    { nombre: 'SQL / ER modeling', grupo: 'Programming' },
    { nombre: 'JavaScript', grupo: 'Programming' },
    { nombre: 'PHP 8', grupo: 'Programming' },
    { nombre: 'MySQL 8', grupo: 'Programming' },
    { nombre: 'Linux (Intermediate)', grupo: 'Systems & networking' },
    { nombre: 'BASH Scripts', grupo: 'Systems & networking' },
    { nombre: 'Network Design', grupo: 'Systems & networking' },
    { nombre: 'Docker', grupo: 'Systems & networking' },
    { nombre: 'Git', grupo: 'Systems & networking' },
    { nombre: 'Teamwork', grupo: 'Soft skills' },
    { nombre: 'Adaptability', grupo: 'Soft skills' },
    { nombre: 'English (Intermediate)', grupo: 'Soft skills' },
  ],
  contactoUi: {
    titulo: 'Get in Touch',
    lead: "I'm open to opportunities and collaborations. Send me a message and I'll get back to you soon.",
    nombre: 'Name', email: 'Your email', mensaje: 'Message',
    enviar: 'Send message', enviando: 'Sending…',
    ok: "Thanks! Your message arrived. I'll reply soon.",
    error: "It couldn't be sent. Please try again later or give me a call.",
    telefono: 'Phone', llamar: 'Call', cv: 'Résumé',
    asunto: (n) => `New message from ${n}'s portfolio`,
  },
  footer: 'Portfolio built with React to show my technical journey.',
}

export const textos = { es, en }

// Las imágenes guardan título y alt en los dos idiomas: esto elige uno
export const enIdioma = (imagenes, lang) =>
  imagenes.map((i) => ({ src: i.src, titulo: i.titulo[lang], alt: i.alt[lang] }))

export const sigeru = {
  video: `${base}sigeru/sigeru-demo-720p.mp4`,
  portada: sig('sigeru-portada.jpg'),
  capturas: capturasSigeru,
  enlace: 'https://github.com/BCC-Code-Corp',
}
