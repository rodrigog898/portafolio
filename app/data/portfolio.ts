export const profile = {
  name: 'Rodrigo Aravena',
  role: 'Full Stack Developer',
  location: 'Santiago, Chile',
  email: 'ro.aravenac@gmail.com',
  discord: '.rodrigog',
  phone: '+56 9 8376 5244',
  whatsapp: 'https://wa.me/56983765244?text=' + encodeURIComponent('Hola Rodrigo, vi tu portafolio y quiero conversar sobre un proyecto.'),
  cv: '/cv/Rodrigo_Aravena_Cornejo.pdf',
  github: 'https://github.com/rodrigog898',
  linkedin: 'https://www.linkedin.com/in/rodrigo-alonso-aravena-cornejo-7b1219249/',
}

export const stats = [
  { value: '3+', label: 'Años en producción' },
  { value: '10+', label: 'Proyectos entregados' },
  { value: '20+', label: 'Cursos y certificaciones' },
]

export const capabilities = [
  {
    title: 'Desarrollo Full Stack',
    sub: 'de la interfaz a la base de datos',
    text: 'Portales web con Angular, React y Nuxt conectados a APIs en Node.js, Spring Boot y Python, con bases de datos relacionales y NoSQL.',
  },
  {
    title: 'Inteligencia Artificial',
    sub: 'aplicada a procesos reales',
    text: 'Desarrollo agentes de IA y entreno modelos a medida. MVP de entrevistas con IA, cotizadores inteligentes, asistentes virtuales empresariales y un convertidor de CVs para procesos de selección.',
  },
  {
    title: 'Cloud & DevOps',
    sub: 'desplegado y escalable',
    text: 'Despliegue en GCP con Cloud Functions, App Engine, Cloud Run, Kafka y Docker. Automatización de reportes con BigQuery.',
  },
  {
    title: 'Orientado a producción',
    sub: 'mantenible desde el día uno',
    text: 'Código que se puede mantener, desplegar y escalar: portales de gestión, dashboards de datos y aplicaciones web usadas a diario.',
  },
]

