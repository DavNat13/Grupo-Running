import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import type { ReactNode } from "react";

import "@/styles/tokens.css";
import "@/styles/globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Grupo Running",
  description:
    "Calendario de carreras de Puerto Montt y alrededores, con votación de asistencia.",
};

export default function DisposicionRaiz({ children }: { children: ReactNode }) {
  return (
    <html lang="es-CL" className={jakarta.variable}>
      <body className="font-sans text-16 text-texto antialiased">
        {children}
      </body>
    </html>
  );
}
