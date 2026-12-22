import { alCargarLetra, color, crearLienzo, letra, muestrear, quieto, type Muestra } from './lienzo';

const FILAS = 19;
const MS_POR_PUNTO = 70;

/** Letrero que corre punto por punto. */
export function iniciarLetrero(canvas: HTMLCanvasElement) {
  const texto = `${canvas.dataset.texto}   `;
  let paso = 0;
  let ancho = 0;
  let largo = 0;
  let muestra: Muestra | undefined;

  const lienzo = crearLienzo(
    canvas,
    (w, h) => {
      paso = h / FILAS;
      ancho = w;
      const medidor = document.createElement('canvas').getContext('2d')!;
      medidor.font = letra(15);
      medidor.letterSpacing = '1px';
      largo = Math.ceil(medidor.measureText(texto).width);
      muestra = muestrear(largo, FILAS, (x) => {
        x.font = letra(15);
        x.letterSpacing = '1px';
        x.textBaseline = 'middle';
        x.fillText(texto, 0, FILAS / 2 + 0.5);
      });
    },
    (x, t) => {
      if (!muestra) return;
      x.clearRect(0, 0, ancho, canvas.clientHeight);
      const avance = quieto.matches ? 0 : Math.floor(t / MS_POR_PUNTO);
      const cols = Math.ceil(ancho / paso);
      for (const encendido of [false, true]) {
        x.fillStyle = encendido ? color.tinta : color.punto;
        x.beginPath();
        for (let c = 0; c < cols; c++) {
          for (let f = 0; f < FILAS; f++) {
            const v = muestra.lleno[f * largo + ((c + avance) % largo)];
            if (v > 0.28 !== encendido) continue;
            const cx = (c + 0.5) * paso;
            const cy = (f + 0.5) * paso;
            const r = encendido ? paso * (0.24 + v * 0.2) : paso * 0.12;
            x.moveTo(cx + r, cy);
            x.arc(cx, cy, r, 0, 6.3);
          }
        }
        x.fill();
      }
    },
  );
  alCargarLetra(15, lienzo.ajustar);
}
