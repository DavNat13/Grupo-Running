"use client";

import { useState } from "react";
import { Icono } from "@/components/icons/Icono";
import { NOMBRE_COOKIE_TEMA, type Tema } from "@/domain/tema";

// Cambia entre modo oscuro y claro. Guarda la elección en una cookie para la siguiente visita.
export function BotonTema({ temaInicial }: { temaInicial: Tema }) {
  const [tema, setTema] = useState<Tema>(temaInicial);

  function alternar() {
    const siguiente: Tema = tema === "oscuro" ? "claro" : "oscuro";
    setTema(siguiente);
    document.documentElement.dataset.theme =
      siguiente === "claro" ? "light" : "dark";
    document.cookie = `${NOMBRE_COOKIE_TEMA}=${siguiente}; path=/; max-age=31536000; samesite=lax`;
  }

  const etiqueta =
    tema === "oscuro" ? "Cambiar a modo claro" : "Cambiar a modo oscuro";

  return (
    <button
      type="button"
      onClick={alternar}
      aria-label={etiqueta}
      title={etiqueta}
      className="grid size-11 place-items-center rounded-control border-2 border-tinta-texto/40 text-tinta-texto transition-colors hover:bg-tinta-texto/10 focus-visible:outline-2 focus-visible:outline-foco"
    >
      <Icono nombre={tema === "oscuro" ? "sol" : "luna"} />
    </button>
  );
}
