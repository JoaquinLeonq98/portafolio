/** Datos de contacto públicos: una sola fuente para portada, trayectoria, formulario y pie. */
export const contact = {
  email: 'joaquinleonquero00@gmail.com',
  phoneDisplay: '+52 55 4509 5380',
  phoneE164: '+525545095380',
  linkedin: 'https://www.linkedin.com/in/joaquinlq/',
  github: 'https://github.com/JoaquinLeonq98',
} as const;

/** Enlace a WhatsApp con el mensaje ya escrito. */
export const whatsapp = (mensaje: string) =>
  `https://wa.me/${contact.phoneE164.replace('+', '')}?text=${encodeURIComponent(mensaje)}`;
export const whatsappHref = whatsapp('Hola Joaquín, vi tu portafolio y quiero cotizar un proyecto.');

export const cvHref = '/CV_Joaquin_Leon_2026_ES.pdf';
