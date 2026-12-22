import { z } from 'zod';

import { sanitizePlainText } from './sanitizePlainText';

/** Opciones de «¿Qué necesitas?»: la clave viaja en el JSON, la etiqueta va al correo y al formulario. */
export const projectTypes = {
  web: 'Sitio web',
  sistema: 'Sistema o plataforma a la medida',
  agente: 'Agente de IA o automatización',
  saas: 'Producto SaaS o MVP',
  soporte: 'Soporte o mejoras de un sistema existente',
  empleo: 'Oferta de empleo o colaboración',
  otro: 'Otro',
} as const;
export type ProjectType = keyof typeof projectTypes;

export const contactPayloadSchema = z.object({
  name: z
    .string()
    .transform((s) => sanitizePlainText(s.replace(/\s+/g, ' '), 120))
    .pipe(z.string().min(1, 'Nombre requerido').max(120)),
  email: z
    .string()
    .trim()
    .toLowerCase()
    .max(254)
    .regex(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, { message: 'Email no válido' }),
  projectType: z
    .enum(Object.keys(projectTypes) as [ProjectType, ...ProjectType[]], { error: 'Tipo de proyecto no válido' })
    .optional(),
  message: z
    .string()
    .transform((s) => sanitizePlainText(s, 4000))
    .pipe(z.string().min(10, 'El mensaje es demasiado corto').max(4000)),
  /** Honeypot: debe ir vacío */
  website: z
    .string()
    .max(200)
    .optional()
    .transform((s) => sanitizePlainText(s ?? '', 200)),
});

export type ContactPayload = z.infer<typeof contactPayloadSchema>;
