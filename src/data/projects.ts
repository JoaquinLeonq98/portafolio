import type { ImageMetadata } from 'astro';
import logoSulem from '../assets/LogoSulem.png';
import psicSulem1 from '../assets/projects/Psicologia-Sulem1.png';
import psicSulem3 from '../assets/projects/Psicologia-Sulem3.png';
import psicSulem4 from '../assets/projects/Psicologia-Sulem4.png';
import psicSulem5 from '../assets/projects/Psicologia-Sulem5.png';
import psicSulem6 from '../assets/projects/Psicologia-Sulem6.png';
import bc1 from '../assets/projects/bankcore1.png';
import bc2 from '../assets/projects/bankcore2.png';
import bc3 from '../assets/projects/bankcore3.png';
import bc4 from '../assets/projects/bankcore4.png';
import bc5 from '../assets/projects/bankcore5.png';
import bc7 from '../assets/projects/bankcore7.png';
import przApp from '../assets/projects/prizmma/prizmma-app.webp';
import przHero from '../assets/projects/prizmma/prizmma-hero.webp';
import przPersonal from '../assets/projects/prizmma/prizmma-personal.webp';
import przPortal from '../assets/projects/prizmma/prizmma-portal.webp';
import przModulos from '../assets/projects/prizmma/prizmma-modulos.webp';
import solHero from '../assets/projects/solvatec/solvatec-hero.webp';
import solServicios from '../assets/projects/solvatec/solvatec-servicios.webp';
import solGaleria from '../assets/projects/solvatec/solvatec-galeria.webp';
import solProceso from '../assets/projects/solvatec/solvatec-proceso.webp';
import solMovil from '../assets/projects/solvatec/solvatec-movil.webp';
import type { ProjectTech } from './projectTech';

/** Galería: URL remota o pública (`src`) o imagen local optimizable (`image`). */
export type ProjectGalleryItem =
  | { src: string; alt: string }
  | { image: ImageMetadata; alt: string };

/** Filtros de la sección de proyectos (orden de los chips). */
export const projectCategories = {
  saas: 'Producto SaaS',
  plataforma: 'Plataformas a la medida',
  web: 'Sitios web',
  demo: 'Demos técnicas',
} as const;
export type ProjectCategory = keyof typeof projectCategories;

export const projectStatuses = {
  produccion: 'En producción',
  desarrollo: 'En desarrollo',
  entregado: 'Entregado',
  demo: 'Demo técnica',
} as const;
export type ProjectStatus = keyof typeof projectStatuses;

/** Imagen de la tarjeta. `contain` + `background` para logos; `cover` (por defecto) para capturas. */
export type ProjectCover = {
  src: ImageMetadata | string;
  fit?: 'cover' | 'contain';
  /** Color de fondo CSS detrás de un logo (`contain`). */
  background?: string;
};

export type ProjectEntry = {
  slug: string;
  title: string;
  /** Tipo de obra en pocas palabras (tarjeta y ficha). */
  kind: string;
  category: ProjectCategory;
  status: ProjectStatus;
  /** Para quién: cliente, sector o «producto propio». */
  client: string;
  /** Periodo legible, p. ej. «2026 – actualidad». */
  period?: string;
  /** Si falta, la tarjeta muestra el título como composición tipográfica. */
  cover?: ProjectCover;
  /** Una o dos frases: qué es y para quién (tarjeta y meta description). */
  excerpt: string;
  /** El problema del cliente antes del proyecto. */
  challenge: string;
  /** Qué se construyó (párrafos separados por línea en blanco). */
  fullDescription: string;
  /** Qué cambió para el cliente: resultados verificables, sin métricas inventadas. */
  outcomes?: string[];
  /** Acompañamiento: entregas, soporte, mantenimiento, capacitación. */
  support?: string[];
  /** Viñetas técnicas. */
  techSheet: string[];
  /** Enlace al sitio o producto en vivo. */
  href?: string;
  tech: ProjectTech[];
  gallery?: ProjectGalleryItem[];
  /** Aviso en ficha (p. ej. sin capturas por confidencialidad). */
  confidentialityNote?: string;
  /** PDF en `public/` (ruta absoluta desde la raíz). */
  documentationPdfHref?: string;
  /** Funcionalidades próximas; la ficha las muestra aparte del alcance actual. */
  upcoming?: string[];
};

const icon = (slug: string, color: string) => `https://cdn.simpleicons.org/${slug}/${color}`;

