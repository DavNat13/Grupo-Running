"use client";

import { useSyncExternalStore } from "react";
import { CIUDADES, type Ciudad } from "@/domain/novedades";

const CLAVE = "gr_ciudades";
const EVENTO = "gr-ciudades-cambio";

function suscribirse(avisar: () => void): () => void {
  window.addEventListener(EVENTO, avisar);
  window.addEventListener("storage", avisar);
  return () => {
    window.removeEventListener(EVENTO, avisar);
    window.removeEventListener("storage", avisar);
  };
}

// Solo se aceptan nombres de la lista de ciudades; cualquier otro dato se descarta.
function leerCiudades(): Ciudad[] {
  try {
    const bruto: unknown = JSON.parse(
      window.localStorage.getItem(CLAVE) ?? "[]",
    );
    if (!Array.isArray(bruto)) return [];
    return bruto.filter((valor): valor is Ciudad =>
      (CIUDADES as readonly string[]).includes(String(valor)),
    );
  } catch {
    return [];
  }
}

const SIN_CIUDADES: Ciudad[] = [];
function sinCiudades(): Ciudad[] {
  return SIN_CIUDADES;
}

// Ciudades elegidas por el navegador de la persona. Se guardan solo en este navegador.
export function useCiudadesElegidas(): [
  Ciudad[],
  (ciudades: Ciudad[]) => void,
] {
  const elegidas = useSyncExternalStore(suscribirse, leerCiudades, sinCiudades);
  function cambiar(ciudades: Ciudad[]) {
    window.localStorage.setItem(CLAVE, JSON.stringify(ciudades));
    window.dispatchEvent(new Event(EVENTO));
  }
  return [elegidas, cambiar];
}

// Chips para elegir las ciudades que interesan. Sin elección, se ven todas.
export function FiltroCiudades() {
  const [elegidas, cambiar] = useCiudadesElegidas();

  function alternar(ciudad: Ciudad) {
    cambiar(
      elegidas.includes(ciudad)
        ? elegidas.filter((c) => c !== ciudad)
        : [...elegidas, ciudad],
    );
  }

  return (
    <div className="flex flex-col gap-2 border-b border-borde px-4 py-3">
      <p className="text-xs font-semibold text-texto-suave">
        Ciudades que me interesan
      </p>
      <div className="flex flex-wrap gap-1.5">
        {CIUDADES.map((ciudad) => {
          const activa = elegidas.includes(ciudad);
          return (
            <button
              key={ciudad}
              type="button"
              aria-pressed={activa}
              onClick={() => alternar(ciudad)}
              className={`min-h-8 rounded-control border-2 px-2.5 text-xs font-bold transition-colors focus-visible:outline-2 focus-visible:outline-foco ${
                activa
                  ? "border-tinta bg-acento text-acento-texto"
                  : "border-borde-fuerte text-texto-suave hover:text-texto"
              }`}
            >
              {ciudad}
            </button>
          );
        })}
      </div>
    </div>
  );
}
