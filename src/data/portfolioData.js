// ============================================================
// PORTFOLIO DATA — Santiago Nicolas Flores Barrientos
// ============================================================

export const personalInfo = {
  name: "Santiago Nicolas Flores Barrientos",
  firstName: "Santiago",
  lastName: "Flores Barrientos",
  profession: "Ingeniero de Sistemas",
  tagline: "Ingeniero de Sistemas & Desarrollador de Soluciones Tecnológicas",
  description:
    "Ingeniero de Sistemas orientado al desarrollo de soluciones tecnológicas para problemas reales. Experiencia en desarrollo de software, backend, bases de datos, inteligencia artificial, análisis de datos, redes, telecomunicaciones e IoT.",
  email: "santiagoflores17nb@gmail.com",
  phone: "+591 7XXXXXXXX",
  github: "https://github.com/Santinico12",
  linkedin: "https://www.linkedin.com/in/santiago-flores-b76385360",
  location: "Cochabamba, Bolivia",
  // Reemplaza esta ruta con tu foto (ejemplo: '/profile.jpg' colocado en la carpeta 'public')
  image: "/foto.png",
};


// ============================================================
// PROYECTOS
// ============================================================

export const projects = [
  {
    id: 1,
    name: "Sistema de Detección de Placas con IA",
    cat: "ia",
    catLabel: "Inteligencia Artificial",
    status: "live",
    desc:
      "Sistema de detección y reconocimiento de placas vehiculares mediante inteligencia artificial y visión por computadora, integrado con un sistema de gestión de parqueo automatizado. Proyecto presentado en ferias tecnológicas de la EMI y reconocido por su propuesta.",
    stack: ["Python", "YOLO", "OpenCV", "OCR", "PostgreSQL"],
    github: "https://github.com/Santinico12",
    demo: "",
    image: "/projects/proyecto1.jpg", // Reemplazar con la ruta de la imagen en public/projects/
  },

  {
    id: 2,
    name: "Sistema Multi-tenant de Monitoreo Proactivo",
    cat: "backend",
    catLabel: "Backend",
    status: "live",
    desc:
      "Sistema web multi-tenant orientado al monitoreo proactivo de servicios tecnológicos y generación de reportes de SLA para pequeñas y medianas empresas tecnológicas.",
    stack: ["Python", "Django", "Django REST Framework", "PostgreSQL", "REST API", "JWT"],
    github: "https://github.com/Santinico12",
    demo: "",
    image: "/projects/proyecto2.jpg",
  },

  {
    id: 3,
    name: "Sistema de Gestión para Odontocenter",
    cat: "web",
    catLabel: "Web",
    status: "live",
    desc:
      "Sistema web desarrollado para una clínica odontológica para solucionar problemas de gestión de citas, clientes, personal, tratamientos, presupuestos, pagos, caja e informes. Actualmente se encuentra funcionando.",
    stack: ["PHP", "MySQL", "HTML", "CSS", "JavaScript", "cPanel"],
    github: "",
    demo: "",
    image: "/projects/proyecto3.jpg",
  },

  {
    id: 4,
    name: "ChatBot Institucional EMI",
    cat: "ia",
    catLabel: "Inteligencia Artificial",
    status: "live",
    desc:
      "Chatbot desarrollado para la Escuela Militar de Ingeniería con el objetivo de facilitar el acceso a información institucional mediante procesamiento de lenguaje natural.",
    stack: ["Python", "Flask", "NLTK", "HTML", "CSS"],
    github: "https://github.com/Santinico12",
    demo: "",
    image: "/projects/proyecto4.jpg",
  },

  {
    id: 5,
    name: "Sistema Geoespacial para Gestión de Farmacia",
    cat: "backend",
    catLabel: "GIS / Backend",
    status: "live",
    desc:
      "Sistema para la gestión de clientes y pedidos de una farmacia utilizando información geoespacial y bases de datos espaciales para representar y gestionar información relacionada con ubicaciones.",
    stack: ["Python", "PostgreSQL", "PostGIS", "ArcGIS", "SQL"],
    github: "https://github.com/Santinico12",
    demo: "",
    image: "/projects/proyecto5.jpg",
  },

  {
    id: 6,
    name: "Mano Robótica IoT",
    cat: "otros",
    catLabel: "IoT",
    status: "live",
    desc:
      "Prototipo de mano robótica capaz de detectar movimientos mediante sensores y reproducirlos utilizando microcontroladores, orientado a explorar aplicaciones de asistencia y prótesis.",
    stack: ["ESP32", "Arduino", "Firebase", "Node-RED", "MQTT", "Sensores"],
    github: "https://github.com/Santinico12",
    demo: "",
    image: "/projects/proyecto6.jpg",
  },

  {
    id: 7,
    name: "Videojuego de Terror — Global Game Jam 2026",
    cat: "otros",
    catLabel: "Videojuegos",
    status: "live",
    desc:
      "Videojuego de terror y aventura desarrollado durante la Global Game Jam 2026 en un equipo de cuatro personas y en un periodo de 48 horas. Responsable de la programación de la inteligencia artificial de NPCs y enemigos.",
    stack: ["Unreal Engine 5", "Blueprints", "C++", "3D"],
    github: "",
    demo: "",
    image: "/projects/proyecto7.jpg",
  },

  {
    id: 8,
    name: "Juego de Mundo Abierto",
    cat: "otros",
    catLabel: "Videojuegos",
    status: "wip",
    desc:
      "Proyecto académico de videojuego de mundo abierto desarrollado utilizando Unreal Engine 5 y herramientas de modelado 3D.",
    stack: ["Unreal Engine 5", "Blueprints", "C++", "3D"],
    github: "",
    demo: "",
    image: "/projects/proyecto8.jpg",
  },

  {
    id: 9,
    name: "Big Data & Dashboard Analítico",
    cat: "data",
    catLabel: "Data / Big Data",
    status: "live",
    desc:
      "Proyecto de análisis y procesamiento de grandes volúmenes de información utilizando herramientas de Big Data y visualización mediante dashboards interactivos.",
    stack: ["Spark", "MongoDB", "Pentaho", "Power BI", "Python", "Pandas"],
    github: "",
    demo: "",
    image: "/projects/proyecto9.jpg",
  },

  {
    id: 10,
    name: "Infraestructura y Cableado Estructurado EMI",
    cat: "redes",
    catLabel: "Redes",
    status: "live",
    desc:
      "Proyecto académico de diseño y simulación de infraestructura de red y cableado estructurado para la Escuela Militar de Ingeniería utilizando herramientas de simulación de redes.",
    stack: ["GNS3", "Packet Tracer", "Cisco", "TCP/IP", "VLAN", "OSPF"],
    github: "",
    demo: "",
    image: "/projects/proyecto10.jpg",
  },
];


