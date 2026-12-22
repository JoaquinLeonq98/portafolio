# Portafolio — contexto para agentes

Sitio personal de **Joaquín León Quero** (Astro 7 + Tailwind + TypeScript, despliegue Cloudflare Workers).

## Estructura relevante

| Ruta | Uso |
|------|-----|
| `src/data/projects.ts` | **Fuente única** de proyectos (no hay CMS ni JSON externo) |
| `src/data/services.ts` | Servicios: tarjeta de la portada y página en `/servicios/` |
| `src/data/experience.ts` | Trayectoria resumida, tecnologías, formación e idiomas (alineados al CV) |
| `src/data/iconos.ts` | Iconos de línea (24 × 24, trazo 1.6); los dibuja `Icono.astro` |
| `src/pages/proyectos/index.astro` | Lista de proyectos con filtro por tipo |
| `src/pages/proyectos/[slug].astro` | Ficha de proyecto; solo ordena componentes |
| `src/pages/servicios/[slug].astro` | Página de servicio; comparte componentes con la ficha |
| `src/components/proyecto/` | Partes propias de la ficha: título, datos, cifra y «A detalle» |
| `src/components/Apartado{,s}.astro` | Apartados plegados con altura animada («A detalle» y preguntas frecuentes); código en `src/scripts/apartados.ts` |
| `src/components/Ilustracion.astro` | Ilustraciones de las tarjetas; `tipo` elige el dibujo |
| `src/components/{Puntos,Letrero,Cifra}.astro` | Lienzos de puntos; su código está en `src/scripts/` |
| `src/styles/global.css` | Tokens de color e importación ordenada de los demás estilos |
| `src/assets/projects/` | Capturas y logotipos; en `recortes/`, encuadres sacados de los originales |
| `public/CV_Joaquin_Leon_2026_ES.pdf` | CV descargable (fuente de verdad del perfil) |

## Cómo añadir o editar un proyecto

1. Añadir la entrada en `projects` de `src/data/projects.ts`. El tipo `ProjectEntry` documenta cada campo. El orden del array define la lista y el «Siguiente proyecto».
2. **Diseño:** `lema`, `puntos` (de 3 a 4), `retoCorto`, `sueltos`, `logros` (de 2 a 4, con ilustración), `capas`, `cifra` y `extras`. Textos cortos, sin métricas inventadas.
3. **Textos completos:** `challenge`, `fullDescription`, `outcomes`, `techSheet`, `tech`, `support`, `upcoming`, `confidentialityNote` y `gallery`. Van plegados en «A detalle».
4. **Imágenes:** `portada` (captura, logo o siglas) y `teja` (recuadro 16:10 del muro y de la lista). Siempre importadas desde `src/assets`.
5. **Muro y destacados:** los slugs del muro y los cinco destacados se eligen en `src/components/Projects.astro`.
6. **`category`** (`plataforma`, `web`, `saas`, `demo`) alimenta los filtros; **`status`**, el estado de la ficha.
7. **`href`** opcional; sin él no aparece «Visitar sitio».
8. Datos de contacto y CV: solo en `src/data/contact.ts`. Opciones de «¿Qué necesitas?»: `src/lib/contact-schema.ts`.

## Cómo añadir o editar un servicio

1. Añadir la entrada en `services` de `src/data/services.ts`. La portada, la página, el sitemap y los datos estructurados salen de ahí. El orden define «Otro servicio».
2. Lo que se ofrece en `incluye` debe existir en un proyecto real. En `preguntas` no se inventan precios, plazos, garantías ni condiciones de contrato. La propiedad del código se acuerda en cada contrato: no mencionarla en el sitio.
3. No crear la misma página para varias ciudades: Google las trata como páginas puerta.

## SEO y vista al compartir

- `site` en `astro.config.mjs` es la base de las URL canónicas, del sitemap y de la imagen para compartir.
- `Layout.astro` pide `title` y `description` propios de cada página; `datos` agrega datos estructurados (schema.org).
- Las URL públicas terminan en `/`. Los enlaces internos también, para no pasar por una redirección.
- `src/pages/404.astro` usa `noIndexar`; las cabeceras de seguridad están en `public/_headers`.
- Una página nueva se agrega a mano en `src/pages/sitemap.xml.ts`; los proyectos y los servicios entran solos.
- `www.joaquinleon.dev` redirige con 301 a `joaquinleon.dev` mediante una regla de redirección de la zona en Cloudflare, no en este repositorio.
- Alcance: base en Querétaro y servicio en remoto «para México y otros países» (misma frase que nuluvo.com).
- Logo personal JL: `public/favicon.svg`. `favicon.ico`, `apple-touch-icon.png` y `compartir-jl.jpg` (1200 × 630, menos de 300 KB) salen de él. No deformarlo. Si cambia la imagen para compartir, cambiar también su nombre: WhatsApp guarda la anterior. Si cambia el logo, cambiar también `?v=` en los iconos de `Layout.astro`.

## Proyectos actuales (resumen)

### Nuluvo y Prizmma
- Nuluvo (Nuluvo Lab en el CV y los datos estructurados) es el estudio que cofundó Joaquín en 2023 como Tridot México. Solo cambió de nombre en 2026, por temas de marca: es la misma empresa y la misma trayectoria.
- `prizmma`: SaaS propio de RH por módulos, https://prizmma.app/ (repos locales en `~/Projects/saas`). Reglas de textos: no decir «cumple con la STPS» ni «certificado»; lo no construido va como «Próximamente».

### Clientes
- `portal-ncs` (en producción, https://portal.ncs.com.mx): horas, capacidad, órdenes de compra, reportes y evidencias de QA en lote.
- `lg-system` (en desarrollo, confidencial): UVA de etiquetado.
- `solvatec` (https://solvatec.com.mx/): sitio de maquila y logística. Correos con Cloudflare Email Service (no Resend); la foto principal es de stock, no decir «solo fotos reales».
- `sulem-rodriguez-psicoterapeuta` (https://psicologiaconsule.com/): agenda con Google Calendar.
- `zyra-mexico`, `coparmex-evo-queretaro`, `bank-core` (demo), `cafeteria-wordpress-astro`, `punto-de-venta`.

## Convenciones

- Textos en **español**.
- Experiencia: más de cinco años como desarrollador full-stack (empezó entre 2020 y 2021); no escribir «tres».
- No inline imports (imports al inicio del módulo).
- Blanco, negro y grises; el azul es el único acento y se usa poco. Sin sombras, degradados, vidrio esmerilado ni emojis.
- Títulos en peso 500. Paneles con esquinas de 28 px (24 en celular) y botones en forma de píldora.
- Los puntos son el sello del sitio: portada, letrero, cifras y cambio de tema. No usarlos de adorno.
- **Modo claro y oscuro**: `data-theme` en `<html>`, `localStorage.theme` y tokens en `src/styles/global.css`.
- Los archivos de `src/styles` dependen de su orden de importación: `celular.css` y `movimiento.css` van al final.
- Toda animación va dentro de `prefers-reduced-motion: no-preference`; sin ella el contenido se ve completo.
- Sin librerías de animación.