export const experience = [
  {
    role: 'Full Stack Developer',
    company: 'Falabella',
    logo: '/img/falabella.png',
    date: 'Oct 2026 — Actualidad',
    type: 'Desarrollo',
    text: 'Datos y métricas sobre Google Cloud: dashboards en Looker Studio y una API para consultar información desde BigQuery.',
    points: [
      'Desarrollo dashboards y gráficas de métricas en Looker Studio a partir de datos en BigQuery.',
      'Construyo una API que consulta BigQuery para exponer datos y métricas a otros sistemas.',
      'Trabajo con consultas SQL sobre grandes volúmenes de datos en Google Cloud Platform.',
    ],
    tags: ['GCP', 'BigQuery', 'Looker Studio', 'SQL', 'REST APIs'],
  },
  {
    role: 'Full Stack Developer',
    company: 'Renta Nacional',
    logo: '/img/rentanacional.png',
    date: 'Oct 2025 — Ago 2026',
    type: 'Desarrollo',
    text: 'Plataforma web de cotización de seguros automotrices con asistentes de IA y arquitectura distribuida.',
    points: [
      'Desarrollé una plataforma web para la cotización de seguros automotrices, implementando el flujo end-to-end del proceso.',
      'Integré servicios de negocio y desarrollé asistentes con IA para recomendaciones y validación automática de documentos.',
      'Participé en el diseño de una arquitectura distribuida con Kafka y Redis, optimizando el procesamiento asíncrono entre servicios.',
      'Desarrollé integraciones y funcionalidades para mejorar la experiencia de usuario y automatizar la cotización.',
    ],
    tags: ['Nuxt', 'Node.js', 'Kafka', 'Redis', 'Prisma', 'MongoDB', 'RabbitMQ', 'IA'],
  },
  {
    role: 'Full Stack Developer',
    company: 'Reale Seguros',
    logo: '/img/reale.jpeg',
    date: 'Jun 2025 — Ene 2026',
    type: 'Desarrollo',
    text: 'Plataforma web para la gestión de solicitudes de teletrabajo, llevada a producción.',
    points: [
      'Diseñé y desarrollé una plataforma web para la gestión de solicitudes de teletrabajo.',
      'Implementé administración de perfiles, reglas de negocio, flujos de aprobación y reportería con KPIs y exportación de datos.',
      'Desarrollé integraciones con sistemas internos y procesos automatizados mediante cron jobs.',
      'Refactoricé y modernicé la aplicación para su go-live: nuevas funcionalidades, corrección de incidencias y optimizaciones en Oracle PL/SQL.',
    ],
    tags: ['Angular', 'Node.js', 'Oracle', 'Docker', 'Postman'],
  },
  {
    role: 'Full Stack Developer',
    company: 'Apiux',
    logo: '/img/apx.jpeg',
    date: 'Ene 2024 — Mar 2025',
    type: 'Desarrollo',
    text: 'MVP de entrevistas con IA, plataforma de gestión de personas en GCP y asistentes inteligentes.',
    points: [
      'Participé en un MVP para automatizar entrevistas técnicas con IA: backend en Spring Boot, componentes en Python y frontend en React, integrado con TeamTailor (ATS) mediante un avatar con IA.',
      'Desarrollé una plataforma de gestión de personas en GCP con Cloud Functions, Cloud Run, App Engine, Flask, MongoDB y Kafka.',
      'Diseñé asistentes con IA para consultar y procesar información de la organización, automatizando procesos internos.',
      'Desarrollé una solución con IA para convertir y adaptar currículums a los formatos requeridos por la empresa.',
    ],
    tags: ['Python', 'Spring Boot', 'Java', 'React', 'Flask', 'GCP', 'MongoDB', 'Kafka', 'Redis', 'ElasticSearch', 'Docker', 'IA'],
  },
  {
    role: 'Software Development Practice',
    company: 'Apiux',
    logo: '/img/apx.jpeg',
    date: 'Oct 2023 — Ene 2024',
    type: 'Práctica profesional',
    text: 'Aplicación web para automatizar reportes desde BigQuery, desplegada en GCP.',
    points: [
      'Diseñé e implementé una aplicación web para automatizar reportes, procesando grandes volúmenes de datos desde BigQuery.',
      'Integré los datos con plantillas personalizadas, reduciendo el trabajo manual en la generación de reportes.',
      'Desplegué la solución en Google Cloud Platform con foco en escalabilidad, rendimiento y disponibilidad.',
    ],
    tags: ['Python', 'GCP', 'BigQuery', 'MongoDB'],
  },
  {
    role: 'Full Stack Developer',
    company: 'Transportes CG',
    logo: '/img/cgtr.jpeg',
    date: 'May 2023 — Oct 2024',
    type: 'Desarrollo',
    text: 'Rediseño de aplicación PHP, sitio WordPress con cotizador y nuevo portal de administradores.',
    points: [
      'Rediseñé por completo la interfaz de una aplicación en PHP, incorporando nuevos módulos CRUD.',
      'Modernicé el sitio en WordPress con formularios personalizados y un sistema de cotización conectado a la base de datos.',
      'Desarrollé un nuevo portal para administradores y optimicé el portal de clientes, integrados con los sistemas internos.',
      'Brindé soporte y mantenimiento continuo, corrigiendo incidencias y asegurando la disponibilidad de las aplicaciones.',
    ],
    tags: ['PHP', 'WordPress', 'MySQL'],
  },
  {
    role: 'Desarrollador Web',
    company: 'Comercial Burton',
    logo: '/img/comercialburton.png',
    date: 'Dic 2020 — Oct 2021',
    type: 'Desarrollo',
    text: 'Desarrollo y mantenimiento del sitio con Joomla y PHP, con e-commerce en VirtueMart.',
    points: [
      'Desarrollo y mantenimiento del sitio con Joomla y PHP.',
      'Integración de VirtueMart para e-commerce.',
      'Optimización del catálogo con mejor presentación de productos.',
    ],
    tags: ['Joomla', 'VirtueMart', 'PHP'],
  },
]

export const education = {
  title: 'Ingeniería en Informática',
  school: 'Duoc UC',
  date: '2020 — 2023',
  text: 'Formación en desarrollo de software, bases de datos, arquitectura, cloud y gestión de proyectos tecnológicos.',
}

