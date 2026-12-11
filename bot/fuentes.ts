// Fuentes activas del bot. Solo se activa una fuente cuando su lector está validado.
// Instagram, Facebook y TikTok quedan fuera por política (ver docs/05-seguridad.md).
export type Fuente = { nombre: string; url: string };

export const FUENTES: Fuente[] = [
  { nombre: "corre.cl", url: "https://corre.cl/" },
];

// Pendientes de validar: cronoschile.cl (sus páginas no muestran la fecha del evento),
// running.life, chocale.cl y ahotu.com.

export function hostsPermitidos(): string[] {
  return FUENTES.map((fuente) => new URL(fuente.url).hostname);
}
