# Portafolio — contexto para agentes

Sitio personal de **Joaquín León Quero** (Astro 7 + Tailwind + TypeScript, despliegue Cloudflare Workers).

## Estructura relevante

| Ruta | Uso |
|------|-----|
| `src/data/projects.ts` | **Fuente única** de proyectos (no hay CMS ni JSON externo) |
| `src/data/experience.ts` | Trayectoria, formación e idiomas (alineados al CV) |
| `src/data/projectTech.ts` | Tipos de tecnologías en tarjetas |
| `src/components/ProjectSpread.astro` | Lámina de cada proyecto en home |
| `src/pages/proyectos/[slug].astro` | Ficha detalle por slug |
| `src/assets/projects/` | Capturas locales (import en `projects.ts`) |
| `public/projects/` | Previews estáticos y placeholder |
| `public/CV_Joaquin_Leon_2026_ES.pdf` | CV descargable (fuente de verdad del perfil) |

## Cómo añadir o editar un proyecto

1. Añadir entrada en el array `projects` de `src/data/projects.ts`. El primero del array es el destacado (tarjeta ancha).
2. **Campos de caso:** `challenge` (el reto), `fullDescription` (lo que construimos), `outcomes` (qué se resolvió, sin métricas inventadas) y `support` (acompañamiento). Los dos últimos son opcionales.
3. **Clasificación:** `category` (`saas`, `plataforma`, `web`, `demo`) alimenta los filtros; `status` (`produccion`, `desarrollo`, `entregado`, `demo`) la insignia.
4. **Portada:** `cover: { src, fit?, background? }`. Capturas con `fit` por defecto; logos con `fit: 'contain'` y `background`. Sin `cover` se muestra el título como composición tipográfica.
5. **Galería:** opcional; items `{ image: ImageMetadata, alt }` (local) o `{ src, alt }` (URL/`public/`).
6. **`href`** opcional; sin él no aparece «Visitar sitio».
7. Iconos de stack: `{ name, icon }` (local en `StackIcon`) o `{ name, remoteIcon }` (Simple Icons CDN).
8. Datos de contacto (correo, teléfono, WhatsApp): solo en `src/data/contact.ts`.

## Proyectos actuales (resumen)

### Nuluvo y Prizmma
- Nuluvo es el estudio que cofundó Joaquín (sustituye a Tridot México, que ya no existe).
- `prizmma`: SaaS propio de RH por módulos, https://prizmma.app/ (repos locales en `~/Projects/saas`). Reglas de textos: no decir «cumple con la STPS» ni «certificado»; lo no construido va como «Próximamente».

### Clientes
- `portal-ncs` (en producción, https://portal.ncs.com.mx): horas, capacidad, órdenes de compra, reportes y evidencias de QA en lote.
- `lg-system` (en desarrollo, confidencial): UVA de etiquetado.
- `solvatec` (https://solvatec.com.mx/): sitio de maquila y logística.
- `sulem-rodriguez-psicoterapeuta` (https://psicologia-sulem.com/): agenda con Google Calendar.
- `zyra-mexico`, `coparmex-evo-queretaro`, `bank-core` (demo), `cafeteria-wordpress-astro`, `punto-de-venta`.

## Convenciones

- Textos en **español**.
- No inline imports (imports al inicio del módulo).
- Paleta sky/violet sobre slate; **modo claro y oscuro** (`data-theme` + tokens en `src/styles/global.css`).
- Imágenes remotas: registrar dominio en `astro.config.mjs` si se usan con `astro:assets`.
