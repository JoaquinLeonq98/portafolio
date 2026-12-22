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
import cafe1 from '../assets/projects/cafeteria/cafeteria-1.jpg';
import cafe2 from '../assets/projects/cafeteria/cafeteria-2.jpg';
import coparmexLogo from '../assets/projects/coparmex-evo-preview.png';
import ncsLogo from '../assets/projects/ncs-logo.png';
import przApp from '../assets/projects/prizmma/prizmma-app.webp';
import przHero from '../assets/projects/prizmma/prizmma-hero.webp';
import przPersonal from '../assets/projects/prizmma/prizmma-personal.webp';
import przPortal from '../assets/projects/prizmma/prizmma-portal.webp';
import przModulos from '../assets/projects/prizmma/prizmma-modulos.webp';
import bankTeja from '../assets/projects/recortes/bank-teja.webp';
import solPortada from '../assets/projects/recortes/solvatec-portada.webp';
import solTeja from '../assets/projects/recortes/solvatec-teja.webp';
import sulemTeja from '../assets/projects/recortes/sulem-teja.webp';
import zyraTeja from '../assets/projects/recortes/zyra-teja.webp';
import solHero from '../assets/projects/solvatec/solvatec-hero.webp';
import solServicios from '../assets/projects/solvatec/solvatec-servicios.webp';
import solGaleria from '../assets/projects/solvatec/solvatec-galeria.webp';
import solProceso from '../assets/projects/solvatec/solvatec-proceso.webp';
import solContacto from '../assets/projects/solvatec/solvatec-contacto.webp';
import solMovil from '../assets/projects/solvatec/solvatec-movil.webp';
import zyraLanding from '../assets/projects/zyra-landing.png';
import type { NombreIcono } from './iconos';

/** Filtros de `/proyectos` (en el orden de los botones). */
export const projectCategories = {
  plataforma: 'Sistemas',
  web: 'Sitios',
  saas: 'SaaS',
  demo: 'Demos',
} as const;
export type ProjectCategory = keyof typeof projectCategories;

export const projectStatuses = {
  produccion: 'En producción',
  desarrollo: 'En desarrollo',
  entregado: 'Entregado',
  demo: 'Demo técnica',
} as const;
export type ProjectStatus = keyof typeof projectStatuses;

/** Dibujos que sabe formar el lienzo de puntos (`src/scripts/puntos.ts`). */
export type Dibujo =
  | 'chat'
  | 'documento'
  | 'barras'
  | 'palomita'
  | 'reloj'
  | 'recibo'
  | 'equipo'
  | 'persona'
  | 'calendario'
  | 'megafono'
  | 'candado';
export type Punto = { texto: string; dibujo: Dibujo };

export type Etiqueta = { icono: NombreIcono; texto: string };

/** Ilustraciones de `Ilustracion.astro`: `tipo` elige el dibujo; el resto son sus textos. */
export type IlustracionDatos =
  | { tipo: 'horas' | 'lote' | 'equipo' | 'expediente' | 'avisos' | 'lee' | 'cuadricula' }
  | { tipo: 'folios' | 'firma' | 'mapa' | 'barras' | 'web' | 'tablero' }
  /** `dias` y `festivo`: posiciones de 0 a 27 en cuatro semanas. */
  | { tipo: 'calendario'; dias: number[]; festivo?: number; aviso: Etiqueta }
  | { tipo: 'pasos'; pasos: Etiqueta[] }
  /** El último módulo se dibuja apagado. */
  | { tipo: 'modulos'; modulos: Etiqueta[] }
  | { tipo: 'ordenes'; origenes: (Etiqueta & { hecha?: boolean })[]; destino: Etiqueta }
  /** Sin `resultado` la fila termina en palomita. */
  | { tipo: 'lista'; filas: (Etiqueta & { resultado?: string })[]; aviso?: Etiqueta }
  | { tipo: 'tacha'; antes: string; ahora: string }
  | { tipo: 'dispositivos'; canales: string[] }
  | { tipo: 'recibo'; filas: [string, string][]; total: [string, string] };

export type Logro = {
  icono: NombreIcono;
  titulo: string;
  texto: string;
  ilustracion: IlustracionDatos;
};

/** Imagen que acompaña a los puntos en la ficha. Sin captura ni logotipo, van las siglas. */
export type Portada =
  | { tipo: 'captura'; imagen: ImageMetadata; alt: string; posicion?: string }
  | { tipo: 'logo'; imagen: ImageMetadata; gris?: boolean }
  | { tipo: 'siglas'; texto: string };

/** Recuadro 16:10 del muro y de `/proyectos`. `nombre` escribe el título del proyecto. */
export type Teja =
  | { tipo: 'captura'; imagen: ImageMetadata }
  | { tipo: 'logo'; imagen: ImageMetadata; gris?: boolean }
  | { tipo: 'nombre'; azul?: boolean };