// ============================================================
// TECNOLOGÍAS
// ============================================================

export const languages = [
  { name: "Python", icon: "devicon-python-plain" },
  { name: "PHP", icon: "devicon-php-plain" },
  { name: "JavaScript", icon: "devicon-javascript-plain" },
  { name: "Java", icon: "devicon-java-plain" },
  { name: "C#", icon: "devicon-csharp-plain" },
  { name: "C++", icon: "devicon-cplusplus-plain" },
  { name: "HTML5", icon: "devicon-html5-plain" },
  { name: "CSS3", icon: "devicon-css3-plain" },
  { name: "SQL", icon: "devicon-azuresqldatabase-plain" },
];

export const databases = [
  { name: "PostgreSQL", icon: "devicon-postgresql-plain" },
  { name: "MySQL", icon: "devicon-mysql-plain" },
  { name: "SQL Server", icon: "devicon-microsoftsqlserver-plain" },
  { name: "MongoDB", icon: "devicon-mongodb-plain" },
  { name: "Firebase", icon: "devicon-firebase-plain" },
  { name: "PostGIS", icon: "devicon-postgresql-plain" },
];

export const tools = [
  { name: "Git", icon: "devicon-git-plain" },
  { name: "GitHub", icon: "devicon-github-original" },
  { name: "Docker", icon: "devicon-docker-plain" },
  { name: "VS Code", icon: "devicon-vscode-plain" },
  { name: "Visual Studio", icon: "devicon-visualstudio-plain" },
  { name: "Linux", icon: "devicon-linux-plain" },
  { name: "Windows Server", icon: "devicon-windows8-original" },
  { name: "Postman", icon: "devicon-postman-plain" },
  { name: "Google Cloud", icon: "devicon-googlecloud-plain" },
  { name: "Node-RED", icon: "" },
  { name: "Power BI", icon: "" },
  { name: "Pentaho", icon: "" },
  { name: "GNS3", icon: "" },
  { name: "Packet Tracer", icon: "" },
];


