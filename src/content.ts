const asset = (file: string) => `${import.meta.env.BASE_URL}${file}`;

// Point to a file in public/ (e.g. asset('cv.pdf')) to enable the CV button.
export const cvUrl: string | null = null;

export const destinations = ["Trino", "PujaLive", "Troncal Pathfinder"] as const;

export const links = [
  "https://painterb33.github.io/Trino/",
  "https://github.com/PainterB33/Trino",
  "https://github.com/PainterB33/Trino/releases",
];

export const tools = [
  "Kotlin",
  "Jetpack Compose",
  "Room",
  "Hilt",
  "Firebase",
  "ONNX Runtime",
  "Python",
  "PyTorch",
  "Hugging Face",
  "GitHub Actions",
];

export const projectIds = ["trino", "pujalive", "troncal-pathfinder"];
// Screenshot paths, in the same order as destinations. Missing files fall back to the placeholder.
export const projectImages = [
  asset("projects/trino.webp"),
  asset("projects/pujalive.webp"),
  asset("projects/troncal-pathfinder.webp"),
];
export const projectTools = [
  [
    "Angular",
    "TypeScript",
    "Node.js",
    "Fastify",
    "PostgreSQL",
    "Drizzle",
    "SSE",
    "Stripe",
    "Docker",
    "Render",
    "Neon",
  ],
  ["Java 21", "Spring Boot", "PostgreSQL", "React", "TypeScript", "Leaflet", "Docker"],
];
export const projectLinks = [
  ["https://pujalive.onrender.com", "https://github.com/PainterB33/PujaLive"],
  ["https://troncal-pathfinder.onrender.com", "https://github.com/PainterB33/Troncal_Pathfinder"],
];
export const contacts = [
  ["thomas.33.ar@gmail.com", "mailto:thomas.33.ar@gmail.com"],
  ["GitHub", "https://github.com/PainterB33"],
  ["LinkedIn", "https://www.linkedin.com/in/thomas-ar%C3%A9valo-428347227/"],
];

