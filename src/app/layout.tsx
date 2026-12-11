import type { Metadata } from "next";
import { Archivo, IBM_Plex_Sans } from "next/font/google";
import type { ReactNode } from "react";

import "@/styles/tokens.css";
import "@/styles/globals.css";

const titulos = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
  display: "swap",
});

const cuerpo = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-plex",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Grupo Running",
  description:
    "Calendario de carreras de Puerto Montt y alrededores, con votación de asistencia.",
};

export default function DisposicionRaiz({ children }: { children: ReactNode }) {
  return (
    <html lang="es-CL" className={`${titulos.variable} ${cuerpo.variable}`}>
      <body className="font-sans text-16 text-texto antialiased">
        {children}
      </body>
    </html>
  );
}