// ============================================================
// SKILL LEVELS
// ============================================================

export const skillLevels = [
  { name: "Python", level: "Avanzado", pct: 90 },
  { name: "Desarrollo Backend", level: "Avanzado", pct: 88 },
  { name: "Bases de datos", level: "Avanzado", pct: 88 },
  { name: "Desarrollo Web", level: "Avanzado", pct: 85 },
  { name: "Visión por Computadora", level: "Avanzado", pct: 85 },
  { name: "APIs REST", level: "Intermedio", pct: 75 },
  { name: "Inteligencia Artificial / ML", level: "Intermedio", pct: 70 },
  { name: "Análisis de Datos", level: "Intermedio", pct: 70 },
  { name: "Redes y Telecomunicaciones", level: "Intermedio", pct: 70 },
  { name: "IoT / Automatización", level: "Intermedio", pct: 65 },
  { name: "Frontend", level: "Intermedio", pct: 65 },
  { name: "DevOps / Docker", level: "Básico", pct: 40 },
];


// ============================================================
// SOFT SKILLS
// ============================================================

export const softSkills = [
  { name: "Trabajo en equipo", icon: "users" },
  { name: "Organización", icon: "clipboard-list" },
  { name: "Aprendizaje continuo", icon: "graduation-cap" },
  { name: "Resolución de problemas", icon: "puzzle" },
  { name: "Pensamiento analítico", icon: "brain" },
  { name: "Adaptabilidad", icon: "refresh-cw" },
  { name: "Comunicación", icon: "message-square" },
  { name: "Liderazgo", icon: "users-round" },
  { name: "Pensamiento crítico", icon: "lightbulb" },
  { name: "Trabajo autónomo", icon: "user" },
];


// ============================================================
// FRAMEWORKS
// ============================================================

export const frameworks = [
  { name: "Django REST Framework", icon: "devicon-django-plain" },
  { name: "Django", icon: "devicon-django-plain" },
  { name: "Flask", icon: "devicon-flask-original" },
  { name: "Laravel", icon: "devicon-laravel-original" },
  { name: "React", icon: "devicon-react-original" },
  { name: "Vue.js", icon: "devicon-vuejs-plain" },
  { name: "Node.js", icon: "devicon-nodejs-plain" },
  { name: "Express.js", icon: "devicon-express-original" },
  { name: ".NET / ASP.NET", icon: "devicon-dotnetcore-plain" },
  { name: "Spring", icon: "devicon-spring-plain" },
  { name: "TensorFlow / Keras", icon: "devicon-tensorflow-original" },
  { name: "OpenCV", icon: "devicon-opencv-plain" },
  { name: "NLTK", icon: "" },
];


// ============================================================
// ABOUT
// ============================================================

export const aboutMe = {
  paragraphs: [
    "Soy Ingeniero de Sistemas y desarrollador de soluciones tecnológicas, con interés en transformar problemas reales en sistemas funcionales, eficientes y escalables.",
    
    "Mi formación y experiencia me han permitido trabajar en diferentes áreas de la tecnología: desarrollo de software, backend, bases de datos, inteligencia artificial, análisis de datos, redes, telecomunicaciones e Internet de las Cosas.",
    
    "Disfruto aprender nuevas tecnologías y enfrentar proyectos diferentes. He desarrollado soluciones académicas, personales y para empresas, incluyendo sistemas de gestión, visión artificial, sistemas geoespaciales, IoT, chatbots y videojuegos.",
  ],

  tags: [
    "Ingeniero de Sistemas",
    "Desarrollador",
    "Problem Solver",
    "IA & Machine Learning",
    "Backend",
    "Data",
    "Redes & Telecomunicaciones",
    "IoT",
  ],

  highlights: [
    { value: "10+", label: "PROYECTOS" },
    { value: "30+", label: "TECNOLOGÍAS" },
    { value: "1", label: "EXPERIENCIA PROFESIONAL" },
  ],
};


// ============================================================
// TIMELINE
// ============================================================

