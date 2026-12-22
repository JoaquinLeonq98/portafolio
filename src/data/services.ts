import type { ProjectType } from '../lib/contact-schema';
import type { NombreIcono } from './iconos';
import { getProjectBySlug, type Etiqueta, type Logro, type Portada, type Punto } from './projects';

/** Un servicio: su tarjeta en la portada y su página en `/servicios/`. */
export type ServiceEntry = {
  slug: string;
  /** Nombre corto: ruta, enlaces y datos estructurados. */
  nombre: string;
  icono: NombreIcono;
  /** Tarjeta de «¿En qué te puedo ayudar?». */
  tarjeta: Pick<Logro, 'titulo' | 'texto' | 'ilustracion'>;
  /** Proyecto que acompaña a la tarjeta. */
  ejemplo: string;

  /** Título y descripción para buscadores. */
  title: string;
  description: string;
  h1: string;
  lema: string;
  /** Mensaje ya escrito de WhatsApp y opción ya elegida en el formulario. */
  saludo: string;
  necesidad: ProjectType;
  portada: Portada;
  puntos: Punto[];
  /** El problema en una frase, con sus etiquetas flotantes. */
  problema: string;
  sueltos: Etiqueta[];
  /** De 3 a 4 tarjetas, cada una respaldada por un proyecto real. */
  incluye: Logro[];
  proyectos: string[];
  /** Respuestas comprobables: sin precios, plazos ni garantías inventados. */
  preguntas: { pregunta: string; respuesta: string }[];
};

const COSTO =
  'Primero hacemos una llamada para entender el problema. Después recibes una propuesta con alcance, entregas y costo por etapas, para que decidas con todo a la vista.';

