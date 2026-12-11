import Link from "next/link";
import { Icono } from "@/components/icons/Icono";
import {
  hayFiltrosActivos,
  type FiltrosPendientes as Filtros,
} from "@/domain/pendientes-filtros";

type Props = {
  filtros: Filtros;
  fuentes: string[];
  meses: string[];
  visibles: number;
  total: number;
};

const ETIQUETA_ORIGEN = {
  todos: "Todos los orígenes",
  bot: "Encontradas por el bot",
  manual: "Cargadas a mano",
  texto: "Desde un texto pegado",
} as const;

const ETIQUETA_COSTO = {
  todos: "Cualquier costo",
  gratis: "Gratis",
  paga: "Paga",
  por_confirmar: "Por confirmar",
} as const;

const MESES = [
  "enero",
  "febrero",
  "marzo",
  "abril",
  "mayo",
  "junio",
  "julio",
  "agosto",
  "septiembre",
  "octubre",
  "noviembre",
  "diciembre",
];

const CLASE_CAMPO =
  "min-h-11 rounded-control border-2 border-texto bg-fondo px-3 text-sm font-semibold text-texto focus-visible:border-primario focus-visible:outline-2 focus-visible:outline-foco";

// "2027-02" -> "febrero 2027"
function etiquetaMes(mes: string): string {
  const [anio, numero] = mes.split("-");
  return `${MESES[Number(numero) - 1] ?? ""} ${anio ?? ""}`;
}

// Filtros avanzados de la lista de pendientes. Son un formulario GET: los filtros quedan en la URL.
export function FiltrosPendientes({
  filtros,
  fuentes,
  meses,
  visibles,
  total,
}: Props) {
  const activos = hayFiltrosActivos(filtros);

  return (
    <details
      open={activos}
      className="rounded-bloque border-2 border-texto bg-superficie"
    >
      <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 text-texto focus-visible:outline-2 focus-visible:outline-foco">
        <span className="flex items-center gap-2 font-bold">
          <Icono nombre="lista" />
          Filtros avanzados
        </span>
        <span className="text-sm font-semibold text-texto-suave">
          {visibles} de {total}
        </span>
      </summary>

      <form
        method="get"
        action="/pendientes"
        className="grid gap-4 border-t border-borde p-4 sm:grid-cols-2"
      >
        <label className="flex flex-col gap-1.5 sm:col-span-2">
          <span className="text-sm font-bold text-texto">Buscar</span>
          <input
            name="q"
            type="search"
            defaultValue={filtros.texto}
            maxLength={80}
            placeholder="Nombre o lugar"
            className={CLASE_CAMPO}
          />
        </label>

        <label className="flex flex-col gap-1.5">
          <span className="text-sm font-bold text-texto">Origen</span>
          <select
            name="origen"
            defaultValue={filtros.origen}
            className={CLASE_CAMPO}
          >
            {(
              Object.keys(ETIQUETA_ORIGEN) as (keyof typeof ETIQUETA_ORIGEN)[]
            ).map((clave) => (
              <option key={clave} value={clave}>
                {ETIQUETA_ORIGEN[clave]}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-1.5">
          <span className="text-sm font-bold text-texto">Fuente</span>
          <select
            name="fuente"
            defaultValue={filtros.fuente}
            className={CLASE_CAMPO}
          >
            <option value="todas">Todas las fuentes</option>
            {fuentes.map((fuente) => (
              <option key={fuente} value={fuente}>
                {fuente}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-1.5">
          <span className="text-sm font-bold text-texto">Costo</span>
          <select
            name="costo"
            defaultValue={filtros.costo}
            className={CLASE_CAMPO}
          >
            {(
              Object.keys(ETIQUETA_COSTO) as (keyof typeof ETIQUETA_COSTO)[]
            ).map((clave) => (
              <option key={clave} value={clave}>
                {ETIQUETA_COSTO[clave]}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-1.5">
          <span className="text-sm font-bold text-texto">Mes</span>
          <select name="mes" defaultValue={filtros.mes} className={CLASE_CAMPO}>
            <option value="todos">Todos los meses</option>
            {meses.map((mes) => (
              <option key={mes} value={mes}>
                {etiquetaMes(mes)}
              </option>
            ))}
          </select>
        </label>

        <div className="flex flex-wrap items-center gap-3 sm:col-span-2">
          <button
            type="submit"
            className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-control border-2 border-tinta bg-acento px-5 text-sm font-bold text-acento-texto transition-colors hover:bg-primario focus-visible:outline-2 focus-visible:outline-foco"
          >
            <Icono nombre="check" />
            Aplicar filtros
          </button>
          {activos ? (
            <Link
              href="/pendientes"
              className="inline-flex min-h-11 items-center rounded-control px-3 text-sm font-semibold text-texto underline decoration-acento decoration-2 underline-offset-4 focus-visible:outline-2 focus-visible:outline-foco"
            >
              Limpiar filtros
            </Link>
          ) : null}
        </div>
      </form>
    </details>
  );
}
