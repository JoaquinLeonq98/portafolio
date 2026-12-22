/** Base común de los lienzos de puntos: portada, letrero y cifras. */
export const quieto = matchMedia('(prefers-reduced-motion: reduce)');

/** Colores del tema activo; cada cuadro los lee de aquí. */
export const color = { punto: '', tinta: '', acento: '' };
const pendientes: (() => void)[] = [];

function leerColores() {
  const estilo = getComputedStyle(document.documentElement);
  color.punto = estilo.getPropertyValue('--punto');
  color.tinta = estilo.getPropertyValue('--tinta');
  color.acento = estilo.getPropertyValue('--acento');
}
leerColores();

/** Se llama al cambiar de tema. */
export function repintarLienzos() {
  leerColores();
  pendientes.forEach((pedir) => pedir());
}

/** Prepara un lienzo nítido que solo se anima mientras está a la vista. */
export function crearLienzo(
  canvas: HTMLCanvasElement,
  medir: (ancho: number, alto: number) => void,
  pintar: (x: CanvasRenderingContext2D, t: number) => void,
) {
  const x = canvas.getContext('2d')!;
  let visible = false;
  let id = 0;
  const cuadro = (t: number) => {
    id = 0;
    pintar(x, t);
    if (visible && !quieto.matches) id = requestAnimationFrame(cuadro);
  };
  const pedir = () => {
    if (!id) id = requestAnimationFrame(cuadro);
  };
  const ajustar = () => {
    const ancho = canvas.clientWidth;
    const alto = canvas.clientHeight;
    const densidad = Math.min(2, devicePixelRatio || 1);
    if (!ancho || !alto) return;
    canvas.width = ancho * densidad;
    canvas.height = alto * densidad;
    x.setTransform(densidad, 0, 0, densidad, 0, 0);
    medir(ancho, alto);
    pedir();
  };
  new ResizeObserver(ajustar).observe(canvas);
  new IntersectionObserver(([entrada]) => {
    visible = entrada.isIntersecting;
    if (visible) pedir();
  }).observe(canvas);
  quieto.addEventListener('change', pedir);
  pendientes.push(pedir);
  return { pedir, ajustar };
}

/** Lee un dibujo en una cuadrícula: `lleno` va de 0 a 1 y `acento` marca lo pintado en rojo. */
export function muestrear(cols: number, filas: number, dibujar: (x: CanvasRenderingContext2D) => void) {
  const canvas = document.createElement('canvas');
  canvas.width = cols;
  canvas.height = filas;
  const x = canvas.getContext('2d', { willReadFrequently: true })!;
  dibujar(x);
  const datos = x.getImageData(0, 0, cols, filas).data;
  const lleno = new Float32Array(cols * filas);
  const acento = new Uint8Array(cols * filas);
  for (let i = 0; i < lleno.length; i++) {
    lleno[i] = datos[i * 4 + 3] / 255;
    acento[i] = datos[i * 4] > 127 ? 1 : 0;
  }
  return { lleno, acento };
}
export type Muestra = ReturnType<typeof muestrear>;

/** Tipografía de los textos en puntos. Avisa cuando termina de cargar para volver a medir. */
export const letra = (px: number) => `600 ${px}px 'Onest Variable', sans-serif`;
export function alCargarLetra(px: number, ajustar: () => void) {
  document.fonts.load(letra(px)).then(ajustar, () => {});
}
