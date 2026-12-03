import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Grupo Running",
  description:
    "Calendario de carreras de Puerto Montt y alrededores, con votación de asistencia.",
};

export default function DisposicionRaiz({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="es-CL">
      <body>{children}</body>
    </html>
  );
}
