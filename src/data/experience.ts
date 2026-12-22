export type ExperienceEntry = {
  org: string;
  role: string;
  summary: string;
  when: string;
};

/** Trayectoria resumida del CV 2026 (ES). El detalle de cada puesto está en el CV. */
export const experience: ExperienceEntry[] = [
  {
    org: 'Nuluvo Lab',
    role: 'Cofundador, desarrollo full-stack e IA',
    summary:
      'Plataformas a la medida, el SaaS Prizmma y un agente de IA que automatiza nuestra prospección.',
    when: '2023 a hoy',
  },
  {
    org: 'Xidden',
    role: 'Desarrollador junior',
    summary: 'ERP con Angular 17 y microservicios en Node.js, RabbitMQ y MongoDB sobre AWS.',
    when: '2025 a 2026, Querétaro',
  },
  {
    org: 'NCS',
    role: 'Certificador de QA senior',
    summary: 'Certificación de banca en línea con Base24 EPS y mejoras de QA con Python.',
    when: '2023 a 2026, Ciudad de México',
  },
  {
    org: 'IDS para BBVA',
    role: 'Desarrollador COBOL',
    summary: 'Programas en mainframe para prevención de lavado de dinero.',
    when: '2022 a 2023, Ciudad de México',
  },
  {
    org: 'Freelance',
    role: 'Desarrollador full-stack',
    summary: 'Apps web de punta a punta, del diseño al despliegue en AWS, Vercel y VPS.',
    when: '2021 a hoy, remoto',
  },
];

/** Tecnologías, formación e idiomas. */
export const facts = [
  { label: 'Frontend', value: 'TypeScript, Angular, Next.js, Astro, Tailwind' },
  { label: 'Backend', value: 'NestJS, Node.js, Python con FastAPI, Laravel' },
  { label: 'Móvil', value: 'Flutter, React Native con Expo' },
  { label: 'Datos', value: 'PostgreSQL, MongoDB' },
  { label: 'Nube', value: 'AWS, Cloudflare, Vercel, Docker' },
  { label: 'IA', value: 'Anthropic, OpenAI, Cursor, GitHub Copilot' },
  { label: 'Formación', value: 'Ingeniería en Gestión de Tecnologías de Información, UVEG, 2025' },
  { label: 'Certificación', value: 'Trayectoria Profesional en Ciberseguridad, OEA' },
  { label: 'Idiomas', value: 'Español nativo, inglés intermedio (B1)' },
];