export const stack = [
  {
    group: 'Frontend',
    items: ['React', 'Angular', 'Nuxt', 'Vue', 'JavaScript', 'TypeScript', 'HTML5 & CSS3', 'Vite', 'SwiftUI'],
  },
  {
    group: 'Backend & Datos',
    items: ['Node.js', 'Express', 'Python', 'Flask', 'Spring Boot', 'Java', 'PHP', 'Prisma', 'REST APIs', 'Stripe', 'PostgreSQL', 'Oracle', 'MongoDB', 'MySQL', 'Redis', 'ElasticSearch'],
  },
  {
    group: 'Cloud & DevOps',
    items: ['GCP', 'Cloud Functions', 'App Engine', 'Cloud Run', 'BigQuery', 'Looker Studio', 'Kafka', 'RabbitMQ', 'Docker', 'Git & GitHub'],
  },
  {
    group: 'IA & Otros',
    items: ['Inteligencia Artificial', 'Prompt Engineering', 'WordPress', 'Joomla', 'Postman', 'Apidog', 'Scraping'],
  },
]


export const projects = [
  {
    title: 'Tomo 友',
    image: '/img/tomo/preview.png',
    tags: ['Astro', 'React', 'Express', 'MongoDB', 'IA'],
    text: 'Robot de escritorio con IA hecho en Chile: conoce tu agenda, cuida tu foco, funciona con IA local y comparte memoria con tu PC y celular. Web con visor 3D, reservas con stock y lista de espera.',
    live: 'https://tomo.cl/',
    wide: true,
  },
  {
    title: 'Pomokin',
    image: '/img/pomokin/preview.jpg',
    tags: ['SwiftUI', 'iOS', 'SwiftData'],
    text: 'App de iPhone publicada en la App Store: pomodoro con 150 criaturas coleccionables, batallas automáticas, bloqueo de apps durante el foco y Live Activity en la Dynamic Island.',
    live: 'https://apps.apple.com/cl/app/pomokin-pomodoro-y-enfoque/id6829884053',
  },
  {
    title: 'Devorux',
    image: '/img/devorux/preview.png',
    tags: ['Web corporativa', 'Diseño web'],
    text: 'Sitio corporativo para un estudio digital: servicios, propuesta de valor y proceso de trabajo con una experiencia clara y orientada a conversión.',
    live: 'https://devorux.rodrigoaravena.cl/',
  },
  {
    title: 'EscaneaWeb',
    image: '/img/escaneaweb/preview.png',
    tags: ['Nuxt', 'Seguridad', 'CVE'],
    text: 'Escáner de seguridad web: ingresas una URL y en minutos entrega un informe de lo que la página deja ver, cabeceras, software expuesto y versiones contrastadas con CVE.',
    wide: true,
    live: 'https://skong.rodrigoaravena.cl/',
    code: 'https://github.com/rodrigog898/EscaneaWeb-front',
  },
  {
    title: 'Devorux Health',
    image: '/img/devorux-health/preview.png',
    tags: ['Salud', 'Stripe', 'Web App'],
    text: 'Plataforma de salud y nutrición: nutrición, progreso físico e hidratación en paneles claros, asistente Olivia y suscripciones con Stripe.',
    live: 'https://health.rodrigoaravena.cl/health',
  },
  {
    title: 'WealthWise',
    image: '/img/wealthwise/home.png',
    tags: ['React', 'Finanzas'],
    text: 'Gestión inteligente de finanzas personales: controla gastos, administra deudas y optimiza tu presupuesto.',
    live: 'https://wealthwise.rodrigoaravena.cl/',
  },
  {
    title: 'Terminal Mac',
    image: '/img/Terminal/Terminal.png',
    tags: ['HTML', 'CSS', 'JavaScript'],
    text: 'Simulador interactivo de consola macOS/Linux con comandos reales e interfaz estilo macOS.',
    live: 'https://recursos.rodrigoaravena.cl/terminal-mac/',
    code: 'https://github.com/rodrigog898/recursos-html/tree/main/terminal-mac',
  },
  {
    title: 'Animación Planeta',
    image: '/img/Planeta/planeta.gif',
    tags: ['Canvas', 'JavaScript'],
    text: 'Planeta Tierra con partículas luminosas orbitando y rotación fluida, sin librerías externas.',
    live: 'https://recursos.rodrigoaravena.cl/planeta/',
    code: 'https://github.com/rodrigog898/recursos-html/tree/main/planeta',
  },
] as { title: string; image: string; tags: string[]; text: string; live?: string; code?: string; wide?: boolean }[]

