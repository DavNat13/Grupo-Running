import type { Metadata } from "next";
import { Archivo, IBM_Plex_Sans } from "next/font/google";
import { cookies } from "next/headers";
import type { ReactNode } from "react";
import { atributoTema, NOMBRE_COOKIE_TEMA, temaDesde } from "@/domain/tema";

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

// El tema se lee en el servidor para que la página llegue ya pintada, sin parpadeo.
export default async function DisposicionRaiz({
  children,
}: {
  children: ReactNode;
}) {
  const tema = temaDesde((await cookies()).get(NOMBRE_COOKIE_TEMA)?.value);

  return (
    <html
      lang="es-CL"
      data-theme={atributoTema(tema)}
      className={`${titulos.variable} ${cuerpo.variable}`}
    >
      <body className="font-sans text-16 text-texto antialiased">
        {children}
      </body>
    </html>
  );
}