export const timeline = [
  {
    year: "2023",
    title: "Certificación de Inglés B2",
    org: "Escuela Militar de Ingeniería",
    desc:
      "Obtención de certificación de inglés B2 Upper Intermediate de acuerdo con el Marco Común Europeo de Referencia para las Lenguas (CEFR), evaluando reading, writing, listening y speaking.",
    stack: ["English B2", "CEFR"],
  },

  {
    year: "2024",
    title: "Práctica Empresarial — Área NOC",
    org: "COMTECO R.L.",
    desc:
      "Experiencia práctica de 360 horas en el área NOC, realizando monitoreo de servicios, gestión de incidentes, soporte técnico, documentación, análisis de datos y trabajo con infraestructura de redes y telecomunicaciones.",
    stack: [
      "Nagios XI",
      "MRTG",
      "CACTI",
      "NET NUMEN",
      "PLEXVIEW",
      "DWDM",
    ],
  },

  {
    year: "2024",
    title: "Liderazgo como Jefe de Pasantes",
    org: "COMTECO R.L.",
    desc:
      "Coordinación de un equipo de 4 pasantes, incluyendo distribución de tareas, supervisión de turnos, capacitación y coordinación con responsables del área NOC y soporte técnico.",
    stack: ["Liderazgo", "Organización", "Soporte técnico"],
  },

  {
    year: "2025",
    title: "Desarrollo de Sistema Empresarial",
    org: "Odontocenter — Freelance",
    desc:
      "Desarrollo y puesta en funcionamiento de un sistema web para la gestión de una clínica odontológica, incluyendo citas, clientes, tratamientos, presupuestos, pagos, caja e informes.",
    stack: ["PHP", "MySQL", "JavaScript", "HTML", "CSS"],
  },

  {
    year: "2026",
    title: "Global Game Jam 2026",
    org: "Escuela Militar de Ingeniería",
    desc:
      "Participación en un equipo de cuatro personas durante 48 horas para desarrollar un videojuego de terror y aventura. Responsable de la programación de la IA de NPCs y enemigos utilizando Unreal Engine 5.",
    stack: ["Unreal Engine 5", "Blueprints", "C++", "AI"],
  },

  {
    year: "2026",
    title: "Ingeniero de Sistemas",
    org: "Escuela Militar de Ingeniería",
    desc:
      "Finalización de la carrera de Ingeniería de Sistemas, consolidando conocimientos en desarrollo de software, bases de datos, inteligencia artificial, redes, telecomunicaciones, IoT y análisis de datos.",
    stack: [
      "Python",
      "Django",
      "Flask",
      "PostgreSQL",
      "IA",
      "Redes",
      "IoT",
    ],
  },
];


// ============================================================
// TERMINAL CODE LINES
// ============================================================

export const codeLines = [
  { k: "const", n: " ingeniero", p: " = {" },

  {
    n: "  nombre",
    p: ": '",
    s: "Santiago Nicolas Flores Barrientos",
    p2: "',",
  },

  {
    n: "  rol",
    p: ": '",
    s: "Ingeniero de Sistemas",
    p2: "',",
  },

  {
    n: "  stack",
    p: ": [",
    s:
      "'Python', 'PHP', 'JavaScript', 'Java', 'C#', 'C++', 'SQL', 'Django', 'Flask', 'React', 'IA', 'Data', 'IoT', 'Redes'",
    p2: "],",
  },

  {
    n: "  especialidades",
    p: ": [",
    s:
      "'Backend', 'Bases de Datos','Redes de Internet', 'Inteligencia Artificial', 'Visión por Computadora', 'Telecomunicaciones'",
    p2: "],",
  },

  {
    n: "  enfoque",
    p: ": '",
    s: "crear soluciones tecnológicas para problemas reales",
    p2: "',"
  },

  {
    n: "  ubicacion",
    p: ": '",
    s: "Cochabamba, Bolivia",
    p2: "',",
  },

  {
    n: "  disponible",
    p: ": ",
    s: "true",
    p2: ",",
  },

  { p: "};" },

  { c: "// listo para el próximo reto" },
];


// ============================================================
// NAVIGATION
// ============================================================

export const navLinks = [
  { label: "inicio", href: "#inicio", section: "inicio" },
  { label: "proyectos", href: "#proyectos", section: "proyectos" },
  { label: "tecnologías", href: "#tecnologias", section: "tecnologias" },
  { label: "frameworks", href: "#frameworks", section: "frameworks" },
  { label: "sobre mí", href: "#sobre-mi", section: "sobre-mi" },
  { label: "experiencia", href: "#trayectoria", section: "trayectoria" },
];