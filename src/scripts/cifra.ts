import { alCargarLetra, color, crearLienzo, letra, muestrear, quieto, type Muestra } from './lienzo';

const FILAS = 21;

/** Cifra en puntos: se enciende de izquierda a derecha y después pasa un brillo azul. */
export function iniciarCifra(canvas: HTMLCanvasElement) {
  const texto = canvas.dataset.texto!;
  let paso = 0;
  let cols = 0;
  let inicio = 0;
  let muestra: Muestra | undefined;

  const lienzo = crearLienzo(
    canvas,
    (ancho, alto) => {
      paso = alto / FILAS;
      cols = Math.floor(ancho / paso);
      muestra = muestrear(cols, FILAS, (x) => {
        x.font = letra(24);
        const k = Math.min(1, (cols - 1) / x.measureText(texto).width);
        x.textBaseline = 'middle';
        x.translate(0, FILAS / 2 + 0.8);
        x.scale(k, k);
        x.fillText(texto, 0, 0);
      });
    },
    (x, t) => {
      if (!muestra) return;
      if (!inicio) inicio = t;
      x.clearRect(0, 0, canvas.clientWidth, canvas.clientHeight);
      for (let f = 0, i = 0; f < FILAS; f++) {
        for (let c = 0; c < cols; c++, i++) {
          const p = quieto.matches ? 1 : Math.max(0, Math.min(1, (t - inicio - 300 - c * 22) / 350));
          const v = muestra.lleno[i] > 0.25 ? muestra.lleno[i] * p : 0;
          const brillo =
            v && !quieto.matches ? Math.max(0, 1 - Math.abs(((t / 26) % (cols + 60)) - c - f * 0.4) / 5) : 0;
          x.fillStyle = v > 0.1 ? (brillo > 0.2 ? color.acento : color.tinta) : color.punto;
          x.beginPath();
          x.arc((c + 0.5) * paso, (f + 0.5) * paso, paso * (0.11 + v * 0.31), 0, 6.3);
          x.fill();
        }
      }
    },
  );
  alCargarLetra(24, lienzo.ajustar);
}