export type ProjectEntry = {
  slug: string;
  /** Nombre completo, para el título de la página. */
  title: string;
  /** Nombre corto en pantalla, si es distinto de `title`. */
  nombre?: string;
  /** Tipo de obra para el título de la página (SEO). */
  kind: string;
  category: ProjectCategory;
  status: ProjectStatus;
  /** Cliente, tipo y periodo de la ficha con iconos: textos cortos. */
  client: string;
  tipo: string;
  period?: string;
  /** Enlace al sitio o producto en vivo. */
  href?: string;
  /** PDF en `public/` (ruta absoluta desde la raíz). */
  documentationPdfHref?: string;
  /** Meta description. */
  excerpt: string;

  /** Una línea bajo el nombre en `/proyectos`. */
  resumen: string;
  portada: Portada;
  teja: Teja;
  /** La frase bajo el nombre en la ficha. */
  lema: string;
  /** De 3 a 4 pares de texto y dibujo. */
  puntos: Punto[];
  /** El reto en una frase grande, con sus etiquetas flotantes. */
  retoCorto: string;
  sueltos: Etiqueta[];
  /** Por defecto, «Qué se resolvió». */
  tituloLogros?: string;
  /** De 2 a 4 tarjetas con ilustración. */
  logros: Logro[];
  /** Aviso bajo las tarjetas: datos de ejemplo y confidencialidad. */
  nota: string;
  /** Imagen ancha después de las tarjetas. */
  destacada?: { imagen: ImageMetadata; alt: string };
  /** Cómo está hecho. */
  capas: { icono: NombreIcono; nombre: string; texto: string }[];
  /** Dato o palabra dibujada con puntos. Nunca una métrica inventada. */
  cifra: { texto: string; pie: string };
  extras: Etiqueta[];

  /** Textos completos: van plegados en «A detalle». Párrafos separados por línea en blanco. */
  challenge: string;
  fullDescription: string;
  /** Qué cambió para el cliente: resultados verificables, sin métricas inventadas. */
  outcomes?: string[];
  techSheet: string[];
  tech: string[];
  /** Acompañamiento: entregas, soporte, mantenimiento, capacitación. */
  support?: string[];
  /** Funcionalidades próximas; se muestran aparte del alcance actual. */
  upcoming?: string[];
  confidentialityNote?: string;
  gallery?: { imagen: ImageMetadata; alt: string }[];
};

