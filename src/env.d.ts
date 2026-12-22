/// <reference types="astro/client" />

/** Secretos del Worker; en local se leen de `.dev.vars`. */
declare module 'cloudflare:workers' {
  export const env: {
    RESEND_API_KEY?: string;
    CONTACT_TO_EMAIL?: string;
    CONTACT_FROM_EMAIL?: string;
  };
}
