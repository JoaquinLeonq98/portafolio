import { quieto } from './lienzo';

const CURVA = 'cubic-bezier(0.3, 0.7, 0.2, 1)';

/**
 * Abre y cierra un `<details>` con su altura animada. Sin JavaScript, o con movimiento reducido, queda el
 * comportamiento del navegador. Un clic a media animación la regresa desde donde va.
 */
export function iniciarApartado(apartado: HTMLDetailsElement) {
  const titulo = apartado.querySelector('summary')!;
  const cuerpo = apartado.querySelector<HTMLElement>('.cuerpo')!;
  let animacion: Animation | undefined;

  titulo.addEventListener('click', (e) => {
    if (quieto.matches) return;
    e.preventDefault();

    const abrir = !apartado.open || apartado.classList.contains('cerrando');
    /* `overflow` va en la animación: en reposo no debe recortar el contorno del foco. */
    const desde = {
      height: `${apartado.open ? cuerpo.offsetHeight : 0}px`,
      opacity: apartado.open ? getComputedStyle(cuerpo).opacity : 0,
      overflow: 'clip',
    };
    animacion?.cancel();
    apartado.open = true;
    apartado.classList.toggle('cerrando', !abrir);

    const alto = cuerpo.scrollHeight;
    animacion = cuerpo.animate([desde, { height: `${abrir ? alto : 0}px`, opacity: abrir ? 1 : 0, overflow: 'clip' }], {
      /* Un texto largo tarda un poco más, sin hacerse esperar. */
      duration: Math.min(620, 320 + alto * 0.4),
      easing: CURVA,
    });
    animacion.onfinish = () => {
      if (!abrir) apartado.open = false;
      apartado.classList.remove('cerrando');
      animacion = undefined;
    };
  });
}
