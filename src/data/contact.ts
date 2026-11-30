/** Datos de contacto públicos: una sola fuente para hero, canales, formulario y pie. */
export const contact = {
  email: 'joaquinleonquero00@gmail.com',
  phoneDisplay: '+52 55 4509 5380',
  phoneE164: '+525545095380',
  linkedin: 'https://www.linkedin.com/in/joaquinlq/',
  github: 'https://github.com/JoaquinLeonq98',
  prizmma: 'https://prizmma.app/',
} as const;

const whatsappMessage = encodeURIComponent('Hola Joaquín, vi tu portafolio y quiero cotizar un proyecto.');
export const whatsappHref = `https://wa.me/${contact.phoneE164.replace('+', '')}?text=${whatsappMessage}`;
