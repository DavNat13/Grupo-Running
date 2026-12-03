import type { Metadata } from "next";
import type { ReactNode } from "react";

import "@/styles/tokens.css";
import "@/styles/globals.css";

export const metadata: Metadata = {
  title: "Grupo Running",
  description:
    "Calendario de carreras de Puerto Montt y alrededores, con votación de asistencia.",
};

export default function DisposicionRaiz({ children }: { children: ReactNode }) {
  return (
    <html lang="es-CL">
      <body className="bg-fondo font-sans text-16 text-texto">{children}</body>
    </html>
  );
}
