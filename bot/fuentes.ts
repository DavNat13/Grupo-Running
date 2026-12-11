// Fuentes públicas que el bot puede leer. Cada una se revisa contra su robots.txt antes de cada ejecución.
// Instagram, Facebook y TikTok quedan fuera por política (ver docs/05-seguridad.md).
export type Fuente = { nombre: string; url: string };

export const FUENTES: Fuente[] = [
  { nombre: "corre.cl", url: "https://corre.cl/" },
  { nombre: "cronoschile.cl", url: "https://cronoschile.cl/" },
  {
    nombre: "running.life",
    url: "https://running.life/running-calendar/chile",
  },
  { nombre: "chocale.cl", url: "https://chocale.cl/" },
  { nombre: "ahotu.com", url: "https://ahotu.com/" },
];

export function hostsPermitidos(): string[] {
  return FUENTES.map((fuente) => new URL(fuente.url).hostname);
}
