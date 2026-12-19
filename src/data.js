// Todo el contenido de la página está acá, en español (es) y en inglés (en).
// Para cambiar un texto, un enlace o agregar un proyecto no hace falta tocar los componentes:
// cambialo en los dos idiomas.

const base = import.meta.env.BASE_URL
const sig = (name) => `${base}sigeru/${name}`
const pro = (name) => `${base}proyectos/${name}`

// Videos de proyectos: se cargan recién cuando el visitante toca play (preload="none").
const videos = {
  chessCoach: { src: pro('chess-coach-720p.mp4'), poster: pro('chess-coach-poster.jpg') },
  optimizador: { src: pro('optimizador-pc-720p.mp4'), poster: pro('optimizador-pc-poster.jpg') },
}

// Datos que no cambian con el idioma
export const perfil = {
  nombre: 'Giuliano Crotti',
  foto: `${base}perfil.jpg`,
  logo: 'Giuliano.dev',
  telefono: '092 219 373',
  github: 'https://github.com/Redsik15',
  // PENDIENTE: poner la URL real de LinkedIn. Mientras esté vacío, el enlace no se muestra.
  linkedin: '',
  roles: {
    es: ['Java', 'SQL', 'Linux', 'Node.js', 'React', 'PowerShell', 'redes', 'Bash'],
    en: ['Java', 'SQL', 'Linux', 'Node.js', 'React', 'PowerShell', 'networking', 'Bash'],
  },
  cv: {
    es: `${base}cv/CV-Giuliano-Crotti-ES.pdf`,
    en: `${base}cv/CV-Giuliano-Crotti-EN.pdf`,
  },
}

// Formulario de contacto (Web3Forms). Los mensajes llegan a tu email sin que
// la dirección aparezca en la página ni en el código.
// Clave ("Access Key") de web3forms.com. Es pública a propósito: solo sirve para enviarte mensajes.
export const contacto = {
  web3formsKey: 'c09db17c-c30b-4cfa-b6f8-d6d3167d1eb8',
  // Solo se usa si la clave está vacía.
  emailRespaldo: '',
}

// Imágenes de proyectos (alt y título en los dos idiomas)
const capturasSigeru = [
  { src: sig('sigeru-reporte-mapa.jpg'), titulo: { es: 'Reporte desde el mapa', en: 'Reporting from the map' }, alt: { es: 'Vecino eligiendo un contenedor en el mapa para reportar una incidencia', en: 'A resident picking a container on the map to report an issue' } },
  { src: sig('sigeru-vecino-panel.jpg'), titulo: { es: 'Panel del vecino', en: 'Resident dashboard' }, alt: { es: 'Panel del vecino con sus incidencias y noticias ambientales', en: 'Resident dashboard with their reports and environmental news' } },
  { src: sig('sigeru-admin-panel.jpg'), titulo: { es: 'Panel de administración', en: 'Admin dashboard' }, alt: { es: 'Panel del administrador con indicadores y contenedores más desbordados', en: 'Admin dashboard with KPIs and the most overflowing containers' } },
  { src: sig('sigeru-gestion-incidencias.jpg'), titulo: { es: 'Asignación de cuadrillas', en: 'Crew assignment' }, alt: { es: 'Tabla de gestión de incidencias con asignación de cuadrillas', en: 'Issue management table with crew assignment' } },
]

const capturasTurnos = [
  { src: pro('turnos-swagger.jpg'), titulo: { es: 'Documentación interactiva (Swagger UI)', en: 'Interactive docs (Swagger UI)' }, alt: { es: 'Swagger UI de Turnos API con los endpoints de autenticación, servicios, profesionales, disponibilidad y turnos', en: 'Turnos API Swagger UI listing the auth, services, professionals, availability and appointment endpoints' } },
]

const capturasHomelab = [
  { src: pro('homelab-servidor.jpg'), titulo: { es: 'Dashboard del servidor', en: 'Server dashboard' }, alt: { es: 'Dashboard de Grafana con CPU, memoria, disco y carga del servidor', en: 'Grafana dashboard with server CPU, memory, disk and load' } },
  { src: pro('homelab-turnos-api.jpg'), titulo: { es: 'Métricas de Turnos API', en: 'Turnos API metrics' }, alt: { es: 'Dashboard con pedidos por segundo, latencia p95 y turnos reservados, cancelados y rechazados', en: 'Dashboard with requests per second, p95 latency and booked, cancelled and rejected appointments' } },
  { src: pro('homelab-disponibilidad.jpg'), titulo: { es: 'Disponibilidad de sitios', en: 'Site uptime' }, alt: { es: 'Sondas de disponibilidad con latencia y días hasta el vencimiento del certificado TLS', en: 'Uptime probes with latency and days until TLS certificate expiry' } },
  { src: pro('homelab-alertas.jpg'), titulo: { es: 'Alertas', en: 'Alerts' }, alt: { es: 'Panel de alertas activas, historial y notificaciones recibidas', en: 'Active alerts, alert history and received notifications' } },
]

