import type { ReactNode } from "react";

type Tono = "neutro" | "primario" | "alerta" | "voy" | "no-voy" | "tal-vez";

const TONOS: Record<Tono, string> = {
  neutro: "bg-superficie-alt text-texto-suave",
  primario: "bg-primario text-primario-texto",
  alerta: "bg-tal-vez-fondo text-tal-vez",
  voy: "bg-voy-fondo text-voy",
  "no-voy": "bg-no-voy-fondo text-no-voy",
  "tal-vez": "bg-tal-vez-fondo text-tal-vez",
};

// Etiqueta corta: el color acompaña siempre a un texto, nunca lo reemplaza.
export function Etiqueta({
  tono = "neutro",
  children,
}: {
  tono?: Tono;
  children: ReactNode;
}) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-semibold whitespace-nowrap ${TONOS[tono]}`}
    >
      {children}
    </span>
  );
}