export const projects: ProjectEntry[] = [
  {
    slug: 'prizmma',
    title: 'Prizmma',
    kind: 'Plataforma de recursos humanos',
    category: 'saas',
    status: 'desarrollo',
    client: 'Producto propio de Nuluvo',
    period: 'Septiembre 2026 – actualidad',
    cover: { src: przApp },
    href: 'https://prizmma.app/',
    excerpt:
      'Nuestro SaaS de recursos humanos para empresas mexicanas: expediente de cada colaborador, vacaciones, comunicados y un portal en el teléfono. Se contrata por módulos.',
    challenge:
      'En muchas empresas mexicanas el RH vive repartido entre hojas de cálculo, correos, grupos de WhatsApp y carpetas: nadie sabe con certeza cuántos días de vacaciones le quedan a alguien, quién reporta a quién o quién leyó un aviso importante. A eso se suma la reforma a la Ley Federal del Trabajo, que exige llevar un registro electrónico de la jornada a partir de 2027.',
    fullDescription: [
      'Prizmma es la plataforma de recursos humanos que diseñamos, construimos y operamos en Nuluvo. Cada empresa contrata solo los módulos que necesita y suma los demás cuando crece.',
      'El paquete base reúne la ficha de cada colaborador (puesto, área, jefe directo y fecha de ingreso), el directorio y el organigrama, las vacaciones y ausencias con saldo calculado por años de servicio, y los comunicados con acuse de lectura. El alta de personal se hace una por una o importando toda la plantilla desde un CSV, con el renglón exacto de cada error. Cada colaborador consulta su información y hace sus solicitudes desde el teléfono; quien no tiene teléfono usa el kiosco de su centro de trabajo.',
      'El módulo Jornada laboral 2027 está preparado para la reforma: convenio firmado por cada trabajador, checadas desde el teléfono o desde un kiosco con PIN y código QR rotativo, confirmación semanal por el propio trabajador, alertas antes de rebasar los límites y correcciones que el trabajador acepta o rechaza. Todo queda en una bitácora encadenada que no se puede editar y se exporta como expediente verificable.',
    ].join('\n\n'),
    outcomes: [
      'Un expediente por persona: los datos sensibles (CURP, RFC y NSS) solo los ven RH y el propio colaborador.',
      'Vacaciones sin cálculos a mano: el saldo sale de la antigüedad, los días de descanso obligatorio no se descuentan y nadie aprueba su propia solicitud.',
      'Avisos con acuse de lectura, para saber quién leyó un comunicado importante.',
      'Evidencia de jornada que no se puede alterar: las horas, los límites y las alertas se calculan en el servidor, nunca en el navegador.',
    ],
    support: [
      'Producto propio: lo diseñamos, lo desarrollamos, lo desplegamos y lo operamos nosotros.',
      'Despliegue continuo con GitHub Actions a ambientes de desarrollo y producción.',
      'Hoja de ruta por módulos: lo que aún no existe se presenta como «Próximamente», nunca como disponible.',
    ],
    techSheet: [
      'API en Python con FastAPI sobre Cloudflare Workers; contrato OpenAPI generado desde el código',
      'Datos aislados por empresa: un Durable Object con SQLite para cada cliente y D1 para cuentas, sesiones y suscripciones',
      'Aplicación web en Angular con Angular Material y Tailwind; landing prerenderizada',
      'App móvil para colaboradores con Expo, React Native y NativeWind',
      'Módulos y planes por empresa con compuertas en la API (sin módulo contratado no hay acceso)',
      'Bitácora append-only con cadena de hashes y expediente ZIP verificable',
      'Roles con permisos estrictos: RH, gerencia, colaborador y kiosco',
    ],
    upcoming: [
      'Documentos del colaborador: contratos, identificaciones y constancias.',
      'Nómina y CFDI, NOM-035, reclutamiento, desempeño, capacitación con DC-3, planeación de turnos y analítica de personas.',
    ],
    gallery: [
      { image: przApp, alt: 'Directorio de personal con ficha del colaborador y portal móvil (datos de ejemplo)' },
      { image: przHero, alt: 'Landing de Prizmma: gestión del personal desde una sola plataforma' },
      { image: przPersonal, alt: 'Paquete base: ficha del colaborador con datos personales protegidos' },
      { image: przPortal, alt: 'Portal del colaborador en el teléfono: vacaciones, solicitudes y avisos' },
      { image: przModulos, alt: 'Catálogo de módulos: disponibles y próximamente' },
    ],
    tech: [
      { name: 'Angular', remoteIcon: icon('angular', 'DD0031') },
      { name: 'Python', remoteIcon: icon('python', '3776AB') },
      { name: 'FastAPI', remoteIcon: icon('fastapi', '009688') },
      { name: 'Cloudflare', remoteIcon: icon('cloudflare', 'F38020') },
      { name: 'Expo', remoteIcon: icon('expo', 'ffffff') },
      { name: 'React Native', remoteIcon: icon('react', '61DAFB') },
      { name: 'TypeScript', remoteIcon: icon('typescript', '3178C6') },
    ],
  },
  {
    slug: 'portal-ncs',
    title: 'Portal NCS',
    kind: 'Portal interno de operación',
    category: 'plataforma',
    status: 'produccion',
    client: 'Nonstop Consulting & Solutions',
    period: 'Septiembre 2026 – actualidad',
    cover: { src: '/projects/ncs-logo.png', fit: 'contain', background: '#ffffff' },
    href: 'https://portal.ncs.com.mx',
    excerpt:
      'Portal a la medida para una consultora de QA bancario: horas por proyecto, capacidad del equipo, órdenes de compra, reportes y evidencias de prueba generadas en lote.',
    challenge:
      'El equipo controlaba en hojas de cálculo las horas que dedicaba a cada proyecto de cliente: el presupuesto de horas se rebasaba sin aviso, las órdenes de compra se seguían por separado y las evidencias de prueba de QA se armaban a mano en Word, caso por caso.',
    fullDescription: [
      'Construí un portal que concentra la operación del equipo. Los proyectos se dividen en etapas con tope de horas, cada colaborador registra su jornada (con cronómetro) solo en lo que tiene asignado y los líderes ven el avance de su cartera en lista o tablero. Hay extensiones de proyecto con horas adicionales, relevo de colaboradores con transferencia de saldo, proyectos dedicados, incidencias y justificaciones, y días festivos de México en el cálculo de días hábiles.',
      'Las órdenes de compra se ligan a proyectos, se agrupan por responsable y muestran un resumen anual con gráficas de emisiones y pagos. Los reportes se filtran por proyecto, persona y periodo, con los filtros guardados en la URL para compartirlos.',
      'El módulo de evidencias de QA toma la matriz de Excel del equipo, valida sus columnas y genera el documento Word de cada caso a partir de una plantilla, directamente en el navegador, y lo entrega en una sola descarga ZIP. Los datos de trabajo se guardan en el equipo del usuario, con respaldo exportable.',
    ].join('\n\n'),
    outcomes: [
      'Horas por proyecto y etapa en un solo lugar, con aviso al superar el 90 % del presupuesto y tope diario de 8 horas validado en la API.',
      'Evidencias de prueba generadas en lote desde la matriz de Excel, en lugar de armar cada Word a mano.',
      'Órdenes de compra conectadas con los proyectos, con resumen anual y estatus editable.',
      'Vista de capacidad: quién tiene carga, quién está sin plan y qué proyectos están por vencer.',
    ],
    support: [
      'Más de 450 cambios publicados en el frontend desde septiembre de 2026, en entregas pequeñas por pull request.',
      'Mejoras continuas a partir de la retroalimentación del equipo (extensiones, relevo, proyectos dedicados, ajustes de reportes).',
      'Kit de diseño propio en Penpot y adaptación a móvil y tableta con revisión de accesibilidad.',
      'CI/CD con GitHub Actions, imágenes en GHCR y despliegue en VPS con Dokploy.',
    ],
    techSheet: [
      'Frontend Angular con Signals, Angular Material y Tailwind CSS',
      'API NestJS con Prisma sobre PostgreSQL',
      'Roles (administración, líder de proyecto, colaborador) con JWT en cookie',
      'Generación de Word y ZIP en streaming del lado del navegador',
      'Reportes PDF, notificaciones e invitaciones por correo',
      'Pruebas E2E y despliegue continuo con Docker',
    ],
    confidentialityNote:
      'Herramienta interna del cliente: el enlace lleva al acceso privado. Por confidencialidad no publico capturas con datos de proyectos, horas, órdenes de compra ni usuarios.',
    tech: [
      { name: 'Angular', remoteIcon: icon('angular', 'DD0031') },
      { name: 'NestJS', remoteIcon: icon('nestjs', 'E0234E') },
      { name: 'PostgreSQL', remoteIcon: icon('postgresql', '4169E1') },
      { name: 'Prisma', remoteIcon: icon('prisma', 'ffffff') },
      { name: 'Tailwind', remoteIcon: icon('tailwindcss', '06B6D4') },
      { name: 'Docker', remoteIcon: icon('docker', '2496ED') },
      { name: 'GitHub Actions', remoteIcon: icon('githubactions', '2088FF') },
    ],
  },
  {
    slug: 'lg-system',
    title: 'L&G System',
    kind: 'Plataforma de verificación de comercio exterior',
    category: 'plataforma',
    status: 'desarrollo',
    client: 'LyG Normatividad, unidad de verificación acreditada',
    period: 'Julio 2026 – actualidad',
    cover: { src: '/projects/lyg-logo.svg', fit: 'contain', background: '#0b0b0b' },
    excerpt:
      'Plataforma propia para una unidad que verifica el etiquetado de mercancía importada: solicitudes desde el pedimento, inspección, folios regulados y auditoría.',
    challenge:
      'La unidad de verificación operaba sobre un software genérico de terceros que no modelaba su negocio: no existían pedimentos, folios regulados, contratos ni listas de inspección, y la validación de folios ante las fuentes oficiales fallaba y se repetía a mano.',
    fullDescription: [
      'L&G System es la plataforma que independiza a la unidad de ese software, construida por módulos sin romper el flujo que su equipo ya domina. La desarrollamos en Nuluvo con un equipo de tres personas.',
      'Cubre el ciclo de una solicitud: se genera a partir del pedimento aduanal (el sistema lee el PDF y prellena las partidas), se captura el Layout 1 de la Secretaría de Economía en una cuadrícula que acepta copiar y pegar desde Excel con las validaciones oficiales, y se emiten los PDFs. Siguen las listas de inspección, la gestión de clientes y contratos y un tablero de operación.',
      'El foliado regulatorio se garantiza en la base de datos, porque un folio jamás puede repetirse. La validación de folios consulta fuentes gubernamentales con una vía manual siempre disponible, porque esos portales fallan.',
    ].join('\n\n'),
    outcomes: [
      'El modelo de datos refleja el negocio real: pedimentos, renglones del Layout 1, foliado, contratos e inspección.',
      'Captura del Layout 1 en una cuadrícula tipo Excel en lugar de reescribir datos.',
      'Folios que no se pueden duplicar, con cancelaciones explícitas y bitácora de auditoría.',
      'Permisos por rol y portal para que cada cliente vea solo su información.',
    ],
    support: [
      'Sesiones de capacitación con el equipo del cliente documentadas para modelar el proceso tal como se trabaja.',
      'Cada junta se convierte en épicas e issues priorizados; avances visibles por entregas.',
      'Más de 1,600 cambios entre backend y frontend desde julio de 2026, con diagnósticos y auditoría de seguridad internos.',
      'Calidad sostenida con pruebas E2E en Playwright y pruebas de integración con base de datos real.',
    ],
    techSheet: [
      'Backend NestJS con DDD y vertical slices por feature (monolito modular) más un worker para PDFs y tareas',
      'PostgreSQL con Drizzle ORM; esquema rediseñado en torno al dominio',
      'Frontend Next.js con autenticación en AWS Cognito, adaptable a tablet y móvil',
      'Infraestructura en AWS (contenedores, S3 y correo) definida como código',
      'Cuadrícula RevoGrid con pegado nativo desde Excel; exportación con exceljs',
      'Pruebas E2E con Playwright y e2e de backend con Testcontainers',
    ],
    confidentialityNote:
      'Proyecto para cliente bajo confidencialidad: no publico capturas de la aplicación ni datos de operación. Se muestran la identidad del cliente y el alcance técnico.',
    tech: [
      { name: 'NestJS', remoteIcon: icon('nestjs', 'E0234E') },
      { name: 'Next.js', remoteIcon: icon('nextdotjs', 'ffffff') },
      { name: 'PostgreSQL', remoteIcon: icon('postgresql', '4169E1') },
      { name: 'Drizzle', remoteIcon: icon('drizzle', 'C5F74F') },
      { name: 'AWS', icon: 'aws' },
      { name: 'Playwright', remoteIcon: icon('playwright', '2EAD33') },
      { name: 'TypeScript', remoteIcon: icon('typescript', '3178C6') },
    ],
  },
  {
    slug: 'solvatec',
    title: 'Solvatec',
    kind: 'Sitio corporativo B2B',
    category: 'web',
    status: 'produccion',
    client: 'Solvatec, maquila y servicios logísticos',
    period: 'Noviembre 2026',
    cover: { src: solHero },
    href: 'https://solvatec.com.mx/',
    excerpt:
      'Sitio para una empresa de maquila, CEDIS y logística con registro REPSE: cotización por WhatsApp en cada servicio, reclutamiento en línea y SEO local.',
    challenge:
      'La empresa necesitaba un sitio que generara solicitudes de cotización de otras empresas, transmitiera confianza desde el primer vistazo (su registro REPSE y su operación real) y le ayudara a reclutar personal operativo.',
    fullDescription: [
      'Diseñé y desarrollé un sitio de una página con secciones claras: nosotros, registro REPSE, servicios, sectores, proceso de trabajo, galería y contacto. Cada servicio tiene su propio botón para cotizar por WhatsApp con el mensaje ya escrito, y el documento REPSE se abre en un visor con vista previa y descarga.',
      'La página «Trabaja con nosotros» recibe postulaciones: el servidor valida el CV y lo envía por correo. Todas las fotos son de la operación real del cliente, sin imágenes de stock, y el sitio funciona en tema claro y oscuro.',
      'El SEO se trabajó de forma integral: títulos y descripciones por página, datos estructurados del negocio, mapa del sitio, imagen para redes y zona objetivo en Ciudad de México y el Estado de México.',
    ].join('\n\n'),
    outcomes: [
      'Un camino directo a la cotización desde cada servicio y un botón de WhatsApp siempre visible.',
      'Credibilidad inmediata: registro REPSE verificable y fotos reales de la operación.',
      'Reclutamiento en línea con validación del CV antes de enviarlo.',
      'Sitio estático rápido, con analítica sin cookies y cabeceras de seguridad.',
    ],
    support: [
      'Entregas por etapas con revisión del cliente y QA en móvil, tableta y escritorio antes de cada cambio.',
      'Auditoría SEO antes y después, con la lista de datos que faltan del cliente y lo que hay que hacer fuera del código.',
      'Integración continua: comprobación de tipos, lint y build en cada pull request.',
    ],
    techSheet: [
      'Astro con Tailwind CSS v4 y tokens de diseño propios',
      'Cloudflare Workers con assets estáticos y endpoint para el formulario de empleo',
      'Correo transaccional con Resend (CV adjunto)',
      'JSON-LD, sitemap, Open Graph, robots y llms.txt',
      'Pruebas con node --test y CI en GitHub Actions',
    ],
    gallery: [
      { image: solHero, alt: 'Inicio: maquila y servicios logísticos con registro REPSE' },
      { image: solServicios, alt: 'Servicios con botón para cotizar cada uno por WhatsApp' },
      { image: solProceso, alt: 'Proceso de trabajo con el cliente' },
      { image: solGaleria, alt: 'Galería con fotos reales de la operación' },
      { image: solMovil, alt: 'Versión móvil del inicio' },
    ],
    tech: [
      { name: 'Astro', icon: 'astro' },
      { name: 'Tailwind', remoteIcon: icon('tailwindcss', '06B6D4') },
      { name: 'Cloudflare', remoteIcon: icon('cloudflare', 'F38020') },
      { name: 'Resend', remoteIcon: icon('resend', 'ffffff') },
      { name: 'TypeScript', remoteIcon: icon('typescript', '3178C6') },
    ],
  },
  {
    slug: 'sulem-rodriguez-psicoterapeuta',
    title: 'Consultorio psicoterapéutico',
    kind: 'Sitio con agenda en línea',
    category: 'web',
    status: 'produccion',
    client: 'Sulem Rodríguez, psicoterapeuta',
    period: 'Abril – octubre 2026',
    cover: { src: psicSulem6 },
    href: 'https://psicologia-sulem.com/',
    excerpt:
      'Sitio para un consultorio de psicoterapia con agenda propia: los pacientes ven la disponibilidad real y reservan su sesión, presencial o en línea.',
    challenge:
      'La psicoterapeuta necesitaba una presencia profesional que generara confianza y una forma de agendar sin pagar una herramienta de terceros ni coordinar cada cita por mensajes.',
    fullDescription: [
      'Sitio institucional que comunica sus servicios presenciales y en línea para niñez, adolescencia y adultez, con enfoque cognitivo-conductual.',
      'La agenda se desarrolló desde cero con el estilo del sitio: un calendario anual muestra los días con espacio y, al elegir uno, solo sus horarios. La reserva consulta la disponibilidad real en Google Calendar, respeta el horario de la consulta y, si la sesión es en línea, crea el enlace de Google Meet automáticamente.',
      'Incluye formulario de contacto, protección contra spam, aviso de privacidad, preferencias de cookies y SEO local para aparecer en búsquedas de la zona.',
    ].join('\n\n'),
    outcomes: [
      'Reservas sin intercambio de mensajes: el paciente elige horario y la cita llega al calendario de la profesional.',
      'Sin costo mensual de una herramienta de agenda de terceros.',
      'Sesiones en línea con su enlace de Meet generado al reservar.',
    ],
    support: [
      'Identidad visual del consultorio: logo, paleta y tipografía.',
      'Migración del hosting a Cloudflare Workers y ajustes para que la agenda funcione en el nuevo entorno.',
      'Mejoras posteriores al lanzamiento: varias citas con el mismo correo, accesibilidad y pulido de la agenda.',
    ],
    techSheet: [
      'Astro y Tailwind con rutas de servidor para la agenda',
      'Google Calendar API: disponibilidad (free/busy), reserva y Google Meet',
      'Cloudflare Turnstile contra spam en reservas y contacto',
      'Correo transaccional con Resend',
      'Despliegue en Cloudflare Workers con dominio propio',
    ],
    gallery: [
      { image: psicSulem6, alt: 'Inicio: propuesta de psicoterapia integrativa' },
      { image: psicSulem3, alt: 'Agenda: datos de quien asistirá y calendario integrado' },
      { image: psicSulem4, alt: 'Agenda: selección de horario disponible' },
      { image: psicSulem5, alt: 'Servicios: niñez, adolescencia y adultez joven' },
      { image: psicSulem1, alt: 'Contacto: datos del consultorio, formulario y mapa' },
      { image: logoSulem, alt: 'Identidad visual del consultorio' },
    ],
    tech: [
      { name: 'Astro', icon: 'astro' },
      { name: 'Tailwind', remoteIcon: icon('tailwindcss', '06B6D4') },
      { name: 'Google Calendar', remoteIcon: icon('googlecalendar', '4285F4') },
      { name: 'Resend', remoteIcon: icon('resend', 'ffffff') },
      { name: 'Cloudflare', remoteIcon: icon('cloudflare', 'F38020') },
    ],
  },
  {
    slug: 'zyra-mexico',
    title: 'Zyra México',
    kind: 'Plataforma inmobiliaria',
    category: 'plataforma',
    status: 'produccion',
    client: 'Zyra México',
    period: '2025 – 2026',
    cover: { src: '/projects/zyra-landing.png' },
    href: 'https://zyramexico.com/',
    excerpt:
      'Plataforma web y móvil para profesionales inmobiliarios: propiedades, inquilinos, pólizas, comisiones y firma electrónica en un mismo flujo de renta.',
    challenge:
      'Los asesores inmobiliarios gestionaban la renta de una propiedad en herramientas sueltas: investigación del inquilino, contratos, cobro y firmas, sin trazabilidad para propietario, inquilino y asesor.',
    fullDescription: [
      'Zyra centraliza el ciclo de arrendamiento: desde la investigación y los contratos hasta el cobro y la firma electrónica, con procesos claros para cada participante.',
      'El backend se divide en servicios por dominio (propiedades, inquilinos, pólizas, comisiones, directorio y archivos) detrás de un API gateway. Los documentos se firman electrónicamente mediante un proveedor integrado por API, y las notificaciones llegan como push nativas en web, Android e iOS.',
      'Comparte la arquitectura replicable de EVO (Angular, Flutter, Express, MongoDB y RabbitMQ), adaptando la lógica de negocio y la marca.',
    ].join('\n\n'),
    outcomes: [
      'Un solo lugar para la operación de renta, con procesos definidos para propietario, inquilino y asesor.',
      'Firma electrónica de documentos sin salir de la plataforma.',
      'Avisos en tiempo real en web y en la app móvil.',
    ],
    techSheet: [
      'Front web Angular con Mapbox y app móvil Flutter',
      'Microservicios Node.js con Express detrás de un API gateway',
      'MongoDB y RabbitMQ entre servicios; PM2 en operación',
      'Firma electrónica integrada por API',
      'Push nativo: Web Push (VAPID) y Firebase Cloud Messaging',
    ],
    confidentialityNote:
      'Por acuerdos de confidencialidad no publico capturas del núcleo de la aplicación (paneles internos, datos o flujos operativos). Lo que ves es material de la landing pública.',
    gallery: [{ src: '/projects/zyra-landing.png', alt: 'Zyra: landing pública y propuesta de valor' }],
    tech: [
      { name: 'Angular', remoteIcon: icon('angular', 'DD0031') },
      { name: 'Flutter', remoteIcon: icon('flutter', '02569B') },
      { name: 'Express', remoteIcon: icon('express', 'ffffff') },
      { name: 'MongoDB', remoteIcon: icon('mongodb', '47A248') },
      { name: 'RabbitMQ', remoteIcon: icon('rabbitmq', 'FF6600') },
      { name: 'Firebase', remoteIcon: icon('firebase', 'DD2C00') },
      { name: 'Mapbox', remoteIcon: icon('mapbox', 'ffffff') },
    ],
  },
  {
    slug: 'coparmex-evo-queretaro',
    title: 'COPARMEX Querétaro — EVO',
    kind: 'Web y app móvil',
    category: 'plataforma',
    status: 'produccion',
    client: 'COPARMEX Querétaro',
    period: '2025 – 2026',
    cover: { src: '/projects/coparmex-evo-preview.png' },
    href: 'https://evo.coparmexqro.org/',
    excerpt:
      'Ecosistema digital de la federación: web con mapas para asociados y app publicada en Google Play y App Store.',
    challenge:
      'La federación necesitaba un canal digital propio para sus asociados, disponible en la web y en el teléfono, con información georreferenciada.',
    fullDescription: [
      'Participé en el producto web con Angular y en la app con Flutter, incluyendo parte del ciclo hasta su publicación en las tiendas. Estilos y mantenimiento de la interfaz con Sass.',
      'El backend es modular: APIs con Express, MongoDB como almacén, RabbitMQ para la mensajería entre servicios y PM2 para operar los procesos.',
    ].join('\n\n'),
    outcomes: [
      'Web y app móvil publicadas en Google Play y App Store.',
      'Arquitectura replicable que después sirvió de base para Zyra México.',
    ],
    techSheet: [
      'Front web Angular 17+ con Mapbox',
      'App móvil Flutter (Play Store / App Store)',
      'APIs Node.js con Express, MongoDB y RabbitMQ',
      'PM2 para operación de procesos en servidor',
    ],
    gallery: [{ src: '/projects/coparmex-evo-preview.png', alt: 'Identidad visual EVO COPARMEX Querétaro' }],
    tech: [
      { name: 'Angular', remoteIcon: icon('angular', 'DD0031') },
      { name: 'Flutter', remoteIcon: icon('flutter', '02569B') },
      { name: 'Express', remoteIcon: icon('express', 'ffffff') },
      { name: 'MongoDB', remoteIcon: icon('mongodb', '47A248') },
      { name: 'RabbitMQ', remoteIcon: icon('rabbitmq', 'FF6600') },
      { name: 'Mapbox', remoteIcon: icon('mapbox', 'ffffff') },
    ],
  },
  {
    slug: 'bank-core',
    title: 'Bank Core',
    kind: 'Núcleo bancario híbrido NestJS ↔ COBOL',
    category: 'demo',
    status: 'demo',
    client: 'Proyecto de demostración',
    cover: { src: bc1 },
    documentationPdfHref: '/Bank-Core-Project-Documentacion.pdf',
    excerpt:
      'Demo técnica: una API y una SPA actuales orquestando un lote COBOL sobre archivos maestros, como en un core bancario de mainframe.',
    challenge:
      'Muchos bancos conservan su lógica contable en COBOL sobre mainframe y necesitan exponerla a canales modernos sin reescribirla. Esta demo muestra cómo hacerlo de forma segura y trazable.',
    fullDescription: [
      'La API en NestJS y la SPA en React orquestan un programa COBOL que lee y escribe archivos maestros (cuentas, transacciones y reporte) en lugar de tocar la base relacional en cada movimiento.',
      'Incluye transferencias validadas por el lote, historial, exportación CSV, carga por lotes, gráficos y un cierre diario simulado. La autenticación usa cookies seguras y la documentación PDF explica arquitectura, despliegue y alcance.',
      'No es un core productivo: no sustituye cumplimiento regulatorio, alta disponibilidad ni la seguridad de un entorno real, y la documentación lo dice con claridad.',
    ].join('\n\n'),
    techSheet: [
      'COBOL (GnuCOBOL) y JCL de referencia para el lote contable',
      'NestJS: validación HTTP y orquestación del batch; TypeORM sobre SQLite',
      'Better Auth con base de autenticación separada del ledger',
      'React + Vite + Tailwind con Recharts',
      'Docker Compose con toolchain COBOL',
    ],
    gallery: [
      { image: bc1, alt: 'Vista general de la aplicación' },
      { image: bc2, alt: 'Cuentas y saldos' },
      { image: bc3, alt: 'Flujo de transferencia' },
      { image: bc4, alt: 'Historial y trazabilidad' },
      { image: bc5, alt: 'Panel de analítica' },
      { image: bc7, alt: 'Detalle adicional de la interfaz' },
    ],
    tech: [
      { name: 'COBOL', icon: 'cobol' },
      { name: 'JCL', icon: 'jcl' },
      { name: 'NestJS', remoteIcon: icon('nestjs', 'E0234E') },
      { name: 'React', remoteIcon: icon('react', '61DAFB') },
      { name: 'Docker', remoteIcon: icon('docker', '2496ED') },
      { name: 'SQLite', remoteIcon: icon('sqlite', '003B57') },
    ],
  },
  {
    slug: 'cafeteria-wordpress-astro',
    title: 'Cafetería',
    kind: 'Sitio con CMS headless',
    category: 'web',
    status: 'entregado',
    client: 'Cafetería local',
    cover: {
      src: 'https://darkgrey-alpaca-160443.hostingersite.com/wp-content/uploads/2026/02/galeria_01.jpg',
    },
    href: 'https://coffeeshop-wp-joaquinleon.netlify.app/',
    excerpt:
      'Sitio multipágina con contenido y carta editables por el propio negocio, rápido y bien posicionado.',
    challenge:
      'El negocio quería actualizar su carta y sus páginas sin depender de un desarrollador, pero sin sacrificar velocidad ni posicionamiento.',
    fullDescription: [
      'El contenido se edita en WordPress (headless): páginas, categorías y un tipo de contenido para la carta con descripción y precio. El sitio en Astro lo consume por la API REST y genera páginas estáticas rápidas.',
      'Incluye formularios con validación clara para el usuario y correo transaccional para que el negocio reciba consultas sin fricción.',
    ].join('\n\n'),
    outcomes: [
      'Autonomía editorial: el negocio cambia su carta sin tocar código.',
      'Páginas estáticas rápidas y amigables para buscadores.',
    ],
    techSheet: [
      'WordPress como CMS headless y REST API',
      'Astro para páginas estáticas',
      'Formularios con validación y correo transaccional (Brevo)',
      'Despliegue continuo en Netlify',
    ],
    gallery: [
      {
        src: 'https://darkgrey-alpaca-160443.hostingersite.com/wp-content/uploads/2026/02/galeria_01.jpg',
        alt: 'Detalle del sitio de la cafetería',
      },
      {
        src: 'https://darkgrey-alpaca-160443.hostingersite.com/wp-content/uploads/2026/02/galeria_02.jpg',
        alt: 'Otra vista del sitio de la cafetería',
      },
    ],
    tech: [
      { name: 'Astro', icon: 'astro' },
      { name: 'WordPress', icon: 'wordpress' },
      { name: 'REST API', icon: 'rest' },
      { name: 'Brevo', icon: 'brevo' },
      { name: 'Netlify', icon: 'netlify' },
    ],
  },
  {
    slug: 'punto-de-venta',
    title: 'Punto de venta',
    kind: 'Aplicación de caja',
    category: 'plataforma',
    status: 'desarrollo',
    client: 'Comercio minorista',
    excerpt: 'Sistema de caja con catálogo por categorías, descuentos y registro de ventas.',
    challenge:
      'Los negocios pequeños necesitan cobrar rápido, aplicar descuentos sin errores y saber qué se vendió, sin pagar un sistema de caja sobredimensionado.',
    fullDescription: [
      'Aplicación de punto de venta para registrar ventas, aplicar descuentos y calcular subtotales y totales de forma clara para quien opera la caja.',
      'El backend expone productos, categorías y transacciones con NestJS sobre PostgreSQL; la interfaz de caja está en Next.js.',
    ].join('\n\n'),
    techSheet: [
      'Backend NestJS con TypeORM sobre PostgreSQL',
      'Frontend Next.js para la interfaz de caja',
      'Catálogo por categorías, descuentos y transacciones',
    ],
    tech: [
      { name: 'NestJS', remoteIcon: icon('nestjs', 'E0234E') },
      { name: 'Next.js', remoteIcon: icon('nextdotjs', 'ffffff') },
      { name: 'PostgreSQL', remoteIcon: icon('postgresql', '4169E1') },
      { name: 'TypeScript', remoteIcon: icon('typescript', '3178C6') },
    ],
  },
];

export function getProjectBySlug(slug: string): ProjectEntry | undefined {
  return projects.find((p) => p.slug === slug);
}