export const certifications = [
  { title: 'MTA: Introduction to Programming Using HTML and CSS', issuer: 'Google', date: 'Feb 2023' },
  { title: 'Certificación en Aplicaciones de Google Ads', issuer: 'Google Digital Academy', date: 'Nov 2023', url: 'https://skillshop.credential.net/90246119-62b6-4a23-bc69-abcacd8d5a0c' },
] as { title: string; issuer: string; date?: string; url?: string }[]

export const courses = [
  { title: 'Version Control with Git', issuer: 'Atlassian', url: 'https://www.coursera.org/account/accomplishments/verify/S24W2OWTPDS5' },
  { title: 'Start Your API Testing Journey With Postman Tool', issuer: 'Coursera', date: 'Jul 2025', url: 'https://www.coursera.org/account/accomplishments/verify/4RSU1EE7PZPA' },
  { title: 'CSS Avanzado', issuer: 'Desafío Latam', date: 'Jul 2025', url: 'https://www.coursera.org/account/accomplishments/verify/muuuikrtmu' },
  { title: 'Bases de Git y GitHub', issuer: 'Desafío Latam', url: 'https://www.coursera.org/account/accomplishments/verify/gq8yqexah7' },
  { title: 'Python for Data Science, AI & Development', issuer: 'IBM', date: 'Feb 2024', url: 'https://www.coursera.org/account/accomplishments/verify/JGUJGMF8J7MA' },
  { title: 'Python Project for Data Science', issuer: 'IBM', date: 'Nov 2023', url: 'https://www.coursera.org/account/accomplishments/verify/TL3W2NDSCN7Y' },
  { title: 'Database Structures and Management with MySQL', issuer: 'Meta', date: 'Ago 2025', url: 'https://www.coursera.org/account/accomplishments/verify/B4A1BAUFKOS6' },
  { title: 'Introducción a la programación con Python', issuer: 'Santander Open Academy', date: 'Ago 2025', url: 'https://app.santanderopenacademy.com/es/course/introduction_to_python_programming' },
  { title: 'Excel aplicado a los negocios (Avanzado)', issuer: 'Universidad Austral', date: 'Ago 2025', url: 'https://www.coursera.org/account/accomplishments/verify/H7EL09GO0FFK' },
  { title: 'Desarrollo del lado servidor: NodeJS, Express y MongoDB', issuer: 'Universidad Austral', date: 'Jul 2025', url: 'https://www.coursera.org/account/accomplishments/verify/12O8R2629LGM' },
  { title: 'Introducción a la programación con Python', issuer: 'Universidad Austral', date: 'Oct 2023', url: 'https://www.coursera.org/account/accomplishments/verify/W8GUNMXFKP7D' },
  { title: 'Animation with JavaScript and jQuery', issuer: 'UC Davis', url: 'https://www.coursera.org/account/accomplishments/verify/BVONOLQ52CD7' },
  { title: 'Introduction to Structured Query Language (SQL)', issuer: 'University of Michigan', date: 'Ago 2025', url: 'https://www.coursera.org/account/accomplishments/verify/AHPNJPF1IOUU' },
  { title: 'Especialización Prompt Engineering', issuer: 'Vanderbilt University', date: 'Ago 2025', url: 'https://www.coursera.org/account/accomplishments/specialization/certificate/M3IZFWQKBVO1' },
  { title: 'Trustworthy Generative AI', issuer: 'Vanderbilt University', date: 'Ago 2025', url: 'https://www.coursera.org/account/accomplishments/verify/OLFS0JJS0WWX' },
  { title: 'ChatGPT Advanced Data Analysis', issuer: 'Vanderbilt University', date: 'Jul 2025', url: 'https://www.coursera.org/account/accomplishments/verify/AY1ND55Q1LHQ' },
  { title: 'Prompt Engineering for ChatGPT', issuer: 'Vanderbilt University', date: 'Jul 2025', url: 'https://www.coursera.org/account/accomplishments/verify/KKGHMIX8RQV6' },
  { title: 'Exam Prep PL-300: Power BI Data Analyst Associate', issuer: 'Whizlabs', date: 'Ago 2025', url: 'https://www.coursera.org/account/accomplishments/verify/YNSK3PA25PON' },
  { title: 'Power BI: Data Analytics and Data Preparation', issuer: 'Whizlabs', date: 'Ago 2025', url: 'https://www.coursera.org/account/accomplishments/verify/C9PORBJ9QV9Q' },
  { title: 'Power BI: Data Modeling and Data Analysis', issuer: 'Whizlabs', date: 'Ago 2025', url: 'https://www.coursera.org/account/accomplishments/verify/JNVYLMR3QODE' },
  { title: 'Power BI: Data Secure, Governance & Workspace Mgmt.', issuer: 'Whizlabs', date: 'Ago 2025', url: 'https://www.coursera.org/account/accomplishments/verify/A64RJZ8YGLUY' },
  { title: 'Power BI: Data Visualization and Analysis', issuer: 'Whizlabs', date: 'Ago 2025', url: 'https://www.coursera.org/account/accomplishments/verify/S6SGEVGIPC6I' },
] as { title: string; issuer: string; date?: string; url?: string }[]

