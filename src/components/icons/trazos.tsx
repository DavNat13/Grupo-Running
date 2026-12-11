import type { ReactNode } from "react";

// Trazos SVG propios de la aplicación, escritos como elementos JSX.
// Sin librerías de iconos, sin emojis y sin HTML inyectado (ver docs/00-reglas-de-oro.md).
export type NombreIcono =
  | "correr"
  | "calendario"
  | "pin"
  | "reloj"
  | "etiqueta"
  | "enlace"
  | "ruta"
  | "check"
  | "cerrar"
  | "ayuda"
  | "salir"
  | "flecha-izquierda"
  | "flecha-derecha"
  | "usuarios"
  | "lista"
  | "bandeja"
  | "mas"
  | "campana"
  | "sol"
  | "luna"
  | "ojo"
  | "lapiz"
  | "moneda"
  | "globo"
  | "menu";

export const TRAZOS: Record<NombreIcono, ReactNode> = {
  correr: (
    <>
      <circle cx="14.5" cy="4.5" r="2" />
      <path d="M7 21l3.5-6.5 3 2.5v4.5" />
      <path d="M6.5 12.5L10 10l3 1.5 3.5 1" />
      <path d="M9.5 9.5l2-3 3 1" />
    </>
  ),
  calendario: (
    <>
      <rect x="3.5" y="5" width="17" height="15.5" rx="2" />
      <path d="M3.5 10h17M8 3v4M16 3v4" />
    </>
  ),
  pin: (
    <>
      <path d="M12 21s-6.5-5.6-6.5-10.5a6.5 6.5 0 0 1 13 0C18.5 15.4 12 21 12 21z" />
      <circle cx="12" cy="10.5" r="2.3" />
    </>
  ),
  reloj: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </>
  ),
  etiqueta: (
    <>
      <path d="M3.5 12.2V4.5a1 1 0 0 1 1-1h7.7a1 1 0 0 1 .7.3l8 8a1 1 0 0 1 0 1.4l-7.3 7.3a1 1 0 0 1-1.4 0l-8-8a1 1 0 0 1-.3-.7z" />
      <circle cx="8" cy="8" r="1.3" />
    </>
  ),
  enlace: (
    <>
      <path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1" />
      <path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" />
    </>
  ),
  ruta: (
    <>
      <circle cx="6" cy="18" r="2" />
      <circle cx="18" cy="6" r="2" />
      <path d="M8 18h6.5a3 3 0 0 0 0-6h-5a3 3 0 0 1 0-6H16" />
    </>
  ),
  check: <path d="M5 12.5l4.5 4.5L19 7.5" />,
  cerrar: <path d="M6 6l12 12M18 6L6 18" />,
  ayuda: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M9.6 9.6a2.5 2.5 0 1 1 3.4 2.3c-.6.3-1 .9-1 1.6v.5" />
      <path d="M12 17.2h.01" />
    </>
  ),
  salir: (
    <>
      <path d="M14 4.5H6.5a1 1 0 0 0-1 1v13a1 1 0 0 0 1 1H14" />
      <path d="M10.5 12h10M17.5 8.5L21 12l-3.5 3.5" />
    </>
  ),
  "flecha-izquierda": <path d="M15 5.5L8.5 12 15 18.5" />,
  "flecha-derecha": <path d="M9 5.5l6.5 6.5L9 18.5" />,
  usuarios: (
    <>
      <circle cx="9" cy="8.5" r="3.2" />
      <path d="M3 19.5c.7-3.1 3-4.8 6-4.8s5.3 1.7 6 4.8" />
      <path d="M15.5 5.5a3.2 3.2 0 0 1 0 6M17.5 14.9c1.9.5 3 2.1 3.5 4.6" />
    </>
  ),
  lista: (
    <>
      <path d="M9 6.5h11M9 12h11M9 17.5h11" />
      <path d="M4.5 6.5h.01M4.5 12h.01M4.5 17.5h.01" />
    </>
  ),
  bandeja: (
    <>
      <path d="M3.5 13.5l2.5-8h12l2.5 8v6a1 1 0 0 1-1 1h-15a1 1 0 0 1-1-1z" />
      <path d="M3.5 13.5h4.5l1.5 2.5h6l1.5-2.5h4.5" />
    </>
  ),
  mas: <path d="M12 5v14M5 12h14" />,
  sol: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2.5v2.2M12 19.3v2.2M4.6 4.6l1.6 1.6M17.8 17.8l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.6 19.4l1.6-1.6M17.8 6.2l1.6-1.6" />
    </>
  ),
  luna: <path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z" />,
  ojo: (
    <>
      <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z" />
      <circle cx="12" cy="12" r="3" />
    </>
  ),
  lapiz: (
    <>
      <path d="M4 20l1-4.5L15.5 5a2.1 2.1 0 0 1 3 3L8 18.5z" />
      <path d="M13.5 7l3 3" />
    </>
  ),
  moneda: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M14.5 9.2c-.4-.9-1.3-1.4-2.5-1.4-1.5 0-2.5.8-2.5 1.9 0 2.6 5 1.3 5 3.9 0 1.1-1 2-2.5 2-1.3 0-2.2-.6-2.6-1.5M12 6.2v1.6M12 16.2v1.6" />
    </>
  ),
  globo: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M3.5 12h17M12 3.5c2.4 2.5 3.4 5.3 3.4 8.5s-1 6-3.4 8.5c-2.4-2.5-3.4-5.3-3.4-8.5s1-6 3.4-8.5z" />
    </>
  ),
  menu: (
    <>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </>
  ),
  campana: (
    <>
      <path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z" />
      <path d="M10 20a2 2 0 0 0 4 0" />
    </>
  ),
};