const capturasRag = [
  { src: pro('rag-busqueda-claro.jpg'), titulo: { es: 'Búsqueda con fuentes', en: 'Search with sources' }, alt: { es: 'Asistente RAG mostrando los fragmentos encontrados con su fuente y su posición en la búsqueda vectorial y de texto', en: 'RAG assistant showing retrieved passages with their source and their rank in vector and text search' } },
  { src: pro('rag-busqueda-oscuro.jpg'), titulo: { es: 'Tema oscuro', en: 'Dark theme' }, alt: { es: 'La misma búsqueda en tema oscuro', en: 'The same search in dark theme' } },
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
    verImagenes: (n) => (n === 1 ? 'Ver imagen' : `Ver ${n} imágenes`),
  },
  categorias: [
    { id: 'todos', label: 'Todos' },
    { id: 'web', label: 'Desarrollo web' },
    { id: 'apps', label: 'Apps y herramientas' },
    { id: 'java', label: 'Java' },
    { id: 'diseno', label: 'Análisis y diseño' },
    { id: 'redes', label: 'Redes y Linux' },
  ],
  sigeru: {
    meta: 'Proyecto de Pasaje de Grado 2026 · ESI - UTU · Equipo BCC Code Corp',
    titulo: 'SiGeRU: Sistema de Gestión de Residuos Urbanos',
    descripcion: 'Plataforma web para gestionar la recolección de residuos: los vecinos reportan contenedores desbordados o rotos desde un mapa, el administrador asigna cuadrillas y camiones, y cada perfil sigue el estado de las incidencias. La desarrollé en equipo con Francisco Barreto y Mateo Cortizo.',
    rolTitulo: 'Desarrollador Full Stack y Administrador de Sistemas e Infraestructura',
    rol: 'Hice las interfaces del frontend, configuré el servidor Rocky Linux (red, SSH y respaldos), el despliegue, las políticas de seguridad y de red, y la documentación técnica. Como éramos tres, también colaboré en el resto del sistema. Trabajamos con Scrum en tres sprints, de marzo a noviembre de 2026.',
    tecnologias: ['HTML5, CSS y JavaScript', 'PHP 8 (API REST, MVC)', 'MySQL 8', 'Rocky Linux y Docker', 'Git y GitHub'],
    enlaceTexto: 'Ver el equipo en GitHub',
    showroomTexto: 'Documentación, video y arquitectura',
  },
  proyectos: [
    {
      titulo: 'Homelab Monitoring: observabilidad para un servidor',
      categoria: 'redes',
      meta: '2026 · Proyecto personal',
      descripcion: 'Stack de monitoreo que se levanta con un solo docker compose: métricas del servidor y de cada contenedor, disponibilidad de sitios y vencimiento de certificados TLS, logs centralizados y 11 alertas con runbook que llegan por Alertmanager. Seis dashboards de Grafana hechos a mano, incluido uno con las métricas técnicas y de negocio de Turnos API. Alertas con tests unitarios, smoke test en CI, hardening de contenedores y guía de despliegue en Rocky Linux.',
      etiquetas: ['Prometheus', 'Grafana', 'Loki', 'Alertmanager', 'Docker Compose', 'Rocky Linux', 'GitHub Actions'],
      imagenes: capturasHomelab,
      enlace: { url: 'https://github.com/Redsik15/homelab-monitoring', texto: 'Ver el código' },
    },
    {
      titulo: 'Turnos API: reservas para una barbería',
      categoria: 'java',
      meta: '2026 · Proyecto personal',
      descripcion: 'API REST para reservar turnos: los clientes ven los horarios libres y reservan, los profesionales gestionan su agenda y el admin maneja el catálogo y las estadísticas. Login con JWT y roles, cálculo de disponibilidad con horarios y bloqueos, y turnos que no se pueden superponer ni aunque lleguen 8 reservas al mismo tiempo: lo garantiza PostgreSQL con una restricción EXCLUDE. Métricas para Prometheus, 121 tests con Testcontainers (94 % de cobertura), Docker y CI.',
      etiquetas: ['Java 21', 'Spring Boot 4', 'Spring Security (JWT)', 'PostgreSQL', 'Flyway', 'Testcontainers', 'Docker', 'GitHub Actions'],
      imagenes: capturasTurnos,
      enlace: { url: 'https://github.com/Redsik15/turnos-api', texto: 'Ver el código' },
    },
    {
      titulo: 'Asistente RAG: preguntale a mi documentación',
      categoria: 'apps',
      meta: '2026 · Proyecto personal',
      descripcion: 'Chat que responde preguntas sobre la documentación de mis proyectos y cita la fuente exacta de cada afirmación; si la respuesta no está en los documentos, lo dice en vez de inventar. Búsqueda híbrida en PostgreSQL (pgvector con embeddings locales + texto completo en español, fusionados con RRF) y respuestas en streaming con la API de Claude y citas nativas. Evaluado con métricas de recuperación (recall@5 0,91, MRR 0,81), 47 tests, Docker y CI.',
      etiquetas: ['Python', 'FastAPI', 'PostgreSQL', 'pgvector', 'API de Claude', 'RAG', 'Docker', 'GitHub Actions'],
      imagenes: capturasRag,
      enlace: { url: 'https://github.com/Redsik15/asistente-rag', texto: 'Ver el código' },
    },
    {
      titulo: 'Chess Coach: entrenador de ajedrez con agentes',
      categoria: 'web',
      meta: '2026 · Proyecto personal',
      descripcion: 'Entrenador personal para partidas de chess.com. Baja tus partidas, las analiza con Stockfish en tu propia computadora, encuentra tus errores repetidos y tus virtudes, y te arma ejercicios con posiciones de tus propias partidas con repetición espaciada. Vigila tus partidas en vivo, pero solo opina cuando terminan. Está organizado como un equipo de agentes (Scout, Analyst, Coach, Trainer, Narrator, Watcher y Orchestrator), con 80 tests y CI.',
      etiquetas: ['Node.js', 'Express', 'Stockfish', 'chess.js', 'API de Claude', 'SSE', 'GitHub Actions'],
      video: videos.chessCoach,
      enlace: { url: 'https://github.com/Redsik15/chess-coach', texto: 'Ver el código' },
    },
    {
      titulo: 'Optimizador PC: perfiles para Windows',
      categoria: 'apps',
      meta: '2026 · Proyecto personal',
      descripcion: 'Con un clic (o un atajo de teclado) cambia la PC entera entre Gaming, Estudio y Normal: plan de energía, tema y color de Windows, barra de tareas, fondo de Wallpaper Engine, ventiladores de la GPU con MSI Afterburner, servicios en segundo plano, RAM, programas abiertos y sitios bloqueados. Incluye un limpiador de almacenamiento y todo se configura en un JSON.',
      etiquetas: ['PowerShell', 'WinForms', 'C# (P/Invoke)', 'JSON', 'Windows'],
      video: videos.optimizador,
      enlace: { url: 'https://github.com/Redsik15/optimizador-pc', texto: 'Ver el código' },
    },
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
      descripcion: 'Este portfolio es el resultado de mi proceso de aprendizaje y se mantiene activo como mi presentación profesional. Está hecho con React y Vite, en español e inglés, y se publica solo en GitHub Pages con GitHub Actions. Podés ver más de mi trabajo en mi perfil de GitHub.',
      etiquetas: ['React', 'Vite', 'CSS', 'GitHub Actions', 'Diseño responsive'],
      enlace: { url: 'https://github.com/Redsik15/giulianocrottis-portfolio', texto: 'Ver el código' },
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
    { nombre: 'Spring Boot', grupo: 'Programación' },
    { nombre: 'Python (FastAPI)', grupo: 'Programación' },
    { nombre: 'PostgreSQL', grupo: 'Programación' },
    { nombre: 'Node.js', grupo: 'Programación' },
    { nombre: 'Express', grupo: 'Programación' },
    { nombre: 'React', grupo: 'Programación' },
    { nombre: 'Vite', grupo: 'Programación' },
    { nombre: 'C# / WinForms', grupo: 'Programación' },
    { nombre: 'PowerShell', grupo: 'Sistemas y redes' },
    { nombre: 'Linux (Intermedio)', grupo: 'Sistemas y redes' },
    { nombre: 'Rocky Linux', grupo: 'Sistemas y redes' },
    { nombre: 'BASH Scripts', grupo: 'Sistemas y redes' },
    { nombre: 'Diseño de Redes', grupo: 'Sistemas y redes' },
    { nombre: 'Docker', grupo: 'Sistemas y redes' },
    { nombre: 'Prometheus y Grafana', grupo: 'Sistemas y redes' },
    { nombre: 'Nginx', grupo: 'Sistemas y redes' },
    { nombre: 'Git', grupo: 'Sistemas y redes' },
    { nombre: 'GitHub Actions (CI/CD)', grupo: 'Sistemas y redes' },
    { nombre: 'Integración de IA (API de Claude)', grupo: 'Inteligencia artificial' },
    { nombre: 'RAG: búsqueda híbrida y citas', grupo: 'Inteligencia artificial' },
    { nombre: 'Desarrollo asistido por IA (Claude Code)', grupo: 'Inteligencia artificial' },
    { nombre: 'Orquestación de agentes de IA', grupo: 'Inteligencia artificial' },
    { nombre: 'Voz y transcripción con IA (TTS, Whisper)', grupo: 'Inteligencia artificial' },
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
    verImagenes: (n) => (n === 1 ? 'View image' : `View ${n} images`),
  },
  categorias: [
    { id: 'todos', label: 'All' },
    { id: 'web', label: 'Web development' },
    { id: 'apps', label: 'Apps & tools' },
    { id: 'java', label: 'Java' },
    { id: 'diseno', label: 'Analysis & design' },
    { id: 'redes', label: 'Networking & Linux' },
  ],
  sigeru: {
    meta: '2026 Capstone Project · ESI - UTU · BCC Code Corp team',
    titulo: 'SiGeRU: Urban Waste Management System',
    descripcion: 'A web platform to manage waste collection: residents report overflowing or broken containers from a map, the admin assigns crews and trucks, and every role can follow the status of each issue. I built it as a team with Francisco Barreto and Mateo Cortizo.',
    rolTitulo: 'Full Stack Developer and Systems & Infrastructure Administrator',
    rol: 'I built the frontend interfaces, set up the Rocky Linux server (networking, SSH and backups), the deployment, the security and network policies and the technical documentation. As a team of three, I also helped with the rest of the system. We worked in Scrum across three sprints, from March to November 2026.',
    tecnologias: ['HTML5, CSS & JavaScript', 'PHP 8 (REST API, MVC)', 'MySQL 8', 'Rocky Linux & Docker', 'Git & GitHub'],
    enlaceTexto: 'See the team on GitHub',
    showroomTexto: 'Docs, video and architecture',
  },
  proyectos: [
    {
      titulo: 'Homelab Monitoring: server observability',
      categoria: 'redes',
      meta: '2026 · Personal project',
      descripcion: 'Monitoring stack deployed with a single docker compose: server and per-container metrics, site uptime and TLS certificate expiry, centralized logs and 11 alerts with runbooks routed through Alertmanager. Six hand-built Grafana dashboards, including one with Turnos API technical and business metrics. Unit-tested alert rules, CI smoke test, container hardening and a Rocky Linux deployment guide.',
      etiquetas: ['Prometheus', 'Grafana', 'Loki', 'Alertmanager', 'Docker Compose', 'Rocky Linux', 'GitHub Actions'],
      imagenes: capturasHomelab,
      enlace: { url: 'https://github.com/Redsik15/homelab-monitoring', texto: 'View code' },
    },
    {
      titulo: 'Turnos API: barbershop booking',
      categoria: 'java',
      meta: '2026 · Personal project',
      descripcion: 'REST API for booking appointments: clients see free slots and book, professionals manage their schedule and the admin handles the catalog and stats. JWT login with roles, availability built from working hours and time-off, and bookings that can never overlap, even with 8 simultaneous requests: PostgreSQL guarantees it with an EXCLUDE constraint. Prometheus metrics, 121 tests with Testcontainers (94% coverage), Docker and CI.',
      etiquetas: ['Java 21', 'Spring Boot 4', 'Spring Security (JWT)', 'PostgreSQL', 'Flyway', 'Testcontainers', 'Docker', 'GitHub Actions'],
      imagenes: capturasTurnos,
      enlace: { url: 'https://github.com/Redsik15/turnos-api', texto: 'View code' },
    },
    {
      titulo: 'RAG assistant: ask my documentation',
      categoria: 'apps',
      meta: '2026 · Personal project',
      descripcion: 'Chat that answers questions about my projects\' documentation and cites the exact source of every claim; when the documents don\'t cover it, it says so instead of making things up. Hybrid search in PostgreSQL (pgvector with local embeddings + Spanish full-text, fused with RRF) and streamed answers from the Claude API with native citations. Evaluated with retrieval metrics (recall@5 0.91, MRR 0.81), 47 tests, Docker and CI.',
      etiquetas: ['Python', 'FastAPI', 'PostgreSQL', 'pgvector', 'Claude API', 'RAG', 'Docker', 'GitHub Actions'],
      imagenes: capturasRag,
      enlace: { url: 'https://github.com/Redsik15/asistente-rag', texto: 'View code' },
    },
    {
      titulo: 'Chess Coach: an agent-based chess trainer',
      categoria: 'web',
      meta: '2026 · Personal project',
      descripcion: 'A personal trainer for chess.com games. It downloads your games, analyses them with Stockfish on your own computer, finds your recurring mistakes and your strengths, and builds spaced-repetition puzzles from positions in your own games. It watches your live games but only speaks once they are over. It is organised as a team of agents (Scout, Analyst, Coach, Trainer, Narrator, Watcher and Orchestrator), with 80 tests and CI.',
      etiquetas: ['Node.js', 'Express', 'Stockfish', 'chess.js', 'Claude API', 'SSE', 'GitHub Actions'],
      video: videos.chessCoach,
      enlace: { url: 'https://github.com/Redsik15/chess-coach', texto: 'View the code' },
    },
    {
      titulo: 'Optimizador PC: Windows profiles',
      categoria: 'apps',
      meta: '2026 · Personal project',
      descripcion: 'With one click (or a hotkey) it switches the whole PC between Gaming, Study and Normal: power plan, Windows theme and accent colour, taskbar, Wallpaper Engine wallpaper, GPU fans through MSI Afterburner, background services, RAM, open apps and blocked sites. It includes a storage cleaner and everything is configured in a JSON file.',
      etiquetas: ['PowerShell', 'WinForms', 'C# (P/Invoke)', 'JSON', 'Windows'],
      video: videos.optimizador,
      enlace: { url: 'https://github.com/Redsik15/optimizador-pc', texto: 'View the code' },
    },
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
      descripcion: 'This portfolio is the result of my learning process and stays live as my professional introduction. It is built with React and Vite, in Spanish and English, and deploys itself to GitHub Pages with GitHub Actions. You can find more of my work on my GitHub profile.',
      etiquetas: ['React', 'Vite', 'CSS', 'GitHub Actions', 'Responsive design'],
      enlace: { url: 'https://github.com/Redsik15/giulianocrottis-portfolio', texto: 'View the code' },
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
    { nombre: 'Spring Boot', grupo: 'Programming' },
    { nombre: 'Python (FastAPI)', grupo: 'Programming' },
    { nombre: 'PostgreSQL', grupo: 'Programming' },
    { nombre: 'Node.js', grupo: 'Programming' },
    { nombre: 'Express', grupo: 'Programming' },
    { nombre: 'React', grupo: 'Programming' },
    { nombre: 'Vite', grupo: 'Programming' },
    { nombre: 'C# / WinForms', grupo: 'Programming' },
    { nombre: 'PowerShell', grupo: 'Systems & networking' },
    { nombre: 'Linux (Intermediate)', grupo: 'Systems & networking' },
    { nombre: 'Rocky Linux', grupo: 'Systems & networking' },
    { nombre: 'BASH Scripts', grupo: 'Systems & networking' },
    { nombre: 'Network Design', grupo: 'Systems & networking' },
    { nombre: 'Docker', grupo: 'Systems & networking' },
    { nombre: 'Prometheus & Grafana', grupo: 'Systems & networking' },
    { nombre: 'Nginx', grupo: 'Systems & networking' },
    { nombre: 'Git', grupo: 'Systems & networking' },
    { nombre: 'GitHub Actions (CI/CD)', grupo: 'Systems & networking' },
    { nombre: 'AI integration (Claude API)', grupo: 'Artificial intelligence' },
    { nombre: 'RAG: hybrid search and citations', grupo: 'Artificial intelligence' },
    { nombre: 'AI-assisted development (Claude Code)', grupo: 'Artificial intelligence' },
    { nombre: 'AI agent orchestration', grupo: 'Artificial intelligence' },
    { nombre: 'AI voice & transcription (TTS, Whisper)', grupo: 'Artificial intelligence' },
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
  video: `${base}sigeru/sigeru-720p.mp4`,
  portada: sig('sigeru-portada.jpg'),
  capturas: capturasSigeru,
  enlace: 'https://github.com/BCC-Code-Corp',
  showroom: 'https://github.com/Redsik15/sigeru-showroom',
}