export const projects: ProjectEntry[] = [
  {
    slug: 'prizmma',
    title: 'Prizmma',
    kind: 'Plataforma de recursos humanos',
    category: 'saas',
    status: 'desarrollo',
    client: 'Producto propio de Nuluvo',
    tipo: 'SaaS de recursos humanos',
    period: 'Desde septiembre de 2026',
    href: 'https://prizmma.app/',
    excerpt:
      'Nuestro SaaS de recursos humanos para empresas mexicanas: expediente de cada colaborador, vacaciones, comunicados y un portal en el teléfono. Se contrata por módulos.',
    resumen: 'Recursos humanos por módulos',
    portada: {
      tipo: 'captura',
      imagen: przApp,
      alt: 'Directorio de personal de Prizmma con ficha del colaborador y portal móvil',
      posicion: '0 50%',
    },
    teja: { tipo: 'captura', imagen: przHero },
    lema: 'Recursos humanos para empresas mexicanas, por módulos y también en el teléfono.',
    puntos: [
      { texto: 'Ficha', dibujo: 'persona' },
      { texto: 'Vacaciones', dibujo: 'calendario' },
      { texto: 'Avisos', dibujo: 'megafono' },
      { texto: 'Jornada', dibujo: 'candado' },
    ],
    retoCorto:
      'El personal se llevaba entre hojas de cálculo, correos y WhatsApp. Nadie sabía cuántos días le quedaban ni quién leyó un aviso.',
    sueltos: [
      { icono: 'tabla', texto: 'vacaciones.xlsx' },
      { icono: 'correo', texto: 'Correos' },
      { icono: 'chat', texto: 'Grupos de WhatsApp' },
      { icono: 'documento', texto: 'Carpetas' },
    ],
    logros: [
      {
        icono: 'persona',
        titulo: 'Un expediente por persona',
        texto: 'CURP, RFC y NSS solo los ven RH y la propia persona.',
        ilustracion: { tipo: 'expediente' },
      },
      {
        icono: 'calendario',
        titulo: 'Vacaciones sin cuentas a mano',
        texto: 'El saldo sale de la antigüedad y los días festivos no se descuentan.',
        ilustracion: {
          tipo: 'calendario',
          dias: [9, 10, 11, 12, 13],
          festivo: 16,
          aviso: { icono: 'palomita', texto: 'Aprobadas' },
        },
      },
      {
        icono: 'megafono',
        titulo: 'Se sabe quién leyó',
        texto: 'Cada comunicado guarda su acuse de lectura.',
        ilustracion: { tipo: 'avisos' },
      },
      {
        icono: 'enlace',
        titulo: 'Jornada que no se altera',
        texto: 'Horas, límites y alertas se calculan en el servidor y quedan en una bitácora.',
        ilustracion: {
          tipo: 'pasos',
          pasos: [
            { icono: 'reloj', texto: 'Entrada' },
            { icono: 'persona', texto: 'Confirma' },
            { icono: 'reloj', texto: 'Salida' },
            { icono: 'candado', texto: 'Sellado' },
          ],
        },
      },
    ],
    nota: 'Ilustraciones y capturas con datos de ejemplo.',
    destacada: { imagen: przHero, alt: 'Página de inicio de Prizmma' },
    capas: [
      { icono: 'pantalla', nombre: 'Web y móvil', texto: 'Angular, Expo' },
      { icono: 'codigo', nombre: 'API', texto: 'Python, FastAPI' },
      { icono: 'datos', nombre: 'Datos', texto: 'SQLite por empresa, D1' },
      { icono: 'nube', nombre: 'Publicación', texto: 'Cloudflare, GitHub Actions' },
    ],
    cifra: {
      texto: '2027',
      pie: 'año en que será obligatorio el registro electrónico de la jornada. El módulo ya está preparado.',
    },
    extras: [
      { icono: 'modulos', texto: 'Cada empresa contrata solo los módulos que usa' },
      { icono: 'telefono', texto: 'Kiosco para quien no tiene teléfono' },
      { icono: 'cohete', texto: 'Diseñado, construido y operado por nosotros' },
    ],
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
      { imagen: przApp, alt: 'Directorio de personal con ficha del colaborador y portal móvil (datos de ejemplo)' },
      { imagen: przHero, alt: 'Landing de Prizmma: gestión del personal desde una sola plataforma' },
      { imagen: przPersonal, alt: 'Paquete base: ficha del colaborador con datos personales protegidos' },
      { imagen: przPortal, alt: 'Portal del colaborador en el teléfono: vacaciones, solicitudes y avisos' },
      { imagen: przModulos, alt: 'Catálogo de módulos: disponibles y próximamente' },
    ],
    tech: ['Angular', 'Python', 'FastAPI', 'Cloudflare', 'Expo', 'React Native', 'TypeScript'],
  },
  {
    slug: 'portal-ncs',
    title: 'Portal NCS',
    kind: 'Portal interno de operación',
    category: 'plataforma',
    status: 'produccion',
    client: 'Nonstop Consulting & Solutions',
    tipo: 'Portal interno',
    period: 'Desde septiembre de 2026',
    href: 'https://portal.ncs.com.mx',
    excerpt:
      'Portal a la medida para una consultora de QA bancario: horas por proyecto, capacidad del equipo, órdenes de compra, reportes y evidencias de prueba generadas en lote.',
    resumen: 'Horas, compras y evidencias',
    portada: { tipo: 'logo', imagen: ncsLogo },
    teja: { tipo: 'logo', imagen: ncsLogo },
    lema: 'Un solo portal para las horas, las compras y las evidencias de una consultora de QA bancario.',
    puntos: [
      { texto: 'Horas', dibujo: 'reloj' },
      { texto: 'Evidencias', dibujo: 'documento' },
      { texto: 'Compras', dibujo: 'recibo' },
      { texto: 'Equipo', dibujo: 'equipo' },
    ],
    retoCorto:
      'Las horas vivían en hojas de cálculo, el presupuesto se rebasaba sin aviso y cada evidencia se armaba a mano.',
    sueltos: [
      { icono: 'tabla', texto: 'horas.xlsx' },
      { icono: 'recibo', texto: 'Órdenes aparte' },
      { icono: 'documento', texto: 'Word, caso por caso' },
      { icono: 'campana', texto: 'Sin avisos' },
    ],
    logros: [
      {
        icono: 'reloj',
        titulo: 'Avisa antes de pasarse',
        texto: 'Horas por proyecto y etapa, con aviso al 90 % del presupuesto y tope diario de 8 horas.',
        ilustracion: { tipo: 'horas' },
      },
      {
        icono: 'documento',
        titulo: 'De Excel a Word, en lote',
        texto: 'Las evidencias de prueba se generan juntas y se bajan en un ZIP.',
        ilustracion: { tipo: 'lote' },
      },
      {
        icono: 'recibo',
        titulo: 'Cada compra, con su proyecto',
        texto: 'Órdenes conectadas, con resumen anual y estatus editable.',
        ilustracion: {
          tipo: 'ordenes',
          origenes: [
            { icono: 'recibo', texto: 'Emitida' },
            { icono: 'recibo', texto: 'Pagada', hecha: true },
            { icono: 'recibo', texto: 'Emitida' },
          ],
          destino: { icono: 'modulos', texto: 'Proyecto' },
        },
      },
      {
        icono: 'equipo',
        titulo: 'Quién puede y quién no',
        texto: 'Quién tiene carga, quién está sin plan y qué está por vencer.',
        ilustracion: { tipo: 'equipo' },
      },
    ],
    nota: 'Ilustraciones con datos de ejemplo. Es una herramienta interna y, por confidencialidad, no publico capturas.',
    capas: [
      { icono: 'pantalla', nombre: 'Pantalla', texto: 'Angular, Tailwind' },
      { icono: 'codigo', nombre: 'API', texto: 'NestJS, Prisma' },
      { icono: 'datos', nombre: 'Datos', texto: 'PostgreSQL' },
      { icono: 'nube', nombre: 'Publicación', texto: 'Docker, GitHub Actions' },
    ],
    cifra: { texto: '450+', pie: 'cambios publicados en el frontend desde septiembre de 2026' },
    extras: [
      { icono: 'ciclo', texto: 'Mejora continua con lo que pide el equipo' },
      { icono: 'accesibilidad', texto: 'Móvil, tableta y revisión de accesibilidad' },
      { icono: 'cohete', texto: 'Despliegue automático en cada entrega' },
    ],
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
    tech: ['Angular', 'NestJS', 'PostgreSQL', 'Prisma', 'Tailwind', 'Docker', 'GitHub Actions'],
  },
  {
    slug: 'lg-system',
    title: 'L&G System',
    kind: 'Plataforma de verificación de comercio exterior',
    category: 'plataforma',
    status: 'desarrollo',
    client: 'LyG Normatividad',
    tipo: 'Comercio exterior',
    period: 'Desde junio de 2026',
    excerpt:
      'Plataforma propia para una unidad que verifica el etiquetado de mercancía importada: solicitudes desde el pedimento, inspección, folios regulados y auditoría.',
    resumen: 'Verificación de importaciones',
    portada: { tipo: 'siglas', texto: 'L&G' },
    teja: { tipo: 'nombre', azul: true },
    lema: 'La plataforma de una unidad que verifica el etiquetado de mercancía importada.',
    puntos: [
      { texto: 'Pedimento', dibujo: 'documento' },
      { texto: 'Folios', dibujo: 'candado' },
      { texto: 'Permisos', dibujo: 'equipo' },
    ],
    retoCorto:
      'Operaban con un software genérico que no conocía su negocio. Los folios fallaban y se validaban a mano.',
    sueltos: [
      { icono: 'pantalla', texto: 'Software genérico' },
      { icono: 'documento', texto: 'Pedimentos en PDF' },
      { icono: 'tabla', texto: 'Todo recapturado' },
      { icono: 'candado', texto: 'Folios a mano' },
    ],
    logros: [
      {
        icono: 'documento',
        titulo: 'Lee el pedimento por ti',
        texto: 'El sistema lee el PDF y prellena las partidas de la solicitud.',
        ilustracion: { tipo: 'lee' },
      },
      {
        icono: 'tabla',
        titulo: 'Se captura como en Excel',
        texto: 'El Layout 1 acepta copiar y pegar, con las validaciones oficiales.',
        ilustracion: { tipo: 'cuadricula' },
      },
      {
        icono: 'candado',
        titulo: 'Un folio nunca se repite',
        texto: 'La base de datos lo impide y todo queda en la bitácora.',
        ilustracion: { tipo: 'folios' },
      },
      {
        icono: 'equipo',
        titulo: 'Cada quien ve lo suyo',
        texto: 'Permisos por rol y un portal para cada cliente.',
        ilustracion: {
          tipo: 'modulos',
          modulos: [
            { icono: 'persona', texto: 'Clientes' },
            { icono: 'documento', texto: 'Contratos' },
            { icono: 'palomita', texto: 'Inspección' },
            { icono: 'candado', texto: 'Datos ajenos' },
          ],
        },
      },
    ],
    nota: 'Ilustraciones con datos de ejemplo. El proyecto es confidencial y no publico capturas.',
    capas: [
      { icono: 'pantalla', nombre: 'Pantalla', texto: 'Next.js' },
      { icono: 'codigo', nombre: 'API', texto: 'NestJS' },
      { icono: 'datos', nombre: 'Datos', texto: 'PostgreSQL, Drizzle' },
      { icono: 'nube', nombre: 'Nube', texto: 'AWS' },
    ],
    cifra: { texto: '1600+', pie: 'cambios entre backend y frontend desde julio de 2026' },
    extras: [
      { icono: 'equipo', texto: 'Capacitación junto al equipo del cliente' },
      { icono: 'calendario', texto: 'Avances visibles en cada entrega' },
      { icono: 'palomita', texto: 'Pruebas de punta a punta con Playwright' },
    ],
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
    tech: ['NestJS', 'Next.js', 'PostgreSQL', 'Drizzle', 'AWS', 'Playwright', 'TypeScript'],
  },
  {
    slug: 'solvatec',
    title: 'Solvatec',
    kind: 'Sitio corporativo B2B',
    category: 'web',
    status: 'produccion',
    client: 'Solvatec',
    tipo: 'Sitio corporativo B2B',
    period: 'Noviembre a diciembre de 2026',
    href: 'https://solvatec.com.mx/',
    excerpt:
      'Sitio para una empresa de maquila, CEDIS y logística con registro REPSE: cotización por WhatsApp o formulario, reclutamiento en línea y SEO local.',
    resumen: 'Cotizaciones por WhatsApp',
    portada: { tipo: 'captura', imagen: solPortada, alt: 'Página de inicio de Solvatec', posicion: '0 0' },
    teja: { tipo: 'captura', imagen: solTeja },
    lema: 'Un sitio que trae cotizaciones para una empresa de maquila y logística.',
    puntos: [
      { texto: 'Cotiza', dibujo: 'chat' },
      { texto: 'REPSE', dibujo: 'documento' },
      { texto: 'Recluta', dibujo: 'persona' },
    ],
    retoCorto:
      'Necesitaban que otras empresas les pidieran cotización, dar confianza a primera vista y reclutar personal.',
    sueltos: [
      { icono: 'chat', texto: 'Más cotizaciones' },
      { icono: 'escudo', texto: 'Mostrar el REPSE' },
      { icono: 'persona', texto: 'Reclutar personal' },
    ],
    logros: [
      {
        icono: 'chat',
        titulo: 'Cotizar toma un toque',
        texto: 'WhatsApp con el mensaje ya escrito, o un formulario que llega por correo.',
        ilustracion: { tipo: 'web' },
      },
      {
        icono: 'escudo',
        titulo: 'Confianza a primera vista',
        texto: 'Registro REPSE verificable y fotos de su operación real.',
        ilustracion: {
          tipo: 'lista',
          filas: [
            { icono: 'documento', texto: 'Registro REPSE' },
            { icono: 'pantalla', texto: 'Vista previa' },
            { icono: 'casa', texto: 'Fotos reales' },
          ],
        },
      },
      {
        icono: 'persona',
        titulo: 'Recluta en línea',
        texto: 'El servidor revisa el CV antes de enviarlo por correo.',
        ilustracion: {
          tipo: 'pasos',
          pasos: [
            { icono: 'persona', texto: 'Postula' },
            { icono: 'documento', texto: 'CV' },
            { icono: 'palomita', texto: 'Valida' },
            { icono: 'correo', texto: 'Llega' },
          ],
        },
      },
      {
        icono: 'rayo',
        titulo: 'Rápido y seguro',
        texto: 'Carga ligera, sin cookies de rastreo.',
        ilustracion: {
          tipo: 'lista',
          filas: [
            { icono: 'rayo', texto: 'Sitio estático' },
            { icono: 'escudo', texto: 'Cabeceras seguras' },
            { icono: 'pulso', texto: 'Analítica sin cookies' },
          ],
        },
      },
    ],
    nota: 'Ilustraciones con datos de ejemplo.',
    capas: [
      { icono: 'pantalla', nombre: 'Sitio', texto: 'Astro, Tailwind' },
      { icono: 'codigo', nombre: 'Servidor', texto: 'Cloudflare Workers' },
      { icono: 'correo', nombre: 'Correo', texto: 'Cloudflare Email Service' },
      { icono: 'nube', nombre: 'Pruebas', texto: 'GitHub Actions' },
    ],
    cifra: { texto: 'REPSE', pie: 'registro verificable, con vista previa y descarga' },
    extras: [
      { icono: 'lugar', texto: 'SEO para Ciudad de México y Estado de México' },
      { icono: 'telefono', texto: 'Revisado en móvil, tableta y escritorio' },
      { icono: 'palomita', texto: 'Cada cambio pasa por pruebas automáticas' },
    ],
    challenge:
      'La empresa necesitaba un sitio que generara solicitudes de cotización de otras empresas, transmitiera confianza desde el primer vistazo (su registro REPSE y su operación real) y le ayudara a reclutar personal operativo.',
    fullDescription: [
      'Diseñé y desarrollé un sitio de una página con secciones claras: nosotros, registro REPSE, servicios, sectores, proceso de trabajo, galería y contacto. Cada servicio tiene su propio botón para cotizar por WhatsApp con el mensaje ya escrito, y el documento REPSE se abre en un visor con vista previa y descarga. Quien prefiere escribir usa el formulario de cotización: el correo llega al equipo comercial y basta con responder para contestarle al interesado.',
      'La página «Trabaja con nosotros» recibe postulaciones: el servidor valida el CV y lo envía por correo. Los dos formularios usan Cloudflare Email Service, sin depender de otro proveedor, y tienen protección contra spam. La galería muestra la operación real del cliente y el sitio funciona en tema claro y oscuro.',
      'El SEO se trabajó de forma integral: títulos y descripciones por página, datos estructurados del negocio, mapa del sitio, imagen para redes y zona objetivo en Ciudad de México y el Estado de México.',
    ].join('\n\n'),
    outcomes: [
      'Dos caminos para cotizar: WhatsApp desde cada servicio y un formulario que llega por correo.',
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
      'Cloudflare Workers con assets estáticos y endpoints para cotización y empleo',
      'Cloudflare Email Service para los correos de cotización y empleo (CV adjunto)',
      'Cloudflare Turnstile y validación en el servidor contra spam',
      'JSON-LD, sitemap, Open Graph, robots y llms.txt',
      'Pruebas con node --test y CI en GitHub Actions',
    ],
    gallery: [
      { imagen: solHero, alt: 'Inicio: maquila y servicios logísticos con registro REPSE' },
      { imagen: solServicios, alt: 'Servicios con botón para cotizar cada uno por WhatsApp' },
      { imagen: solContacto, alt: 'Formulario de cotización y contactos directos' },
      { imagen: solProceso, alt: 'Proceso de trabajo con el cliente' },
      { imagen: solGaleria, alt: 'Galería con fotos reales de la operación' },
      { imagen: solMovil, alt: 'Versión móvil del inicio' },
    ],
    tech: ['Astro', 'Tailwind', 'Cloudflare Workers', 'Cloudflare Email Service', 'TypeScript'],
  },
  {
    slug: 'sulem-rodriguez-psicoterapeuta',
    title: 'Consultorio psicoterapéutico',
    kind: 'Sitio con agenda en línea',
    category: 'web',
    status: 'produccion',
    client: 'Sulem Rodríguez',
    tipo: 'Sitio con agenda en línea',
    period: 'Abril a octubre de 2026',
    href: 'https://psicologiaconsule.com/',
    excerpt:
      'Sitio para un consultorio de psicoterapia con agenda propia: los pacientes ven la disponibilidad real y reservan su sesión, presencial o en línea.',
    resumen: 'Citas que se reservan solas',
    portada: { tipo: 'captura', imagen: psicSulem6, alt: 'Página de inicio del consultorio de Sulem Rodríguez' },
    teja: { tipo: 'captura', imagen: sulemTeja },
    lema: 'Un sitio donde los pacientes ven los horarios libres y reservan solos.',
    puntos: [
      { texto: 'Agenda', dibujo: 'calendario' },
      { texto: 'Mensajes', dibujo: 'chat' },
      { texto: 'Privacidad', dibujo: 'candado' },
    ],
    retoCorto: 'Quería recibir citas sin coordinar cada una por mensajes ni pagar una herramienta de terceros.',
    sueltos: [
      { icono: 'chat', texto: '¿Tienes espacio el jueves?' },
      { icono: 'calendario', texto: 'Citas por mensaje' },
      { icono: 'etiqueta', texto: 'Otra suscripción' },
    ],
    logros: [
      {
        icono: 'calendario',
        titulo: 'Reservar sin mensajes',
        texto: 'El paciente elige horario y la cita llega al calendario de la profesional.',
        ilustracion: { tipo: 'calendario', dias: [11], aviso: { icono: 'palomita', texto: 'Cita reservada' } },
      },
      {
        icono: 'etiqueta',
        titulo: 'Sin renta de agenda',
        texto: 'No paga cada mes una herramienta de terceros.',
        ilustracion: { tipo: 'tacha', antes: 'Cuota mensual', ahora: 'Agenda propia' },
      },
      {
        icono: 'video',
        titulo: 'La videollamada ya está lista',
        texto: 'Si la sesión es en línea, el enlace de Google Meet se crea al reservar.',
        ilustracion: {
          tipo: 'pasos',
          pasos: [
            { icono: 'calendario', texto: 'Reserva' },
            { icono: 'palomita', texto: 'Confirma' },
            { icono: 'enlace', texto: 'Enlace' },
            { icono: 'video', texto: 'Sesión' },
          ],
        },
      },
    ],
    nota: 'Ilustraciones con datos de ejemplo.',
    capas: [
      { icono: 'pantalla', nombre: 'Sitio', texto: 'Astro, Tailwind' },
      { icono: 'calendario', nombre: 'Agenda', texto: 'Google Calendar' },
      { icono: 'correo', nombre: 'Correo', texto: 'Resend' },
      { icono: 'nube', nombre: 'Publicación', texto: 'Cloudflare' },
    ],
    cifra: { texto: '$0', pie: 'al mes en herramientas de agenda de terceros' },
    extras: [
      { icono: 'lugar', texto: 'SEO local para aparecer en la zona' },
      { icono: 'escudo', texto: 'Protección contra spam y aviso de privacidad' },
      { icono: 'accesibilidad', texto: 'Mejoras de accesibilidad tras el lanzamiento' },
    ],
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
      { imagen: psicSulem6, alt: 'Inicio: propuesta de psicoterapia integrativa' },
      { imagen: psicSulem3, alt: 'Agenda: datos de quien asistirá y calendario integrado' },
      { imagen: psicSulem4, alt: 'Agenda: selección de horario disponible' },
      { imagen: psicSulem5, alt: 'Servicios: niñez, adolescencia y adultez joven' },
      { imagen: psicSulem1, alt: 'Contacto: datos del consultorio, formulario y mapa' },
      { imagen: logoSulem, alt: 'Identidad visual del consultorio' },
    ],
    tech: ['Astro', 'Tailwind', 'Google Calendar', 'Resend', 'Cloudflare'],
  },
  {
    slug: 'zyra-mexico',
    title: 'Zyra México',
    kind: 'Plataforma inmobiliaria',
    category: 'plataforma',
    status: 'produccion',
    client: 'Zyra México',
    tipo: 'Plataforma inmobiliaria',
    period: '2025 a 2026',
    href: 'https://zyramexico.com/',
    excerpt:
      'Plataforma web y móvil para profesionales inmobiliarios: propiedades, inquilinos, pólizas, comisiones y firma electrónica en un mismo flujo de renta.',
    resumen: 'Rentas, de inicio a firma',
    portada: { tipo: 'captura', imagen: zyraLanding, alt: 'Página pública de Zyra México', posicion: '0 50%' },
    teja: { tipo: 'captura', imagen: zyraTeja },
    lema: 'Rentar una propiedad, de la investigación a la firma, en un mismo lugar.',
    puntos: [
      { texto: 'Renta', dibujo: 'documento' },
      { texto: 'Firma', dibujo: 'palomita' },
      { texto: 'Avisos', dibujo: 'megafono' },
    ],
    retoCorto:
      'Investigar al inquilino, firmar y cobrar pasaba por herramientas sueltas, sin que nadie viera el proceso completo.',
    sueltos: [
      { icono: 'persona', texto: 'Investigación aparte' },
      { icono: 'documento', texto: 'Contratos sueltos' },
      { icono: 'etiqueta', texto: 'Cobro por otro lado' },
      { icono: 'firma', texto: 'Firmas sin rastro' },
    ],
    logros: [
      {
        icono: 'casa',
        titulo: 'Todos en el mismo proceso',
        texto: 'Pasos claros para propietario, inquilino y asesor.',
        ilustracion: {
          tipo: 'ordenes',
          origenes: [
            { icono: 'casa', texto: 'Propietario' },
            { icono: 'persona', texto: 'Inquilino' },
            { icono: 'equipo', texto: 'Asesor' },
          ],
          destino: { icono: 'casa', texto: 'Zyra' },
        },
      },
      {
        icono: 'firma',
        titulo: 'Firma sin salir',
        texto: 'Los documentos se firman electrónicamente en la plataforma.',
        ilustracion: { tipo: 'firma' },
      },
      {
        icono: 'campana',
        titulo: 'Avisos al momento',
        texto: 'Llegan en tiempo real a la web y al teléfono.',
        ilustracion: { tipo: 'dispositivos', canales: ['Web', 'App móvil'] },
      },
    ],
    nota: 'Ilustraciones con datos de ejemplo. Por confidencialidad solo muestro la página pública.',
    capas: [
      { icono: 'telefono', nombre: 'Web y móvil', texto: 'Angular, Flutter' },
      { icono: 'codigo', nombre: 'Servicios', texto: 'Express, API gateway' },
      { icono: 'ciclo', nombre: 'Mensajes', texto: 'RabbitMQ, Firebase' },
      { icono: 'datos', nombre: 'Datos', texto: 'MongoDB' },
    ],
    cifra: { texto: 'PUSH', pie: 'avisos nativos en web, Android e iOS' },
    extras: [
      { icono: 'lugar', texto: 'Mapas con Mapbox' },
      { icono: 'modulos', texto: 'Un servicio por cada área del negocio' },
      { icono: 'firma', texto: 'Firma electrónica integrada por API' },
    ],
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
    gallery: [{ imagen: zyraLanding, alt: 'Zyra: landing pública y propuesta de valor' }],
    tech: ['Angular', 'Flutter', 'Express', 'MongoDB', 'RabbitMQ', 'Firebase', 'Mapbox'],
  },
  {
    slug: 'coparmex-evo-queretaro',
    title: 'COPARMEX Querétaro — EVO',
    nombre: 'COPARMEX EVO',
    kind: 'Web y app móvil',
    category: 'plataforma',
    status: 'produccion',
    client: 'COPARMEX Querétaro',
    tipo: 'Web y app móvil',
    period: '2025 a 2026',
    href: 'https://evo.coparmexqro.org/',
    excerpt:
      'Ecosistema digital de la federación: web con mapas para asociados y app publicada en Google Play y App Store.',
    resumen: 'Web y app para asociados',
    portada: { tipo: 'logo', imagen: coparmexLogo, gris: true },
    teja: { tipo: 'logo', imagen: coparmexLogo, gris: true },
    lema: 'El canal digital de los asociados de COPARMEX Querétaro, en web y en app.',
    puntos: [
      { texto: 'Asociados', dibujo: 'equipo' },
      { texto: 'Avisos', dibujo: 'megafono' },
      { texto: 'App', dibujo: 'palomita' },
    ],
    retoCorto: 'La federación necesitaba un canal propio para sus asociados, en la web y en el teléfono.',
    sueltos: [
      { icono: 'pantalla', texto: 'En la web' },
      { icono: 'telefono', texto: 'En el teléfono' },
      { icono: 'lugar', texto: 'Sobre un mapa' },
    ],
    logros: [
      {
        icono: 'lugar',
        titulo: 'Información sobre el mapa',
        texto: 'La web muestra datos ubicados para los asociados.',
        ilustracion: { tipo: 'mapa' },
      },
      {
        icono: 'telefono',
        titulo: 'Publicada en las tiendas',
        texto: 'Web y app móvil, hasta su salida en Google Play y App Store.',
        ilustracion: { tipo: 'dispositivos', canales: ['Google Play', 'App Store'] },
      },
      {
        icono: 'ciclo',
        titulo: 'Una base que se reutiliza',
        texto: 'La misma arquitectura sirvió después para Zyra México.',
        ilustracion: {
          tipo: 'pasos',
          pasos: [
            { icono: 'modulos', texto: 'Base EVO' },
            { icono: 'codigo', texto: 'Adapta' },
            { icono: 'casa', texto: 'Zyra' },
          ],
        },
      },
    ],
    nota: 'Ilustraciones con datos de ejemplo.',
    capas: [
      { icono: 'telefono', nombre: 'Web y móvil', texto: 'Angular, Flutter' },
      { icono: 'codigo', nombre: 'API', texto: 'Express' },
      { icono: 'ciclo', nombre: 'Mensajes', texto: 'RabbitMQ' },
      { icono: 'datos', nombre: 'Datos', texto: 'MongoDB' },
    ],
    cifra: { texto: 'APP', pie: 'publicada en Google Play y App Store' },
    extras: [
      { icono: 'lugar', texto: 'Mapas con Mapbox' },
      { icono: 'pantalla', texto: 'Interfaz con Angular 17 y Sass' },
      { icono: 'pulso', texto: 'Procesos operados con PM2' },
    ],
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
    gallery: [{ imagen: coparmexLogo, alt: 'Identidad visual EVO COPARMEX Querétaro' }],
    tech: ['Angular', 'Flutter', 'Express', 'MongoDB', 'RabbitMQ', 'Mapbox'],
  },
  {
    slug: 'bank-core',
    title: 'Bank Core',
    kind: 'Núcleo bancario híbrido NestJS ↔ COBOL',
    category: 'demo',
    status: 'demo',
    client: 'Proyecto de demostración',
    tipo: 'API con COBOL',
    documentationPdfHref: '/Bank-Core-Project-Documentacion.pdf',
    excerpt:
      'Demo técnica: una API y una SPA actuales orquestando un lote COBOL sobre archivos maestros, como en un core bancario de mainframe.',
    resumen: 'API moderna con COBOL',
    portada: { tipo: 'captura', imagen: bc1, alt: 'Historial de transferencias de Bank Core', posicion: '50% 0' },
    teja: { tipo: 'captura', imagen: bankTeja },
    lema: 'Una demo donde una API moderna trabaja con COBOL, como en un banco.',
    puntos: [
      { texto: 'Lote', dibujo: 'barras' },
      { texto: 'Cuentas', dibujo: 'recibo' },
      { texto: 'Acceso', dibujo: 'candado' },
    ],
    retoCorto:
      'Muchos bancos guardan su contabilidad en COBOL y necesitan abrirla a canales modernos sin reescribirla.',
    sueltos: [
      { icono: 'datos', texto: 'Mainframe' },
      { icono: 'documento', texto: 'Archivos maestros' },
      { icono: 'codigo', texto: 'Canales nuevos' },
    ],
    tituloLogros: 'Qué demuestra',
    logros: [
      {
        icono: 'codigo',
        titulo: 'Lo nuevo habla con lo viejo',
        texto: 'La API ordena el lote COBOL que lee y escribe los archivos maestros.',
        ilustracion: {
          tipo: 'pasos',
          pasos: [
            { icono: 'pantalla', texto: 'React' },
            { icono: 'codigo', texto: 'NestJS' },
            { icono: 'ciclo', texto: 'COBOL' },
            { icono: 'datos', texto: 'Archivos' },
          ],
        },
      },
      {
        icono: 'escudo',
        titulo: 'Cada movimiento se valida',
        texto: 'El lote revisa la transferencia y deja su resultado en el historial.',
        ilustracion: {
          tipo: 'lista',
          filas: [
            { icono: 'recibo', texto: 'Débito', resultado: 'OK' },
            { icono: 'recibo', texto: 'Crédito', resultado: 'OK' },
            { icono: 'recibo', texto: 'Débito', resultado: 'Insuficiente' },
          ],
        },
      },
      {
        icono: 'pulso',
        titulo: 'El día se cierra con datos',
        texto: 'Cierre diario simulado, gráficos, carga por lotes y exportación a CSV.',
        ilustracion: { tipo: 'barras' },
      },
    ],
    nota: 'Ilustraciones con datos de ejemplo. Es una demo: no sustituye un sistema bancario en producción.',
    capas: [
      { icono: 'pantalla', nombre: 'Pantalla', texto: 'React, Vite' },
      { icono: 'codigo', nombre: 'API', texto: 'NestJS' },
      { icono: 'ciclo', nombre: 'Lote', texto: 'COBOL, JCL' },
      { icono: 'datos', nombre: 'Datos', texto: 'Archivos, SQLite' },
    ],
    cifra: { texto: 'COBOL', pie: 'leyendo y escribiendo los archivos maestros' },
    extras: [
      { icono: 'candado', texto: 'Acceso con cookies seguras' },
      { icono: 'datos', texto: 'Usuarios y contabilidad, por separado' },
      { icono: 'documento', texto: 'Arquitectura explicada en PDF' },
    ],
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
      { imagen: bc1, alt: 'Vista general de la aplicación' },
      { imagen: bc2, alt: 'Cuentas y saldos' },
      { imagen: bc3, alt: 'Flujo de transferencia' },
      { imagen: bc4, alt: 'Historial y trazabilidad' },
      { imagen: bc5, alt: 'Panel de analítica' },
      { imagen: bc7, alt: 'Detalle adicional de la interfaz' },
    ],
    tech: ['COBOL', 'JCL', 'NestJS', 'React', 'Docker', 'SQLite'],
  },
  {
    slug: 'cafeteria-wordpress-astro',
    title: 'Cafetería',
    kind: 'Sitio con CMS headless',
    category: 'web',
    status: 'entregado',
    client: 'Cafetería local',
    tipo: 'Sitio con WordPress',
    href: 'https://coffeeshop-wp-joaquinleon.netlify.app/',
    excerpt: 'Sitio multipágina con contenido y carta editables por el propio negocio, rápido y bien posicionado.',
    resumen: 'Una carta que editan ellos',
    portada: { tipo: 'captura', imagen: cafe1, alt: 'Imagen del sitio de la cafetería' },
    teja: { tipo: 'captura', imagen: cafe1 },
    lema: 'Un sitio rápido donde el negocio cambia su carta sin llamar a nadie.',
    puntos: [
      { texto: 'Carta', dibujo: 'recibo' },
      { texto: 'Mensajes', dibujo: 'chat' },
      { texto: 'Posición', dibujo: 'barras' },
    ],
    retoCorto: 'El negocio quería cambiar su carta sin depender de un desarrollador ni terminar con un sitio lento.',
    sueltos: [
      { icono: 'etiqueta', texto: 'Precio viejo' },
      { icono: 'taza', texto: 'Platillo nuevo' },
      { icono: 'rayo', texto: 'Que cargue rápido' },
    ],
    logros: [
      {
        icono: 'taza',
        titulo: 'La carta la cambian ellos',
        texto: 'Editan textos y precios en WordPress, sin tocar código.',
        ilustracion: {
          tipo: 'recibo',
          filas: [
            ['Espresso', 'Precio nuevo'],
            ['Capuchino', 'Descripción nueva'],
            ['Pan del día', 'Agregado'],
          ],
          total: ['Carta', 'Actualizada'],
        },
      },
      {
        icono: 'rayo',
        titulo: 'Rápido para el cliente',
        texto: 'Astro publica páginas ligeras y amigables para buscadores.',
        ilustracion: {
          tipo: 'lista',
          filas: [
            { icono: 'rayo', texto: 'Páginas estáticas' },
            { icono: 'lugar', texto: 'Listo para buscadores' },
            { icono: 'correo', texto: 'Formularios que llegan' },
          ],
        },
      },
    ],
    nota: 'Ilustraciones con datos de ejemplo.',
    capas: [
      { icono: 'taza', nombre: 'Contenido', texto: 'WordPress' },
      { icono: 'codigo', nombre: 'Conexión', texto: 'REST API' },
      { icono: 'pantalla', nombre: 'Sitio', texto: 'Astro' },
      { icono: 'nube', nombre: 'Publicación', texto: 'Netlify' },
    ],
    cifra: { texto: 'CMS', pie: 'el propio negocio edita sus páginas y su carta' },
    extras: [
      { icono: 'correo', texto: 'Las consultas llegan por correo con Brevo' },
      { icono: 'palomita', texto: 'Formularios con validación clara' },
      { icono: 'cohete', texto: 'Publicación continua en Netlify' },
    ],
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
        imagen: cafe1,
        alt: 'Detalle del sitio de la cafetería',
      },
      {
        imagen: cafe2,
        alt: 'Otra vista del sitio de la cafetería',
      },
    ],
    tech: ['Astro', 'WordPress', 'REST API', 'Brevo', 'Netlify'],
  },
  {
    slug: 'punto-de-venta',
    title: 'Punto de venta',
    kind: 'Aplicación de caja',
    category: 'plataforma',
    status: 'desarrollo',
    client: 'Comercio minorista',
    tipo: 'Aplicación de caja',
    excerpt: 'Sistema de caja con catálogo por categorías, descuentos y registro de ventas.',
    resumen: 'Caja simple para negocios',
    portada: { tipo: 'siglas', texto: 'POS' },
    teja: { tipo: 'nombre' },
    lema: 'Una caja sencilla para cobrar rápido y saber qué se vendió.',
    puntos: [
      { texto: 'Cobro', dibujo: 'recibo' },
      { texto: 'Catálogo', dibujo: 'documento' },
      { texto: 'Ventas', dibujo: 'barras' },
    ],
    retoCorto: 'Un negocio pequeño necesita cobrar rápido y sin errores, no un sistema que le queda grande.',
    sueltos: [
      { icono: 'etiqueta', texto: 'Descuentos a mano' },
      { icono: 'recibo', texto: 'Cuentas con errores' },
      { icono: 'pantalla', texto: 'Sistemas enormes' },
    ],
    tituloLogros: 'Qué hace',
    logros: [
      {
        icono: 'recibo',
        titulo: 'El total sale solo',
        texto: 'Subtotal, descuento y total, claros para quien cobra.',
        ilustracion: {
          tipo: 'recibo',
          filas: [
            ['Subtotal', '$200'],
            ['Descuento 10 %', '−$20'],
          ],
          total: ['Total', '$180'],
        },
      },
      {
        icono: 'modulos',
        titulo: 'Productos por categoría',
        texto: 'El catálogo se ordena para encontrar rápido.',
        ilustracion: {
          tipo: 'modulos',
          modulos: [
            { icono: 'taza', texto: 'Bebidas' },
            { icono: 'casa', texto: 'Hogar' },
            { icono: 'etiqueta', texto: 'Ofertas' },
            { icono: 'mas', texto: 'Otra' },
          ],
        },
      },
      {
        icono: 'pulso',
        titulo: 'Se sabe qué se vendió',
        texto: 'Cada venta queda registrada.',
        ilustracion: { tipo: 'barras' },
      },
    ],
    nota: 'Ilustraciones con datos de ejemplo.',
    capas: [
      { icono: 'pantalla', nombre: 'Caja', texto: 'Next.js' },
      { icono: 'codigo', nombre: 'API', texto: 'NestJS' },
      { icono: 'datos', nombre: 'Datos', texto: 'PostgreSQL' },
    ],
    cifra: { texto: 'CAJA', pie: 'catálogo, descuentos y ventas en una sola pantalla' },
    extras: [
      { icono: 'etiqueta', texto: 'Descuentos sin cuentas a mano' },
      { icono: 'datos', texto: 'Productos, categorías y transacciones' },
      { icono: 'codigo', texto: 'TypeScript de punta a punta' },
    ],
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
    tech: ['NestJS', 'Next.js', 'PostgreSQL', 'TypeScript'],
  },
];

export function getProjectBySlug(slug: string): ProjectEntry | undefined {
  return projects.find((p) => p.slug === slug);
}