export const services: ServiceEntry[] = [
  {
    slug: 'paginas-web',
    nombre: 'Páginas web',
    icono: 'pantalla',
    tarjeta: {
      titulo: 'Sitios que traen clientes',
      texto: 'Páginas web con cotización por WhatsApp, agenda en línea y SEO local.',
      ilustracion: { tipo: 'web' },
    },
    ejemplo: 'solvatec',
    title: 'Páginas web en Querétaro para empresas | Joaquín León',
    description:
      'Diseño y desarrollo páginas web en Querétaro y en remoto para todo México: cotización por WhatsApp, agenda en línea y SEO local. Mira ejemplos y cotiza.',
    h1: 'Páginas web en Querétaro que traen clientes.',
    lema: 'Sitios rápidos y claros para que te encuentren, confíen y te escriban. Desde Querétaro y en remoto para México y otros países.',
    saludo: 'Hola Joaquín, vi tu portafolio y quiero cotizar una página web.',
    necesidad: 'web',
    portada: getProjectBySlug('solvatec')!.portada,
    puntos: [
      { texto: 'Cotiza', dibujo: 'chat' },
      { texto: 'Agenda', dibujo: 'calendario' },
      { texto: 'Confianza', dibujo: 'palomita' },
    ],
    problema: 'Tu sitio no trae clientes, se ve viejo en el teléfono o todavía no existe. Y quien te busca encuentra a otro.',
    sueltos: [
      { icono: 'telefono', texto: 'No se ve bien en el celular' },
      { icono: 'lugar', texto: 'No sale en Google' },
      { icono: 'chat', texto: 'Nadie escribe' },
    ],
    incluye: [
      {
        icono: 'chat',
        titulo: 'Cotizar toma un toque',
        texto: 'WhatsApp con el mensaje ya escrito y un formulario que llega a tu correo.',
        ilustracion: { tipo: 'web' },
      },
      {
        icono: 'calendario',
        titulo: 'Citas que se reservan solas',
        texto: 'Tus clientes ven los horarios libres y la cita llega a tu Google Calendar.',
        ilustracion: { tipo: 'calendario', dias: [11], aviso: { icono: 'palomita', texto: 'Cita reservada' } },
      },
      {
        icono: 'lugar',
        titulo: 'Listo para Google',
        texto: 'Títulos por página, datos de tu negocio y tu zona, mapa del sitio y vista previa al compartir.',
        ilustracion: { tipo: 'mapa' },
      },
      {
        icono: 'rayo',
        titulo: 'Rápido y seguro',
        texto: 'Carga ligera, protección contra spam y revisión en celular, tableta y escritorio.',
        ilustracion: {
          tipo: 'lista',
          filas: [
            { icono: 'rayo', texto: 'Sitio estático' },
            { icono: 'escudo', texto: 'Sin spam' },
            { icono: 'telefono', texto: 'Celular primero' },
          ],
        },
      },
    ],
    proyectos: ['solvatec', 'sulem-rodriguez-psicoterapeuta', 'cafeteria-wordpress-astro'],
    preguntas: [
      {
        pregunta: '¿Cuánto cuesta una página web?',
        respuesta: `Depende de lo que tenga que hacer: no es lo mismo un sitio informativo que uno con agenda o reclutamiento en línea. ${COSTO}`,
      },
      {
        pregunta: '¿Cuánto tarda en estar lista?',
        respuesta:
          'Depende del alcance y de cuándo estén los textos y las fotos. Como referencia, el sitio de Solvatec se hizo entre noviembre y diciembre de 2026.',
      },
      {
        pregunta: '¿Voy a aparecer en Google?',
        respuesta:
          'El sitio sale preparado para que Google lo lea y entienda qué haces y en qué zona. El lugar exacto no se puede prometer: también depende de tu competencia, de tu contenido y de quién enlaza a tu página.',
      },
      {
        pregunta: '¿Trabajas con empresas fuera de Querétaro?',
        respuesta:
          'Sí. Estoy en Querétaro y trabajo en remoto para México y otros países. El sitio de Solvatec, por ejemplo, está pensado para Ciudad de México y el Estado de México.',
      },
      {
        pregunta: 'Ya tengo un sitio. ¿Lo puedes mejorar?',
        respuesta:
          'Sí. Primero reviso cómo está hecho y qué le falta. Con eso vemos si conviene mejorarlo o empezar de nuevo.',
      },
    ],
  },
  {
    slug: 'software-a-la-medida',
    nombre: 'Software a la medida',
    icono: 'modulos',
    tarjeta: {
      titulo: 'Sistemas a la medida',
      texto: 'Software propio para cuando las hojas de cálculo ya no alcanzan.',
      ilustracion: { tipo: 'tablero' },
    },
    ejemplo: 'portal-ncs',
    title: 'Software a la medida para empresas en México | Joaquín León',
    description:
      'Desarrollo de software a la medida en Querétaro y en remoto: portales internos, plataformas y apps que reemplazan hojas de cálculo. Por etapas y con soporte.',
    h1: 'Software a la medida para tu empresa.',
    lema: 'Portales, plataformas y apps que siguen tu proceso, para cuando las hojas de cálculo ya no alcanzan.',
    saludo: 'Hola Joaquín, vi tu portafolio y quiero cotizar un sistema a la medida.',
    necesidad: 'sistema',
    portada: getProjectBySlug('zyra-mexico')!.portada,
    puntos: [
      { texto: 'Captura', dibujo: 'documento' },
      { texto: 'Permisos', dibujo: 'equipo' },
      { texto: 'Reporta', dibujo: 'barras' },
    ],
    problema:
      'La operación vive en hojas de cálculo, correos y mensajes. Todos capturan lo mismo dos veces y nadie ve el proceso completo.',
    sueltos: [
      { icono: 'tabla', texto: 'control_final_v3.xlsx' },
      { icono: 'chat', texto: '¿Quién tiene la última?' },
      { icono: 'documento', texto: 'Todo recapturado' },
      { icono: 'campana', texto: 'Sin avisos' },
    ],
    incluye: [
      {
        icono: 'reloj',
        titulo: 'Avisa antes de pasarse',
        texto: 'Topes, alertas y reglas de tu negocio, revisados por el sistema y no de memoria.',
        ilustracion: { tipo: 'horas' },
      },
      {
        icono: 'tabla',
        titulo: 'Se captura como en Excel',
        texto: 'Tu equipo copia y pega desde sus hojas, y el sistema señala lo que no cuadra.',
        ilustracion: { tipo: 'cuadricula' },
      },
      {
        icono: 'equipo',
        titulo: 'Cada quien ve lo suyo',
        texto: 'Permisos por rol, portal para tus clientes y bitácora de cambios.',
        ilustracion: {
          tipo: 'modulos',
          modulos: [
            { icono: 'persona', texto: 'Clientes' },
            { icono: 'documento', texto: 'Contratos' },
            { icono: 'palomita', texto: 'Revisión' },
            { icono: 'candado', texto: 'Datos ajenos' },
          ],
        },
      },
      {
        icono: 'telefono',
        titulo: 'En la web y en el teléfono',
        texto: 'También como app, publicada en Google Play y App Store.',
        ilustracion: { tipo: 'dispositivos', canales: ['Google Play', 'App Store'] },
      },
    ],
    proyectos: ['portal-ncs', 'lg-system', 'zyra-mexico'],
    preguntas: [
      {
        pregunta: '¿Cuándo conviene un sistema a la medida?',
        respuesta:
          'Cuando tu proceso no cabe en los programas que ya existen o tu equipo captura lo mismo en varios lugares. Si una herramienta del mercado lo resuelve bien, suele ser mejor usarla.',
      },
      {
        pregunta: '¿Cuánto cuesta?',
        respuesta: `Depende de cuántos procesos cubra y con qué se tenga que conectar. ${COSTO}`,
      },
      {
        pregunta: '¿Hay que construir todo de una vez?',
        respuesta:
          'No. Se empieza por lo que más duele y se avanza en entregas cortas que tu equipo puede probar. Así se hicieron Portal NCS y L&G System, módulo por módulo.',
      },
      {
        pregunta: '¿Se puede usar lo que ya tengo en Excel?',
        respuesta:
          'Sí. En Portal NCS el sistema lee la matriz de Excel del equipo y en L&G System la captura acepta copiar y pegar desde Excel.',
      },
      {
        pregunta: '¿Qué pasa después del lanzamiento?',
        respuesta:
          'Sigue la capacitación, el soporte y las mejoras. Portal NCS, por ejemplo, se sigue ajustando con lo que pide su equipo.',
      },
    ],
  },
  {
    slug: 'desarrollo-saas',
    nombre: 'Desarrollo de SaaS',
    icono: 'cohete',
    tarjeta: {
      titulo: 'Productos SaaS',
      texto: 'De la idea a algo que se puede vender, por etapas.',
      ilustracion: {
        tipo: 'modulos',
        modulos: [
          { icono: 'persona', texto: 'Personal' },
          { icono: 'calendario', texto: 'Vacaciones' },
          { icono: 'megafono', texto: 'Avisos' },
          { icono: 'mas', texto: 'Otro módulo' },
        ],
      },
    },
    ejemplo: 'prizmma',
    title: 'Desarrollo de SaaS y MVP en México | Joaquín León',
    description:
      'Desarrollo productos SaaS y MVP por etapas: planes por módulos, datos separados por empresa, web y app móvil. Construimos el nuestro, Prizmma. Cotiza el tuyo.',
    h1: 'De la idea a un SaaS que se puede vender.',
    lema: 'Una primera versión que tus clientes puedan usar, y una base que aguante cuando lleguen más.',
    saludo: 'Hola Joaquín, vi tu portafolio y quiero desarrollar un SaaS.',
    necesidad: 'saas',
    portada: getProjectBySlug('prizmma')!.portada,
    puntos: [
      { texto: 'Idea', dibujo: 'chat' },
      { texto: 'Clientes', dibujo: 'equipo' },
      { texto: 'Datos', dibujo: 'candado' },
      { texto: 'Crece', dibujo: 'barras' },
    ],
    problema: 'Tienes la idea y sabes quién la pagaría. Falta decidir qué se construye primero y qué puede esperar.',
    sueltos: [
      { icono: 'documento', texto: 'Lista de 40 funciones' },
      { icono: 'reloj', texto: 'Lanzar algún día' },
      { icono: 'etiqueta', texto: '¿Cuánto cobro?' },
    ],
    incluye: [
      {
        icono: 'modulos',
        titulo: 'Planes por módulos',
        texto: 'Cada empresa contrata lo que usa y suma lo demás cuando crece.',
        ilustracion: {
          tipo: 'modulos',
          modulos: [
            { icono: 'persona', texto: 'Personal' },
            { icono: 'calendario', texto: 'Vacaciones' },
            { icono: 'megafono', texto: 'Avisos' },
            { icono: 'mas', texto: 'Otro módulo' },
          ],
        },
      },
      {
        icono: 'candado',
        titulo: 'Los datos no se mezclan',
        texto: 'La información de cada empresa va aislada, con permisos por rol.',
        ilustracion: { tipo: 'expediente' },
      },
      {
        icono: 'telefono',
        titulo: 'Web y app móvil',
        texto: 'Panel para administrar y app para quien está en la calle o en planta.',
        ilustracion: { tipo: 'dispositivos', canales: ['Web', 'App móvil'] },
      },
      {
        icono: 'cohete',
        titulo: 'De la idea al lanzamiento',
        texto: 'Entregas cortas y publicación automática en cada una.',
        ilustracion: {
          tipo: 'pasos',
          pasos: [
            { icono: 'chat', texto: 'Idea' },
            { icono: 'codigo', texto: 'Versión 1' },
            { icono: 'equipo', texto: 'Clientes' },
            { icono: 'ciclo', texto: 'Mejora' },
          ],
        },
      },
    ],
    proyectos: ['prizmma', 'zyra-mexico', 'coparmex-evo-queretaro'],
    preguntas: [
      {
        pregunta: '¿Qué es un MVP?',
        respuesta:
          'La versión más pequeña de tu producto que ya le resuelve algo a un cliente. Sirve para comprobar que lo usan y lo pagan antes de construir el resto.',
      },
      {
        pregunta: '¿Por dónde empiezo si solo tengo la idea?',
        respuesta: `Por el problema que resuelve y quién lo tiene. ${COSTO}`,
      },
      {
        pregunta: '¿Has construido un SaaS propio?',
        respuesta:
          'Sí, en eso estamos con Prizmma, el SaaS de recursos humanos de Nuluvo, mi estudio. Lo diseñamos, lo desarrollamos y lo operamos nosotros, y se contrata por módulos.',
      },
      {
        pregunta: '¿También haces la app móvil?',
        respuesta:
          'Sí. La app de COPARMEX EVO, en la que participé, está publicada en Google Play y App Store. Trabajo con Flutter y con React Native.',
      },
      {
        pregunta: '¿Cómo se protegen los datos de cada cliente?',
        respuesta:
          'Se separan desde el diseño. En Prizmma cada empresa tiene su propia base de datos, y los permisos se revisan en el servidor, no en la pantalla.',
      },
    ],
  },
  {
    slug: 'agentes-de-ia',
    nombre: 'Agentes de IA y automatización',
    icono: 'ciclo',
    tarjeta: {
      titulo: 'Automatización y soporte',
      texto: 'Agentes de IA con revisión humana y mejoras a tu sistema.',
      ilustracion: {
        tipo: 'lista',
        filas: [
          { icono: 'documento', texto: 'Evidencias' },
          { icono: 'pulso', texto: 'Reportes' },
          { icono: 'correo', texto: 'Respuestas' },
        ],
        aviso: { icono: 'palomita', texto: 'Tú apruebas' },
      },
    },
    ejemplo: 'sulem-rodriguez-psicoterapeuta',
    title: 'Agentes de IA y automatización para empresas | Joaquín León',
    description:
      'Agentes de IA y automatización de procesos para empresas de México: investigan, redactan, leen documentos y arman reportes. Siempre con revisión humana.',
    h1: 'Agentes de IA para el trabajo que se repite.',
    lema: 'Automatizo lo que tu equipo hace a mano todos los días. La máquina propone y una persona aprueba.',
    saludo: 'Hola Joaquín, vi tu portafolio y quiero automatizar un proceso.',
    necesidad: 'agente',
    portada: { tipo: 'siglas', texto: 'IA' },
    puntos: [
      { texto: 'Lee', dibujo: 'documento' },
      { texto: 'Redacta', dibujo: 'chat' },
      { texto: 'Reporta', dibujo: 'barras' },
      { texto: 'Apruebas', dibujo: 'palomita' },
    ],
    problema: 'Tu equipo pasa horas copiando datos, armando el mismo reporte y contestando lo mismo.',
    sueltos: [
      { icono: 'tabla', texto: 'Copiar y pegar' },
      { icono: 'documento', texto: 'El reporte de cada lunes' },
      { icono: 'correo', texto: 'La misma respuesta' },
    ],
    incluye: [
      {
        icono: 'correo',
        titulo: 'Investiga y redacta',
        texto: 'Busca en fuentes públicas, prepara cada correo y lleva una bitácora para no repetir.',
        ilustracion: {
          tipo: 'lista',
          filas: [
            { icono: 'persona', texto: 'Prospectos' },
            { icono: 'correo', texto: 'Borradores' },
            { icono: 'documento', texto: 'Bitácora' },
          ],
          aviso: { icono: 'palomita', texto: 'Tú apruebas' },
        },
      },
      {
        icono: 'documento',
        titulo: 'Lee el PDF por ti',
        texto: 'Saca los datos del documento y los deja capturados para que alguien los revise.',
        ilustracion: { tipo: 'lee' },
      },
      {
        icono: 'tabla',
        titulo: 'De Excel a Word, en lote',
        texto: 'Los documentos que se arman uno por uno salen juntos, desde tu propia hoja.',
        ilustracion: { tipo: 'lote' },
      },
      {
        icono: 'palomita',
        titulo: 'Nada sale sin permiso',
        texto: 'Tú decides qué puede hacer solo y qué espera tu visto bueno.',
        ilustracion: {
          tipo: 'pasos',
          pasos: [
            { icono: 'ciclo', texto: 'Propone' },
            { icono: 'persona', texto: 'Revisas' },
            { icono: 'palomita', texto: 'Apruebas' },
            { icono: 'correo', texto: 'Envía' },
          ],
        },
      },
    ],
    proyectos: ['portal-ncs', 'lg-system', 'sulem-rodriguez-psicoterapeuta'],
    preguntas: [
      {
        pregunta: '¿Qué es un agente de IA?',
        respuesta:
          'Un programa que recibe un objetivo, usa tus herramientas (correo, hojas de cálculo, tu sistema) y completa los pasos. Un chat solo contesta; un agente además hace el trabajo.',
      },
      {
        pregunta: '¿La IA decide sola?',
        respuesta:
          'No en lo importante. El agente prepara el trabajo y una persona lo revisa antes de que algo salga a un cliente o cambie un dato.',
      },
      {
        pregunta: '¿Tienes uno funcionando?',
        respuesta:
          'Sí. En Nuluvo, mi estudio, un agente investiga prospectos en fuentes públicas, redacta correos personalizados y lleva una bitácora para no escribir dos veces a la misma empresa.',
      },
      {
        pregunta: '¿Siempre hace falta IA?',
        respuesta:
          'No. Muchas tareas se resuelven mejor con una automatización normal, más barata y predecible. Las evidencias de Portal NCS y las citas del consultorio de Sulem Rodríguez funcionan así, sin IA.',
      },
      {
        pregunta: '¿Cuánto cuesta?',
        respuesta: `Depende de la tarea, de cuánto se repite y de los sistemas que toca. ${COSTO}`,
      },
    ],
  },
];

/** El servicio como `Service` de schema.org. La persona se declara en la portada. */
export const datosServicio = ({ slug, nombre, description }: ServiceEntry, inicio: string) => ({
  '@type': 'Service',
  '@id': `${inicio}servicios/${slug}/#servicio`,
  name: nombre,
  description,
  url: `${inicio}servicios/${slug}/`,
  provider: { '@type': 'Person', '@id': `${inicio}#persona`, name: 'Joaquín León Quero', url: inicio },
  areaServed: [
    { '@type': 'City', name: 'Querétaro' },
    { '@type': 'Country', name: 'México' },
    { '@type': 'Place', name: 'Otros países, en remoto' },
  ],
});
