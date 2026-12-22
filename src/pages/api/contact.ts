import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { Resend } from 'resend';

import { contactPayloadSchema, projectTypes } from '../../lib/contact-schema';
import { allowContactSubmission } from '../../lib/rate-limit';

export const prerender = false;

/** Holgado para un mensaje de 4000 caracteres con acentos y emojis. */
const MAX_BYTES = 32_000;

const fallo = (status: number, error: string) => Response.json({ ok: false, error }, { status });

export const POST: APIRoute = async ({ request }) => {
  if (request.headers.get('content-type')?.split(';')[0]?.trim() !== 'application/json') {
    return fallo(415, 'Content-Type inválido');
  }

  const crudo = await request.arrayBuffer();
  if (crudo.byteLength > MAX_BYTES) return fallo(413, 'El mensaje es demasiado largo.');

  let body: unknown;
  try {
    body = JSON.parse(new TextDecoder().decode(crudo));
  } catch {
    return fallo(400, 'JSON inválido');
  }

  const resultado = contactPayloadSchema.safeParse(body);
  if (!resultado.success) {
    return fallo(400, resultado.error.issues.map(({ message }) => message).join('. '));
  }
  const { data } = resultado;

  /* Campo trampa: se responde como si se hubiera enviado. */
  if (data.website) return Response.json({ ok: true });

  /* Cloudflare siempre fija esta cabecera; las demás las puede inventar quien llama. */
  const ip = request.headers.get('cf-connecting-ip') ?? 'desconocida';
  if (!allowContactSubmission(ip)) return fallo(429, 'Demasiados envíos. Intenta más tarde.');

  const apiKey = env.RESEND_API_KEY?.trim();
  const to = env.CONTACT_TO_EMAIL?.trim();
  const from = env.CONTACT_FROM_EMAIL?.trim();
  if (!apiKey || !to || !from) return fallo(503, 'Contacto no configurado en el servidor.');

  const projectType = data.projectType ? projectTypes[data.projectType] : 'Sin especificar';
  const text = [
    `Nombre: ${data.name}`,
    `Email: ${data.email}`,
    `Necesita: ${projectType}`,
    '',
    'Mensaje:',
    data.message,
    '',
    `IP: ${ip}`,
  ].join('\n');

  try {
    const { error } = await new Resend(apiKey).emails.send({
      from,
      to: [to],
      replyTo: data.email,
      subject: `Portafolio (${projectType}): mensaje de ${data.name}`,
      text,
    });
    if (error) {
      console.error('[api/contact] Resend:', error.name, error.message);
      return fallo(
        502,
        import.meta.env.DEV
          ? `Resend: ${error.message} (${error.name})`
          : 'No se pudo enviar el mensaje en este momento. Por favor, inténtalo más tarde.',
      );
    }
  } catch (e) {
    console.error('[api/contact]', e);
    return fallo(502, 'Error inesperado al enviar el correo.');
  }

  return Response.json({ ok: true });
};
