import type { Dibujo } from '../data/projects';

/** Dibujos en una caja de 24 × 24: en negro lo que va con tinta y en rojo lo que va con acento. */
type Trazo = (x: CanvasRenderingContext2D) => void;
const N = '#000';
const A = '#f00';

const disco = (x: CanvasRenderingContext2D, cx: number, cy: number, r: number) => {
  x.beginPath();
  x.arc(cx, cy, r, 0, 7);
  x.fill();
};
const caja = (x: CanvasRenderingContext2D, a: number, b: number, ancho: number, alto: number, r: number) => {
  x.beginPath();
  x.roundRect(a, b, ancho, alto, r);
  x.fill();
};
const camino = (x: CanvasRenderingContext2D, ...puntos: [number, number][]) => {
  x.beginPath();
  puntos.forEach(([a, b], i) => (i ? x.lineTo(a, b) : x.moveTo(a, b)));
};
const quitar = (x: CanvasRenderingContext2D, borrar: () => void) => {
  x.globalCompositeOperation = 'destination-out';
  borrar();
  x.globalCompositeOperation = 'source-over';
};

export const dibujos: Record<Dibujo, Trazo> = {
  chat(x) {
    x.fillStyle = N;
    caja(x, 1, 3, 22, 15, 5);
    camino(x, [5, 16], [5, 23], [12, 17]);
    x.fill();
    quitar(x, () => [7, 12, 17].forEach((c) => disco(x, c, 10.5, 1.9)));
    x.fillStyle = A;
    [7, 12, 17].forEach((c) => disco(x, c, 10.5, 1.5));
  },
  documento(x) {
    x.fillStyle = N;
    camino(x, [4, 1], [14.5, 1], [20, 6.5], [20, 23], [4, 23]);
    x.fill();
    quitar(x, () => {
      x.fillRect(7, 8, 10, 1.7);
      x.fillRect(7, 11.7, 10, 1.7);
      x.fillRect(7, 16, 10, 4.2);
    });
    x.fillStyle = A;
    x.fillRect(7.4, 16.6, 9.2, 3);
  },
  barras(x) {
    x.fillStyle = N;
    x.fillRect(2, 14, 4, 9);
    x.fillRect(7.4, 10, 4, 13);
    x.fillRect(12.8, 12, 4, 11);
    x.fillStyle = A;
    x.fillRect(18.2, 2, 4, 21);
  },
  palomita(x) {
    x.strokeStyle = A;
    x.lineWidth = 4;
    x.lineCap = x.lineJoin = 'round';
    camino(x, [3, 13], [9.5, 19.5], [21.5, 5]);
    x.stroke();
  },
  reloj(x) {
    x.fillStyle = N;
    disco(x, 12, 12, 11);
    quitar(x, () => disco(x, 12, 12, 8));
    x.strokeStyle = A;
    x.lineWidth = 2.4;
    x.lineCap = 'round';
    camino(x, [12, 6.5], [12, 12], [16, 14.5]);
    x.stroke();
  },
  recibo(x) {
    x.fillStyle = N;
    camino(x, [4, 1], [20, 1], [20, 23], [17.3, 20.5], [14.6, 23], [12, 20.5], [9.4, 23], [6.7, 20.5], [4, 23]);
    x.fill();
    quitar(x, () => {
      x.fillRect(7, 5, 10, 1.8);
      x.fillRect(7, 9, 10, 1.8);
      x.fillRect(7, 13, 10, 4);
    });
    x.fillStyle = A;
    x.fillRect(11.5, 13.6, 5, 2.8);
  },
  equipo(x) {
    x.fillStyle = N;
    [5, 19].forEach((c) => {
      disco(x, c, 8, 2.9);
      caja(x, c - 4.6, 12.2, 9.2, 8, 3.5);
    });
    quitar(x, () => {
      disco(x, 12, 6.5, 4.8);
      caja(x, 5, 11.2, 14, 13, 5);
    });
    x.fillStyle = A;
    disco(x, 12, 6.5, 3.7);
    caja(x, 6.2, 12.2, 11.6, 10, 4.5);
  },
  persona(x) {
    x.fillStyle = N;
    caja(x, 1, 3, 22, 18, 4);
    quitar(x, () => {
      x.fillRect(13.5, 8, 6.5, 1.7);
      x.fillRect(13.5, 11.6, 6.5, 1.7);
      x.fillRect(13.5, 15.2, 4, 1.7);
      disco(x, 7.8, 9.4, 3);
      caja(x, 3.8, 13, 8, 5, 2.5);
    });
    x.fillStyle = A;
    disco(x, 7.8, 9.4, 2.3);
    caja(x, 4.4, 13.5, 6.8, 4, 2);
  },
  calendario(x) {
    x.fillStyle = N;
    caja(x, 2, 3, 20, 19, 4);
    x.fillRect(6, 1, 2.2, 4);
    x.fillRect(15.8, 1, 2.2, 4);
    quitar(x, () => caja(x, 4.4, 9, 15.2, 10.6, 1.5));
    x.fillStyle = A;
    x.fillRect(6.5, 12.2, 11, 3.6);
  },
  megafono(x) {
    x.fillStyle = N;
    camino(x, [2, 9], [8, 9], [16, 4], [16, 20], [8, 15], [2, 15]);
    x.fill();
    x.fillRect(5, 15, 3.4, 6);
    x.strokeStyle = A;
    x.lineWidth = 2;
    x.lineCap = 'round';
    [4, 7.6].forEach((r) => {
      x.beginPath();
      x.arc(16, 12, r, -0.9, 0.9);
      x.stroke();
    });
  },
  candado(x) {
    x.strokeStyle = N;
    x.lineWidth = 2.6;
    x.beginPath();
    x.moveTo(7, 11);
    x.lineTo(7, 7);
    x.arc(12, 7, 5, Math.PI, 0);
    x.lineTo(17, 11);
    x.stroke();
    x.fillStyle = N;
    caja(x, 3, 10, 18, 13, 3.5);
    quitar(x, () => disco(x, 12, 16.4, 3.6));
    x.fillStyle = A;
    disco(x, 12, 16.4, 2.7);
  },
};
