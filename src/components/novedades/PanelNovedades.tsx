"use client";

import {
  useEffect,
  useId,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { Icono } from "@/components/icons/Icono";
import { fechaCorta } from "@/domain/carreras";
import {
  coincideCiudades,
  esNueva,
  esSocialRun,
  textoEstado,
  type Novedad,
} from "@/domain/novedades";
import {
  FiltroCiudades,
  useCiudadesElegidas,
} from "@/components/novedades/FiltroCiudades";

const CLAVE_ULTIMA_VISTA = "gr_novedades_vistas";
const EVENTO_CAMBIO = "gr-novedades-cambio";

// Lee la última visita del navegador. Se notifica con un evento propio cuando cambia.
function suscribirse(avisar: () => void): () => void {
  window.addEventListener(EVENTO_CAMBIO, avisar);
  window.addEventListener("storage", avisar);
  return () => {
    window.removeEventListener(EVENTO_CAMBIO, avisar);
    window.removeEventListener("storage", avisar);
  };
}

function leerUltimaVista(): string | null {
  try {
    return window.localStorage.getItem(CLAVE_ULTIMA_VISTA);
  } catch {
    return null;
  }
}

function ningunaVista(): null {
  return null;
}

// Campana de novedades: cuenta lo que cambió desde la última vez que se abrió el panel.
export function PanelNovedades({ novedades: todas }: { novedades: Novedad[] }) {
  const [elegidas] = useCiudadesElegidas();
  const novedades = todas.filter((novedad) =>
    coincideCiudades(novedad.lugar, elegidas),
  );
  const [abierto, setAbierto] = useState(false);
  const [vistasAlAbrir, setVistasAlAbrir] = useState<string | null>(null);
  const ultimaVista = useSyncExternalStore(
    suscribirse,
    leerUltimaVista,
    ningunaVista,
  );
  const cargado = useSyncExternalStore(
    () => () => undefined,
    () => true,
    () => false,
  );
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

  function alternar() {
    const siguiente = !abierto;
    setAbierto(siguiente);
    if (siguiente) {
      setVistasAlAbrir(ultimaVista);
      const ahora = new Date().toISOString();
      try {
        window.localStorage.setItem(CLAVE_ULTIMA_VISTA, ahora);
      } catch {
        // Sin almacenamiento disponible, el contador simplemente no se reinicia.
      }
      window.dispatchEvent(new Event(EVENTO_CAMBIO));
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
        className="relative grid size-11 place-items-center rounded-control border border-borde bg-superficie text-texto transition-all duration-200 hover:-translate-y-px hover:shadow-suave focus-visible:outline-2 focus-visible:outline-foco active:scale-95"
      >
        <Icono nombre="campana" />
        {nuevas.length > 0 ? (
          <span className="absolute -right-1 -top-1 grid min-w-5 place-items-center rounded-full bg-acento px-1 text-[11px] font-bold leading-5 text-acento-texto animate-pulso">
            {nuevas.length}
          </span>
        ) : null}
      </button>

      {abierto ? (
        <section
          id={idPanel}
          aria-label="Novedades"
          className="absolute right-0 z-20 mt-2 w-[min(92vw,22rem)] animate-aparecer overflow-hidden rounded-bloque border border-borde bg-superficie shadow-media"
        >
          <header className="flex items-center justify-between border-b border-borde px-4 py-3">
            <h2 className="text-sm font-bold text-texto">Novedades</h2>
            <span className="text-xs text-texto-suave">Últimos 30 días</span>
          </header>
          <FiltroCiudades />
          {novedades.length === 0 ? (
            <p className="px-4 py-6 text-sm text-texto-suave">
              Todavía no hay novedades.
            </p>
          ) : (
            <ul className="max-h-96 divide-y divide-borde overflow-y-auto">
              {novedades.map((novedad) => {
                const esNuevaAhora = esNueva(
                  novedad.actualizado_en,
                  referencia,
                );
                return (
                  <li
                    key={novedad.id}
                    className="flex gap-3 px-4 py-3 transition-colors hover:bg-superficie-alt"
                  >
                    <span
                      aria-hidden="true"
                      className={`mt-0.5 grid size-8 shrink-0 place-items-center rounded-control ${
                        novedad.estado === "aprobada"
                          ? "bg-primario text-primario-texto"
                          : "bg-acento text-acento-texto"
                      }`}
                    >
                      <Icono
                        nombre={
                          novedad.estado === "aprobada" ? "check" : "bandeja"
                        }
                      />
                    </span>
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
