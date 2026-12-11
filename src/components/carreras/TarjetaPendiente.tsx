import Link from "next/link";
import { Icono } from "@/components/icons/Icono";
import { BotonEnvio } from "@/components/ui/BotonEnvio";
import { Etiqueta } from "@/components/ui/Etiqueta";
import {
  fechaLarga,
  textoCosto,
  type Carrera,
  type OrigenCarrera,
} from "@/domain/carreras";
import { aprobarCarrera, rechazarCarrera } from "@/server/carreras-acciones";

const ORIGEN: Record<OrigenCarrera, string> = {
  bot: "Encontrada por el bot",
  manual: "Cargada a mano",
  texto: "Desde un texto pegado",
};

const MESES = [
  "ene",
  "feb",
  "mar",
  "abr",
  "may",
  "jun",
  "jul",
  "ago",
  "sep",
  "oct",
  "nov",
  "dic",
];

// Tarjeta de una carrera pendiente: fecha destacada, datos ordenados y decisiones claras.
export function TarjetaPendiente({ carrera }: { carrera: Carrera }) {
  const [, mes, dia] = carrera.fecha.split("-");
  const nombreMes = MESES[Number(mes) - 1] ?? "";
  const diaSemana = fechaLarga(carrera.fecha).split(" ")[0].replace(",", "");

  return (
    <article className="grid grid-cols-[88px_minmax(0,1fr)] overflow-hidden rounded-bloque border-2 border-texto bg-superficie shadow-suave">
      <aside className="flex flex-col items-center justify-center gap-1 bg-tinta px-2 py-5 text-tinta-texto">
        <span className="text-xs font-bold uppercase tracking-wide text-tinta-texto/70">
          {diaSemana.slice(0, 3)}
        </span>
        <span className="font-display text-5xl leading-none font-extrabold text-acento">
          {dia}
        </span>
        <span className="text-sm font-semibold">{nombreMes}</span>
      </aside>

      <div className="flex min-w-0 flex-col gap-4 border-l-2 border-dashed border-borde p-5">
        <header className="flex flex-col gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-acento px-2.5 py-0.5 text-xs font-bold text-acento-texto">
              Pendiente
            </span>
            <Etiqueta tono="neutro">{ORIGEN[carrera.origen]}</Etiqueta>
          </div>
          <h2 className="font-display text-2xl leading-tight font-extrabold text-texto [overflow-wrap:anywhere]">
            {carrera.nombre}
          </h2>
        </header>

        <dl className="grid gap-3 text-sm sm:grid-cols-2">
          <div className="flex flex-col gap-0.5 border-l-4 border-primario pl-3">
            <dt className="text-xs font-semibold text-texto-suave">Lugar</dt>
            <dd className="font-semibold text-texto [overflow-wrap:anywhere]">
              {carrera.lugar}
            </dd>
          </div>
          <div className="flex flex-col gap-0.5 border-l-4 border-primario pl-3">
            <dt className="text-xs font-semibold text-texto-suave">
              Distancia
            </dt>
            <dd className="font-semibold text-texto">{carrera.distancia}</dd>
          </div>
          <div className="flex flex-col gap-0.5 border-l-4 border-primario pl-3">
            <dt className="text-xs font-semibold text-texto-suave">Costo</dt>
            <dd className="font-semibold text-texto">{textoCosto(carrera)}</dd>
          </div>
          <div className="flex flex-col gap-0.5 border-l-4 border-primario pl-3">
            <dt className="text-xs font-semibold text-texto-suave">Fuente</dt>
            <dd className="font-semibold text-texto [overflow-wrap:anywhere]">
              {carrera.fuente}
            </dd>
          </div>
        </dl>

        <footer className="flex flex-wrap items-center gap-2 border-t border-dashed border-borde pt-4">
          <form action={aprobarCarrera} className="flex-1 sm:flex-none">
            <input type="hidden" name="id" value={carrera.id} />
            <BotonEnvio variante="primario" pendienteTexto="Aprobando...">
              <Icono nombre="check" />
              Aprobar
            </BotonEnvio>
          </form>
          <form action={rechazarCarrera}>
            <input type="hidden" name="id" value={carrera.id} />
            <BotonEnvio variante="peligro" pendienteTexto="Rechazando...">
              <Icono nombre="cerrar" />
              Rechazar
            </BotonEnvio>
          </form>
          <Link
            href={`/pendientes/${carrera.id}/editar`}
            className="inline-flex min-h-11 items-center rounded-control px-3 text-sm font-semibold text-texto underline decoration-primario decoration-2 underline-offset-4 focus-visible:outline-2 focus-visible:outline-foco"
          >
            Editar datos
          </Link>
        </footer>
      </div>
    </article>
  );
}
