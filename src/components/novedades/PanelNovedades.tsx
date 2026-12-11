"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { Icono } from "@/components/icons/Icono";
import { fechaCorta } from "@/domain/carreras";
import {
  esNueva,
  esSocialRun,
  textoEstado,
  type Novedad,
} from "@/domain/novedades";

const CLAVE_ULTIMA_VISTA = "gr_novedades_vistas";

// Lee la última visita del navegador. Solo se llama después de montar, nunca en el servidor.
function leerUltimaVista(): string | null {
  try {
    return window.localStorage.getItem(CLAVE_ULTIMA_VISTA);
  } catch {
    return null;
  }
}
function enlaceNovedad(novedad: Novedad): string {
  if (novedad.estado === "pendiente") return "/pendientes";
  return `/?mes=${novedad.fecha.slice(0, 7)}&dia=${novedad.fecha}`;
}

// Campana de novedades: resumen por ciudad y lista de lo que cambió desde la última apertura.
export function PanelNovedades({
  novedades,
  conteoCiudades,
}: {
  novedades: Novedad[];
  conteoCiudades: Record<string, number>;
}) {
  const [abierto, setAbierto] = useState(false);
  const [vistasAlAbrir, setVistasAlAbrir] = useState<string | null>(null);
  const [ultimaVista, setUltimaVista] = useState<string | null>(null);
  const [cargado, setCargado] = useState(false);

  // Después de montar se lee la última visita, así servidor y cliente pintan lo mismo.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- lectura unica tras el montaje
    setUltimaVista(leerUltimaVista());
    setCargado(true);
  }, []);
  const raiz = useRef<HTMLDivElement>(null);
  const idPanel = useId();

  useEffect(() => {
    if (!abierto) return;
    function alPulsarTecla(evento: KeyboardEvent) {
      if (evento.key === "Escape") setAbierto(false);
    }
    function alPulsarFuera(evento: MouseEvent) {
      if (raiz.current && !raiz.current.contains(evento.target as Node))
        setAbierto(false);
    }
    document.addEventListener("keydown", alPulsarTecla);
    document.addEventListener("mousedown", alPulsarFuera);
    return () => {
      document.removeEventListener("keydown", alPulsarTecla);
      document.removeEventListener("mousedown", alPulsarFuera);
    };
  }, [abierto]);

  const nuevas = cargado
    ? novedades.filter((novedad) =>
        esNueva(novedad.actualizado_en, ultimaVista),
      )
    : [];
  const referencia = vistasAlAbrir ?? ultimaVista;
  const ciudades = Object.entries(conteoCiudades)
    .filter(([, cantidad]) => cantidad > 0)
    .sort(([, a], [, b]) => b - a);

  function alternar() {
    const siguiente = !abierto;
    setAbierto(siguiente);
    if (siguiente) {
      setVistasAlAbrir(ultimaVista);
      try {
        window.localStorage.setItem(
          CLAVE_ULTIMA_VISTA,
          new Date().toISOString(),
        );
      } catch {
        // Sin almacenamiento, el contador simplemente no se reinicia.
      }
      setUltimaVista(new Date().toISOString());
    }
  }

  return (
    <div ref={raiz} className="relative">
      <button
        type="button"
        onClick={alternar}
        aria-expanded={abierto}
        aria-controls={idPanel}
        aria-label={
          nuevas.length > 0 ? `Novedades: ${nuevas.length} nuevas` : "Novedades"
        }
        className="relative grid size-11 place-items-center rounded-control border-2 border-tinta-texto/40 text-tinta-texto transition-colors hover:bg-tinta-texto/10 focus-visible:outline-2 focus-visible:outline-foco"
      >
        <Icono nombre="campana" />
        {nuevas.length > 0 ? (
          <span className="absolute -right-1 -top-1 grid min-w-5 place-items-center rounded-full bg-acento px-1 text-[11px] font-bold leading-5 text-acento-texto">
            {nuevas.length}
          </span>
        ) : null}
      </button>

      {abierto ? (
        <section
          id={idPanel}
          aria-label="Novedades"
          className="fixed inset-x-3 top-16 z-40 md:absolute md:inset-x-auto md:top-auto md:right-0 md:z-20 md:mt-2 md:w-[min(92vw,22rem)] overflow-hidden rounded-bloque border-2 border-texto bg-superficie"
        >
          <header className="border-b border-borde px-4 py-3">
            <h2 className="font-display text-lg font-extrabold text-texto">
              Por ciudad
            </h2>
          </header>
          {ciudades.length === 0 ? (
            <p className="px-4 py-4 text-sm text-texto-suave">
              Todavía no hay carreras próximas.
            </p>
          ) : (
            <ul className="divide-y divide-borde">
              {ciudades.map(([ciudad, cantidad]) => (
                <li key={ciudad}>
                  <Link
                    href={`/ciudad/${encodeURIComponent(ciudad)}`}
                    className="flex items-center justify-between gap-3 px-4 py-2.5 transition-colors hover:bg-acento hover:text-acento-texto focus-visible:outline-2 focus-visible:outline-foco"
                  >
                    <span className="font-semibold text-texto">{ciudad}</span>
                    <span className="rounded-control bg-acento px-2 py-0.5 text-sm font-bold text-acento-texto">
                      +{cantidad}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}

          <header className="border-y border-borde px-4 py-3">
            <h2 className="text-sm font-bold text-texto">
              Novedades recientes
            </h2>
          </header>
          {novedades.length === 0 ? (
            <p className="px-4 py-4 text-sm text-texto-suave">
              Todavía no hay novedades.
            </p>
          ) : (
            <ul className="max-h-80 divide-y divide-borde overflow-y-auto">
              {novedades.map((novedad) => {
                const esNuevaAhora = esNueva(
                  novedad.actualizado_en,
                  referencia,
                );
                return (
                  <li key={novedad.id}>
                    <Link
                      href={enlaceNovedad(novedad)}
                      className="flex gap-3 px-4 py-3 transition-colors hover:bg-acento hover:text-acento-texto focus-visible:outline-2 focus-visible:outline-foco"
                    >
                      <div className="min-w-0 flex-1">
                        <p className="flex flex-wrap items-center gap-2 text-sm font-semibold text-texto">
                          <span className="[overflow-wrap:anywhere]">
                            {novedad.nombre}
                          </span>
                          {esNuevaAhora ? (
                            <span className="rounded-full bg-acento px-2 py-0.5 text-[11px] font-bold text-acento-texto">
                              Nueva
                            </span>
                          ) : null}
                          {esSocialRun(novedad.nombre) ? (
                            <span className="rounded-control bg-tinta px-2 py-0.5 text-[11px] font-bold text-tinta-texto">
                              Social run
                            </span>
                          ) : null}
                        </p>
                        <p className="text-xs text-texto-suave">
                          {textoEstado(novedad.estado)} ·{" "}
                          {fechaCorta(novedad.fecha)}
                        </p>
                      </div>
                    </Link>
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      ) : null}
    </div>
  );
}