// Sitios desplegados en Railway que se muestran embebidos en /demos.
// embed: false → el sitio no permite iframes (X-Frame-Options), se abre en pestaña nueva.
export type Demo = { id: string; title: string; url: string; text: string; group: string; embed?: boolean }

export const demos: Demo[] = [
  { id: 'devorux', group: 'Proyectos', title: 'Devorux', url: 'https://devorux.rodrigoaravena.cl/', text: 'Sitio corporativo de estudio digital.' },
  { id: 'health', group: 'Proyectos', title: 'Devorux Health', url: 'https://health.rodrigoaravena.cl/health', text: 'Plataforma de salud y nutrición.' },
  { id: 'wealthwise', group: 'Proyectos', title: 'WealthWise', url: 'https://wealthwise.rodrigoaravena.cl/', text: 'Gestión de finanzas personales.' },
  { id: 'escaneaweb', group: 'Proyectos', title: 'EscaneaWeb', url: 'https://skong.rodrigoaravena.cl/', text: 'Escáner de seguridad web.', embed: false },
  { id: 'churrasqueria', group: 'Proyectos', title: 'Churrasquería', url: 'https://churrasqueria.rodrigoaravena.cl/', text: 'Sitio para restaurante.' },
  { id: 'asistente', group: 'Proyectos', title: 'Asistente OpenAI', url: 'https://asistenteopenai.rodrigoaravena.cl/', text: 'Asistente virtual con OpenAI.' },
  { id: 'peludo', group: 'Proyectos', title: 'Ayuda a un Peludo', url: 'https://mi-primera-web-production-f5f6514d.up.railway.app/', text: 'Mi primera web: ONG de mascotas.' },
  { id: 'terminal', group: 'Recursos HTML', title: 'Terminal Mac', url: 'https://recursos.rodrigoaravena.cl/terminal-mac/', text: 'Simulador de consola macOS/Linux.' },
  { id: 'planeta', group: 'Recursos HTML', title: 'Animación Planeta', url: 'https://recursos.rodrigoaravena.cl/planeta/', text: 'Planeta con partículas en Canvas.' },
  { id: 'astronauta', group: 'Recursos HTML', title: '404 Astronauta', url: 'https://recursos.rodrigoaravena.cl/404-astronauta/', text: 'Página 404 animada.' },
  { id: 'cuadricula', group: 'Recursos HTML', title: 'Fondo cuadrícula', url: 'https://recursos.rodrigoaravena.cl/background-cuadricula/', text: 'Fondo de cuadrícula interactivo.' },
  { id: 'cartas', group: 'Recursos HTML', title: 'Juego de cartas', url: 'https://recursos.rodrigoaravena.cl/juego-de-cartas/', text: 'Juego de cartas temático de Halloween.' },
  { id: 'login', group: 'Recursos HTML', title: 'Login', url: 'https://recursos.rodrigoaravena.cl/login/', text: 'Pantalla de inicio de sesión de WealthWise.' },
  { id: 'island', group: 'Recursos HTML', title: 'Nav Dynamic Island', url: 'https://recursos.rodrigoaravena.cl/nav-dynamic-island/', text: 'Navegación con íconos y tooltips.' },
]
