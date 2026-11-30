export type ExperienceEntry = {
  org: string;
  role: string;
  period: string;
  place: string;
  points: string[];
};

/** Experiencia profesional tomada del CV 2026 (ES). */
export const experience: ExperienceEntry[] = [
  {
    org: 'Nuluvo',
    role: 'Cofundador · Desarrollo full-stack, producto y automatización con IA',
    period: '2026 – actualidad',
    place: 'Querétaro (remoto)',
    points: [
      'Cofundé Nuluvo, estudio de software para empresas mexicanas: plataformas a la medida, sitios web, SEO y mantenimiento.',
      'Somos dueños de Prizmma (prizmma.app), plataforma de recursos humanos por módulos: API FastAPI en Cloudflare Workers con datos aislados por empresa, app web Angular y app móvil con Expo.',
      'L&G System: plataforma para una unidad de verificación de comercio exterior, en un equipo de tres personas (NestJS, Drizzle, PostgreSQL, Next.js y AWS).',
      'Sitios para clientes como Solvatec, con cotización por WhatsApp, reclutamiento en línea y SEO local.',
      'Automaticé la prospección comercial con un agente de IA: investigación de leads, correos personalizados y bitácora para no duplicar contactos.',
    ],
  },
  {
    org: 'Freelance',
    role: 'Desarrollador full-stack',
    period: 'Enero 2021 – actualidad',
    place: 'Remoto',
    points: [
      'Diseño y desarrollo de aplicaciones web con Next.js, Astro y NestJS; backends con Spring Boot y PostgreSQL.',
      'Responsable del flujo de despliegue: AWS, Vercel y VPS con Docker.',
      'Portal de operación para NCS: horas por proyecto, capacidad, órdenes de compra y evidencias de prueba generadas en lote desde Excel.',
    ],
  },
  {
    org: 'Xidden Technology',
    role: 'Desarrollador junior',
    period: 'Septiembre 2025 – abril 2026',
    place: 'Querétaro',
    points: [
      'Lideré el desarrollo y mantenimiento de un ERP a medida con Angular 17 y Angular Material.',
      'Backend en microservicios Node.js con RabbitMQ, MongoDB y PM2 en AWS; entornos con Docker.',
    ],
  },
  {
    org: 'Nonstop Consulting & Solutions (NCS)',
    role: 'Certificador de QA senior',
    period: 'Marzo 2023 – marzo 2026',
    place: 'Ciudad de México',
    points: [
      'Certificación de proyectos de banca en línea con Base24 EPS y plataformas batch, alineada a los diseños técnicos.',
      'Lideré la implementación técnica para la certificación PCI Express de la empresa.',
      'Optimicé flujos de QA con herramientas de código abierto y scripts en Python.',
    ],
  },
  {
    org: 'IDS Comercial (cliente: BBVA)',
    role: 'Desarrollador COBOL',
    period: 'Febrero 2022 – marzo 2023',
    place: 'Ciudad de México',
    points: [
      'Desarrollo y análisis de programas COBOL en host mainframe para Prevención de Lavado de Dinero (AML) de BBVA.',
      'Mapeo y cruce de datos institucionales en un entorno bancario de alto riesgo, con estándares estrictos de seguridad.',
    ],
  },
];

export const education = {
  school: 'Universidad Virtual del Estado de Guanajuato (UVEG)',
  degree: 'Ingeniería en Gestión de Tecnologías de Información',
  period: 'Egreso: abril 2025',
};

export const languages = [
  { name: 'Español', level: 'Nativo' },
  { name: 'Inglés', level: 'Intermedio (B1): lectura técnica y comunicación escrita' },
];
