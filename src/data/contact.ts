/** Datos de contacto públicos: una sola fuente para portada, trayectoria, formulario y pie. */
export const contact = {
  email: 'joaquinleonquero00@gmail.com',
  phoneDisplay: '+52 55 4509 5380',
  phoneE164: '+525545095380',
  linkedin: 'https://www.linkedin.com/in/joaquinlq/',
  github: 'https://github.com/JoaquinLeonq98',
} as const;

const whatsappMessage = encodeURIComponent('Hola Joaquín, vi tu portafolio y quiero cotizar un proyecto.');
export const whatsappHref = `https://wa.me/${contact.phoneE164.replace('+', '')}?text=${whatsappMessage}`;

export const cvHref = '/CV_Joaquin_Leon_2026_ES.pdf';