export const content = {
  es: {
    atlas: "Atlas personal",
    name: "Thomas Arévalo",
    home: "Portada",
    expeditions: "Expediciones",
    pageDescription:
      "Portafolio de Thomas Arévalo · Desarrollador Full Stack y de Machine Learning. Bogotá, Colombia. Abierto a reubicación.",
    role: "Desarrollador Full Stack y de Machine Learning",
    intro:
      "Diseño, entreno y despliego soluciones web, móviles y de aprendizaje automático, desde la idea hasta producción.",
    location: "Bogotá, Colombia.",
    relocation: "Con disponibilidad para reubicarme sin inconvenientes.",
    projects: "Ver proyectos",
    cv: "Descargar CV",
    soon: "Próximamente",
    map: "Carta de expediciones",
    personalProjects: "Proyectos personales",
    route: "Ruta de proyectos",
    north: "N",
    west: "O",
    sections: {
      about: "Sobre mí",
      journeys: "Otras travesías",
      skills: "Habilidades",
      log: "Bitácora",
      contact: "Contacto",
    },
    about: [
      "Soy un explorador de lo nuevo. Cuando aparece una tecnología, quiero entender cómo funciona por dentro y ponerla a prueba en un problema real.",
      "Con esa curiosidad recorro la etapa final de Ingeniería de Sistemas en la Pontificia Universidad Javeriana. Mi norte está en la inteligencia artificial, desarrollando modelos de aprendizaje automático y aprendizaje profundo, y cuidando todo lo que los vuelve confiables. Eso incluye integrar y depurar datos de distintas fuentes, construir pipelines reproducibles, entrenar con transfer learning, calibrar y evaluar con métricas rigurosas, y llevar el modelo hasta el producto que la persona usa.",
      "Ese enfoque lo sostengo con un perfil full stack para ecosistemas web y móviles. Más allá de programar, me atrae la arquitectura de software, donde decido cómo se organiza un sistema, cómo crece, cómo responde ante los fallos y qué se sacrifica en cada decisión. Disfruto especialmente los retos de concurrencia, optimización y diseño de algoritmos, donde la primera solución rara vez es la mejor.",
      "También sé construir con otros. He dirigido grupos de trabajo y gestionado proyectos académicos, y puedo aportar en la mayoría de las etapas de un producto, desde el levantamiento de requisitos hasta el despliegue, pasando por diseño, desarrollo y aseguramiento de calidad.",
      "Cuando cierro el editor, dibujo, leo y sigo explorando herramientas tecnológicas. Los videojuegos son mi otro territorio favorito, y es una industria en la que me entusiasma participar.",
    ],
    extraProjects: [
      [
        "Subastas en vivo donde cada segundo cuenta",
        "Plataforma web para publicar lotes, pujar en tiempo real y pagar al ganar, con dinero de prueba.",
        "Garantizar un único ganador cuando muchas personas pujan al mismo tiempo.",
        [
          ["100 rondas", "de 50 pujas simultáneas sin un solo ganador doble"],
          ["≈ 284 ms", "de actualización (p95) en la nube con 50 clientes"],
        ],
      ],
      [
        "Ver cómo piensa un algoritmo sobre el mapa de TransMilenio",
        "Planificador de rutas sobre la red troncal de Bogotá que compara BFS, Dijkstra y A* y recalcula cuando se cierra una estación.",
        "Convertir datos abiertos en un grafo confiable y lograr una heurística que explora menos sin perder la ruta óptima.",
        [
          [
            "≈ 13 %",
            "menos estaciones exploradas por A* frente a Dijkstra en 100 pares aleatorios",
          ],
        ],
      ],
    ] as const,
    visitSite: "Visitar sitio desplegado",
    demoNotice: "Alojado en un plan gratuito, la primera carga puede tardar cerca de un minuto.",
    testMode: "modo prueba",
    journeysIntro:
      "Más proyectos universitarios que me han llevado de las redes y el hardware a la inteligencia artificial.",
    journeys: [
      [
        "SERVI-RED",
        "Ecosistema de dos portales web y una app móvil para que comunidades rurales reporten fallas en servicios públicos, incluso de forma anónima, y el proveedor las gestione con mapas y tableros dinámicos.",
        "Angular, Kotlin, Supabase, PostgreSQL, Apache Superset",
      ],
      [
        "Biblioteca distribuida",
        "Sistema tolerante a fallos para préstamos y devoluciones, con balanceo de carga, actores, dos bases de datos y un servidor de respaldo que toma el control si el principal cae.",
        "Python",
      ],
      [
        "Guardián de museo",
        "Sistema de alarma conectado que comunica sensores por mensajería ligera y registra los eventos.",
        "IoT, MQTT, Java, Protoboard, NodeMCU ESP8266 V2, Cables Jumper, Sensor HC-SR501, Sensor HC-SR04, Buzzer",
      ],
      [
        "Red corporativa simulada",
        "Diseño y configuración de redes interconectadas, con segmentación por VLAN, enrutamiento IPv4 e IPv6 y servicios DHCP, DNS, FTP y HTTP.",
        "GNS3",
      ],
      [
        "WayMark",
        "App de turismo que integra rutas, geolocalización, cámara, almacenamiento y sensores del dispositivo.",
        "Kotlin, Firebase",
      ],
      [
        "Red social de barberías",
        "Plataforma que conecta clientes con barberías y sus productos, con pagos integrados.",
        "Flutter, Firebase, Stripe",
      ],
      [
        "Gestor de procesos",
        "Plataforma web para gestionar procesos de negocio, inspirada en las suites BPM.",
        "Angular, Spring Boot, PostgreSQL, Kubernetes, Despliegue, GitHub Actions, SonarQube, JMeter, JUnit, Selenium",
      ],
      [
        "Citas psicológicas",
        "Aplicación para que estudiantes de varias universidades agenden y gestionen su atención psicológica.",
        "Firebase, React",
      ],
      [
        "Juego de detección temprana",
        "Videojuego que apoya la identificación temprana de señales de TDAH en niños, como complemento y no como diagnóstico.",
        "GDevelop 5",
      ],
      [
        "Reconstrucción 3D de un cerebro",
        "Reconstrucción tridimensional a partir de múltiples imágenes 2D, apoyada en estructuras de datos.",
        "C++",
      ],
      [
        "Shikaku",
        "Juego de lógica en la web con cuentas, puntajes y un solucionador automático por backtracking.",
        "Python, React, TypeScript",
      ],
      [
        "Laboratorios de inteligencia artificial",
        "Resolución de laberintos, razonamiento con lógica proposicional, predicción de ingresos con un perceptrón multicapa y n-reinas con metaheurísticas.",
        "Python, Google Colab, PyTorch y otras herramientas de IA",
      ],
      [
        "Modelado de procesos",
        "Ciclo completo de un proceso de negocio en la suite de Bizagi.",
        "Bizagi",
      ],
      [
        "Banca en consola",
        "Operaciones bancarias esenciales en una aplicación de línea de comandos.",
        "Java",
      ],
      [
        "Bajo nivel",
        "Programa de suma escrito en ensamblador para entender la máquina desde adentro.",
        "Assembly",
      ],
    ],
    toolbox: "Mi caja de herramientas",
    toolboxIntro: "Tecnologías con las que he construido y a las que me adapto con rapidez.",
    work: "Cómo trabajo",
    skills: [
      ["Lenguajes", "Python, Java, C++, Kotlin, TypeScript, JavaScript, Dart, SQL, R, Assembly"],
      ["Web y móvil", "React, Angular, Flutter, Jetpack Compose, HTML, CSS, Vite, Leaflet"],
      [
        "Backend y APIs",
        "Spring Boot, Node.js, Fastify, Express, FastAPI, Django, REST, SSE, MQTT, JWT",
      ],
      ["Bases de datos", "PostgreSQL, MySQL, MongoDB, Supabase, Firebase, Neon"],
      [
        "Inteligencia artificial y datos",
        "aprendizaje automático, redes neuronales, transfer learning, PyTorch, ONNX, Hugging Face, Google Colab, preparación e integración de datasets, búsqueda y heurísticas, satisfacción de restricciones",
      ],
      [
        "Nube y DevOps",
        "AWS, GCP, Render, Docker, Docker Compose, Kubernetes, GitHub Actions, Prometheus, Grafana, Git, Linux",
      ],
      [
        "Calidad y arquitectura",
        "arquitectura hexagonal y por capas, SOLID, patrones de diseño, pruebas con JUnit, Vitest, Playwright y Testcontainers",
      ],
      ["Visualización y análisis", "Power BI, Tableau, Flourish, Apache Superset"],
      [
        "Productividad y documentación",
        "Microsoft 365 (Word, Excel, PowerPoint, Outlook, Teams), Google Workspace (Docs, Sheets, Slides, Drive, Forms), LaTeX y Overleaf, Bizagi",
      ],
      [
        "Gestión",
        "levantamiento de requisitos, especificación (SRS), planificación y gestión de proyectos",
      ],
    ],
    human: [
      [
        "Comunicación efectiva",
        "explico decisiones técnicas con claridad, a perfiles técnicos y no técnicos.",
      ],
      ["Trabajo en equipo", "colaboro, escucho y cumplo lo que acuerdo."],
      ["Liderazgo", "he dirigido grupos de trabajo y coordinado entregas."],
      ["Resolución de problemas", "divido lo complejo en partes que se pueden atacar y comprobar."],
      [
        "Pensamiento crítico y analítico",
        "decido con evidencia y cuestiono mis propios supuestos.",
      ],
      ["Adaptabilidad", "me muevo con soltura entre lenguajes, plataformas y contextos nuevos."],
      ["Aprendizaje autónomo y continuo", "investigo y pruebo por iniciativa propia."],
      ["Gestión del tiempo", "priorizo, planifico y entrego dentro de los plazos."],
      ["Creatividad", "busco soluciones con identidad, también desde el dibujo y el diseño."],
      [
        "Atención al detalle y orientación a resultados",
        "me importa que funcione y que se pueda demostrar.",
      ],
      [
        "Desarrollo asistido por IA",
        "uso agentes de programación como apoyo, con criterio y revisión.",
      ],
    ],
    log: [
      [
        "Ingeniería de Sistemas",
        "Pontificia Universidad Javeriana. Octavo semestre, con grado previsto a inicios de 2028.",
      ],
      [
        "Semillero universitario",
        "Participé en un semillero de la universidad enfocado en la construcción de robots para competencias.",
      ],
      [
        "Tesis",
        "Reconocimiento de Lengua de Señas Colombiana. En etapa inicial de investigación y documentación.",
      ],
      ["Idiomas", "Español (nativo), inglés (B2)."],
    ],
    contactTitle: "Hablemos de la próxima expedición",
    contactIntro: "Estoy abierto a oportunidades donde pueda aportar, aprender y construir.",
    language: "Idioma",
    light: "Activar tema claro",
    dark: "Activar tema oscuro",
    skip: "Saltar al contenido",
    trino: {
      headline: "Escucha un canto y descubre qué ave es",
      description:
        "App Android que identifica aves por su canto directamente en el teléfono, sin conexión, y convierte cada hallazgo en una ficha de un álbum de 61 especies.",
      challenge: "Lo más retador",
      challengeText:
        "Entrené y comparé tres modelos; el elegido (EfficientNet-B0 con transfer learning) se ejecuta en el dispositivo y el audio nunca sale de él.",
      metrics: [
        ["84,7 %", "de acierto en grabaciones limpias"],
        ["59,8 %", "entre las tres primeras opciones en paisajes sonoros reales"],
        ["305 ms", "de inferencia (p95)"],
      ],
      stack: "Herramientas",
      code: "Código",
      download: "Descargar APK",
      image: "Espacio para la captura",
    },
  },
  en: {
    atlas: "Personal atlas",
    name: "Thomas Arévalo",
    home: "Cover",
    expeditions: "Expeditions",
    pageDescription:
      "Portfolio of Thomas Arévalo · Full Stack and Machine Learning Developer. Bogotá, Colombia. Open to relocation.",
    role: "Full Stack and Machine Learning Developer",
    intro:
      "I design, train, and deploy web, mobile, and machine learning solutions, from idea to production.",
    location: "Bogotá, Colombia.",
    relocation: "Open to relocation.",
    projects: "View projects",
    cv: "Download CV",
    soon: "Coming soon",
    map: "Expedition chart",
    personalProjects: "Personal projects",
    route: "Project route",
    north: "N",
    west: "W",
    sections: {
      about: "About me",
      journeys: "Other journeys",
      skills: "Skills",
      log: "Logbook",
      contact: "Contact",
    },
    about: [
      "I explore what’s new. When a technology appears, I want to understand how it works and put it to the test on a real problem.",
      "That curiosity guides me through the final stretch of Systems Engineering at Pontificia Universidad Javeriana. My focus is artificial intelligence, developing machine learning and deep learning models and making them dependable. That includes integrating and cleaning data from multiple sources, building reproducible pipelines, training with transfer learning, calibrating and evaluating with rigorous metrics, and bringing the model into the product people use.",
      "I pair that focus with full-stack work across web and mobile. Beyond programming, I’m drawn to software architecture, where I decide how a system is organized, how it scales and responds to failure, and what trade-offs each decision entails. I particularly enjoy concurrency, optimization, and algorithm design, where the first solution is rarely the best.",
      "I also know how to build with others. I’ve led teams and managed academic projects, and I can contribute across most product stages, from requirements gathering and design through development, quality assurance, and deployment.",
      "When I close my editor, I draw, read, and keep exploring technology. Video games are my other favorite territory, and I’d be excited to work in that industry.",
    ],
    extraProjects: [
      [
        "Live auctions where every second counts",
        "A web platform for listing lots, bidding in real time, and paying for winning bids with test funds.",
        "Guaranteeing a single winner when many people bid at the same time.",
        [
          ["100 rounds", "of 50 simultaneous bids without a duplicate winner"],
          ["≈ 284 ms", "cloud update time (p95) with 50 clients"],
        ],
      ],
      [
        "See how an algorithm thinks across the TransMilenio map",
        "A route planner for Bogotá’s trunk network that compares BFS, Dijkstra, and A* and recalculates when a station closes.",
        "Turning open data into a dependable graph and designing a heuristic that explores less without losing the optimal route.",
        [["≈ 13%", "fewer stations explored by A* than Dijkstra across 100 random pairs"]],
      ],
    ] as const,
    visitSite: "Visit deployed site",
    demoNotice: "Hosted on a free plan, the first load may take about a minute.",
    testMode: "test mode",
    journeysIntro:
      "More university projects that have taken me from networking and hardware to artificial intelligence.",
    journeys: [
      [
        "SERVI-RED",
        "Two web portals and a mobile app let rural communities report utility outages, including anonymously, and providers manage them through maps and dynamic dashboards.",
        "Angular, Kotlin, Supabase, PostgreSQL, Apache Superset",
      ],
      [
        "Distributed library",
        "Fault-tolerant checkout and return system with load balancing, actors, two databases, and a backup server that takes over if the primary fails.",
        "Python",
      ],
      [
        "Museum guard",
        "A connected alarm system that communicates with sensors through lightweight messaging and logs events.",
        "IoT, MQTT, Java, Protoboard, NodeMCU ESP8266 V2, Jumper Wires, HC-SR501 Sensor, HC-SR04 Sensor, Buzzer",
      ],
      [
        "Simulated corporate network",
        "Design and configuration of interconnected networks with VLAN segmentation, IPv4 and IPv6 routing, and DHCP, DNS, FTP, and HTTP services.",
        "GNS3",
      ],
      [
        "WayMark",
        "A tourism app combining routes, geolocation, camera, storage, and device sensors.",
        "Kotlin, Firebase",
      ],
      [
        "Barbershop social network",
        "A platform connecting customers with barbershops and their products, with integrated payments.",
        "Flutter, Firebase, Stripe",
      ],
      [
        "Process manager",
        "A web platform for managing business processes, inspired by BPM suites.",
        "Angular, Spring Boot, PostgreSQL, Kubernetes, Deployment, GitHub Actions, SonarQube, JMeter, JUnit, Selenium",
      ],
      [
        "Counseling appointments",
        "An app for students from multiple universities to schedule and manage counseling appointments.",
        "Firebase, React",
      ],
      [
        "Early detection game",
        "A video game supporting early identification of ADHD signs in children as a complement, not a diagnosis.",
        "GDevelop 5",
      ],
      [
        "3D brain reconstruction",
        "A three-dimensional reconstruction from multiple 2D images, supported by data structures.",
        "C++",
      ],
      [
        "Shikaku",
        "A web logic game with accounts, scores, and an automatic backtracking solver.",
        "Python, React, TypeScript",
      ],
      [
        "AI labs",
        "Maze solving, propositional reasoning, income prediction with a multilayer perceptron, and n-queens with metaheuristics.",
        "Python, Google Colab, PyTorch, and other AI tools",
      ],
      [
        "Process modeling",
        "The complete life cycle of a business process in the Bizagi suite.",
        "Bizagi",
      ],
      ["Console banking", "Core banking operations in a command-line application.", "Java"],
      [
        "Low-level programming",
        "An addition program written in assembly to understand the machine from within.",
        "Assembly",
      ],
    ],
    toolbox: "My toolbox",
    toolboxIntro: "Technologies I’ve built with and can adapt to quickly.",
    work: "How I work",
    skills: [
      ["Languages", "Python, Java, C++, Kotlin, TypeScript, JavaScript, Dart, SQL, R, Assembly"],
      ["Web and mobile", "React, Angular, Flutter, Jetpack Compose, HTML, CSS, Vite, Leaflet"],
      [
        "Backend and APIs",
        "Spring Boot, Node.js, Fastify, Express, FastAPI, Django, REST, SSE, MQTT, JWT",
      ],
      ["Databases", "PostgreSQL, MySQL, MongoDB, Supabase, Firebase, Neon"],
      [
        "Artificial intelligence and data",
        "machine learning, neural networks, transfer learning, PyTorch, ONNX, Hugging Face, Google Colab, dataset preparation and integration, search and heuristics, constraint satisfaction",
      ],
      [
        "Cloud and DevOps",
        "AWS, GCP, Render, Docker, Docker Compose, Kubernetes, GitHub Actions, Prometheus, Grafana, Git, Linux",
      ],
      [
        "Quality and architecture",
        "hexagonal and layered architecture, SOLID, design patterns, testing with JUnit, Vitest, Playwright, and Testcontainers",
      ],
      ["Visualization and analytics", "Power BI, Tableau, Flourish, Apache Superset"],
      [
        "Productivity and documentation",
        "Microsoft 365 (Word, Excel, PowerPoint, Outlook, Teams), Google Workspace (Docs, Sheets, Slides, Drive, Forms), LaTeX and Overleaf, Bizagi",
      ],
      [
        "Management",
        "requirements gathering, specification (SRS), planning, and project management",
      ],
    ],
    human: [
      [
        "Effective communication",
        "I explain technical decisions clearly to technical and nontechnical audiences.",
      ],
      ["Teamwork", "I collaborate, listen, and follow through on commitments."],
      ["Leadership", "I’ve led teams and coordinated deliveries."],
      ["Problem solving", "I break complex problems into parts that can be tackled and verified."],
      [
        "Critical and analytical thinking",
        "I make evidence-based decisions and question my assumptions.",
      ],
      ["Adaptability", "I move comfortably between new languages, platforms, and contexts."],
      ["Self-directed and continuous learning", "I research and experiment on my own initiative."],
      ["Time management", "I prioritize, plan, and deliver on time."],
      ["Creativity", "I look for solutions with character, drawing on illustration and design."],
      ["Attention to detail and results", "I care that it works and that I can show it."],
      ["AI-assisted development", "I use coding agents as support, with judgment and review."],
    ],
    log: [
      [
        "Systems Engineering",
        "Pontificia Universidad Javeriana. Eighth semester, with graduation expected in early 2028.",
      ],
      [
        "University research group",
        "I participated in a university research group focused on building robots for competitions.",
      ],
      [
        "Thesis",
        "Colombian Sign Language recognition. In the early research and documentation stages.",
      ],
      ["Languages", "Spanish (native), English (B2)."],
    ],
    contactTitle: "Let’s talk about the next expedition",
    contactIntro: "I’m open to opportunities where I can contribute, learn, and build.",
    language: "Language",
    light: "Switch to light theme",
    dark: "Switch to dark theme",
    skip: "Skip to content",
    trino: {
      headline: "Hear a song and discover which bird it is",
      description:
        "An Android app that identifies birds by their song directly on the phone, offline, and turns each discovery into an entry in a 61-species album.",
      challenge: "The biggest challenge",
      challengeText:
        "I trained and compared three models. The selected one (EfficientNet-B0 with transfer learning) runs on the device, so the audio never leaves it.",
      metrics: [
        ["84.7%", "accuracy on clean recordings"],
        ["59.8%", "top-three accuracy in real soundscapes"],
        ["305 ms", "inference time (p95)"],
      ],
      stack: "Tools",
      code: "Code",
      download: "Download APK",
      image: "Space for a screenshot",
    },
  },
};

export type Language = keyof typeof content;
export type Copy = (typeof content)[Language];
