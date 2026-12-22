import type { Dibujo } from '../data/projects';
import { dibujos } from './dibujos';
import { color, crearLienzo, muestrear, quieto, type Muestra } from './lienzo';

const PRIMERA_ESPERA = 3200;
const POR_DIBUJO = 3600;
const LEJOS = -999;

/** Una onda sale del centro y forma el siguiente dibujo; los puntos reaccionan al cursor. */
export function iniciarPuntos(zona: HTMLElement) {
  const canvas = zona.querySelector('canvas')!;
  const botones = [...zona.querySelectorAll<HTMLButtonElement>('button[data-dibujo]')];
  const trazos = botones.map((boton) => dibujos[boton.dataset.dibujo as Dibujo]);

  let paso = 0;
  let cols = 0;
  let filas = 0;
  let ox = 0;
  let oy = 0;
  let formas: Muestra[] = [];
  let anterior = 0;
  let actual = 0;
  let inicio = -1e4;
  let siguiente = 0;
  let elegidoAMano = false;
  let px = LEJOS;
  let py = LEJOS;

  function ir(n: number, t: number) {
    if (n === actual) return;
    anterior = actual;
    actual = n;
    inicio = t;
    botones.forEach((boton, i) => boton.setAttribute('aria-pressed', String(i === n)));
  }

  const lienzo = crearLienzo(
    canvas,
    (ancho, alto) => {
      paso = ancho < 500 ? 11 : 14;
      cols = Math.floor(ancho / paso);
      filas = Math.floor(alto / paso);
      ox = (ancho - (cols - 1) * paso) / 2;
      oy = (alto - (filas - 1) * paso) / 2;
      const k = Math.min((alto - 150) / paso, cols - 6) / 24;
      formas = trazos.map((dibujar) =>
        muestrear(cols, filas, (x) => {
          x.translate(Math.round((cols - 24 * k) / 2), Math.round((filas - 24 * k) / 2 - 36 / paso));
          x.scale(k, k);
          dibujar(x);
        }),
      );
    },
    (x, t) => {
      if (!formas.length) return;
      if (!quieto.matches && !elegidoAMano) {
        if (!siguiente) siguiente = t + PRIMERA_ESPERA;
        if (t > siguiente) {
          ir((actual + 1) % formas.length, t);
          siguiente = t + POR_DIBUJO;
        }
      }
      x.clearRect(0, 0, canvas.clientWidth, canvas.clientHeight);
      const de = formas[anterior];
      const a = formas[actual];
      const base = paso * 0.11;
      const lleno = paso * 0.4;
      for (let f = 0, i = 0; f < filas; f++) {
        for (let c = 0; c < cols; c++, i++) {
          const distancia = Math.hypot(c - cols / 2, f - filas / 2);
          const p = quieto.matches ? 1 : Math.max(0, Math.min(1, (t - inicio - distancia * 16) / 420));
          const s = p * p * (3 - 2 * p);
          const v = de.lleno[i] * (1 - s) + a.lleno[i] * s;
          const onda = Math.sin(p * Math.PI) * 0.22;
          const cx = ox + c * paso;
          const cy = oy + f * paso;
          const cursor = Math.max(0, 1 - Math.hypot(cx - px, cy - py) / 110);
          const brillo = quieto.matches ? 0 : (Math.sin(t / 900 + c * 0.5 + f * 0.7) + 1) * 0.02;
          const r = base + (lleno - base) * Math.min(1, v + onda + cursor * 0.55 * (1 - v)) + paso * brillo;
          const forma = s > 0.5 ? a : de;
          const conAcento = forma.acento[i] && forma.lleno[i] > 0.3;
          x.fillStyle = v > 0.3 ? (conAcento ? color.acento : color.tinta) : color.punto;
          x.beginPath();
          x.arc(cx, cy, r, 0, 6.3);
          x.fill();
        }
      }
    },
  );

  botones.forEach((boton, i) =>
    boton.addEventListener('click', () => {
      elegidoAMano = true;
      ir(i, performance.now());
      lienzo.pedir();
    }),
  );
  zona.addEventListener('pointermove', (e) => {
    const marco = canvas.getBoundingClientRect();
    px = e.clientX - marco.left;
    py = e.clientY - marco.top;
  });
  zona.addEventListener('pointerleave', () => {
    px = py = LEJOS;
  });
}
